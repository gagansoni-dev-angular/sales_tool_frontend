import { Routes } from "@angular/router";
import { MembersComponent } from "../../shared/components/members/members.component";
import { AddMemberComponent } from "../../shared/components/add-member/add-member.component";
import { EmployeesComponent } from "../../shared/components/employees/employees.component";
import { AddEmployeeComponent } from "../../shared/components/add-employee/add-employee.component";
import { DashboardComponent } from "../../shared/components/dashboard/dashboard.component";

export const HR_ROUTES:Routes = [
    {
        path:'', redirectTo:'dashboard', pathMatch:'full'
    },
    {
        path:'dashboard',component:DashboardComponent
    },
    {
        path:'members',component:MembersComponent
    },
    {
        path:'members/:param',component:AddMemberComponent
    },
    {
        path:'employees',component:EmployeesComponent
    },
    {
        path:'employees/:param',component:AddEmployeeComponent
    },
    {
        path:'', redirectTo:'members',pathMatch:'full'
    }
]