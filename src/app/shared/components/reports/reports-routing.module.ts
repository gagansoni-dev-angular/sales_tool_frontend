import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';

import { EmployeeProfitReportComponent } from './employee-report/employee-profit-report/employee-profit-report.component';
import { EmployeeShadowReportComponent } from './employee-report/employee-shadow-report/employee-shadow-report.component';
import { EmployeeInterviewReportComponent } from './employee-report/employee-interview-report/employee-interview-report.component';
import { InvoiceReportComponent } from './invoice-report/invoice-report.component';
import { SalesReportComponent } from './sales-report/sales-report.component';

const routes: Routes = [
  {
    path: '',
    component: ReportsComponent,
    children: [
      { path: 'invoice-report', component: InvoiceReportComponent },
      { path: 'sales-report', component: SalesReportComponent },
      { path: 'employee-report/profit', component: EmployeeProfitReportComponent },
      { path: 'employee-report/shadow-profit', component: EmployeeShadowReportComponent },
      { path: 'employee-report/interview', component: EmployeeInterviewReportComponent },
      
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportsRoutingModule { }