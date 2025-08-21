import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SALES_ROUTES } from './sales.routes';
import { MaterialModule } from '../../shared/material/material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ClientsModule } from '../../shared/modules/clients.module';
import { VendorsModule } from '../../shared/modules/vendors.module';
import { SharedModule } from '../../shared/modules/shared.module';
import { CalendarModule } from '../../shared/modules/calendar.module';
import { MyActivitiesModule } from '../../shared/modules/my-activities.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(SALES_ROUTES),
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    ClientsModule, VendorsModule, SharedModule, CalendarModule, MyActivitiesModule
  ]
})
export class OrgSalesModule { }
