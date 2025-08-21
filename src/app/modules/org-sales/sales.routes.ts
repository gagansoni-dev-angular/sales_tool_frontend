import { Routes } from "@angular/router";
import { ProjectsComponent } from "../../shared/components/projects/projects.component";
import { AddProjectComponent } from "../../shared/components/add-project/add-project.component";
import { DashboardComponent } from "../../shared/components/dashboard/dashboard.component";
import { ClientsComponent } from "../../shared/components/clients/clients.component";
import { AddClientComponent } from "../../shared/components/add-client/add-client.component";
import { VendorsComponent } from "../../shared/components/vendors/vendors.component";
import { AddVendorComponent } from "../../shared/components/add-vendor/add-vendor.component";
import { EmployeesComponent } from "../../shared/components/employees/employees.component";
import { AddEmployeeComponent } from "../../shared/components/add-employee/add-employee.component";
import { CalendarComponent } from "../../shared/components/calendar/calendar.component";
import { MyActivitiesComponent } from "../../shared/components/my-activities/my-activities.component";

export const SALES_ROUTES:Routes = [
    {
        path:'', redirectTo:'dashboard', pathMatch:'full'
    },
    {
        path:'dashboard', component:DashboardComponent
    },
    {
        path:'employees', component:EmployeesComponent
    },
    {
        path:'employees/:param', component:AddEmployeeComponent
    },
    {
        path:'projects', component:ProjectsComponent
    },
    {
        path:'projects/:param', component:AddProjectComponent
    },
    {
        path:'clients', component:ClientsComponent
    },
    {
        path:'clients/:param', component:AddClientComponent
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
]