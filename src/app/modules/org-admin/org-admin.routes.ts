import { Routes } from "@angular/router";
import { MembersComponent } from "../../shared/components/members/members.component";
import { AddMemberComponent } from "../../shared/components/add-member/add-member.component";
import { DashboardComponent } from "../../shared/components/dashboard/dashboard.component";
import { ProjectsComponent } from "../../shared/components/projects/projects.component";
import { AddProjectComponent } from "../../shared/components/add-project/add-project.component";
import { EmployeesComponent } from "../../shared/components/employees/employees.component";
import { AddEmployeeComponent } from "../../shared/components/add-employee/add-employee.component";
import { EmployeeWorkHistoryComponent } from "../../shared/components/employee-work-history/employee-work-history.component";
import { ClientsComponent } from "../../shared/components/clients/clients.component";
import { AddClientComponent } from "../../shared/components/add-client/add-client.component";
import { VendorsComponent } from "../../shared/components/vendors/vendors.component";
import { AddVendorComponent } from "../../shared/components/add-vendor/add-vendor.component";
import { CalendarComponent } from "../../shared/components/calendar/calendar.component";
import { MyActivitiesComponent } from "../../shared/components/my-activities/my-activities.component";
import { InvoicesComponent } from "../../shared/components/invoices/invoices.component";
import { AddInvoiceComponent } from "../../shared/components/add-invoice/add-invoice.component";
import { AddTransactionComponent } from "../../shared/components/add-transaction/add-transaction.component";
import { ReportsComponent } from "../../shared/components/reports/reports.component";
import { EmployeeInterviewReportComponent } from "../../shared/components/reports/employee-report/employee-interview-report/employee-interview-report.component";
import { EmployeeProfitReportComponent } from "../../shared/components/reports/employee-report/employee-profit-report/employee-profit-report.component";
import { EmployeeShadowReportComponent } from "../../shared/components/reports/employee-report/employee-shadow-report/employee-shadow-report.component";
import { ApplicationSettingComponent } from "../../shared/components/application-setting/application-setting.component";





export const orgAdminRoutes: Routes = [
    {
        path: '', redirectTo:'/dashboard', pathMatch:'full'
    },
    {
        path: 'dashboard', component: DashboardComponent
    },
    {
        path: 'members', component: MembersComponent
    },
    {
        path: 'employees', component: EmployeesComponent
    },
    {
        path: 'employees/:param', component: AddEmployeeComponent
    },
    {
        path: 'members/:param', component: AddMemberComponent
    },
    {
        path: 'projects', component: ProjectsComponent
    },
    {
        path: 'projects/:param', component:AddProjectComponent
    },
    {
        path: 'employee-work-history', component: EmployeeWorkHistoryComponent
    },
    {
        path: 'clients', component: ClientsComponent
    },
    {
        path: 'clients/:param', component: AddClientComponent
    },
    {
        path: 'vendors', component: VendorsComponent
    },
    {
        path: 'vendors/:param', component: AddVendorComponent
    },
    {
        path: 'calendar', component: CalendarComponent
    },
    {
        path: 'my-activities', component: MyActivitiesComponent
    },
    {
        path: 'invoices', component: InvoicesComponent
    },
    {
        path: 'invoices/:type', component: AddInvoiceComponent
    },
    { 
        path: 'invoices/:invoiceNumber/:type', component: AddTransactionComponent 
    },
    { 
        path: 'reports', component: ReportsComponent 
    },

    { path: 'reports/employee-report/profit', component: EmployeeProfitReportComponent },
    { path: 'reports/employee-report/shadow-profit', component: EmployeeShadowReportComponent },
    { path: 'reports/employee-report/interview', component: EmployeeInterviewReportComponent },

    { 
        path: 'portal/application-setting', component: ApplicationSettingComponent 
    },



]
