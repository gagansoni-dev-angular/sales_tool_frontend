import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../../../services/api.service';

@Component({
  selector: 'app-employee-shadow-report',
  templateUrl: './employee-shadow-report.component.html',
  styleUrls: ['./employee-shadow-report.component.scss']
})
export class EmployeeShadowReportComponent implements OnInit {
  empId: number | null = null;
  startDate: string = '';
  endDate: string = '';
  reportData: any[] = [];
  employeeList: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(pageNumber: number = 0, pageSize: number = 100): void {
    this.apiService.getAllEmployees({ pageNumber, pageSize }).subscribe(
      (res) => {
        this.employeeList = [...this.employeeList, ...res.data.content];
  
        // If more pages exist, call the next page
        if (!res.data.last) {
          this.loadEmployees(pageNumber + 1, pageSize);
        }
      },
      (err) => {
        console.error('Error loading employees', err);
      }
    );
  }

  fetchShadowProfitReport() {
    if (this.empId === null || this.empId === undefined || !this.startDate || !this.endDate) {
      alert('Please select an employee and a valid date range.');
      return;
    }

    const selectedEmployee = this.employeeList.find(emp => emp.empId === this.empId);


    const params = {
      empId: this.empId,
      startDate: this.startDate,
      endDate: this.endDate
    };

    this.apiService.getShadowProfit(params).subscribe(
      (res) => {
        console.log('Shadow Profit Report API response:', res);
        this.reportData = [{
          ...res.data,
          employeeName: selectedEmployee?.name || 'N/A',

          startDate: this.startDate,
          endDate: this.endDate
        }];
      },
      (err) => {
        console.error('Error fetching shadow profit report', err);
      }
    );
  }
}
