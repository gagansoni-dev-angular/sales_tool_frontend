import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { MatCardModule } from '@angular/material/card';


import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';  // For input fields
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field'; // For form fields
import { MatTooltipModule } from '@angular/material/tooltip'; // For tooltips
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { LoginComponent } from './shared/components/login/login.component';
import { RegisterComponent } from './shared/components/register/register.component';
import { HeaderComponent } from './shared/layout/header/header.component';
import { FooterComponent } from './shared/layout/footer/footer.component';
import { HomeComponent } from './shared/components/home/home.component';
import { MainComponent } from './main/main.component';
import { MaterialModule } from './shared/material/material.module';
import { ResetPasswordComponent } from './shared/components/reset-password/reset-password.component';
import { UpdateProfileComponent } from './shared/components/update-profile/update-profile.component';
import { SidebarComponent } from './shared/layout/sidebar/sidebar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './shared/components/dashboard/dashboard.component';
import { HttpClientModule, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { NgxUiLoaderConfig, NgxUiLoaderModule, PB_DIRECTION, SPINNER } from 'ngx-ui-loader';
import { ConfirmDialogComponent } from './shared/confirm-dialog/confirm-dialog.component';
import { authInterceptor } from './services/auth.interceptor';
import { ListDialogComponent } from './shared/list-dialog/list-dialog.component';
import { EmployeeWorkHistoryComponent } from './shared/components/employee-work-history/employee-work-history.component';
import {AsyncPipe} from '@angular/common';
// import { ReportsComponent } from './shared/components/reports-demo/reports.component';

import { ApiService } from './services/api.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { InvoiceReportComponent } from './shared/components/reports/invoice-report/invoice-report.component';
import { SalesReportComponent } from './shared/components/reports/sales-report/sales-report.component';
import { _MatCheckboxRequiredValidatorModule } from '@angular/material/checkbox';
import { ApplicationSettingComponent } from './shared/components/application-setting/application-setting.component';
import { AddMilestoneDialogComponent } from './shared/components/add-milestone/add-milestone-dialog.component';



const ngxUiLoaderConfig: NgxUiLoaderConfig ={
  text: "Loading..",
  textColor: "FFFFFF",
  textPosition: "center-center",
  pbColor: "red",
  bgsColor: "red",
  fgsColor: "red",
  fgsType: SPINNER.ballSpinClockwise,
  fgsSize: 100,
  pbDirection: PB_DIRECTION.leftToRight,
  pbThickness: 5
}

@NgModule({ declarations: [
        AppComponent,
        LoginComponent,
        RegisterComponent,
        HeaderComponent,
        FooterComponent,
        HomeComponent,
        MainComponent,
        ResetPasswordComponent,
        UpdateProfileComponent,
        SidebarComponent,
        DashboardComponent,
        ConfirmDialogComponent,
        ListDialogComponent,
        EmployeeWorkHistoryComponent,
        ApplicationSettingComponent,
        AddMilestoneDialogComponent
        // InvoiceReportComponent,
        // SalesReportComponent
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
      MatOptionModule,
      MatFormFieldModule,
      MatDatepickerModule,
      MatNativeDateModule,
      MatLabel,
       MatCardModule,          
        MatButtonModule,
        _MatCheckboxRequiredValidatorModule,
        MatIconModule,
        MatSelectModule,
        MatFormFieldModule,
        MatTooltipModule,
        MatInputModule,
        AppRoutingModule,
        NgbModule,
        MaterialModule,
        FormsModule,
        ReactiveFormsModule,
        NgxUiLoaderModule.forRoot(ngxUiLoaderConfig), AsyncPipe], providers: [
          ApiService,
        HttpClientModule,
        provideHttpClient(withInterceptors([authInterceptor])),
        provideClientHydration(),
        provideAnimationsAsync(),
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class AppModule { }
