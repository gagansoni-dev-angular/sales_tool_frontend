import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { orgAdminRoutes } from './org-admin.routes';
import { SharedModule } from '../../shared/modules/shared.module';
import { MaterialModule } from '../../shared/material/material.module';
import { FormsModule ,ReactiveFormsModule} from '@angular/forms';
import { ClientsModule } from '../../shared/modules/clients.module';
import { VendorsModule } from '../../shared/modules/vendors.module';
import { CalendarModule } from '../../shared/modules/calendar.module';
import { MyActivitiesModule } from '../../shared/modules/my-activities.module';
import { InvoicesModule } from '../../shared/modules/invoices.module';
import { PaymentTransactionModule } from '../../shared/modules/payment-transaction.module';
import { ReportsModule } from '../../shared/components/reports/reports.module';



@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(orgAdminRoutes),
    SharedModule, 
    MaterialModule, 
    FormsModule, 
    ReactiveFormsModule,
    ClientsModule, 
    VendorsModule, CalendarModule, MyActivitiesModule, InvoicesModule,PaymentTransactionModule,ReportsModule
  ]
})
export class OrgAdminModule { }
