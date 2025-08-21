import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GlobalConstants } from '../../global-constants';
import { map, Observable, startWith, Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { SnackbarService } from '../../../services/snackbar.service';
import { CommonService } from '../../../services/common.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { Response } from '../../../models/response';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';

@Component({
  selector: 'app-add-client',
  templateUrl: './add-client.component.html',
  styleUrls: ['./add-client.component.scss', '../../../shared/styles/common.scss']
})
export class AddClientComponent {

  clientForm: FormGroup;
  GlobalConstants = GlobalConstants;
  isFormInvalid: boolean = false;
  subscriptions: Subscription[] = [];
  userProfile: any;
  view: boolean = false;
  edit: boolean = true;
  routeParams: any;
  isOrgAdmin: boolean = false;
  activeVendors: any[] = [];
  filteredVendors!: Observable<any[]>;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private apiService: ApiService,
    private loader: NgxUiLoaderService,
    private snackbar: SnackbarService,
    private commonService: CommonService,
    private dialog: MatDialog
  ) {
    this.routeParams = activatedRoute.snapshot.params;
    this.userProfile = this.commonService.getUserProfile();

    this.clientForm = this.fb.group({
      name: ['', [Validators.required]],
      contactPersonName: ['', [Validators.required]],
      accountPersonName: ['', [Validators.required]],
      clientEmail: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      alternativeNumber: ['', [Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      gst: ['', [Validators.required]],
      pan: ['', [Validators.required]],
      tan: ['', [Validators.required]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      zipCode: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      accountEmailId: ['', [Validators.required, Validators.email]],
      accountContactNumber: ['', [Validators.required]],
      isActive: [true], // default to active
      status: ['Active'], // dropdown field to control isActive
    });

    // Sync dropdown selection with isActive value
    this.clientForm.get('status')?.valueChanges.subscribe(value => {
      this.clientForm.get('isActive')?.setValue(value === 'Active');
    });

    this.filteredVendors = this.clientForm?.controls?.['name']?.valueChanges.pipe(
      startWith(null),
      map((v: any) => (v ? this._filter(v) : this.activeVendors.slice())),
    );
  }

  ngOnInit(): void {
    this.getAllActiveVendors();
    if (this.routeParams.param === 'view') {
      this.view = true;
      this.edit = false;
      this.getClientDetails();
    }
  }

  getAllActiveVendors() {
    this.subscriptions.push(
      this.apiService.getAllActiveVendors().subscribe(
        (response: Response) => {
          if (response.statusCode === 200) {
            this.activeVendors = response.data.content;
          }
        },
        err => {
          // handle error
        }
      )
    );
  }

  editForm(): void {
    this.edit = !this.edit;
    if (!this.edit) {
      this.clientForm.disable();
    } else {
      this.clientForm.enable();
    }
  }

  vendorSelected(e: any) {
    this.clientForm.patchValue(this.activeVendors[e.target.selectedIndex - 1]);
  }

  getClientDetails(): void {
    this.edit = false;
    this.clientForm.addControl('cid', this.fb.control(''));
    this.subscriptions.push(
      this.commonService.getClient.subscribe(client => {
        if (!client) {
          if (this.userProfile.role.id === 2) {
            this.router.navigate(['/portal/org-admin/clients']);
          }
          if (this.userProfile.role.id === 4) {
            this.router.navigate(['/portal/sales/clients']);
          }
        } else {
          this.clientForm.patchValue(client);
          this.clientForm.patchValue({
            status: client.isActive ? 'Active' : 'Inactive'
          });
          
          // Enable the status field if in edit mode
          if (!this.view) {
            this.clientForm.get('status')?.enable(); 
          } else {
            this.clientForm.get('status')?.disable(); // Disable the status field in view mode
          }
  
          this.clientForm.disable(); // Disable all other fields if needed
        }
      })
    );
  }
  addClient(e: any) {
    e.preventDefault();
    if (this.clientForm.invalid) {
      this.isFormInvalid = true;
    } else {
      this.loader.start();
      const clientData = { ...this.clientForm.value };
      delete clientData.status;

      this.subscriptions.push(
        this.apiService.createClient(clientData).subscribe(
          (response: any) => {
            this.loader.stop();
            if (response.statusCode === 200) {
              this.snackbar.openSnackBar(response.message);
              this.goBack();
            } else if (response.statusCode === 409) {
              this.snackbar.openSnackBar(response.message);
            } else {
              this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG);
            }
          },
          (error: any) => {
            this.loader.stop();
            // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG);
          },
          () => {
            this.clientForm.reset();
            this.goBack();
          }
        )
      );
    }
  }

  updateClient(): void {
    if (this.clientForm.invalid) {
      this.isFormInvalid = true;
    } else {
      const confirm = this.dialog.open(ConfirmDialogComponent, {
        data: { type: GlobalConstants.UPDATE, updateType: GlobalConstants.CLIENT }
      });

      confirm.afterClosed().subscribe(result => {
        if (result.confirm) {
          this.loader.start();
          const clientData = { ...this.clientForm.value };
          delete clientData.status;

          this.apiService.updateClient(clientData).subscribe(
            (response: any) => {
              this.loader.stop();
              if (response.statusCode === 200) {
                this.snackbar.openSnackBar(response.message);
              }
            },
            (error: any) => {
              this.loader.stop();
              // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG);
            },
            ()=>{
            this.goBack();
            }
          );
        }
      });
    }
  }

  add(event: any): void {
    const value = (event.target.value || '').trim();
    this.clientForm?.controls?.['name'].setValue(value.name);
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.clientForm?.controls?.['name'].setValue(event.option.viewValue);
  }

  goBack() {
    if (this.userProfile.role.id === 2) {
      this.router.navigate(['/portal/org-admin/clients']);
    }
    if (this.userProfile.role.id === 4) {
      this.router.navigate(['/portal/sales/clients']);
    }
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.activeVendors.filter(v => v.name.toLowerCase().includes(filterValue));
  }

  ngOnDestroy() {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe());
    }
  }
}
