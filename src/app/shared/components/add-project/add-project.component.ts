import { Component } from '@angular/core';
import { GlobalConstants } from '../../global-constants';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { CommonService } from '../../../services/common.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { SnackbarService } from '../../../services/snackbar.service';

import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { Response } from '../../../models/response';

@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.component.html',
  styleUrls: ['./add-project.component.scss', '../../../shared/styles/common.scss']
})
export class AddProjectComponent {

  projectTypes: string[] = [GlobalConstants.FIXED_BUDGET_PROJECT, GlobalConstants.CONTRACT_PROJECT];
  teamMembers: any[] = [];
  workingStatus: string[] = [GlobalConstants.STATUS_WORKING, GlobalConstants.STATUS_STOPPED]
  projectStatus: string[] = [GlobalConstants.ACTIVE, GlobalConstants.INACTIVE]
  projectForm: FormGroup;
  employees: any[] = [];
  activeClients:any[]=[];
  routeParams: any;
  projDetails: any;
  view: boolean = false;
  subscriptions: Subscription[] = [];
  GlobalConstants = GlobalConstants;
  isFormInvalid: boolean = false;
  private datePipe = new DatePipe('en-US');
  edit: boolean = false;
  userProfile: any;

  employeesList: any[] = [];

  constructor(private fb: FormBuilder, private activatedRoute: ActivatedRoute, private apiService: ApiService,
    private loader: NgxUiLoaderService, private snackbar: SnackbarService, private commonService: CommonService, private router: Router, private dialog: MatDialog) {
    this.routeParams = activatedRoute.snapshot.params
    this.projectForm = this.fb.group({
      id: [],
      type: ['', [Validators.required]],
      projectName: ['', [Validators.required]],
      leadBy: ['', [Validators.required]],
      managedBy: ['', [Validators.required]],
      clientId: ['', [Validators.required]],   // Ensure this field exists

      clientName: [''], // No need for validation here
      description: [''],
      isActive: [true],
      totalEffort: [0],
      projectEmployeeDetails: this.fb.array([this.employee]),
      projectStatus: [GlobalConstants.ACTIVE]
    })
   
    this.userProfile = this.commonService.getUserProfile()
  }

  ngOnInit(): void {
    if (this.routeParams.param == 'view') {
      this.view = true;
      this.subscriptions.push(
        this.commonService.getProj.subscribe(
          proj => {
            if (!proj) {
              this.router.navigate(['/portal/sales/projects']);
            } else {
              proj.projectEmployeeDetails.forEach((e: any) => {
                e.startDate = this.datePipe.transform(e.startDate, 'yyyy-MM-dd');
                if (e.endDate) {
                  e.endDate = this.datePipe.transform(e.endDate, 'yyyy-MM-dd');
                }
              })
              for (let i = 1; i < proj.projectEmployeeDetails.length; i++) {
                this.addEmployee();
              }
              this.employeesList = proj.projectEmployeeDetails
              this.setProjectType(proj.type)
              {
                const {id,name} = proj.leadBy
                proj.leadBy = JSON.stringify({id,name}) 
              }
              {
                const {id,name} = proj.managedBy
                proj.managedBy = JSON.stringify({id,name}) 
              }
              this.projectForm.patchValue(proj)
            }
            this.projectForm.disable();
          }
        )
      )
    } else {
      this.edit = true;
    }

    this.getAllActiveClients();
    this.getAllActiveEmployees();
    this.getAllSalesMembers();
  }

  get f(): any {
    return this.projectForm.controls
  }

  editForm(): void {
    this.edit = !this.edit
    if (!this.edit) {
      this.projectForm.disable()
    } else {
      this.projectForm.enable();
      
    }
  }

  getAllActiveClients() {
    this.subscriptions.push(
      this.apiService.getAllActiveClients().subscribe(
        (response: any) => {
          if (response.statusCode == 200) {
            this.activeClients = response.data.content.map((client: any) => ({
              id: client.cid, // Map `cid` to `id`
              name: client.name
            }));
          }
        },
        (err) => {
          // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG);
        }
      )
    );
  }

  getAllActiveEmployees(): void {
    this.subscriptions.push(
      this.apiService.getAllActiveEmployees().subscribe(
        (response: any) => {
          if (response.statusCode == 200) {
            this.employees = response.data;
          }
        },
        (error: any) => {
          // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
        }
      )
    )
  }

  getAllSalesMembers(): void {
    this.subscriptions.push(
      this.apiService.getAllActiveSalesMembers().subscribe(
        (response: any) => {
          if (response.statusCode) {
            this.teamMembers = response.data
            .map((item:any)=>{
              const {id,name} = item;
              return {id,name}
            })
            .sort(function(a:any,b:any){ if(a.name>b.name){return 1} else if(a.name<b.name){return -1} else {return 0} });
          }
        },
        (error: any) => {
          // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
        }
      )
    )
  }

  dateChanged(event: any) {
  }
  toStringOb(ob:any){
    return JSON.stringify(ob)
  }




  onClientSelect(event: any) {
    const selectedClientId = event.target.value;
    console.log("Selected Client ID:", selectedClientId); //  Debugging log
    
    const selectedClient = this.activeClients.find(client => client.id == selectedClientId);
    console.log("Selected Client Object:", selectedClient); //  Debugging log
  
    if (selectedClient) {
      this.projectForm.patchValue({
        clientId: selectedClient.id,  //  Ensure clientId is always set
      });
    } else {
      console.error("No matching client found!");
    }
  }
  
  addProject(e: any) {
    e.preventDefault();
    if (this.projectForm.invalid) {
      this.isFormInvalid = true;
      this.snackbar.openSnackBar("Please fill all required fields.");
      return;
    } 
  
    // Check if clientId is valid
    if (!this.projectForm.get('clientId')?.value) {
      this.snackbar.openSnackBar("Client is required!");
      return;
    }
  
    this.loader.start();
    this.projectForm.value.leadBy = JSON.parse(this.projectForm.value.leadBy)
      this.projectForm.value.managedBy = JSON.parse(this.projectForm.value.managedBy)
  
    this.subscriptions.push(
      this.apiService.createNewProject(this.projectForm.value).subscribe(
        (response: any) => {
          if (response.statusCode == 200) {
            this.goBack();
          }
          this.loader.stop();
          this.snackbar.openSnackBar(response.message);
        },
        (error) => {
          this.loader.stop();
          if (error.status === 400) {
            this.snackbar.openSnackBar("Project already exists!");
          } else if (error.error.message) {
            this.snackbar.openSnackBar(error.error.message);
          } else {
            this.snackbar.openSnackBar("Something went wrong.");
          }
        },
        ()=>{
                this.goBack();
        }
      )
    );
  }
  updateProject(e: any): void {
    e.preventDefault();
    if (this.projectForm.invalid) {
      this.isFormInvalid = true;
      this.snackbar.openSnackBar(GlobalConstants.FILL_ALL_REQ_FIELDS);
    } else {
      const confirm = this.dialog.open(ConfirmDialogComponent, {
        data: { type: GlobalConstants.UPDATE, updateType: GlobalConstants.PROJECT },
      });
  
      confirm.afterClosed().subscribe((confirm) => {
        if (confirm.confirm) {
          this.loader.start();
  
          // Get selected client ID and find corresponding client object
          const selectedClientId = this.projectForm.value.clientName;
          const selectedClient = this.activeClients.find(client => client.id === selectedClientId);
  
          // Ensure client details are properly structured
          this.projectForm.patchValue({
            clientName: selectedClient ? { id: selectedClient.id, name: selectedClient.name } : null,
            leadBy: JSON.parse(this.projectForm.value.leadBy),
            managedBy: JSON.parse(this.projectForm.value.managedBy),
          });
  
          this.subscriptions.push(
            this.apiService.updateProject(this.projectForm.value).subscribe(
              (response: any) => {
                if (response.statusCode == 200) {
                  this.loader.stop();
                }
                this.snackbar.openSnackBar(response.message);
              },
              (error: any) => {
                this.loader.stop();
                this.snackbar.openSnackBar(error.error.message || GlobalConstants.SOMETHING_WENT_WRONG);
              },
              () => {
                this.isFormInvalid = false;
                this.goBack();
              }
            )
          );
        }
      });
    }
  }

  get employee() {
    const group: FormGroup = this.fb.group({
      id: [''],
      selectedEmployeeName: ['', [Validators.required]],
      selectedEmployeeCode: ['', [Validators.required]],
      workingEmployeeName: ['', [Validators.required]],
      workingEmployeeCode: ['', [Validators.required]],
      employeeSalary: [0, [Validators.required]],
      sittingCharges: [0],
      otherExpenses: [0],
      // outSourceCost: [0, this.projectForm?.get('type')?.value == (this.projectTypes[1] || '') ? [Validators.required, nonZeroValidator] : null], /**,[Validators.required, nonZeroValidator] */
      // isTaxApplicable: [false],
      // taxPercentage: [''],
      // profitAmount: [''],
      startDate: ['', [Validators.required]],
      workStatus: [GlobalConstants.STATUS_WORKING, [Validators.required]],
      endDate: [''],
      // projectEmployeeCost:[0]
    })
    if (this.projectForm?.get('type')?.value == (this.projectTypes[0])) {
      group.addControl('month', this.fb.control(0, [Validators.required]))
      group.addControl('projectEmployeeCost', this.fb.control(0))
    } else {
      group.addControl('outSourceCost', this.fb.control('0', [Validators.required, nonZeroValidator]))
      group.addControl('isTaxApplicable', this.fb.control(false))
      group.addControl('taxPercentage', this.fb.control('0'))
      group.addControl('profitAmount', this.fb.control('0'))
    }
    return group;
  }






  get allEmployees(): FormArray {
    return this.projectForm?.get('projectEmployeeDetails') as FormArray;
  }

  addEmployee() {
    this.allEmployees.push(this.employee);
    setTimeout(() => { document.getElementById(`e-${this.allEmployees.length - 1}`)?.scrollIntoView(); }, 1)
  }
  removeEmployee(i: number): void {
    this.allEmployees.removeAt(i)
  }
  employeeSelected(e: any, i: number): void {
    let emp = this.employees.find(em => em?.employeeCode === e?.target?.value);
    this.allEmployees.at(i).patchValue({ selectedEmployeeName: emp.name })
  }
  workingEmployeeSelected(e: any, i: number): void {
    this.setEmployeeData(e?.target?.value, i);
  }
  setEmployeeData(e: any, i: number): void {
    let emp = this.employees.find((em: any) => em?.employeeCode === e);
    this.allEmployees.at(i).patchValue({ workingEmployeeName: emp.name, employeeSalary: emp.empSalary });
    this.calculate(i);
  }

  calculate(i: number): void {
    let calcObj = this.allEmployees.at(i).value;
    let profit: number = 0;
    let projectEmployeeCost = calcObj.employeeSalary + calcObj.sittingCharges + calcObj.otherExpenses
    if (this.f.type.value == this.projectTypes[0]) {
      let totalEmpCost = projectEmployeeCost * calcObj.month
      this.allEmployees.at(i).patchValue({ projectEmployeeCost: totalEmpCost })
      let totalEfforts = 0;
      this.allEmployees.value.forEach((e: any) => {
        totalEfforts += e.projectEmployeeCost
      })
      this.f.totalEffort.patchValue(totalEfforts)// = totalEfforts;
    } else {
      if (calcObj.isTaxApplicable) {
        let afterTaxDeduction = calcObj.outSourceCost - (calcObj.outSourceCost * (calcObj.taxPercentage / 100));
        profit = afterTaxDeduction - projectEmployeeCost;
      } else {
        profit = calcObj.outSourceCost - projectEmployeeCost;
      }
      this.allEmployees.at(i).patchValue({ profitAmount: profit });
    }
  }

  cancel(e: any): void {
    // e.preventDefault();
    // this.projectForm.reset();
    // this.isFormInvalid = false;
    // this.router.navigate(['/portal/sales/projects'])
    this.goBack()
  }

  
  taxApplicable(e: any, i: number): void {
    this.setTaxValidator(e.target.checked, i)
  }
  setTaxValidator(flag: boolean, i: number): void {
    if (flag) {
      this.allEmployees?.at(i)?.get('taxPercentage')?.setValidators([Validators.required, nonZeroValidator])
      this.allEmployees?.at(i)?.get('taxPercentage')?.updateValueAndValidity();
    } else {
      this.allEmployees?.at(i)?.get('taxPercentage')?.removeValidators([Validators.required, nonZeroValidator]);
      this.allEmployees?.at(i)?.get('taxPercentage')?.reset();
      this.allEmployees?.at(i)?.get('taxPercentage')?.updateValueAndValidity();
    }
  }



  recentlyStoppedEmployees: Set<number> = new Set();


  workStatusChanged(e: any, i: number): void {
    let status = e.target.value;
    
    // Track employees changed to STOPPED
    if (status === GlobalConstants.STATUS_STOPPED) {
        this.recentlyStoppedEmployees.add(i);
    } else {
        this.recentlyStoppedEmployees.delete(i);
    }

    if (status == GlobalConstants.STATUS_STOPPED && this.view) {
        this.allEmployees?.at(i)?.get('endDate')?.setValidators([Validators.required]);
        this.allEmployees?.at(i)?.get('endDate')?.updateValueAndValidity();
    } else {
        this.allEmployees?.at(i)?.get('endDate')?.removeValidators([Validators.required]);
        this.allEmployees?.at(i)?.get('endDate')?.updateValueAndValidity();
    }
}
  projectTypeChanged(e: any): void {
    this.setProjectType(e.target.value);
  }




  setProjectType(value: string): void {
    const pForm = this.projectForm
    if (value == this.projectTypes[0]) {
      pForm.addControl('clientBudget', this.fb.control('', Validators.required));
      pForm.addControl('startDate', this.fb.control('', Validators.required));
      pForm.addControl('expectedEndDate', this.fb.control('', Validators.required));
      pForm.addControl('expectedProfitPercentage', this.fb.control(0));
      pForm.addControl('expectedProfitAmount', this.fb.control(''));
    }
    if (value == this.projectTypes[1]) {
      pForm.removeControl('clientBudget')
      pForm.removeControl('startDate')
      pForm.removeControl('expectedEndDate')
      pForm.removeControl('expectedProfitPercentage')
      pForm.removeControl('expectedProfitAmount')
    }
    for (let i = 0; i < this.allEmployees.length; i++) {
      const control: any = this.allEmployees.at(i);
      if (value == this.projectTypes[0]) {
        control?.removeControl('outSourceCost')
        control?.removeControl('isTaxApplicable')
        control?.removeControl('taxPercentage')
        control?.removeControl('profitAmount')
        control?.addControl('month', this.fb.control(0, [Validators.required]))
        control?.addControl('projectEmployeeCost', this.fb.control(0))
      }
      if (value == this.projectTypes[1]) {
        control?.addControl('outSourceCost', this.fb.control('0', [Validators.required, nonZeroValidator]));
        control?.addControl('isTaxApplicable', this.fb.control(false))
        control?.addControl('taxPercentage', this.fb.control('0'))
        control?.addControl('profitAmount', this.fb.control('0'))
        control?.removeControl('month')
        control?.removeControl('projectEmployeeCost')
      }
    }
  }

  expectedProfitInput(e: any) {
    const cb = this.f.clientBudget.value;
    const per = this.f.expectedProfitPercentage.value;
    let pAmount: number = 0;
    if (cb && per) {
      pAmount = cb * (per / 100);
      this.f.expectedProfitAmount.value = pAmount;
    }
  }

  goBack() {
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/projects'])
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/projects'])
    }
  }

  ngOnDestroy(): void {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe());
    }
  }

}

function nonZeroValidator(control: AbstractControl): ValidationErrors | null {
  if (control.value <= 0) {
    return { 'nonZeroInvalid': true };
  }
  return null;
}

