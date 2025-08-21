// import { Component, Inject } from '@angular/core';
// import { GlobalConstants } from '../../global-constants';
// import { SnackbarService } from '../../../services/snackbar.service';
// import { ApiService } from '../../../services/api.service';
// import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
// import { Subscription } from 'rxjs';
// import { DatePipe } from '@angular/common';

// @Component({
//   selector: 'app-reports',
//   templateUrl: './reports.component.html',
//   styleUrl: './reports.component.scss'
// })
// export class ReportsComponent {
//   GlobalConstants = GlobalConstants
//   Subscription$:Subscription[]=[];
//   startDate!:string;
//   endDate!:string;
//   datePipe = new DatePipe('en-US');
//   reportData:any;

//   fakeData = {
//     "statusCode": 200,
//     "message": "Success",
//     "data": {
//         "expenses": [
//             {
//                 "totalExpenseAmount": 45000.0
//             },
//             {
//                 "totalExpenseAmount": 65000.0
//             }
//         ],
//         "income": [
//             {
//                 "totalIncome": 100000.0,
//                 "noOfMonths": 1,
//                 "clientName": "Datamatics",
//                 "projectStartDate": "2024-04-23",
//                 "projectEndDate": "2024-05-31",
//                 "projectName": "Education Loan",
//                 "noOfDays": 38
//             },
//             {
//                 "totalIncome": 150000.0,
//                 "noOfMonths": 1,
//                 "clientName": "Datamatics",
//                 "projectStartDate": "2024-06-01",
//                 "projectEndDate": null,
//                 "projectName": "Education Loan",
//                 "noOfDays": 34
//             }
//         ],
//         "isWorking": true,
//         "employeeName": "Palash Trivedi",
//         "reportRange": "01 01 24-31 07 24"
//     }
// };

//   constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<ReportsComponent>, private apiService: ApiService, private snackbar:SnackbarService){
//   // this.reportData = this.fakeData.data;
//   }
  
//   dateChange(){
//     if(this.startDate && this.endDate){
//       this.getReport(this.datePipe.transform(this.startDate,'dd-MM-yyyy'), this.datePipe.transform(this.endDate,'dd-MM-yyyy'))
//     }
//   }

//   getReport(start:any,end:any){
//     this.Subscription$.push(
//       this.apiService.getEmployeeReport(this.data.emp.employeeCode,{startDate:start,endDate:end}).subscribe(
//         (r:any)=>{
//           if(r.statusCode == 200){
//             this.reportData = r.data
//           } else {
//             this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG);
//           }
//         },
//         (err:any)=>{},
//       )
//     )    
//   }

//   ngOnDestroy(){
//     if(this.Subscription$.length){
//       this.Subscription$.forEach(s=>s.unsubscribe())
//     }
//   }
  
// }
