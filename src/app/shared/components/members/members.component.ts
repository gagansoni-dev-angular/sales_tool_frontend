import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
// import { MEMBERS } from './members';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { GlobalConstants } from '../../global-constants';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ApiService } from '../../../services/api.service';
import { Subscription, fromEvent } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { CommonService } from '../../../services/common.service';
import { SnackbarService } from '../../../services/snackbar.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { Response } from '../../../models/response';

@Component({
  selector: 'app-members',
  templateUrl: './members.component.html',
  styleUrl: './members.component.scss'
})
export class MembersComponent /*implements OnInit*/ {

  GlobalConstants = GlobalConstants;
  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = ['id', 'name', 'email', 'phoneNo', 'role', 'isActive', 'action'];
  @ViewChild('matPaginator') paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  subscriptions: Subscription[] = [];
  dataLength!: number;
  searchKey: string = '';
  @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;
  searchBox$!: any;
  userProfile: any;

  constructor(private router: Router, private apiService: ApiService, private commonService: CommonService,
    private snackbar: SnackbarService, private dialog: MatDialog) { 
    this.userProfile = this.commonService.getUserProfile()
    }

  // ngOnInit(): void {}

  ngAfterViewInit() {
    this.getAllTeamMembers();
    this.searchBox$ = fromEvent(this.searchBox.nativeElement, 'input').pipe(
      map((event: any) => event.target.value),
      debounceTime(GlobalConstants.SEARCH_TIME)
    );
    this.subscriptions.push(
      this.searchBox$.subscribe(
        (value: any) => this.getAllTeamMembers(),
        (err: any) => console.error(err),
      )
    )
  }

  getAllTeamMembers(sortBy: string = '', sortDir: string = '') {
    let pagination = {
      pageNumber: this.paginator?.pageIndex,
      pageSize: this.paginator?.pageSize,
      sortby: sortBy,
      sortDir: sortDir,
      searchQuery: this.searchKey
    }
    this.subscriptions.push(
      this.apiService.getAllTeamMembers(pagination).subscribe(
        (response: any) => {
          if (response.statusCode == 200) {
            this.dataLength = response.data.totalElements;
            this.dataSource = new MatTableDataSource(response.data.content);
          }
        },
        (error) => {
          // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
        }
      )
    )
  }

  pageChanged(e: any) {
    this.getAllTeamMembers();
  }

  sortData(e: any) {
    this.getAllTeamMembers(e.active, e.direction)
  }

  addMember() {
    let url = this.router.url
    if (this.userProfile.role.id == 3)
      this.router.navigate(['/portal/hr/members/add'])
    if (this.userProfile.role.id == 2)
      this.router.navigate(['/portal/org-admin/members/add'])
  }

  viewMember(member: any): void {
    this.commonService.setMember(member);
    if (this.userProfile.role.id == 3)
      this.router.navigate(['/portal/hr/members/view'])
    if (this.userProfile.role.id == 2)
      this.router.navigate(['/portal/org-admin/members/view'])
  }

  clearSearch() {
    this.searchKey = '';
    this.getAllTeamMembers()
  }

  activeChanged(e: any, data: any) {
    e.source.checked = !e.source.checked;
    const takeResp = (resp: Response) => {
      if (resp.statusCode == 200) {
        e.source.checked = !e.source.checked;
        this.snackbar.openSnackBar(resp.message)
        data.isActive = !data.isActive
      }
    }
    if (data.isActive) {
      const confirm = this.dialog.open(ConfirmDialogComponent, { data: { type: GlobalConstants.DISABLE_USER, descTxt: GlobalConstants.WANT_TO_DISABLE_USER, user: data } })
      confirm.afterClosed().subscribe(
        confirm => {
          if (confirm.confirm) {
            this.subscriptions.push(
              this.apiService.disableTeamMembers(data).subscribe(
                (response: any) => {
                  takeResp(response);
                },
                (error) => {
                  // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
                }
              )
            )
          }
        }
      )
    } else {
      const confirm = this.dialog.open(ConfirmDialogComponent, { data: { type: GlobalConstants.DISABLE_USER, descTxt: GlobalConstants.WANT_TO_ENABLE_USER, user: data } })
      confirm.afterClosed().subscribe(
        confirm => {
          if (confirm.confirm) {
            this.subscriptions.push(
              this.apiService.enaableTeamMembers(data).subscribe(
                (response: any) => {
                  takeResp(response);
                },
                (error) => {
                  // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
                }
              )
            )
          }
        }
      )
  
    }
  }

  ngOnDestroy(): void {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe());
    }
  }

}
