import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { HomeComponent } from './shared/components/home/home.component';
import { LoginComponent } from './shared/components/login/login.component';
import { RegisterComponent } from './shared/components/register/register.component';
import { MainComponent } from './main/main.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { hrGuard } from './guards/hr.guard';
import { orgAdminGuard } from './guards/org-admin.guard';
import { salesGuard } from './guards/sales.guard';
import { AddTransactionComponent } from './shared/components/add-transaction/add-transaction.component';
import { InvoiceReportComponent } from './shared/components/reports/invoice-report/invoice-report.component';
import { SalesReportComponent } from './shared/components/reports/sales-report/sales-report.component';
import { ApplicationSettingComponent } from './shared/components/application-setting/application-setting.component';



const routes: Routes = [
  // {
  //   path:'', component:HomeComponent
  // },
  {
    path:'', redirectTo:'login',pathMatch:'full'
  },
  {
    path:'login', component:LoginComponent
  },
  {
    path:'register', component:RegisterComponent
  },

  { path: 'add-transaction', component: AddTransactionComponent },

  

 

  // { path: 'reports', loadChildren: () => import('./shared/components/reports/reports.module').then(m => m.ReportsModule) }, 


  // {
  //   path: 'reports/invoice-report',
  //   component: InvoiceReportComponent
  // },

  // {
  //   path: 'reports/sales-report',
  //   component: SalesReportComponent
  // },
  



  {
    path:'portal',
    component:MainComponent,
    canActivate: [authGuard],
    children:[

      {
        path: 'application-setting',
        component: ApplicationSettingComponent
      },
      {
        path:'admin',
        loadChildren:()=>import('./modules/admin/admin.module').then(m=>m.AdminModule),
        canActivate:[adminGuard]
      },
      {
        path:'org-admin',
        loadChildren:()=>import('./modules/org-admin/org-admin.module').then(m=>m.OrgAdminModule),
        canActivate:[orgAdminGuard]
      },
      {
        path:'hr',
        loadChildren:()=>import('./modules/org-hr/org-hr.module').then(m=>m.OrgHrModule),
        canActivate:[hrGuard]
      },
      {
        path:'sales',
        loadChildren:()=>import('./modules/org-sales/org-sales.module').then(m=>m.OrgSalesModule),
        canActivate:[salesGuard]
      },
      {
        path: 'reports',
        loadChildren: () => import('./shared/components/reports/reports.module').then(m => m.ReportsModule)
      }
    ]
  },
  {
    path:'**', redirectTo: ''
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
