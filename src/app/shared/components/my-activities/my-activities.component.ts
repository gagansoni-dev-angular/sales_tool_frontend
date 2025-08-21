import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { MatTableDataSource } from '@angular/material/table';
import { GlobalConstants } from '../../global-constants';
import { Subscription,fromEvent } from 'rxjs';
import { Response } from '../../../models/response';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { debounceTime, map } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { CommonService } from '../../../services/common.service';
import { DatePipe } from '@angular/common';
import { SnackbarService } from '../../../services/snackbar.service';

@Component({
  selector: 'app-my-activities',
  templateUrl: './my-activities.component.html',
  styleUrl: './my-activities.component.scss'
})
export class MyActivitiesComponent implements OnInit {
  GlobalConstants = GlobalConstants;
  dataSource!: MatTableDataSource<any>;
  subscriptions: Subscription[] = [];
  displayedColumns: string[] = ['srno','clientName','activityType','employeeName','activityStatus','action'];
  dataLength!: number;
  searchKey: string = '';
  @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;
  searchBox$!: any;
  @ViewChild('matPaginator') paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  userProfile:any;
  fromDate:any='';
  toDate:any=''
  private datePipe = new DatePipe('en-US');

  constructor(private apiService:ApiService, private dialog:MatDialog, private commonService: CommonService, private snackbar:SnackbarService){
    this.userProfile = this.commonService.getUserProfile()
    if(this.userProfile.role.id ==2){
      this.displayedColumns.splice(5,0,'creatorName')
    }
  }

  ngOnInit(): void {
    this.searchBox$ = fromEvent(this.searchBox.nativeElement, 'input').pipe(
      map((event: any) => event.target.value),
      debounceTime(GlobalConstants.SEARCH_TIME)
    );
    this.subscriptions.push(
      this.searchBox$.subscribe(
        (value: any) => this.getMyActivities(),
        (err: any) => console.error(err),
      )
    )
  }

  ngAfterViewInit(){
    this.getMyActivities(); 
  }

  dateSelected(d: number, e: any) {
    // if (d == 1) {
    //   this.fromDate = this.datePipe.transform(e.target.value, 'yyyy-MM-dd')
    // } else {
    //   this.toDate = this.datePipe.transform(e.target.value, 'yyyy-MM-dd')
    // }
    if (this.fromDate && this.toDate) {
      if (this.toDate < this.fromDate) {
        this.snackbar.openSnackBar(GlobalConstants.CHOOSE_CORRECT_DATES)
      } else {
        this.getMyActivities();
      }
    }
  }

  getMyActivities(sortBy: string = '', sortDir: string = ''){
    let pagination = {
      pageNumber: this.paginator?.pageIndex,
      pageSize: this.paginator?.pageSize,
      sortby: sortBy,
      sortDir: sortDir,
      searchQuery: this.searchKey,
    }
    if(this.fromDate && this.toDate)
      Object.assign(pagination,{
        fromDate: this.datePipe.transform( this.fromDate, 'dd-MM-yyyy'),
        toDate:  this.datePipe.transform( this.toDate, 'dd-MM-yyyy') 
      })
    this.apiService.getMyActivities(pagination).subscribe(
      (response:Response)=>{
        this.dataLength = response.data.totalElements;
        this.dataSource = new MatTableDataSource(response.data.content);
      }
    )
  }

  sortData(e: any) {
    this.getMyActivities(e.active, e.direction)
  }

  clearSearch() {
    if (this.searchKey || this.fromDate || this.toDate) {
      this.searchKey = '';
      this.fromDate = '';
      this.toDate = '';
      this.getMyActivities();
    }
  }

  pageChanged(e: any) {
    this.getMyActivities();
  }

  viewActivity(row:any){
   this.dialog.open(ConfirmDialogComponent,{data:{type:GlobalConstants.ACTIVITY,data:row}})
  }

  ngOnDestroy(): void {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe());
    }
  }
  
}
