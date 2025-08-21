import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { GlobalConstants } from '../../global-constants';
import { Subscription } from 'rxjs';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { SnackbarService } from '../../../services/snackbar.service';
import { ApiService } from '../../../services/api.service';
import { CommonService } from '../../../services/common.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { DatePipe } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.scss', '../../../shared/styles/common.scss']
})
export class AddEmployeeComponent implements OnInit {
  employeeForm: FormGroup;
  GlobalConstants = GlobalConstants;
  isFormInvalid: boolean = false;
  subscriptions: Subscription[];
  userProfile: any;
  view: boolean = false;
  edit: boolean = true;
  routeParams: any;
  isHR: boolean = false;
  employeeActivities:any[]=[];
  datePipe = new DatePipe('en-US');
  resign: boolean = false;
  source: string[] = ['IN_HOUSE', 'VENDOR_END'];
  paginator: any;
  searchKey: any;
  dataLength: any;
  dataSource: any;
  vendor: any[] = [];
  showVendorField: boolean = false;




  constructor(private fb: FormBuilder, private router: Router, private activatedRoute: ActivatedRoute, private apiService: ApiService,
    private loader: NgxUiLoaderService, private snackbar: SnackbarService, private commonService: CommonService, private dialog: MatDialog) {
    this.routeParams = activatedRoute.snapshot.params
    this.userProfile = this.commonService.getUserProfile()
    this.isHR = this.userProfile.role.id == 3 ? true : false;

    this.employeeForm = this.fb.group({
      name: ['', [Validators.required]],
      employeeCode: ['', [Validators.required]],
      empSalary: ['', [Validators.required]],
      experience: ['', [Validators.required]],
      coreSkill: ['', [Validators.required]],
      skillsSet: ['', [Validators.required]],
      isActive: [true],
      profileUrl:[''],
      isWorking:[false],
      joiningDate:['', [Validators.required]],
      relievingDate:[''],
      isResign:[false],
      source: ['', Validators.required],
      vendor: [''],
    })

    this.subscriptions = [];

  }

  ngOnInit(): void {
    if (this.routeParams.param == 'view') {
      this.view = true;
      this.edit = false;
      this.getEmployeeDetails()
    }
    this.getAllVendors();
    this.handleSourceChange();

  }


  handleSourceChange(): void {
    this.subscriptions.push(
      this.employeeForm.get('source')?.valueChanges.subscribe((value) => {
        if (value === 'IN_HOUSE') {
          this.showVendorField = false;
          this.employeeForm.get('vendor')?.setValue('');
          this.employeeForm.get('vendor')?.disable();
        } else if (value === 'VENDOR_END') {
          this.showVendorField = true;
          this.employeeForm.get('vendor')?.enable();
        }
      })!
    );
  }




  editForm(): void {
    this.edit = !this.edit
    if (!this.edit) {
      this.employeeForm.disable()
    } else {
      this.employeeForm.enable()
    }
  }
  getEmployeeDetails(): void {
    this.employeeForm.addControl('empId', this.fb.control(''));
    this.edit = false;
    this.subscriptions.push(
        this.commonService.getEmployee.subscribe(
            employee => {
                if (!employee) {
                    this.navigateToEmployeeList();
                } else {
                    // First ensure vendors are loaded
                    this.getAllVendors(() => {
                        // Then patch the employee data
                        this.patchEmployeeForm(employee);
                        this.getEmployeeAllActivities(employee.employeeCode);
                        if (this.isHR) {
                            this.employeeForm.disable();
                        }
                    });
                }
            }, 
            (err) => {
                this.navigateToEmployeeList();
            }
        )
    );
}

private navigateToEmployeeList(): void {
    if (this.userProfile.role.id == 2) {
        this.router.navigate(['/portal/org-admin/employees']);
    } else if (this.userProfile.role.id == 3) {
        this.router.navigate(['/portal/hr/employees']);
    }
}

private patchEmployeeForm(employee: any): void {
  // First patch all values except vendor
  this.employeeForm.patchValue({
      ...employee,
      source: employee.source || 'IN_HOUSE', // Ensure source has a value
      vendor: '' // We'll set this separately
  });

  // Handle source and vendor visibility
  if (employee.source) {
      this.employeeForm.get('source')?.setValue(employee.source || 'IN_HOUSE');
      if (employee.source === 'VENDOR_END' && employee.vendorId) {
          this.showVendorField = true;
          
          // Find the vendor in our list and set the value
          const selectedVendor = this.vendor.find(v => v.id === employee.vendorId);
          if (selectedVendor) {
              this.employeeForm.get('vendor')?.setValue(selectedVendor.id);
          }
      }
  }
}







  getEmployeeAllActivities(code:any){
    this.subscriptions.push(
      this.apiService.getEmployeeAllActivities(code).subscribe(
        res=>{
          if(res.statusCode == 200){
            this.employeeActivities = res.data;
          }
        }
      )
    )
  }
  addemployee(e: any) {
    e.preventDefault();
    if (this.employeeForm.invalid) {
      this.isFormInvalid = true;
    } else {
      this.loader.start();
      this.employeeForm.patchValue({
        joiningDate:this.datePipe.transform(this.employeeForm.value['joiningDate'], 'dd-MM-yyyy')
      })
      this.subscriptions.push(
        this.apiService.createEmployee(this.employeeForm.value).subscribe(
          (response: any) => {
            if (response.statusCode == 200) {
            this.employeeForm.reset()
            } 
            this.loader.stop();
            this.snackbar.openSnackBar(response.message);
          },
          (error: any) => {
            this.loader.stop();
            this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
          },
          ()=>{
            this.goBack();
          }
        )
      )
    }
  }

  updateEmployee(): void {
    if (this.employeeForm.invalid) {
      this.isFormInvalid = true;
    } else {
      const confirm = this.dialog.open(ConfirmDialogComponent,
        { data: { type: GlobalConstants.UPDATE, updateType: GlobalConstants.EMPLOYEE } }
      )
      confirm.afterClosed().subscribe(
        confirm => {
          if (confirm.confirm) {
            this.loader.start();
            const employeeValues: any = this.employeeForm.value;
            employeeValues.joiningDate = this.datePipe.transform(this.employeeForm.value['joiningDate'], 'dd-MM-yyyy')
            if(employeeValues.isResign)
            {
            employeeValues.relievingDate = this.datePipe.transform(this.employeeForm.value['relievingDate'], 'dd-MM-yyyy')
            }
          
          
          
            this.apiService.updateEmployee(employeeValues).subscribe(
              (response: any) => {
                if (response.statusCode == 200) {
                  this.loader.stop();
                  this.snackbar.openSnackBar(response.message);
                }
              },
              (error: any) => {
                this.loader.stop();
                
              },
              () => {
            this.goBack()
               }
            )
          }
        }
      )
    }
  }

 
  goBack() {
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/employees'])
    }
    if (this.userProfile.role.id == 3) {
      this.router.navigate(['/portal/hr/employees'])
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/employees'])
    }
  }
  toggleResign(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    this.resign = checkbox.checked;
    this.employeeForm.get('isResign')?.patchValue(checkbox.checked);

    if (!this.resign) {
      this.employeeForm.get('relievingDate')?.patchValue('');
    }
  }

 
  ngOnDestroy() {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe());
    }

  }

  
  getAllVendors(callback?: () => void, sortBy: string = 'name', sortDir: string = 'asc'): void {
    this.subscriptions.push(
        this.apiService.getAllVendors(this.paginator).subscribe(
            (response: any) => {
                if (response.statusCode === 200) {
                    this.dataLength = response.data.totalElements;
                    this.dataSource = new MatTableDataSource(response.data.content);
                    
                    this.vendor = response.data.content.map((vendor: any) => ({
                        id: vendor.vid,
                        name: vendor.name,
                    }));
                }
                if (callback) callback();
            },
            (error: any) => {
                console.error('Error fetching vendor list:', error);
                if (callback) callback();
            }
        )
    );
}

getVendorName(vendorId: string): string {
  if (!vendorId) return '-';
  const vendor = this.vendor.find(v => v.id === vendorId);
  return vendor ? vendor.name : '-';
}


formatSourceForDisplay(sourceValue: string): string {
  // Default to IN_HOUSE if empty/null
  const value = sourceValue || 'IN_HOUSE';
  // Format as "In House" or "Vendor End"
  return value;
}



}
