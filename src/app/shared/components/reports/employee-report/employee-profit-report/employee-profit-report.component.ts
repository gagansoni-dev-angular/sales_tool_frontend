import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../../../services/api.service';

@Component({
  selector: 'app-employee-profit-report',
  templateUrl: './employee-profit-report.component.html',
  styleUrls: ['./employee-profit-report.component.scss']
})
export class EmployeeProfitReportComponent implements OnInit {
  empId: number | null=null;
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

  fetchProfitReport() {
    if (this.empId === null || this.empId === undefined || !this.startDate || !this.endDate) {
      alert('Please select an employee and a valid date range.');
      return;
    }

    const params = {
      empId: this.empId,
      startDate: this.startDate,
      endDate: this.endDate
    };

    this.apiService.getProfit(params).subscribe(
      (res) => {
        console.log('Profit Report API response:', res); 
        this.reportData = [{
          ...res.data,
          startDate: this.startDate,
          endDate: this.endDate
        }];
      },
      (err) => {
        console.error('Error fetching profit report', err);
      }
    );
  }
}
