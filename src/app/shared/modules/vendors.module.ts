import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../material/material.module';
import { VendorsComponent } from '../components/vendors/vendors.component';
import { AddVendorComponent } from '../components/add-vendor/add-vendor.component';
import {AsyncPipe} from '@angular/common';
import { MatRadioModule } from '@angular/material/radio';

@NgModule({
  declarations: [
    VendorsComponent,
    AddVendorComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule,
    MaterialModule, AsyncPipe
  ],
  exports:[
  ]
})

export class VendorsModule { }
