import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../../../services/api.service';

@Component({
  selector: 'app-invoice-report',
  templateUrl: './invoice-report.component.html',
  styleUrls: ['./invoice-report.component.scss']
})
export class InvoiceReportComponent implements OnInit {
  invoiceForm!: FormGroup;
  clients: any[] = [];
  clientSummary: any;
  pendingInvoices: any[] = [];
  allClientsSummary: any[] = [];

  constructor(private fb: FormBuilder, private apiService: ApiService) {}

  ngOnInit(): void {
    this.invoiceForm = this.fb.group({
      startDate: [null],
      endDate: [null],
      clientId: ['']
    });

    this.loadClients(); // Assuming you have API for client list
  }

  loadClients(pageNumber: number = 0, pageSize: number = 100): void {
    this.apiService.getAllClients({ pageNumber, pageSize }).subscribe(
      (res) => {
        const newClients = Array.isArray(res?.data?.content) ? res.data.content : [];
        this.clients = [...this.clients, ...newClients];
  
        // Keep loading next page if not the last
        if (!res?.data?.last) {
          this.loadClients(pageNumber + 1, pageSize);
        }
      },
      (err) => {
        console.error('Error loading clients list', err);
      }
    );
  }

  fetchReport() {
    const form = this.invoiceForm.value;
  
    const formatDate = (date: Date) => {
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}T00:00:00`; // <- This will keep it in local time
      };
    
      const params = {
        startDate: form.startDate ? formatDate(form.startDate) : null,
        endDate: form.endDate ? formatDate(form.endDate) : null,
      };
  
    // Reset previous state
    this.clientSummary = null;
    this.pendingInvoices = [];
    this.allClientsSummary = [];
    
    if (form.clientId) {
        this.apiService.getPendingInvoice({ ...params, clientId: form.clientId }).subscribe(res => {
          const data = res.data || {};
          this.clientSummary = {
            totalAmount: data.totalAmount,
            paidAmount: data.paidAmount,
            remainingAmount: data.remainingAmount
          };
          this.pendingInvoices = Array.isArray(data.pendingInvoices) ? data.pendingInvoices : [];
        });
      }
  
    this.apiService.getClientsSummary(params).subscribe(res => {
        console.log('Clients Summary Response:', res); 
        if (res && Array.isArray(res.data)) {
          this.allClientsSummary = res.data;
        } else {
          this.allClientsSummary = [];
        }
      });
  }
}
