import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';  // Correct import
import { Response } from '../../../models/response';
import { SnackbarService } from '../../../services/snackbar.service'; // Correct import
import { GlobalConstants } from '../../global-constants';
import { ActivatedRoute, Router } from '@angular/router';  // Import Router for navigation

@Component({
  selector: 'app-add-transaction',
  templateUrl: './add-transaction.component.html',
  styleUrls: ['./add-transaction.component.scss']
})
export class AddTransactionComponent implements OnInit {
  transactionForm: FormGroup;
  paymentModes = ['CASH','CHEQUE','PAYPAL', 'CREDIT_CARD','DEBIT_CARD', 'BANK_TRANSFER'];
  GlobalConstants = GlobalConstants;
  isFormInvalid: boolean = false;
  invoices: any[] = []; // Replace with the actual invoice data
  invoiceNumber:any;
  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private snackbarService: SnackbarService,
    private router: Router, // Inject Router for navigation
  private activatedRoute:ActivatedRoute
  ) {
    this.transactionForm = this.fb.group({
      invoiceId: [null, Validators.required],
      paymentAmount: [0, [Validators.required, Validators.min(0.01)]],
      paymentDate: [null, Validators.required],
      paymentMode: ['BANK_TRANSFER', Validators.required],
      transactionReference: [''],
      invoiceNumber:[''],
      notes: ['']
    });
   
    // Extract `invoiceNumber` from the route parameters
  this.activatedRoute.paramMap.subscribe((params) => {
    const invoiceNumberParam = params.get('invoiceNumber');
    console.log('Extracted Invoice Number from URL:', invoiceNumberParam); // Debugging
    if (invoiceNumberParam) {
      this.invoiceNumber = invoiceNumberParam;
      this.transactionForm.patchValue({ invoiceNumber: this.invoiceNumber });
    }
  });
}
  
  ngOnInit():void{
    this.getInvoiceDetails(this.invoiceNumber )
  }

  onSubmit() {
    if (this.transactionForm.valid) {
      // const transactionData = this.transactionForm.value;

      const { invoiceNumber, ...transactionData } = this.transactionForm.value; // Exclude invoiceNumber


      
    //  Ensure date format includes milliseconds
    transactionData.paymentDate = new Date(transactionData.paymentDate).toISOString().split('Z')[0];

    // Remove invoiceNumber before sending
    // delete transactionData.invoiceNumber;
      
      this.apiService.addTransaction(transactionData).subscribe({
        next: (response: Response) => {
          console.log('Transaction added successfully', response);
          // Show success message
          this.snackbarService.openSnackBar('Transaction added successfully!', 'success');
          this.router.navigate(['/portal/org-admin/invoices']); // Navigate back to invoices list
        },
        error: (error) => {
          console.error('Error adding transaction', error);
          // Show error message
          this.snackbarService.openSnackBar('Error adding transaction', 'error');
        }
      });
    } else {
      console.error('Form is invalid');
      // Show error message for invalid form
      this.snackbarService.openSnackBar('Please fill in all required fields', 'error');
    }
  }


  

  // Optional: Method to go back or reset the form
  goBack(): void {

    this.transactionForm.reset(); // Reset the form fields
    this.isFormInvalid = false; // Reset the invalid flag
    this.router.navigate(['/portal/org-admin/invoices']);
  }

 

  getInvoiceDetails(id: number | string) {
    if (!id) {
      this.snackbarService.openSnackBar('Invalid Invoice Selected', 'error');
      return;
    }
  
    this.apiService.getInvoices(id).subscribe({
      next: (res: Response) => {
        if (res.statusCode === 200 && res.data) {
          console.log('88888888888888888888',res)
          const formatDate = (date: any) => new Date(date).toISOString().split('T')[0];
          const invoice = { 
            ...res.data,
            invoiceNumber: res.data.invoiceNumber || res.data.id, // Ensure correct invoice number

            dueDate: formatDate(res.data.dueDate),
            invoiceDate: formatDate(res.data.invoiceDate),
            projects: res.data.projects.toString(),
            resources: res.data.resources.toString()
          };
          this.transactionForm.patchValue(invoice);
        } else {
          this.snackbarService.openSnackBar('No invoice data found', 'error');
        }
      },
      error: (err) => {
        console.error('Error fetching invoice details:', err);
        this.snackbarService.openSnackBar('Error fetching invoice details', 'error');
      }
    });
  }


 
 
 


  
}
