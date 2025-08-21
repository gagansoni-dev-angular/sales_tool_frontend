import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { MEMBERS } from '../members/members';
import { ActivatedRoute, Router } from '@angular/router';
import { GlobalConstants } from '../../global-constants';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { SnackbarService } from '../../../services/snackbar.service';
import { ApiService } from '../../../services/api.service';
import { Subscription } from 'rxjs';
import { CommonService } from '../../../services/common.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-add-member',
  templateUrl: './add-member.component.html',
  styleUrls: ['./add-member.component.scss', '../../../shared/styles/common.scss']
})
export class AddMemberComponent {
  roles: any[] = [
    { roleName: "ORG HR", id: 3 },
    { roleName: "ORG SALES", id: 4 }
  ];

  memberForm: FormGroup;
  GlobalConstants = GlobalConstants;
  isFormInvalid: boolean = false;
  subscriptions: Subscription[] = [];
  routeParams: any;
  view: boolean = false;
  edit: boolean = true;
  userProfile: any;

  constructor(private fb: FormBuilder, private router: Router, private activatedRoute: ActivatedRoute, private apiService: ApiService,
    private loader: NgxUiLoaderService, private snackbar: SnackbarService, private commonService: CommonService, private changeDetectorRef: ChangeDetectorRef, private dialog: MatDialog) {
    this.userProfile = this.commonService.getUserProfile()
    this.memberForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phoneNo: ['', [Validators.required, Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
      role: ['', [Validators.required]]
    })
    this.routeParams = this.activatedRoute.snapshot.params;
  }

  ngAfterViewInit() {
    if (this.routeParams.param == 'view') {
      this.view = true;
      this.edit = false;
      this.memberForm.addControl('id', this.fb.control(''))
      this.subscriptions.push(
        this.commonService.getMember.subscribe(
          member => {
            if (!member) {
              this.router.navigate(['/portal/hr/members'])
            } else {
              this.memberForm.patchValue(member)
              this.memberForm.disable()
            }
            this.changeDetectorRef.detectChanges();
          }
        )
      )
    }
  }

  editForm(): void {
    this.edit = !this.edit
    if (!this.edit) {
      this.memberForm.disable()
    } else {
      this.memberForm.enable()
    }
  }

  addMember(e: any) {
    e.preventDefault();
    if (this.memberForm.invalid) {
      this.isFormInvalid = true;
    } else {
      this.isFormInvalid = false;
      this.loader.start();
      this.subscriptions.push(
        this.apiService.createTeamMembers(this.memberForm.value).subscribe(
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
            this.memberForm.reset()
            this.goBack()
          }
        )
      )
    }
  }

  update(e: any) {
    e.preventDefault();
    if (this.memberForm.invalid) {
      this.isFormInvalid = true;
    } else {
      const confirm = this.dialog.open(ConfirmDialogComponent,
        { data: { type: GlobalConstants.UPDATE, updateType: GlobalConstants.MEMBER } }
      )
      confirm.afterClosed().subscribe(
        confirm => {
          if (confirm.confirm) {
            this.isFormInvalid = false;
            this.loader.start();
            this.subscriptions.push(
              this.apiService.updateTeamMembers(this.memberForm.value).subscribe(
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
                  this.goBack()
                }
              )
            )
          }
        }
      )
    }

  }

  cancel() {
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/members'])
    }
    if (this.userProfile.role.id == 3) {
      this.router.navigate(['/portal/hr/members'])
    }
  }

  goBack() {
    let url = this.router.url
    if (url.includes('/portal/hr/member'))
      this.router.navigate(['/portal/hr/members'])
    if (url.includes('/portal/org-admin/member'))
      this.router.navigate(['/portal/org-admin/members'])
  }

  ngOnDestroy() {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe())
    }
  }

}
