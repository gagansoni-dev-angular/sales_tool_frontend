import { ChangeDetectorRef, Component, EventEmitter, Inject, Output, ViewContainerRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CommonService } from '../../../services/common.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Output() togglesidenav = new EventEmitter<boolean>(true);
  userDetails: any;
  uName: string = '';
  uRole: string = '';
  vcr = Inject(ViewContainerRef);
  constructor(private dialog: MatDialog, private route: Router, private commonService: CommonService, private changeDetectorRef: ChangeDetectorRef) { }

  ngAfterViewInit(): void {
    this.userDetails = this.commonService.getUserDetails();
    this.uName = this.userDetails.name;
    this.uRole = this.userDetails.roleName.replace('_', ' ')
    this.changeDetectorRef.detectChanges();
  }
  async openDialog(type: any) {
    let component: any;
    const options = { disableClose: true };
    if (type == 'profile') {
      const { UpdateProfileComponent } = await import('../../components/update-profile/update-profile.component');
      component = UpdateProfileComponent;
    }
    if (type == 'password') {
      const { ResetPasswordComponent } = await import('../../components/reset-password/reset-password.component');
      component = ResetPasswordComponent;
    }
    this.dialog.open(component, options)
  }
  toggleSidenav() {
    this.togglesidenav.emit()
  }
  logout() {
    this.commonService.logout();
  }
}
