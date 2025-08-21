import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';

@Component({
  selector: 'app-add-milestone-dialog',
  templateUrl: './add-milestone-dialog.component.html',
  styleUrls: ['./add-milestone-dialog.component.scss']
})
export class AddMilestoneDialogComponent {
  milestoneForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddMilestoneDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private apiService: ApiService,
    private snackbar: SnackbarService
  ) {
   this.milestoneForm = this.fb.group({
  projectId: [data.projectId],  // Change here
  deliveryItem: ['', Validators.required],
  startDate: ['', Validators.required],
  endDate: ['', Validators.required],
  deliveryDate: ['', Validators.required],
  receivedAmount: ['', [Validators.required, Validators.min(0)]],
});
  }

  onSubmit(): void {
    if (this.milestoneForm.valid) {
      const milestoneData = this.milestoneForm.value;
      this.apiService.addMilestone(milestoneData).subscribe({
        next: (res) => {
          this.snackbar.openSnackBar('Milestone added successfully!');
          this.dialogRef.close(res);
        },
        error: (err) => {
          this.snackbar.openSnackBar('Failed to add milestone');
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
