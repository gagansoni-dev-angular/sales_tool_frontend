import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { GlobalConstants } from '../../../shared/global-constants';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Subscription } from 'rxjs';
import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';

@Component({
  selector: 'app-view-org',
  templateUrl: './view-org.component.html',
  styleUrl: './view-org.component.scss'
})
export class ViewOrgComponent {
  GlobalConstants = GlobalConstants;
  subscriptions: Subscription[] = [];
  
  constructor(@Inject(MAT_DIALOG_DATA) public data: any, private dialogRef: MatDialogRef<ViewOrgComponent>, private dialog: MatDialog,
    private ngxLoader: NgxUiLoaderService, private services: ApiService, private snackbar: SnackbarService) {
    }

  approve() {
    const confirm = this.dialog.open(ConfirmDialogComponent,
      { data: { type: GlobalConstants.CONFIRM_ORG_REQUEST, data: this.data } });
    confirm.afterClosed().subscribe(resp => {
      if (resp.confirm) {
        this.ngxLoader.start();
        this.subscriptions.push(
          this.services.approveOrgRequest({
            "orgRegistrationId": this.data.id,
            "status": "APPROVED"
          }).subscribe(
            response => {
              if (response.statusCode == 200) {
                this.ngxLoader.stop();
                this.snackbar.openSnackBar(response.message)
                this.dialogRef.close({ approved: true })
              } else {
                this.ngxLoader.stop();
                this.snackbar.openSnackBar(response?.message || 'Something went wrong.')
              }
            },
            (error) => {
              this.ngxLoader.stop();
              // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)

            }
          )
        )

      } else {

      }
    })
  }

  reject() {
    const confirm = this.dialog.open(ConfirmDialogComponent,
      { data: { type: GlobalConstants.REJECT_ORG_REQUEST, data: this.data } });
      confirm.afterClosed().subscribe((data)=>{
        console.log(data);
        
      })
  }

  cancel() {
    this.dialogRef.close({ confirm: true })
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

}
