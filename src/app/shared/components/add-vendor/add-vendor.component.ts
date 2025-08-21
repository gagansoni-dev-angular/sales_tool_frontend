import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GlobalConstants } from '../../global-constants';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { SnackbarService } from '../../../services/snackbar.service';
import { CommonService } from '../../../services/common.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-add-vendor',
  templateUrl: './add-vendor.component.html',
  styleUrls: ['./add-vendor.component.scss', '../../../shared/styles/common.scss']
})
export class AddVendorComponent {
  vendorForm: FormGroup;
  GlobalConstants = GlobalConstants;
  isFormInvalid: boolean = false;
  subscriptions$: Subscription[];
  userProfile: any;
  view: boolean = false;
  edit: boolean = true;
  routeParams: any;
  isOrgAdmin: boolean = false;
  vendorType: string[] = ['Service Provider', 'Service Recruiter'];
  vendorCategory: string[] = ['INDIVIDUAL', 'AGENCY'];
  vendorStatus:string[] = ['ONBOARD', 'STOPPED','BLOCKED'];


  filteredSkills!: Observable<string[]>;
  allSkills: string[] = ['Java', 'Python', 'Javascript', 'Angular', 'ReactJS', 'NodeJS', 'NextJS', 'NestJS', 'ROR','Dot Net (.Net)', 'MEAN' , 'MERN', 'SAP', 'Dev Ops', 'QA', 'Android', 'IOS', 'React Native', 'Flutter'].sort();

  constructor(private readonly fb: FormBuilder, private readonly router: Router, private readonly activatedRoute: ActivatedRoute, private readonly apiService: ApiService,
    private readonly loader: NgxUiLoaderService, private readonly snackbar: SnackbarService, private readonly commonService: CommonService, private readonly dialog: MatDialog) {

    this.routeParams = activatedRoute.snapshot.params
    this.userProfile = this.commonService.getUserProfile()
    this.vendorForm = this.fb.group({
      name: ['', [Validators.required]],
      contactPersonName: ['', [Validators.required]],
      invoiceEmail: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      alternativeNumber: ['', [Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      skill: [''],
      skillSet: [[]],
      vendorType: [''],
      vendorCategory: ['', Validators.required],
      vendorStatus: ['ONBOARD', Validators.required],
      isActive: [true, Validators.required],


      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      zipCode: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
    })
    this.subscriptions$ = [];
    this.filteredSkills = this.vendorForm?.controls?.['skill']?.valueChanges.pipe(
      startWith(null),
      map((fruit: string | null) => (fruit ? this._filter(fruit) : this.allSkills.slice())),
    );
  }

  ngOnInit(): void {
    if (this.routeParams.param == 'view') {
      this.view = true;
      this.edit = false;
      this.getVendorDetails()
    }
  }

  editForm(): void {
    this.edit = !this.edit
    if (!this.edit) {
      this.vendorForm.disable()
    } else {
      this.vendorForm.enable()
    }
  }

  getVendorDetails(): void {
    this.edit = false;
    this.vendorForm.addControl('id', this.fb.control(''))
    this.subscriptions$.push(
      this.commonService.getVendor.subscribe(
        vendor => {
          this.vendorForm.addControl('vid', this.fb.control(''))
          if (!vendor) {
            this.goBack()
          } else {
            this.vendorForm.patchValue(vendor)
            this.vendorForm.disable()
          }
        }
      )
    )
  }

  addVendor(e: any) {
    e.preventDefault();
    if (this.vendorForm.invalid) {
      this.isFormInvalid = true;
    } else {
      this.loader.start();
      this.subscriptions$.push(
        this.apiService.createVendor(this.vendorForm.value).subscribe(
          (response: any) => {
            if (response.statusCode == 200) {
              this.loader.stop();
              this.snackbar.openSnackBar(response.message);
              this.goBack()
            }
          },
          (error: any) => {
            this.loader.stop();
            // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
          },
          () => {
            this.vendorForm.reset();
            this.goBack();
          }
        )
      )
    }
  }

  updateVendor(): void {
    if (this.vendorForm.invalid) {
      this.isFormInvalid = true;
    } else {
      const confirm = this.dialog.open(ConfirmDialogComponent, { data: { type: GlobalConstants.UPDATE, updateType: GlobalConstants.VENDOR } } )
      confirm.afterClosed().subscribe(
        confirm => {
          if (confirm.confirm) {
            this.loader.start();
            this.apiService.updateVendor(this.vendorForm.value).subscribe(
              (response: any) => {
                if (response.statusCode == 200) {
                  this.loader.stop();
                  this.snackbar.openSnackBar(response.message);
                }
              },
              (error: any) => {
                this.loader.stop();
                // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
              },
              () => { 
            this.goBack();

              }
            )
          }
        }
      )
    }
  }

  // cancel() {
  //   // this.vendorForm.reset();
  //   // this.isFormInvalid = false;
  //   if (this.userProfile.role.id == 2) {
  //     this.router.navigate(['/portal/org-admin/employees'])
  //   }
  //   if (this.userProfile.role.id == 3) {
  //     this.router.navigate(['/portal/hr/employee'])
  //   }
  // }

  goBack() {
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/vendors'])
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/vendors'])
    }
  }

  add(event: any): void {
    const value = (event.target.value || '').trim();
    if (value) {
      this.vendorForm?.controls?.['skillSet'].value.push(value);
    }
    this.vendorForm?.controls?.['skill'].setValue('')
  }

  remove(fruit: string): void {
    const skSet = this.vendorForm.controls?.['skillSet']?.value;
    const index = skSet.indexOf(fruit);
    if (index >= 0) {
      skSet.splice(index, 1);
    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    const skSet = this.vendorForm.controls?.['skillSet']?.value;
    if (!skSet.includes(event.option.viewValue)) {
      this.vendorForm.controls?.['skillSet']?.value.push(event.option.viewValue);
    }
    this.vendorForm?.controls?.['skill'].setValue(null);
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.allSkills.filter(fruit => fruit.toLowerCase().includes(filterValue));
  }

  ngOnDestroy() {
    if (this.subscriptions$.length) {
      this.subscriptions$.forEach(s => s.unsubscribe());
    }
  }
  
}
