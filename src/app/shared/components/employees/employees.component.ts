import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import * as XLSX from 'xlsx';
import { ApiService } from '../../../services/api.service';
import { Subscription, fromEvent } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { GlobalConstants } from '../../global-constants';
import { SnackbarService } from '../../../services/snackbar.service';
import { CommonService } from '../../../services/common.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { ListDialogComponent } from '../../list-dialog/list-dialog.component';
import { Response } from '../../../models/response';
import { ReportsComponent } from '../reports/reports.component';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.scss'
})
export class EmployeesComponent implements OnInit {
  GlobalConstants = GlobalConstants
  subscriptions: Subscription[];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = ['srno', 'employeeCode', 'name', 'experience', 'skillsSet', 'isActive', 'workingStatus', 'source','vendorName','profileUrl', 'action'];
  dataLength!: number;
  searchKey: string = '';

  // isNotActive: boolean = false;
  // isNotWorking: boolean = false;


  @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;
  searchBox$!: any;
  userProfile: any;
  vendor: any[] = [];
  filters:any={
    name:'',
    vendorName:'',

    employeeCode: '',
    minSalary: '',
    maxSalary: '',
    minExperience: '',
    maxExperience: '',
    skillSet:'',
    coreSkill:'',
    joiningDate: '',
    relievingDate:'',
    resignationDate:'',
    workingStatus: '',
    isWorking:'',
    isActive: '',
    isResign: '',
    isNotActive: false,
    isNotWorking: false
  };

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

  addEmployee() {
    this.router.navigate(['/portal/hr/employees/add'])
  }

  getAllEmployees(sortBy: string = '', sortDir: string = ''): void {
    const pagination = {
      pageNumber: this.paginator?.pageIndex,
      pageSize: this.paginator?.pageSize,
      sortBy: sortBy,
      sortDir: sortDir,
      searchQuery: this.searchKey
    };
  
    this.subscriptions.push(
    this.apiService.getAllEmployeesByFilter(pagination).subscribe(
      (response: any) => {
        if (response?.statusCode === 200 && response.data) {
          this.dataLength = response.data.totalElements || 0;

          // Format the response data
          const formattedData = response.data.content
          // ?.map((employee: any) => ({
          //   ...employee,
          //   vendorName: this.vendor.find(v => v.id === employee.vendorId)?.name || 'Unknown Vendor',
          //   source: employee.source || 'Unknown Source'
          // })) || [];

          this.dataSource = new MatTableDataSource(formattedData);
        } else {
          this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG);
        }
      },
      (error: any) => {
        console.error('Error fetching employees:', error);
        this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG);
      }
    )
  );
}






getAllEmployeesByFilter(sortBy: string = '', sortDir: string = '', filters?: any): void {
  let pagination: any = {
    pageNumber: this.paginator?.pageIndex ?? 0,
    pageSize: this.paginator?.pageSize ?? 10,
    sortBy: sortBy || 'name',
    sortDir: sortDir || 'asc',
    searchQuery: this.searchKey || ''
  };

 
  // Only manipulate isActive and isWorking if Not checkboxes are selected
  if (filters?.isNotActive === true) {
    filters.isActive = false;
  } else if (filters?.isNotActive === false && filters.isActive === '') {
    delete filters.isActive;
  }

  if (filters?.isNotWorking === true) {
    filters.isWorking = false;
  } else if (filters?.isNotWorking === false && filters.isWorking === '') {
    delete filters.isWorking;
  }

  // Remove isNotActive and isNotWorking from final payload
  const { isNotActive, isNotWorking, ...cleanFilters } = filters ?? {};

  // Clean up: remove empty or falsey values
  Object.keys(cleanFilters).forEach(key => {
    const val = cleanFilters[key];
  
    // Only remove if value is '', null or undefined (but keep booleans like false)
    if (val === '' || val === null || val === undefined) {
      delete cleanFilters[key];
    }
  
    // Format date fields if needed
    if (val instanceof Date) {
      const localDate = new Date(val.getTime() - val.getTimezoneOffset() * 60000);
      cleanFilters[key] = localDate.toISOString().split('T')[0];
    }
  });

  pagination = { ...pagination, ...cleanFilters };
  console.log("Final API Parameters:", pagination);

  this.subscriptions.push(
    this.apiService.getAllEmployees(pagination).subscribe(
      (response: any) => {
        if (response.statusCode === 200) {
          this.dataLength = response.data.totalElements;
          this.dataSource = new MatTableDataSource(response.data.content);
        }
      },
      (error: any) => {
        console.error("API Error:", error);
      }
    )
  );
}

onNotStatusChange(status: string): void {
  if (status === 'active') {
    if (this.filters.isNotActive) {
      this.filters.isActive = false;
    } else {
      this.filters.isActive = '';
    }
  } else if (status === 'working') {
    if (this.filters.isNotWorking) {
      this.filters.isWorking = false;
    } else {
      this.filters.isWorking = '';
    }
  }

  this.submitFilters();
}

submitFilters() {
  console.log("Filter Submit Called");

  // Clone to avoid modifying original object directly
  const appliedFilters = { ...this.filters };

  // Logic to handle "Not Active"
  if (appliedFilters.isNotActive) {
    appliedFilters.isActive = false;
  } else if (!appliedFilters.isActive) {
    delete appliedFilters.isActive;
  }

  // Logic to handle "Not Working"
  if (appliedFilters.isNotWorking) {
    appliedFilters.isWorking = false;
  } else if (!appliedFilters.isWorking) {
    delete appliedFilters.isWorking;
  }

  // Remove not filters before sending
  delete appliedFilters.isNotActive;
  delete appliedFilters.isNotWorking;

  // Remove empty strings or undefined/null values
  Object.keys(appliedFilters).forEach(key => {
    const val = appliedFilters[key];
    if (val === '' || val === undefined || val === null) {
      delete appliedFilters[key];
    }
  });

  this.getAllEmployeesByFilter('', '', appliedFilters);
}



  

  onFileChange(event: any) {
    const file = event.target.files[0];
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      const binaryString = e.target.result;
      const workbook = XLSX.read(binaryString, { type: 'binary' });
      const firstSheet = workbook.SheetNames[0];
      const excelData = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet]);
   
    };
    reader.readAsBinaryString(file);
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

  viewEmployee(employee: any): void {
    this.commonService.setEmployee(employee)
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/employees/view'])
    }
    if (this.userProfile.role.id == 3) {
      this.router.navigate(['/portal/hr/employees/view'])
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/employees/view'])
    }
  }

  deleteEmployee(emp: any): void {
    const deleteEmp = this.matDialog.open(ConfirmDialogComponent, { data: { type: `${GlobalConstants.DELETE} ${GlobalConstants.EMPLOYEE}`, data: emp } })
    deleteEmp.afterClosed().subscribe(
      (deleteEm: any) => {
        if (deleteEm.confirm) {
          this.apiService.deleteEmployee(emp.empId).subscribe(
            (d: any) => {
              if (d.statusCode == 200) {
                this.snackbar.openSnackBar(d.message)
                this.getAllEmployees()
              } else {
                this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
              }
            },
            (error: any) => {
              // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
            }
          )
        }
      }
    )
  }

  workHistory(emp: any): void {
    this.matDialog.open(ListDialogComponent, {
      maxWidth: '98vw',
      maxHeight: '98vh',
      width: '100%', height: '100%', data: { type: GlobalConstants.WORK_HISTORY, emp: emp }
    })
  }
  openProfileUrl(url: string) {
    window.open(url, '_blank')
  }
  fileUploadOptions(e: any) {
    this.matDialog.open(ConfirmDialogComponent, { data: { type: GlobalConstants.EMP_FILE } })
  }

  activeChanged(e:any,data:any){
    e.source.checked = !e.source.checked;
    const takeResp = (resp: Response) => {
      if (resp.statusCode == 200) {
        e.source.checked = !e.source.checked;
        this.snackbar.openSnackBar(resp.message)
        data.isActive = !data.isActive
      }
    }
    if (data.isActive) {
      const confirm = this.matDialog.open(ConfirmDialogComponent, { data: { type: GlobalConstants.DISABLE_USER, descTxt: GlobalConstants.WANT_TO_DISABLE_EMPLOYEE, user: data } })
      confirm.afterClosed().subscribe(
        confirm => {
          if (confirm.confirm) {
            this.subscriptions.push(
              this.apiService.disableEmployee(data).subscribe(
                (response: any) => {
                  takeResp(response);
                },
                (error) => {
                  this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
                }
              )
            )
          }
        }
      )
    } else {
      const confirm = this.matDialog.open(ConfirmDialogComponent, { data: { type: GlobalConstants.DISABLE_USER, descTxt: GlobalConstants.WANT_TO_ENABLE_EMPLOYEE, user: data } })
      confirm.afterClosed().subscribe(
        confirm => {
          if (confirm.confirm) {
            this.subscriptions.push(
              this.apiService.enableEmployee(data).subscribe(
                (response: any) => {
                  takeResp(response);
                },
                (error) => {
                  this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
                }
              )
            )
          }
        }
      )
  
    }
  }
  
  generateReport(emp:any){
    this.matDialog.open(ReportsComponent,{
      maxWidth: '100vw',
      maxHeight: '100vh',
      height: '100%',
      width: '100%',
      data:{emp:emp,type:'emp'}})
  }
  
  filtered(e:any){
    e.stopPropagation();
  }
  
  ngOnDestroy() {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe())
    }
  }

  

  


}
