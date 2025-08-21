import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ApiService } from '../../../services/api.service';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { GlobalConstants } from '../../../shared/global-constants';
import { SnackbarService } from '../../../services/snackbar.service';
import { ViewOrgComponent } from '../view-org/view-org.component';
@Component({
  selector: 'app-requests',
  templateUrl: './requests.component.html',
  styleUrl: './requests.component.scss'
})
export class RequestsComponent implements AfterViewInit, OnInit {
  GlobalConstants = GlobalConstants;
  dataSource: MatTableDataSource<any>;
  displayedColumns: string[] = ['id', 'name', 'phoneNumber', 'email', 'action'];

  // @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  subscriptions: Subscription[];
  tempOrgList: any[] = [];
  constructor(private services: ApiService, private dialog: MatDialog, private snackbar: SnackbarService) {
    this.subscriptions = [];
    this.dataSource = new MatTableDataSource();
  }

  ngOnInit(): void {
    this.getRequest()
  }

  ngAfterViewInit() {
    // this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  getRequest() {
    let params = {
      pNumber: 0,
      pSize: 100
    }
    this.subscriptions.push(
      this.services.getAllPendingRequest().subscribe((res: any) => {
        this.tempOrgList = res.data
        this.dataSource = new MatTableDataSource(this.tempOrgList);
      })
    )
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  viewOrg(row: any) {
    const viewOrgDialog = this.dialog.open(ViewOrgComponent, { data: row });
    viewOrgDialog.afterClosed().subscribe(
      (resp) => {
        if (resp.approved) {
          this.tempOrgList.splice(this.tempOrgList.indexOf(row), 1)
          this.dataSource = new MatTableDataSource(this.tempOrgList);
        } else {

        }
      }
    )
  }

  ngOnDestroy(): void {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(sub => sub.unsubscribe())
    }
  }

}
