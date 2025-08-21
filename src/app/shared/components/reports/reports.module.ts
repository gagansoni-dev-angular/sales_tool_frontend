import { NgModule } from '@angular/core';
import { AsyncPipe, CommonModule, CurrencyPipe } from '@angular/common';
import { ReportsRoutingModule } from './reports-routing.module';
import { ReportsComponent } from './reports.component';
import { EmployeeProfitReportComponent } from './employee-report/employee-profit-report/employee-profit-report.component';
import { EmployeeShadowReportComponent } from './employee-report/employee-shadow-report/employee-shadow-report.component';
import { FormsModule, NG_VALUE_ACCESSOR, NgModel, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ApiService } from '../../../services/api.service';
import { RouterModule } from '@angular/router';
import { InvoiceReportComponent } from './invoice-report/invoice-report.component';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatOptionModule, MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AppRoutingModule } from '../../../app-routing.module';
import { MaterialModule } from '../../material/material.module';
import { EmployeeInterviewReportComponent } from './employee-report/employee-interview-report/employee-interview-report.component';
import { table } from 'console';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { SalesReportComponent } from './sales-report/sales-report.component';

@NgModule({
  declarations: [
    ReportsComponent,
    EmployeeProfitReportComponent,
    EmployeeShadowReportComponent,
    EmployeeInterviewReportComponent,
    InvoiceReportComponent,
SalesReportComponent
    
  ],
  imports: [
    CommonModule,
    ReportsRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule,

    // Material modules
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatNativeDateModule,
    MatOptionModule,
    MatSelectModule,
    MatTooltipModule,
    MatTableModule,

    NgbModule,
    MaterialModule
  ],providers: [ApiService]
})
export class ReportsModule { }