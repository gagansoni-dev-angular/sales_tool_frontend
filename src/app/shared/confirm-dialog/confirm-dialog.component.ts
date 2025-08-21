import { Component, Inject, Injector } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { GlobalConstants } from '../global-constants';
import { ApiService } from '../../services/api.service';
import { Subscription } from 'rxjs';
import { SnackbarService } from '../../services/snackbar.service';
@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss'
})
export class ConfirmDialogComponent {
  GlobalConstants = GlobalConstants;
  msg!: string;
  file: any;
  private apiService: any;
  private snackbar: any;
  subscription: Subscription[] = [];
  comment!: string;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<ConfirmDialogComponent>, private injector: Injector) {
    this.msg = '';
    this.comment = '';
    if (data.type == GlobalConstants.EMP_FILE) {
      this.apiService = this.injector.get(ApiService);
      this.snackbar = this.injector.get(SnackbarService);
    }
  }

  close() {
    this.dialogRef.close({ confirm: false })
  }

  approve() {
    this.dialogRef.close({ confirm: true })
  }

  disable() {
    this.dialogRef.close({ confirm: true })
  }

  reject() {
    this.dialogRef.close({ confirm: false, msg: this.msg })
  }

  downloadSampleFile() {
    window.open('../../../assets/files/format_csv.csv', '_blank')
    // this.dialogRef.close()
  }

  fileSelected(e: any) {
    this.file = e.target.files[0]
  }

  uploadFile() {
    this.subscription.push(
      this.apiService.uploadEmpFile(this.file).subscribe(
        (resp: any) => {
          if (resp.statusCode == 200) {
            this.dialogRef.close()
          }
          this.snackbar.openSnackBar(resp.message)
        },
        (error: any) => {
          // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
        }
      )
    )
  }

  cancelInvoice() {
    this.dialogRef.close({ confirm: true, comment: this.comment })
  }

  ngOnDestroy() {
    if (this.subscription.length) {
      this.subscription.forEach(s => s.unsubscribe())
    }
  }

}
