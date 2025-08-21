import { Component, ElementRef, ViewChild } from '@angular/core';
import { GlobalConstants } from '../../global-constants';
import { Subscription, fromEvent } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';
import { CommonService } from '../../../services/common.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent {
  GlobalConstants = GlobalConstants
  subscriptions: Subscription[];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = ['id','name', 'contactPersonName', 'phoneNumber', 'clientEmail', 'gst', 'action'];
  dataLength!: number;
  searchKey: string = '';
  statusFilter: string | boolean = '';

  @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;
  searchBox$!: any;
  userProfile: any;

  constructor(private router: Router, private apiService: ApiService, private snackbar: SnackbarService,
    private commonService: CommonService, private matDialog: MatDialog) {
    this.subscriptions = [];
  }

  ngOnInit(): void {
    this.userProfile = this.commonService.getUserProfile()
  }

  ngAfterViewInit() {
    this.getAllEmployees();
    this.searchBox$ = fromEvent(this.searchBox.nativeElement, 'input').pipe(
      map((event: any) => event.target.value),
      debounceTime(GlobalConstants.SEARCH_TIME)
    );
    this.subscriptions.push(
      this.searchBox$.subscribe(
        (value: any) => this.getAllEmployees(),
        (err: any) => console.error(err),
      )
    )
  }

  addClient() {
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/clients/add']);
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/clients/add']);
    }
  }

  getAllEmployees(sortBy: string = '', sortDir: string = ''): void {
    const pagination : any= {
      pageNumber: this.paginator?.pageIndex,
      pageSize: this.paginator?.pageSize,
      sortBy: sortBy,
      sortDir: sortDir,
      searchQuery: this.searchKey,
    }

    
    if (typeof this.statusFilter === 'boolean') {
      pagination.isActive = this.statusFilter;
    }
    
    this.subscriptions.push(
      this.apiService.getAllClients(pagination).subscribe(
        (response: any) => {
          if (response.statusCode == 200) {
            this.dataLength = response.data.totalElements;
            this.dataSource = new MatTableDataSource(response.data.content);
          }
        },
        (error: any) => {
          // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
        }
      )
    )
  }

  pageChanged(e: any) {
    this.getAllEmployees();
  }

  sortData(e: any) {
    this.getAllEmployees(e.active, e.direction)
  }

  clearSearch() {
    this.searchKey = '';
    this.getAllEmployees()
  }

  viewClient(employee: any): void {
    this.commonService.setClient(employee)
    if(this.userProfile.role.id == 2){
      this.router.navigate(['/portal/org-admin/clients/view'])
    }
    if(this.userProfile.role.id == 4){
    this.router.navigate(['/portal/sales/clients/view'])
    }
  }

  ngOnDestroy() {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe())
    }
  }

}
