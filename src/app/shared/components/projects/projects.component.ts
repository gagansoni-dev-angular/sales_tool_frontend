import { Component, ElementRef, ViewChild } from '@angular/core';
import { GlobalConstants } from '../../global-constants';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Subscription, fromEvent } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';
import { CommonService } from '../../../services/common.service';
import { DatePipe } from '@angular/common';
import { MatDatepicker } from '@angular/material/datepicker';
import { AddMilestoneDialogComponent } from '../add-milestone/add-milestone-dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  GlobalConstants = GlobalConstants
  // projects = PROJECTS;
  @ViewChild('matPaginator') paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild('searchBox', { static: true }) searchBox!: ElementRef;

  dataSource: MatTableDataSource<any> = new MatTableDataSource();
  displayedColumns: string[] = ['srno','clientName', 'projectName', 'type','startDate','expectedEndDate', 'minimumExpected', 'actualProfit','leadBy', 'managedBy', 'action'];
  subscriptions: Subscription[] = [];
  dataLength!: number;
  searchKey: string = '';
  selectedType: string = '';

  searchBox$!: any;
  userProfile: any;
  fromDate: any = '';
  toDate: any = '';
  private datePipe = new DatePipe('en-US');
  

  constructor( private dialog: MatDialog,private router: Router, private apiService: ApiService, private snackbar: SnackbarService, private commonService: CommonService) {
    this.userProfile = this.commonService.getUserProfile()
  }
  // ngOnInit(): void {
  // }




  openAddMilestoneDialog(projectId: number): void {
    const dialogRef = this.dialog.open(AddMilestoneDialogComponent, {
      width: '500px',
      data: { projectId }
    });
  
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.snackbar.openSnackBar('Milestone added!');
        this.getAllProjects(); // Refresh the table if needed
      }
    });
  }











  ngAfterViewInit() {
    this.getAllProjects();
    this.searchBox$ = fromEvent(this.searchBox.nativeElement, 'input').pipe(
      map((event: any) => event.target.value),
      debounceTime(GlobalConstants.SEARCH_TIME)
    );
    this.subscriptions.push(
      this.searchBox$.subscribe(
        (value: any) => this.getAllProjects(),
        (err: any) => console.error(err),
      )
    )
  }

  addProject() {
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/projects/add'])
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/projects/add'])
    }
  }

  getAllProjects(sortBy: string = '', sortDir: string = ''): void {
    const pagination = {
      pageNumber: this.paginator?.pageIndex,
      pageSize: this.paginator?.pageSize,
      sortBy: sortBy,
      sortDir: sortDir,
      searchQuery: this.searchKey,
      fromDate: this.fromDate,
      toDate: this.toDate,
      type: this.selectedType
    }

    this.subscriptions.push(
      this.apiService.getAllProjects(pagination).subscribe(
        (projects: any) => {
          if (projects.statusCode == 200) {
            this.dataLength = projects.data.totalElements;
            this.dataSource = new MatTableDataSource(projects.data.content);
          } else {
            this.snackbar.openSnackBar(projects.message)
            this.dataLength = 0;
            this.dataSource = new MatTableDataSource();
          }
        },
        (error) => {
          // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
        }
      )
    )
  }

  onTypeChange() {
    this.getAllProjects();
  }

  pageChanged(e: any) {
    this.getAllProjects();
  }

  sortData(e: any) {
    this.getAllProjects(e.active, e.direction)
  }

  viewProject(proj: any) {
    this.commonService.setProj(proj)
    if (this.userProfile.role.id == 2) {
      this.router.navigate(['/portal/org-admin/projects/view'])
    }
    if (this.userProfile.role.id == 4) {
      this.router.navigate(['/portal/sales/projects/view'])
    }
  }

  applyFilter(e: any) {
    const filterValue = (e.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  dateSelected(d: number, e: any) {
    if (d == 1) {
      this.fromDate = this.datePipe.transform(e.target.value, 'yyyy-MM-dd')
    } else {
      this.toDate = this.datePipe.transform(e.target.value, 'yyyy-MM-dd')
    }
    if (this.fromDate && this.toDate) {
      if (this.toDate < this.fromDate) {
        this.snackbar.openSnackBar(GlobalConstants.CHOOSE_CORRECT_DATES)
      } else {
        this.getAllProjects();
      }
    }
  }

  clearSearch() {
    if (this.searchKey || this.fromDate || this.toDate) {
      this.searchKey = '';
      this.fromDate = '';
      this.toDate = '';
      this.selectedType = '';

      this.getAllProjects();
    }
  }

  ngOnDestroy(): void {
    if (this.subscriptions.length) {
      this.subscriptions.forEach(s => s.unsubscribe());
    }
  }

}
