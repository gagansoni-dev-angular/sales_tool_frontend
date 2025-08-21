import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { catchError, of, Subscription, switchMap } from 'rxjs';
import { SnackbarService } from '../../../services/snackbar.service';
import { GlobalConstants } from '../../global-constants';
import { CommonService } from '../../../services/common.service';
import { MatDialog } from '@angular/material/dialog';
import { ResetPasswordComponent } from '../reset-password/reset-password.component';
// import  {StoreCookies} from '../../../scripts/storeCookies';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  subscriptions$: Subscription[];
  GlobalConstants = GlobalConstants;
  disableBtn: boolean = false;
  forgotPassword: boolean = false;
  email: string;
  isFormInvalid: boolean = false;
  userResponse: any;

  loginResp$!: Subscription;
  profileResp$!: Subscription;

  constructor(private fb: FormBuilder, private router: Router, private apiservice: ApiService,
    private snackbarService: SnackbarService, private commonService: CommonService, private dialog: MatDialog) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
    this.subscriptions$ = [];
    this.email = '';
  }

  viewPassword(password: any, e: any) {
    e.preventDefault();
    if (password.type == 'text') {
      password.type = 'password'
    } else {
      password.type = 'text'
    }
  }

  login() {
    if (this.loginForm.valid) {
      this.disableBtn = true;

      // this.subscriptions$.push(
      //   this.apiservice.loginUser(this.loginForm.value).pipe(
      //     switchMap(response1 => {
      //       localStorage.setItem('userResponse', JSON.stringify(response1.data));
      //       return this.apiservice.getMyProfile();
      //     }),
      //     catchError(error => {
      //       console.error('Error occurred:', error);
      //       const err = error.error
      //       if (err.statusCode == 401) {
      //         this.snackbarService.openSnackBar(GlobalConstants.EMAIL_PASS_INCORRECT)
      //       } else {
      //         this.snackbarService.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
      //       }
      //       this.disableBtn = false;
      //       return of(null);
      //     })
      //   ).subscribe(response2 => {
      //     console.log('Second API response:', response2);
      //   })
      // )

      this.loginResp$ = this.apiservice.loginUser(this.loginForm.value)
      .subscribe((response) => {
        if (response.statusCode == 200) {
          localStorage.setItem('userResponse', JSON.stringify(response.data));
          this.profileResp$ = this.apiservice.getMyProfile().subscribe(
            (response2: any) => {
              if (response2.statusCode == 200) {
                localStorage.setItem('userProfile', JSON.stringify(response2.data))
                if (response2.data.isPasswordChangeRequired) {
                  this.dialog.open(ResetPasswordComponent, { disableClose: true })
                }
              } else {
                this.snackbarService.openSnackBar(GlobalConstants.UNABLE_TO_FIND_PROFILE)
              }
            },
            (error) => {
              console.log(error);
              // this.snackbarService.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
            },
            () => {
              const userResp = this.commonService.getUserDetails();
              console.log(userResp, 'user')
              if (userResp.roleId === 1) { this.router.navigate(['/portal/admin/requests']) }
              if (userResp.roleId === 2) { this.router.navigate(['/portal/org-admin/dashboard']) }
              if (userResp.roleId === 3) { this.router.navigate(['/portal/hr']) }
              if (userResp.roleId === 4) { this.router.navigate(['/portal/sales']) }
              this.disableBtn = false;
            }
          )
        } else {
          this.snackbarService.openSnackBar(response.message)
          this.disableBtn = false;
        }
      },
        (error) => {
          const err = error.error
          if (err.statusCode == 401) {
            this.snackbarService.openSnackBar(GlobalConstants.EMAIL_PASS_INCORRECT)
          } else {
            this.snackbarService.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
          }
          this.disableBtn = false;
        }
      )

    } else {
      this.isFormInvalid = true;
      this.snackbarService.openSnackBar(GlobalConstants.FILL_EMAIL_PASSWORD)
    }

  }

  forgotPass() {
    if (this.loginForm.get('username')) {
      this.email = this.loginForm?.get('username')?.value;
    }
  }

  sendMail() {
    if (this.email) {
      this.disableBtn = true;
      this.subscriptions$.push(
        this.apiservice.forgotPassword({ email: this.email }).subscribe(
          (response: any) => {
            if (response.statusCode == 200) {
              this.snackbarService.openSnackBar(response.message)
              this.forgotPassword = false;
            } else {
              this.snackbarService.openSnackBar(response.message)
            }
          },
          (error: any) => {
            // this.snackbarService.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
            this.disableBtn = false
          },
          () => { this.disableBtn = false; }
        )
      )
    } else {
      this.isFormInvalid = true;
    }
  }

  ngOnDestroy(): void {
    if (this.subscriptions$.length) {
      this.subscriptions$.forEach(sub => sub.unsubscribe());
    }
    if (this.loginResp$) {
      this.loginResp$.unsubscribe();
    }
    if (this.profileResp$) {
      this.profileResp$.unsubscribe()
    }
  }

}
