import { ChangeDetectorRef, Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ApiService } from '../../services/api.service';
import { GlobalConstants } from '../global-constants';
import { Subscription, /*fromEvent*/ } from 'rxjs';
// import { MatPaginator } from '@angular/material/paginator';
// import { MatSort } from '@angular/material/sort';
// import { MatTableDataSource } from '@angular/material/table';
// import { debounceTime, map } from 'rxjs/operators';
import { Response } from '../../models/response';
import { SnackbarService } from '../../services/snackbar.service';
// import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-list-dialog',
  templateUrl: './list-dialog.component.html',
  styleUrl: './list-dialog.component.scss'
})
export class ListDialogComponent {
  GlobalConstants = GlobalConstants
  // employees = EMPLOYEES;
  subscriptions: Subscription[] = [];
  // @ViewChild(MatPaginator) paginator!: MatPaginator;
  // @ViewChild(MatSort) sort!: MatSort;
  // @ViewChild('endDate') endDate!:ElementRef;
  // dataSource!: MatTableDataSource<any>;
  // displayedColumns: string[] = ['srno', 'clientName', 'projectName', 'leadBy', 'managedBy'];
  // dataLength!: number;
  // searchKey: string = '';
  // @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;
  // searchBox$!: any;
  userProfile: any;
  // fromDate: any='';
  // toDate: any='';
  // private datePipe = new DatePipe('en-US');
  employeeProjects:any[]=[];

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<ListDialogComponent>, 
  private apiService: ApiService, private snackbar:SnackbarService, private changeDetectorRef:ChangeDetectorRef) {
  }

  ngAfterViewInit() {
    this.getEmployeeProjectsDetails();
    // this.searchBox$ = fromEvent(this.searchBox.nativeElement, 'input').pipe(
    //   map((event: any) => event.target.value),
    //   debounceTime(GlobalConstants.SEARCH_TIME)
    // );
    // this.subscriptions.push(
    //   this.searchBox$.subscribe(
    //     (value: any) => this.getEmployeeProjectsDetails(),
    //     (err: any) => console.error(err),
    //   )
    // )
  }

  getEmployeeProjectsDetails(sortby: string = '', sortDir: string = '') {
    // const data = { 
    //   pageNumber: this.paginator.pageIndex, 
    //   pageSize: this.paginator.pageSize, 
    //   sortby: sortby, sortDir: sortDir, 
    //   searchQuery: this.searchKey,
    //   fromDate:this.fromDate,
    //   toDate:this.toDate
    //   }
    this.subscriptions.push(
      
    this.apiService.getEmployeeProjectDetails(this.data.emp).subscribe(
      (response: Response) => {
        // this.dataLength = response.data.totalElements;
        // this.dataSource = new MatTableDataSource(response.data.content);
        if(response.statusCode == 200){
          this.employeeProjects = response.data;
          this.changeDetectorRef.detectChanges();
          
        }
      }
    )
    )
  }

  //  getRandomColor() {
  //   var r = Math.floor(Math.random() * 256);
  //   var g = Math.floor(Math.random() * 256);
  //   var b = Math.floor(Math.random() * 256);
  //   // Calculate the average of the RGB components to get a shade of gray
  //   var average = (r + g + b) / 3.7;
  //   // Convert the average to a hexadecimal value
  //   var hex = Math.floor(average).toString(16);
  //   // Ensure the hexadecimal value has two digits
  //   if (hex.length < 2) {
  //       hex = "0" + hex;
  //   }
  //   // Construct the hexadecimal color string
  //   var color = "#" + hex + hex + hex;
  //   return color;
  // }

  // pageChanged(e: any) {
  //   this.getEmployeeProjectsDetails();
  // }

  // sortData(e: any) {
  //   this.getEmployeeProjectsDetails(e.active, e.direction)
  // }

  // clearSearch() {
  //   this.searchKey = '';
  //   this.getEmployeeProjectsDetails()
  // }

  // dateSelected(d:number,e:any){
  //   if(d==1){
  //     this.fromDate = this.datePipe.transform(e.target.value,'yyyy-MM-dd')
  //   } else {
  //     this.toDate = this.datePipe.transform(e.target.value,'yyyy-MM-dd')
  //   }
  // }

  // searchByDates():void{
  //   if(this.fromDate){
  //     if(!this.toDate){
  //       const today = new Date();
  //       this.endDate.nativeElement.value =  this.datePipe.transform(today,'dd/MM/yyyy');
  //       this.toDate = this.datePipe.transform(today,'yyyy-MM-dd')
  //     }
  //     this.getEmployeeProjectsDetails();
  //   } else {
  //     this.snackbar.openSnackBar(GlobalConstants.PLEASE_SELECT_DATES)
  //   }
  // }

  ngOnDestroy(): void {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe())
    }
  }

}
