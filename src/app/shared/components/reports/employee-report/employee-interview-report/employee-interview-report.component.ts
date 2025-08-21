import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../../../../services/api.service';

interface InterviewReport {
  employeeName: string;
  vendorName: string;
  vendorContact: string;
  interviewDate: string;
  status: string;
}

interface Employee {
  id: number;
  name: string;
  employeeCode:string;
}

@Component({
  selector: 'app-employee-interview-report',
  templateUrl: './employee-interview-report.component.html',
  styleUrls: ['./employee-interview-report.component.scss']
})
export class EmployeeInterviewReportComponent implements OnInit {

  filterForm: FormGroup;
  interviewData: InterviewReport[] = [];
  employeeList: Employee[] = [];
  displayedColumns: string[] = ['employeeName', 'vendorName', 'vendorContact', 'interviewDate', 'status'];
  submitted: boolean = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {
    this.filterForm = this.fb.group({
      employeeId: [null],
      startDate: [null],
      endDate: [null],
      employeeCode:[null]
    });
  }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(pageNumber: number = 0, pageSize: number = 100): void {
    this.apiService.getAllEmployees({ pageNumber, pageSize }).subscribe(
      (res) => {
        this.employeeList = [...this.employeeList, ...res.data.content];
  
        // Recursively fetch next page if more pages are available
        if (!res.data.last) {
          this.loadEmployees(pageNumber + 1, pageSize);
        }
      },
      (err) => {
        console.error('Error loading employee list', err);
      }
    );
  }

  getInterviewReport(): void {
    this.submitted = true;

    const formValue = this.filterForm.value;
    const selectedEmployee = this.employeeList.find(emp => emp.id === formValue.employeeId);

    const params = {
      employeeName: selectedEmployee?.name || '',
      startDate: this.formatDate(formValue.startDate),
      endDate: this.formatDate(formValue.endDate)
    };

    this.apiService.getInterviewReport(params).subscribe({
      next: (response) => {
        if (response.statusCode === 200) {
          this.interviewData = response.data;
        } else {
          this.interviewData = [];
        }
      },
      error: (err) => {
        console.error('Error fetching interview report', err);
        this.interviewData = [];
      }
    });
  }

  private formatDate(date: Date): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0'); // months are 0-indexed
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
