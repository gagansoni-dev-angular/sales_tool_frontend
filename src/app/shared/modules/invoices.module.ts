import { NgModule } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../material/material.module';
import { InvoicesComponent } from '../components/invoices/invoices.component';
import { AddInvoiceComponent } from '../components/add-invoice/add-invoice.component';

@NgModule({
  declarations: [
    InvoicesComponent,
    AddInvoiceComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule, AsyncPipe
  ],
  exports:[
  ]
})

export class InvoicesModule { }
