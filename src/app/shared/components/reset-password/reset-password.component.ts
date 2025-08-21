import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { MatDialogRef } from '@angular/material/dialog';
import { GlobalConstants } from '../../global-constants';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent implements OnInit {
  passwordForm!: FormGroup;
  subscription: Subscription[] = [];
  isFormInvalid: boolean = false;
  GlobalConstants = GlobalConstants
  constructor(private formBuilder: FormBuilder, private apiService: ApiService, private snackbar: SnackbarService, private loader: NgxUiLoaderService,
    private dialogRef: MatDialogRef<ResetPasswordComponent>) { }

  ngOnInit() {
    this.passwordForm = this.formBuilder.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20), Validators.pattern('[^\s]+')]],
      inputPasswordNewVerify: ['', Validators.required]
    }, {
      validator: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(formGroup: FormGroup) {
    const newPassControl = formGroup.get('newPassword');
    const verifyPassControl = formGroup.get('inputPasswordNewVerify');

    if (newPassControl?.value !== verifyPassControl?.value) {
      verifyPassControl?.setErrors({ mismatch: true });
    } else {
      verifyPassControl?.setErrors(null);
    }
  }

  onSubmit() {
    if (this.passwordForm.invalid) {
      this.isFormInvalid = true;
    } else {
      this.loader.start()
      this.isFormInvalid = false;
      this.subscription.push(
        this.apiService.changePassword(this.passwordForm.value).subscribe(
          (response: any) => {
            if (response.statusCode == 200) {
              this.loader.stop();
              this.snackbar.openSnackBar(response.message);
              this.dialogRef.close();
            } else {
              this.loader.stop();
              this.snackbar.openSnackBar(response.message);
            }
          },
          (error) => {
            this.loader.stop();
            // this.snackbar.openSnackBar(this.GlobalConstants.SOMETHING_WENT_WRONG);
          }
        )
      )
    }
  }
  
  viewPassword(password:any){
    if(password.type == 'text'){
      password.type = 'password'
    } else {
      password.type = 'text'
    }
  }

  onCancel() {
    this.isFormInvalid = false;
    this.passwordForm.reset();
  }

  ngOnDestroy() {
    if (this.subscription.length) {
      this.subscription.forEach(s => s.unsubscribe());
    }
  }

}
