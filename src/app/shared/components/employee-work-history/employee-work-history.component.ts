import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonService } from '../../../services/common.service';
import { ApiService } from '../../../services/api.service';
import { GlobalConstants } from '../../global-constants';
import { MatTableDataSource } from '@angular/material/table';
import { Subscription, debounceTime, fromEvent, map } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { SnackbarService } from '../../../services/snackbar.service';

@Component({
  selector: 'app-employee-work-history',
  templateUrl: './employee-work-history.component.html',
  styleUrl: './employee-work-history.component.scss'
})
export class EmployeeWorkHistoryComponent {

  GlobalConstants = GlobalConstants
  // employees = EMPLOYEES;
  subscriptions: Subscription[];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = ['srno', 'workingEmployeeName', 'projectName', 'clientName','leadBy','managedBy','action'];
  dataLength!: number;
  searchKey: string = '';
  @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;
  searchBox$!: any;
  userProfile:any;

  constructor(private router: Router, private apiService: ApiService,private snackbar: SnackbarService,
     private commonService:CommonService) {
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

  addEmployee() {
    this.router.navigate(['/portal/hr/employees/add'])
  }

  getAllEmployees(sortBy: string = '', sortDir: string = ''): void {
    const pagination = {
      pageNumber: this.paginator?.pageIndex,
      pageSize: this.paginator?.pageSize,
      sortBy: sortBy,
      sortDir: sortDir,
      // searchQuery: this.searchKey
    }
    this.subscriptions.push(
      this.apiService.getAllProjectEmployees(pagination).subscribe(
        (response: any) => {
          if(response.statusCode == 200){
            this.dataLength = response.data.totalElements;
            this.dataSource = new MatTableDataSource(response.data.content);
          }
        },
        (error:any)=>{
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
 
  viewEmployee(employee:any):void{
    // this.commonService.setEmployee(employee)
    // if(this.userProfile.role.id == 2){
    //   this.router.navigate(['/portal/org-admin/employees/view'],{queryParams:{emp:employee.empId}})
    // }
    // if(this.userProfile.role.id == 3){
    //   this.router.navigate(['/portal/hr/employees/view'],{queryParams:{emp:employee.empId}})
    // }
  }

  // workHistory(emp:any):void{
  //   this.matDialog.open(ListDialogComponent,{
  //     maxWidth: '98vw',
  //     maxHeight: '98vh',
  //     width:'100%',height:'100%', data:{type:GlobalConstants.WORK_HISTORY,emp:emp}})
  // }

  ngOnDestroy(){
    if(this.subscriptions.length){
      this.subscriptions.forEach(s=>s.unsubscribe())
    }
  }
}
