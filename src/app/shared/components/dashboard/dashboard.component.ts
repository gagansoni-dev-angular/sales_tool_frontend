import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { Subscription } from 'rxjs';
import { Response } from '../../../models/response';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  projects: number = 0;
  hasProject: number = 0;
  hasNoProject: number = 0;
  totalEmployee: number = 0;

  totalInvoiceAmount: number = 0;
  totalReceivedAmount: number = 0;
  totalPendingAmount: number = 0;
  totalTDSAmount: number = 0;

  totalVendorCount: number = 0;
  alignedVendorResourceCount: number = 0;

  dashboardData$!: Subscription;
  constructor(private apiService: ApiService) { }
  ngOnInit(): void {
    this.getDashboardData();
  }

  getDashboardData(): void {
    this.dashboardData$ = this.apiService.getDashboardData().subscribe(
      (data: Response) => {
        if (data.statusCode == 200) {
          const d = data.data;
          this.hasProject = d.EmployeeWithProject;
          this.hasNoProject = d.EmployeeWithoutProject;
          this.totalEmployee = d.TotalEmployee;
          this.projects = d.TotalProject;

          this.totalInvoiceAmount = d.TotalInvoiceAmount;
          this.totalReceivedAmount = d.TotalReceivedAmount;
          this.totalPendingAmount = d.TotalPendingAmount;
          this.totalTDSAmount = d.TotalTDSAmount;

          this.totalVendorCount = d.TotalVendorCount;
          this.alignedVendorResourceCount = d.AlignedVendorResourceCount;
        }
      }
    );
  }
  redirectToEmp() { return }
  redirectToProject() { return }
  ngOnDestroy() {
    this.dashboardData$.unsubscribe();
  }

}
