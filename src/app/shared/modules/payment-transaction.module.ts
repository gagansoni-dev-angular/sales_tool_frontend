import { NgModule } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../material/material.module';

import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button'; 
import { MatIconModule } from '@angular/material/icon'
import { MatInputModule } from '@angular/material/input';  // For input fields
import { MatFormFieldModule } from '@angular/material/form-field'; // For form fields


import { AddTransactionComponent } from  '../components/add-transaction/add-transaction.component' // Import your component


@NgModule({
  declarations: [
    AddTransactionComponent,  // Declare the component
  ],
  imports: [
    CommonModule,  // Import common module for common Angular directives
    ReactiveFormsModule,
    FormsModule,MaterialModule ,MatSelectModule,
    MatOptionModule ,MatCardModule,MatTooltipModule,MatButtonModule,
    MatIconModule,MatInputModule,MatFormFieldModule// Import ReactiveFormsModule for reactive forms

  ],
 
})
export class PaymentTransactionModule { }
