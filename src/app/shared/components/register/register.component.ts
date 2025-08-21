import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { SnackbarService } from '../../../services/snackbar.service';
import { GlobalConstants } from '../../global-constants';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})

export class RegisterComponent {
  registerForm: FormGroup;
  isInputFocused: boolean = false;
  responseMessage:any="";
  subscription:Subscription[]=[];

  constructor(private fb: FormBuilder, private router: Router, 
    private service: ApiService, private ngxLoader: NgxUiLoaderService,
    private snackbarServices : SnackbarService,) {
      
    this.registerForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern('[0-9]+')]],
      companyName:['',[Validators.required]],
      designation: ['',[Validators.required]],
      shortDescription: [''],
    });
  }

  register() {
    if (this.registerForm.valid) {
      this.ngxLoader.start();
      this.subscription.push(
        this.service.register(this.registerForm.value).subscribe((res: any) => {
          this.ngxLoader.stop();
          this.responseMessage = res.message;
          this.snackbarServices.openSnackBar(this.responseMessage,"");
          this.registerForm.reset();
        }, (err: any) => {
          this.ngxLoader.stop();
        if(err.error?.message){
          this.responseMessage = err.error?.message;
        }else{
          this.responseMessage = GlobalConstants.genericError;
        }
        this.snackbarServices.openSnackBar(this.responseMessage,GlobalConstants.error);
      })
      )
    }
  }

  ngOnDestroy(){
    if(this.subscription.length){
      this.subscription.forEach(s=>s.unsubscribe())
    }
  }

}
