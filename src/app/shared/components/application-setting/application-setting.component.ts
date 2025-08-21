import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';
import { Response } from '../../../models/response';
import { GlobalConstants } from '../../global-constants';
import { Router } from '@angular/router';

@Component({
  selector: 'app-application-settings',
  templateUrl: './application-setting.component.html',
  styleUrls: ['./application-setting.component.scss']
})
export class ApplicationSettingComponent implements OnInit, OnDestroy {

  GlobalConstants = GlobalConstants;
  subscriptions: Subscription[] = [];
  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = ['seatingCharge', 'profitValue', 'createdDate','updatedDate', 'action'];
  settingForm!: FormGroup;
  isEditing: boolean = false;
  selectedSettingId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router,
    private snackbar: SnackbarService
  ) {
    this.settingForm = this.fb.group({
      seatingCharge: ['', [Validators.required, Validators.min(0)]],
      profitValue: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.getSettings();
  }

  getSettings(): void {
    this.subscriptions.push(
      this.apiService.getAllSettings().subscribe(
        (res: Response) => {
          if (res.statusCode === 200) {
            this.dataSource = new MatTableDataSource(res.data);
          }
        },
        () => this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
      )
    );
  }

  editSetting(setting: any): void {
    this.settingForm.patchValue({
      seatingCharge: setting.seatingCharge,
      profitValue: setting.profitValue
    });
    this.selectedSettingId = setting.id;
    this.isEditing = true;
  }

  onSubmit(): void {
    if (this.settingForm.invalid) return;

    const payload = this.settingForm.value;

    const request$ = this.isEditing
      ? this.apiService.updateSetting(this.selectedSettingId!, payload)
      : this.apiService.addSetting(payload);

    this.subscriptions.push(
      request$.subscribe(
        (res: Response) => {
          if (res.statusCode === 200) {
            this.snackbar.openSnackBar(res.message);
            this.getSettings();
            this.clearForm();
          }
        },
        () => this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
      )
    );
  }

  deleteSetting(setting: any): void {
    this.subscriptions.push(
      this.apiService.deleteSetting(setting.id).subscribe(
        (res: Response) => {
          if (res.statusCode === 200) {
            this.snackbar.openSnackBar(res.message);
            this.getSettings();
          }
        },
        () => this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
      )
    );
  }

  clearForm(): void {
    this.settingForm.reset();
    this.selectedSettingId = null;
    this.isEditing = false;
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}
