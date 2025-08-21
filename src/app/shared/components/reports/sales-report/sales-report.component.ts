import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../../../services/api.service';

interface ClientActivity {
    clientName: string;
    isActive: boolean;
    projectName: string;
  }
  
  @Component({
    selector: 'app-sales-report',
    templateUrl: './sales-report.component.html',
    styleUrls: ['./sales-report.component.scss']
  })
  export class SalesReportComponent implements OnInit {
    salesForm!: FormGroup;
    salesPersons: any[] = [];
    salesSummary: any = null;
    clientActivity = {
      activeClients: [] as string[],
      inactiveClients: [] as string[]
    };
  
    constructor(private fb: FormBuilder, private apiService: ApiService) {}
  
    ngOnInit(): void {
      this.salesForm = this.fb.group({
        salesPersonId: [''], // we'll use this to find name
        fromDate: [null],
        toDate: [null]
      });
  
      this.loadSalesPersons();
    }
  
    loadSalesPersons() {
      this.apiService.getAllActiveSalesMembers().subscribe((res) => {
        this.salesPersons = res?.data || [];
      });
    }
  
    formatDate(date: Date): string {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    }
  
    fetchSalesReport() {
        const form = this.salesForm.value;
      
        const selectedSalesperson = this.salesPersons.find(p => p.id === form.salesPersonId);
        const salesPersonName = selectedSalesperson?.name || '';
      
        const params: any = {
          salesPersonName
        };
      
        if (form.fromDate) {
          params.fromDate = this.formatDate(form.fromDate);
        }
      
        if (form.toDate) {
          params.toDate = this.formatDate(form.toDate);
        }
      
        this.apiService.getSalesReport(params).subscribe((res) => {
          // Clear previous values first
          this.salesSummary = null;
          this.clientActivity.activeClients = [];
          this.clientActivity.inactiveClients = [];
      
          const data = res.data;
      
          // Check if data is an array (means list of clients)
          if (Array.isArray(data)) {
            const clientData: ClientActivity[] = data;
      
            this.salesSummary = res.summary || null;
      
            this.clientActivity.activeClients = clientData
              .filter((client: ClientActivity) => client.isActive)
              .map((client: ClientActivity) => `${client.clientName} (${client.projectName})`);
      
            this.clientActivity.inactiveClients = clientData
              .filter((client: ClientActivity) => !client.isActive)
              .map((client: ClientActivity) => `${client.clientName} (${client.projectName})`);
          } else if (typeof data === 'object' && data !== null) {
            // It's the summary data object
            this.salesSummary = data;
          }
        });
      }
  }