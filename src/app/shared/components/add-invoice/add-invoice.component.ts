import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { GlobalConstants } from '../../global-constants';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Response } from '../../../models/response';
import { DatePipe } from '@angular/common';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { SnackbarService } from '../../../services/snackbar.service';

@Component({
  selector: 'app-add-invoice',
  templateUrl: './add-invoice.component.html',
  styleUrls: ['./add-invoice.component.scss', '../../../shared/styles/common.scss']
})
export class AddInvoiceComponent {
  [x: string]: any;
  GlobalConstants = GlobalConstants
  subscriptions: Subscription[] = [];
  type!: string;
  invoiceForm!: FormGroup;
  isFormInvalid: boolean = false;
  view!: boolean;
  activeClients: any[] = [];
  clientProjects: any[] = [];

  datePipe = new DatePipe('en-US');
  statuses = GlobalConstants.INVOICE_STATUSES;
  transactionHistory: any[] = [];
  selectedProjects: any[] = [];

  constructor(private readonly fb: FormBuilder, private readonly api: ApiService, private readonly router: Router, private readonly route: ActivatedRoute,
    private readonly loader: NgxUiLoaderService, private readonly snackbar: SnackbarService) {
    this.type = this.route?.snapshot?.paramMap?.get('type') as string;
    this.view = this.type == 'add' ? false : true;
    this.invoiceForm = this.fb.group({
      invoiceNumber: ['', [Validators.required]],
      clientId: ['', [Validators.required]],  // Store client ID

      clientName: ['', [Validators.required]],
      resources: ['', [Validators.required]],
      projects: ['', [Validators.required]],
      isTaxable: [false, [Validators.required]],
      dueDate: ['', [Validators.required]],
      invoiceDate: [this.datePipe.transform(new Date(), 'yyyy-MM-dd'), [Validators.required]],
      totalAmount: [0, [Validators.required]],
      paidAmount: [0, [Validators.required]],
      remainingAmount: [0, [Validators.required]],
      invoiceStatus: [GlobalConstants.PENDING, [Validators.required]],
      amount: [0, [Validators.required]],
      tdsPercentage: [10, [Validators.required]],
      projectEmployeeDetails: this.fb.array([])
    });



    // Update the clientName subscription to call getClientprojects properly
    this.subscriptions.push(
      this.form['clientName'].valueChanges.subscribe((clientName) => {
        console.log('Selected Client Name:', clientName);

        if (clientName && !this.view) {
          // Ensure proper comparison
          const selectedClient = this.activeClients.find(c => c.id === Number(clientName));

          console.log('Found Client:', selectedClient);

          if (selectedClient) {
            this.invoiceForm.get('clientId')?.patchValue(selectedClient.id);
            this.getClientprojects(selectedClient.id);
          }
        }
      })
    );






    this.subscriptions.push(
      this.form['isTaxable'].valueChanges.subscribe((v) => {
        const val = this.invoiceForm.value
        if (v) {
          this.invoiceForm.patchValue(v);

        }
      },
        (err) => {
          console.log(err)
        }
      )
    )

    this.subscriptions.push(
      this.form['amount'].valueChanges.subscribe((v) => {
        const val = this.invoiceForm.value
        if (v) {
          this.calculateGstAmount(val.isTaxable);
        }
      },
        (err) => {
          console.log(err)
        }
      )
    )

    // this.subscriptions.push(
    //   this.form['totalAmount'].valueChanges.subscribe((v) => {
    //     const val = this.invoiceForm.value

    //     if (v) {
    //       this.invoiceForm.patchValue({ remainingAmount: v - val.paidAmount })
    //     }
    //   },
    //     (err) => {
    //       console.log(err)
    //     }
    //   )
    // )

    this.subscriptions.push(
      this.form['paidAmount'].valueChanges.subscribe((v) => {
        const val = this.invoiceForm.value
        if (val.totalAmount && v) {
          this.invoiceForm.patchValue({ remainingAmount: (val.totalAmount - v).toFixed(2) })
        }
      },
        (err) => {
          console.log(err)
        }
      )
    )

    this.subscriptions.push(
      this.form['tdsPercentage'].valueChanges.subscribe((tdsPercentage) => {
        this.calculateTotalAmount();
      })
    );






    // this.subscriptions.push(
    //   this.form['remainingAmount'].valueChanges.subscribe((v) => {
    //     const val = this.invoiceForm.value;
    //     if (val.totalAmount && val.paidAmount) {
    //       this.invoiceForm.patchValue({ remainingAmount: val.totalAmount - val.paidAmount });
    //     }
    //   },
    //     (err) => {
    //       console.log(err);
    //     }
    //   )
    // );


  }

  ngOnInit() {

    if (this.view) {
      this.getInvoiceDetails(this.type)
      this.getTransactionHistory(this.type)

    }

    else {
      this.getAllActiveClients();
    }
    // Ensure remaining amount updates when totalAmount changes
    this.calculateTotalAmount();
  }

  getTransactionHistory(invoiceId: string | number) {
    this.api.getTransactionByInvoiceId(invoiceId).subscribe(
      (response: any) => {
        console.log(invoiceId)
        if (response && response.statusCode === 200 && Array.isArray(response.data)) {
          this.transactionHistory = response.data; // Ensure it's assigned as an array
          console.log(response);

        } else {
          console.warn('Unexpected response structure or no data array:', response);
          this.transactionHistory = []; // Assign an empty array if data is missing
        }
      },
      (error: any) => {
        console.error('Error fetching transaction history:', error);
        this.transactionHistory = [];
      }
    );
  }

  get form() {
    return this.invoiceForm.controls;
  }

  get projectEmployeeDetailsArr():FormArray {
    return this.invoiceForm.get('projectEmployeeDetails') as FormArray;
  }

  get addprojectEmployeeDetails():FormGroup{
    return this.fb.group({
      // employeeClientTransactionId:'',
        workingEmployeeCode: '',
          selectedEmployeeCode: '',
          selectedEmployeeName: '',
          workingEmployeeName: '',
          projectName: '',
          // charges: 0,
          clientBudget: 0
    })
  }

  removeEmp(index: number):void {
    this.projectEmployeeDetailsArr.removeAt(index)
  }

  getAllActiveClients() {
    this.subscriptions.push(
      this.api.getAllActiveClients().subscribe(
        (response: Response) => {
          if (response.statusCode == 200) {
            console.log('Active Clients:', response.data.content);
            this.activeClients = response.data.content.map((client: any) => ({
              id: client.cid, // Map `cid` to `id`
              name: client.name
            }));

            // Ensure the client dropdown updates properly
            if (this.activeClients.length === 0) {
              console.warn('No active clients found.');
            }
          }
        },
        (error) => {
          console.error('Error fetching active clients:', error);
        }
      )
    );
  }

  saveInvoice() {
    try {
      if (this.invoiceForm.valid) {
        this.loader.start();
        const invoiceValues: any = this.invoiceForm.value;
        invoiceValues.resources = invoiceValues.resources.split(',');
        invoiceValues.dueDate = new Date(invoiceValues.dueDate).toISOString();
        invoiceValues.invoiceDate = new Date(invoiceValues.invoiceDate).toISOString();
        invoiceValues.amount = parseInt(invoiceValues.amount.toFixed(2));
        invoiceValues.paidAmount = parseInt(invoiceValues.paidAmount.toFixed(2));
        // invoiceValues.projects = [invoiceValues.projects]
        invoiceValues.projectEmployeeDetails.forEach((item:any)=>{
          delete item.selectedEmployeeName
          delete item.workingEmployeeName
        })

        console.log('invoiceValues: ',invoiceValues);
        
        this.subscriptions.push(
          this.api.saveInvoice(invoiceValues).subscribe(
            (response: Response) => {
              if (response.statusCode == 200) {
                if (response.data) {
                  this.goBack();
                }
                this.snackbar.openSnackBar(response.message)
                this.loader.stop();
              } else {
                this.snackbar.openSnackBar(response.message || GlobalConstants.SOMETHING_WENT_WRONG);
                this.loader.stop();
              }

            },
            (err) => {
              this.loader.stop();
              const errorMsg = err?.error?.message || GlobalConstants.SOMETHING_WENT_WRONG;
              this.snackbar.openSnackBar(errorMsg);
            }
          )
        )
      } else {
        this.isFormInvalid = true;
      }
    } catch (e) {
      console.log(e);

    }

  }

  updateInvoice() {
    try {
      if (this.invoiceForm.valid) {
        this.loader.start();
        const invoiceValues: any = this.invoiceForm.value;
        invoiceValues.resources = invoiceValues.resources.split(',');
        // invoiceValues.projects = invoiceValues.projects.split(',');
        //  invoiceValues.projects = [invoiceValues.projects]
        invoiceValues.dueDate = new Date(invoiceValues.dueDate).toISOString();
        invoiceValues.invoiceDate = new Date(invoiceValues.invoiceDate).toISOString();
          invoiceValues.projectEmployeeDetails.forEach((item:any)=>{
          delete item.selectedEmployeeName
          delete item.workingEmployeeName
        })
        this.subscriptions.push(
          this.api.editInvoice(invoiceValues).subscribe(
            (response: Response) => {
              if (response.statusCode == 200) {

                this.loader.stop();
                this.goBack();
                this.snackbar.openSnackBar(response.message);
              }
            },
            (err) => {
              this.loader.stop();
              this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG ?? 'Something Went Wrong.')
            }
          )
        )
      } else {
        this.isFormInvalid = true;
      }
    } catch (e) {

    }

  }

  getInvoiceDetails(id: number | string) {
    this.subscriptions.push(
      this.api.getInvoices(id).subscribe(
        (res: Response) => {
          console.log(res);

          if (res.statusCode == 200) {
            const formateDate = (date: any) => this.datePipe.transform(date, 'yyyy-MM-dd')
            const invoice = { ...res.data, dueDate: formateDate(res.data.dueDate), invoiceDate: formateDate(res.data.invoiceDate), projects: res.data.projects.toString(), resources: res.data.resources.toString() }

            remainingAmount: res.data.remainingAmount // Use API response for remainingAmount

            console.log('****************', invoice);

            this.invoiceForm.get('isTaxable')?.patchValue(invoice.isTaxable);
            invoice.projectEmployeeDetails.forEach(
              (item:any)=>{ this.projectEmployeeDetailsArr.push(this.addprojectEmployeeDetails)}
            )
            this.invoiceForm.patchValue(invoice);

            if (invoice.invoiceId) {  // Ensure invoiceId exists
              this.getTransactionHistory(invoice.invoiceId);
            } else {
              console.warn("Invoice ID not found in API response.");
            }

          }
        }
      )
    )
  }

  getClientprojects(clientId: string) {
    console.log('Fetching projects for Client ID:', clientId);
    this.api.getProjectByClient(clientId).subscribe(
      (response: Response) => {
        if (response.statusCode == 200) {
          console.log('Projects Found:', response.data);
          this.clientProjects = response.data; // Ensure this updates
        } else {
          console.warn('No projects found for this client:', response);
          this.clientProjects = [];
        }
      },
      (error) => {
        console.error('Error fetching client projects:', error);
        this.clientProjects = [];
      }
    );
  }

  goBack() {
    this.router.navigate(['/portal/org-admin/invoices'])
  }

  ngOnDestroy() {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe());
    }
  }

  onProjectChange(event: any): void {
    // const selectedProjectName = event.value; // was using when multiple projects were selected
    const selectedProjectName = event.target.value;
    console.log('selectedProjectName: ', selectedProjectName);
    const selectedProject = this.clientProjects.filter(project => selectedProjectName.includes(project.projectName));
    this.selectedProjects = selectedProject;
    this.projectEmployeeDetailsArr.clear()
    this.selectedProjects[0].projectEmployeeDetails.forEach((emp: any) => {
      this.projectEmployeeDetailsArr.push(
        this.fb.group({
          workingEmployeeCode: emp.workingEmployeeCode,
          selectedEmployeeCode: emp.selectedEmployeeCode,
          selectedEmployeeName: emp.selectedEmployeeName,
          workingEmployeeName: emp.workingEmployeeName,
          projectName: this.selectedProjects[0].projectName,
          // charges: 0,
          clientBudget: 0
        })
      )
    })
    console.log(this.invoiceForm.value);
    const projectEmployees = selectedProject
      .flatMap(project => project.projectEmployeeDetails.map(
        (detail: { selectedEmployeeName: any }) => detail.selectedEmployeeName
      ))
      .join(", ");
    this.invoiceForm.get('resources')?.patchValue(projectEmployees);
  }

  taxableAmount(event?: any): void {
    if (event.target.checked) {
      this.invoiceForm.get('isTaxable')?.patchValue(true);

    }
    else {
      this.invoiceForm.get('isTaxable')?.patchValue(false);
    }
    this.calculateGstAmount(this.invoiceForm.get('isTaxable')?.value)
  }

  calculateGstAmount(taxable: boolean): void {
    if (taxable) {
      //  const gstAmount = (18/100)*this.invoiceForm.get('amount')?.value;
      //   this.invoiceForm.get('totalAmount')?.patchValue(this.invoiceForm.get('amount')?.value + gstAmount);
      this.calculateTotalAmount();
    }
    else {
      // this.invoiceForm.get('gstAmount')?.patchValue(0);
      // this.invoiceForm.get('totalAmount')?.patchValue(this.invoiceForm.get('amount')?.value);
      this.calculateTotalAmount();
    }
  }

  calculateTotalAmount(): void {
    let amount = this.invoiceForm.get('amount')?.value || 0;
    let isTaxable = this.invoiceForm.get('isTaxable')?.value;
    let tdsPercentage = this.invoiceForm.get('tdsPercentage')?.value || 0;
    let paidAmount = this.invoiceForm.get('paidAmount')?.value || 0; // Get paid amount


    // Get the GST amount from the form
    let gstAmount = isTaxable ? (18 / 100) * amount : 0;

    // Calculate TDS on amount (excluding GST)
    let tdsAmount = (tdsPercentage / 100) * amount;

    // Final Total Amount Calculation: (Amount - TDS) + GST
    let totalAmount = (amount - tdsAmount) + gstAmount;


    // Calculate remaining amount
    let remainingAmount = totalAmount - paidAmount;
    if (remainingAmount < 0) {
      remainingAmount = 0; // Prevent negative values
    }

    // Update the form field
    this.invoiceForm.patchValue({
      totalAmount: totalAmount.toFixed(2),
      remainingAmount: remainingAmount.toFixed(2)

    });


  }



}
