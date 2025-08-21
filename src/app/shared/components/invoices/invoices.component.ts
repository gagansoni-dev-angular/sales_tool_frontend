import { Component, ElementRef, ViewChild } from '@angular/core';
import { GlobalConstants } from '../../global-constants';
import { fromEvent, Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';
import { CommonService } from '../../../services/common.service';
import { Response } from '../../../models/response';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { FormControl } from '@angular/forms';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-invoices',
  templateUrl: './invoices.component.html',
  styleUrl: './invoices.component.scss'
})
export class InvoicesComponent {
  GlobalConstants = GlobalConstants
  subscriptions: Subscription[];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = [ 'invoiceNumber', 'clientName', 'invoiceDate', 'dueDate', 'invoiceStatus','amount','remainingAmount', 'action'];
  dataLength!: number;
  searchKey: string = '';
  @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;
  searchBox$!: any;
  multiSelect$!:any;
  userProfile: any;
  clientList: any;
  status = new FormControl();
  client = new FormControl();
  statusList = GlobalConstants.INVOICE_STATUSES;
  selectedClient: any = [];
  selectedStatus: any = [];

  constructor(private readonly router: Router, private readonly apiService: ApiService, private readonly snackbar: SnackbarService,
    private readonly commonService: CommonService, private readonly dialog: MatDialog) {
    this.subscriptions = [];
    this.dataSource = new MatTableDataSource<any>([]);
  }
  
ngOnInit()
{
  this.getAllActiveClients();
}

  ngAfterViewInit() {
    this.getInvoices();
    this.searchBox$ = fromEvent(this.searchBox.nativeElement, 'input').pipe(
      map((event: any) => event.target.value),
      debounceTime(GlobalConstants.SEARCH_TIME)
    );
    this.subscriptions.push(
      this.searchBox$.subscribe(
        (value: any) => this.getInvoices(),
        (err: any) => console.error(err),
      )
    )
  }
 


  getAllActiveClients() {
    this.subscriptions.push(
      this.apiService.getAllActiveClients().subscribe(
        (response: Response) => {
          if (response.statusCode == 200) {
            const activeClients = response.data.content;
            this.clientList = activeClients.map((active: { name: any; }) => active.name);
          }
        },
      )
    )
  }

  getInvoices(sortBy: string = '', sortDir: string = ''): void {
    const pagination = {
      pageNumber: this.paginator?.pageIndex,
      pageSize: this.paginator?.pageSize,
      sortBy: sortBy,
      sortDir: sortDir,
      searchQuery: this.searchKey,
      client: this.selectedClient?.join(','),
      status: this.selectedStatus?.join(',')
    }
    this.subscriptions.push(
      this.apiService.getInvoices('all', pagination).subscribe(
        (res: Response) => {
          this.dataSource = new MatTableDataSource<any>(res.data.content);
          this.dataLength = res.data.totalElements
          
        }
      )
    )
  }

 
  addInvoice() {
    this.router.navigate(['/portal/org-admin/invoices/add'])
  }

  // Add Transaction handler
  addTransaction(invoice: any) {
    this.router.navigate(['/portal/org-admin/invoices', invoice.invoiceNumber, 'add']);
  }

  viewInvoice(row: any) {
    this.router.navigate(['/portal/org-admin/invoices', `${row.invoiceNumber}`]);
  }

  pageChanged(e: any) {
    this.getInvoices();
  }

  sortData(e: any) {
    this.getInvoices(e.active, e.direction)
  }

  cancelInvoice(row: any) {
    const cancelInvoice = this.dialog.open(ConfirmDialogComponent, { data: { type: `${GlobalConstants.CANCEL} ${GlobalConstants.INVOICE}`, invoice: row } })
    const sub$: Subscription = cancelInvoice.afterClosed().subscribe(
      (d: any) => {
        if (d?.confirm) {
          this.subscriptions.push(
            this.apiService.cancelInvoice(row.invoiceNumber, {
              "invoiceStatus": "CANCELLED",
              "comment": d.comment
            }).subscribe(
              (cancel: Response) => {
               
                if (cancel.statusCode == 200) {
                  this.snackbar.openSnackBar(cancel.message);
                }
              },
              (err) => {
                this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
              },
              ()=>{
                this.getInvoices();
              }
            )
          )
        }
      },
      (err) => { },
      () => {
        sub$.unsubscribe()
      }
    )

  }


  getFilteredInvoice(sortBy: string = '', sortDir: string = ''): void {
      const pagination = {
        pageNumber: this.paginator?.pageIndex,
        pageSize: this.paginator?.pageSize,
        sortBy: sortBy,
        sortDir: sortDir,
        client: this.selectedClient?.join(','),
        status: this.selectedStatus?.join(',')
      }
      this.subscriptions.push(
        this.apiService.getFilteredInvoices('all', pagination).subscribe(
          (res: Response) => {
            this.dataSource = new MatTableDataSource<any>(res.data?.content);
            this.dataLength = res.data?.totalElements
            
          }
        )
      )
    }
    
    downloadExcel() {
      const flatData = this.dataSource.data.map(item => ({
        invoiceNumber: item.invoiceNumber,
        clientName: item.clientName,
        resources: item.resources.join(', '),
        projects: item.projects.join(', '), 
        dueDate: new Date(item.dueDate).toLocaleDateString(), 
        invoiceDate: new Date(item.invoiceDate).toLocaleDateString(), 
        totalAmount: item.totalAmount,
        invoiceStatus: item.invoiceStatus,
        paidAmount: item.paidAmount,
        remainingAmount: item.remainingAmount,
        comment: item.comment,
        invoiceUrl: item.invoiceUrl,
        amount: item.amount,
        isTaxable: item.isTaxable,
      }));
      
      const worksheet = XLSX.utils.json_to_sheet(this.dataSource.data); 
  
      const workbook = XLSX.utils.book_new(); 
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Form Data'); 
      XLSX.writeFile(workbook, 'form-data.xlsx');
    }



  clearSearch() {
    this.searchKey = '';
    this.getInvoices();
  }
 
  clearSelectedClient() {
    this.selectedClient = [];
    this.getFilteredInvoice();
  }
  clearSelectedStatus() {
    this.selectedStatus = [];
    this.getFilteredInvoice();
  }
  ngOnDestroy() {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe())
    }
  }




  
  
}
