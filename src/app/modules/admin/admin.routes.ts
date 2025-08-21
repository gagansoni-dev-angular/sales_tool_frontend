import { Routes } from "@angular/router";
import { RequestsComponent } from "./requests/requests.component";
import { DashboardComponent } from "./dashboard/dashboard.component";

export const adminRoutes:Routes=[
    {
        path:'',redirectTo:'dashboard', pathMatch:'full'
    },
    {
        path:'dashboard',component:DashboardComponent
    },
    {
        path:'requests',component:RequestsComponent
    }
]