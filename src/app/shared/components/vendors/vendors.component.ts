import { Component, ElementRef, ViewChild } from '@angular/core';
import { GlobalConstants } from '../../global-constants';
import { Subscription, fromEvent } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';
import { CommonService } from '../../../services/common.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-vendors',
  templateUrl: './vendors.component.html',
  styleUrl: './vendors.component.scss'
})
export class VendorsComponent {

  GlobalConstants = GlobalConstants
  subscriptions: Subscription[];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = ['id', 'name', 'contactPersonName', 'phoneNumber', 'alternativeNumber','vendorStatus' ,'invoiceEmail', 'action'];
  dataLength!: number;
  searchKey: string = '';
  activeStatus:string | boolean = '';

  @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;
  searchBox$!: any;
  userProfile: any;

  constructor(private readonly router: Router, private readonly apiService: ApiService, private readonly snackbar: SnackbarService,
    private readonly commonService: CommonService, private readonly dialog: MatDialog) {
    this.subscriptions = [];
  }

  ngOnInit(): void {
    this.userProfile = this.commonService.getUserProfile()
  }

  ngAfterViewInit() {
    this.getAllVendors();
    this.searchBox$ = fromEvent(this.searchBox.nativeElement, 'input').pipe(
      map((event: any) => event.target.value),
      debounceTime(GlobalConstants.SEARCH_TIME)
    );
    this.subscriptions.push(
      this.searchBox$.subscribe(
        (value: any) => this.getAllVendors(),
        (err: any) => console.error(err),
      )
    )
  }

  addVendor() {
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/vendors/add']);
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/vendors/add']);
    }
  }

  getAllVendors(sortBy: string = '', sortDir: string = ''): void {
    const pagination: any = {
      pageNumber: this.paginator?.pageIndex,
      pageSize: this.paginator?.pageSize,
      sortBy: sortBy,
      sortDir: sortDir,
      searchQuery: this.searchKey

    }

    if (this.activeStatus !== null) {
      pagination.isActive = this.activeStatus;
    }
    this.subscriptions.push(
      this.apiService.getAllVendors(pagination).subscribe(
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
    this.getAllVendors();
  }

  sortData(e: any) {
    this.getAllVendors(e.active, e.direction)
  }

  clearSearch() {
    this.searchKey = '';
    this.getAllVendors()
  }

  viewVendor(vendor: any): void {
    this.commonService.setVendor(vendor)
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/vendors/view'])
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/vendors/view'])
    }
  }
  deleteVendor(vendor: any) {
    const deleteVendor = this.dialog.open(ConfirmDialogComponent, { data: { type: `${GlobalConstants.DELETE} ${GlobalConstants.VENDOR}`, data: vendor } })
    deleteVendor.afterClosed().subscribe(
      (deleteEm: any) => {
        if (deleteEm.confirm) {
          this.subscriptions.push(
            this.apiService.deleteVendor(vendor.vid).subscribe(
              (d: any) => {
                if (d.statusCode == 200) {
                  this.snackbar.openSnackBar(d.message)
                  this.getAllVendors()
                } else {
                  this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
                }
              },
              (error: any) => {
                // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
              }
            )
          )
        }
      }
    )
  }
  ngOnDestroy() {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe())
    }
  }

}
