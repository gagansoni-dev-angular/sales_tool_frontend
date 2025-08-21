import { Component, HostListener } from '@angular/core';
import { EventDate } from './date';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GlobalConstants } from '../../global-constants';
import { Subscription, debounceTime, distinctUntilChanged, fromEvent, switchMap } from 'rxjs';
import { ApiService } from '../../../services/api.service';
import { SnackbarService } from '../../../services/snackbar.service';
import { DatePipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { CommonService } from '../../../services/common.service';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { Response } from '../../../models/response';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss', '../../../shared/styles/common.scss']
})

export class CalendarComponent {
  GlobalConstants = GlobalConstants;
  currentDate: Date = new Date();
  currentMonth!: number; //month displayed on screen
  currentYear!: number; //year displayed on screen
  todayDate!: number;

  daysInMonth: any[] = [];
  days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  monthNames: string[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  currentEvent: any = {};
  currentActivity: any = {};
  // backgroundColors: string[] = ['#ffc382', '#adf786', '#f5f786', '#86f7ec', '#f68bf7', '#ffa1a1'];
  // textColors: string[] = ['#000000', '#8f1a00', '#855503', '#850323', '#050475', '#0b4a01'];

  backgroundColors: string[] = ['#adf786', '#86f7ec', 'red', '#ffc382'];
  textColors: string[] = ['#850323', '#8f1a00', '#ffff', '#000000'];

  activityType = GlobalConstants.ACTIVITY_TYPES;
  activityStatus: string[] = GlobalConstants.ACTIVITY_STATUSES;
  activityBackground: string = this.backgroundColors[0]
  activityText: string = this.textColors[0]
  activityForm!: FormGroup;
  subscriptions$: Subscription[] = [];
  AllActivities$!: Subscription;
  employees!: any[];
  datePipe: DatePipe;
  searchKey: string = '';
  invalidForm: boolean = false;
  updateAct: boolean = false;
  userProfile!: any;
  actOpened:boolean = false;

  @HostListener('document:keydown.escape', ['$event']) onKeydownHandler(event: KeyboardEvent) {
    const box: any = document.getElementById(`popup-box`);
    box.style.display = "none";
    this.actOpened = false;
  }

  @HostListener('mousewheel', ['$event']) onMouseWheelScroll(event: any) {
    if(!this.actOpened){
    if (event.wheelDelta >= 0) {
      this.nextMonth()
    } else {
      this.previousMonth()
    }
    }
  }

  constructor(private fb: FormBuilder, private apiService: ApiService, private snackbar: SnackbarService, private dialog: MatDialog, private commonService: CommonService) {
    this.activityForm = fb.group({
      activityDetails: ['', [Validators.required]],
      activityType: ['', [Validators.required]],
      activityDate: ['', [Validators.required]],
      backgroundColour: [''],
      textColour: [''],
      activityStatus: ['', [Validators.required]],
      employeeDetails: ['', [Validators.required]],
      activityEndTime: ['', [Validators.required]],
      activityStartTime: ['', [Validators.required]],
      clientName: ['', [Validators.required]]
    })
    this.setCurrentDate();
    this.generateCalendar();
    this.datePipe = new DatePipe('en-US');
    this.userProfile = this.commonService.getUserProfile();
  }

  ngOnInit(): void {
    this.getAllActiveEmployees();
 
  }

  ngAfterViewInit() {
    this.getAllActivities()
  }

  getAllActiveEmployees(): void {
    this.subscriptions$.push(
      this.apiService.getAllActiveEmployees().subscribe(
        (response: any) => {
          if (response.statusCode == 200) {
            this.employees = response.data;
          }
        },
        (error: any) => {
          // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
        }
      )
    )
  }

  activityTimeout:any;

  getAllActivities(): void {
    const data = {
      fromDate: this.datePipe.transform(this.daysInMonth[0].date, 'dd-MM-yyyy'),
      toDate: this.datePipe.transform(this.daysInMonth[this.daysInMonth.length - 1].date, 'dd-MM-yyyy'),
    }
    if (this.AllActivities$) {
      this.AllActivities$.unsubscribe();
    }
    if(this.activityTimeout){
      clearTimeout(this.activityTimeout)
    }
    this.activityTimeout = setTimeout(()=>{
       this.AllActivities$ = this.apiService.getAllActivities(data).subscribe(
      (response: any) => {
        if (response.statusCode == 200) {
          response.data.forEach((d: any) => {
            const date = new Date(d.activityDate)
            const eventDay = this.daysInMonth.find(dm => dm.day == date.getDate() && dm.month == date.getMonth());
            eventDay.activities.push(d)
          })
        }
      },
      (error: any) => {
        // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
      }
    )
    },400)
  }

  setCurrentDate() {
    this.currentMonth = this.currentDate.getMonth();
    this.currentYear = this.currentDate.getFullYear();
    this.todayDate = this.currentDate.getDate();
  }

  generateCalendar() {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const currentMonthLastDat = new Date(this.currentYear, this.currentMonth + 1, 0);
    const numberOfDays = currentMonthLastDat.getDate();

    this.daysInMonth = [];
    let prevMonth = this.currentMonth - 1;
    prevMonth = prevMonth < 0 ? 11 : prevMonth;
    let preYear = prevMonth == 11 ? this.currentYear - 1 : this.currentYear;

    let nextMonth = this.currentMonth + 1;
    nextMonth = nextMonth > 11 ? 0 : nextMonth;
    let nextYear = nextMonth == 0 ? this.currentYear + 1 : this.currentYear;

    const lastMonthLastDay = new Date(preYear, prevMonth + 1, 0).getDate();

    if (firstDay.getDay() > 0) {
      let tempLDay: number = lastMonthLastDay;
      let tempArr = [];
      for (let i = firstDay.getDay(); i > 0; i--) {
        tempArr.push({ day: tempLDay, date: new Date(preYear, prevMonth, tempLDay), class: 'prev-dates', activities: [] });
        tempLDay--;
      }
      this.daysInMonth = tempArr.reverse();
    }

    for (let i = 1; i <= numberOfDays; i++) {
      this.daysInMonth.push({ day: i, date: new Date(this.currentYear, this.currentMonth, i), class: 'current-dates', activities: [] });
    }

    if (currentMonthLastDat.getDay() < 6) {
      let d = 1;
      for (let i = currentMonthLastDat.getDay(); i < 6; i++) {
        this.daysInMonth.push({ day: d, date: new Date(nextYear, nextMonth, d), class: 'next-dates', activities: [] });
        d++;
      }
    }

    this.daysInMonth.forEach(d => {
      d.weekday = d?.date?.getDay();
      d.month = d?.date?.getMonth();
      d.year = d?.date?.getFullYear();
    })

  }

  previousMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar();
    this.getAllActivities();
  }

  nextMonth() {
    const curr1 = {currM:this.currentDate.getMonth() === 11?0:this.currentDate.getMonth(), currY:this.currentDate.getFullYear()};
    const curr2 = {currM:this.currentMonth, currY:this.currentYear};

    if(curr2.currM === curr1.currM+1 && curr1.currY<=curr2.currY){
      this.snackbar.openSnackBar('You can add activity from current to next month only.')
    } else {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar();
    this.getAllActivities();
    }
  }

  openNewActivity(event: any, day: any, i?: number) {
    if (day.month != this.currentMonth) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      this.activityForm.reset();
      this.invalidForm = false;
      this.currentEvent = day;
      this.activityBackground = this.backgroundColors[0];
      this.activityText = this.textColors[0];
      this.activityForm.patchValue({
        activityDate: this.datePipe.transform(day.date, 'yyyy-MM-dd'),
        backgroundColour: this.activityBackground,
        textColour: this.activityText,
        activityStatus: this.activityStatus[0]
      });
      this.openPopup(event);
    }
    // if (day.year >= this.currentDate.getFullYear()) {
    //   if (day.month >= this.currentDate.getMonth()) {
        
    //       if (day.month != this.currentMonth) {
    //         event.preventDefault();
    //         event.stopPropagation();
    //       } else {
    //         this.activityForm.reset();
    //         this.invalidForm = false;
    //         this.currentEvent = day;
    //         this.activityBackground = this.backgroundColors[0];
    //         this.activityText = this.textColors[0];
    //         this.activityForm.patchValue({
    //           activityDate: this.datePipe.transform(day.date, 'yyyy-MM-dd'),
    //           backgroundColour: this.activityBackground,
    //           textColour: this.activityText,
    //           activityStatus: this.activityStatus[0]
    //         });
    //         this.openPopup(event);
    //       }
          
    //     if (day.month == this.currentDate.getMonth() && day.day < this.currentDate.getDate()) {
    //       this.snackbar.openSnackBar("Can't add activity in previous date.")
    //       event.preventDefault();
    //       event.stopPropagation();
    //     } else {

    //       this.activityForm.reset();
    //       this.invalidForm = false;
    //       this.currentEvent = day;
    //       this.activityBackground = this.backgroundColors[0];
    //       this.activityText = this.textColors[0];
    //       this.activityForm.patchValue({
    //         activityDate: this.datePipe.transform(day.date, 'yyyy-MM-dd'),
    //         backgroundColour: this.activityBackground,
    //         textColour: this.activityText,
    //         activityStatus: this.activityStatus[0]
    //       });
    //       this.openPopup(event);

    //       // if (day.month != this.currentMonth) {
    //       //   event.preventDefault();
    //       //   event.stopPropagation();
    //       // } else {
    //       //   this.activityForm.reset();
    //       //   this.invalidForm = false;
    //       //   this.currentEvent = day;
    //       //   this.activityBackground = this.backgroundColors[0];
    //       //   this.activityText = this.textColors[0];
    //       //   this.activityForm.patchValue({
    //       //     activityDate: this.datePipe.transform(day.date, 'yyyy-MM-dd'),
    //       //     backgroundColour: this.activityBackground,
    //       //     textColour: this.activityText,
    //       //     activityStatus: this.activityStatus[0]
    //       //   });
    //       //   this.openPopup(event);
    //       // }
          
    //     }

    //   } else {
    //     this.snackbar.openSnackBar("Can't add activity in previous month.")
    //     event.preventDefault();
    //     event.stopPropagation();
    //   }
    // } else {
    //   this.snackbar.openSnackBar("Can't add activity in previous year.")
    //   event.preventDefault();
    //   event.stopPropagation();
    // }
  }

  openPopup(event: any) {
    const box: any = document.getElementById(`popup-box`);
    let left = (event.clientX - 200);
    let top = (event.clientY - (box.offsetHeight / 2));
    if (left > 500) {
      left = 500;
    }
    if (top > 50) {
      top = 50;
    }
    box.style.display = "block";
    box.style.left = `${left}px`;
    box.style.top = `${top}px`;
    this.actOpened = true;
  }

  openActivity(event?: any, a?: any, day?: any) {
    this.updateAct = true;
    event.stopPropagation();
    this.currentEvent = day;
    this.currentActivity = a;
    this.activityForm.addControl('id', this.fb.control(''));
    console.log(a);
    if(a.activityStatus != this.activityStatus[0]){
      this.activityForm.addControl('notes', this.fb.control('',Validators.required));
    }
    this.activityForm.patchValue(a);

    if (a.createdBy != this.userProfile.id) {
      this.activityForm.disable();
    }
    this.activityBackground = a.backgroundColour;
    this.activityText = a.textColour;
    this.openPopup(event)
  }

  hide(e?: any, i?: number) {
    const box: any = document.getElementById(`popup-box`);
    box.style.display = "none";
    this.activityForm.reset();
    this.activityBackground = this.backgroundColors[0]
    this.activityText = this.textColors[0];
    this.updateAct = false;
    this.activityForm.removeControl('id');
    this.activityForm.removeControl('notes'),
    this.activityForm.enable();
    this.currentActivity = {};
    this.actOpened = false;
  }

  colorSelected(c: string) {
    this.activityBackground = c;
    this.activityForm.patchValue({ backgroundColour: c });
  }

  textColorSelected(c: string) {
    this.activityText = c
    this.activityForm.patchValue({ textColour: c });
  }

  createActivity() {
    if (this.activityForm.valid) {
      this.subscriptions$.push(
        this.apiService.createActivity(this.activityForm.value).subscribe(
          (resp) => {
            if (resp.statusCode == 200) {
              this.hide()
              this.snackbar.openSnackBar(resp.message)
              let dt = new Date(resp.data.activityDate)
              this.daysInMonth.find(d => d.day == dt.getDate() && d.month == dt.getMonth()).activities.push(resp.data)
              this.invalidForm = false;
            } else {
              this.snackbar.openSnackBar(resp.message)

            }
          },
          (error) => {
            // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
          }
        )
      )
    } else {
      this.invalidForm = true;
      this.snackbar.openSnackBar(GlobalConstants.FILL_ALL_REQ_FIELDS)
    }
  }

  updateActivity() {
    if (this.activityForm.valid) {
      this.subscriptions$.push(
        this.apiService.updateActivity([this.activityForm.value]).subscribe(
          (resp: any) => {
            if (resp.statusCode == 200) {
              this.snackbar.openSnackBar(resp.message);
              let dt = new Date(resp.data[0].activityDate);
              let day = this.daysInMonth.find(d => d.day == dt.getDate() && d.month == dt.getMonth())
              let a = day.activities.find((d: any) => d.id == this.activityForm.value.id)
              for (let prop in a) {
                a[prop] = resp.data[0][prop]
              }
              this.hide();
              this.activityForm.removeControl('notes')
            }
          },
          (error) => {
          }
        )
      )
    } else {
      this.invalidForm = true;
      this.snackbar.openSnackBar(GlobalConstants.FILL_ALL_REQ_FIELDS)
    }

  }

  statusSelected(e: any) {
    const index = e.target.selectedIndex - 1;
    this.activityForm.patchValue({
      backgroundColour: this.backgroundColors[index],
      textColour: this.textColors[index]
    })
    if (e.target.value != this.activityStatus[0]) {
      this.activityForm.addControl('notes', this.fb.control('', Validators.required))
    } else {
      this.activityForm.removeControl('notes')
    }
  }

  deleteAct(e: any, a: any, day: any) {
    e.stopPropagation();

    const deleteAct = this.dialog.open(ConfirmDialogComponent, { data: { type: `${GlobalConstants.DELETE} ${GlobalConstants.ACTIVITY}`, data: a } })
    deleteAct.afterClosed().subscribe(
      (confirm) => {
        if (confirm.confirm) {
          this.subscriptions$.push(
            this.apiService.deleteActivity(a.id).subscribe(
              (res: Response) => {
                if (res.statusCode == 200) {
                  this.snackbar.openSnackBar(res.message)
                  const acDay = this.daysInMonth.find(days => days.day === day.day && days.month == day.month)
                  const ac = acDay.activities.find((ac: any) => ac.id === a.id)
                  acDay.activities.splice(acDay?.activities.indexOf(ac), 1)
                }
              },
              err => {
                // this.snackbar.openSnackBar(GlobalConstants.SOMETHING_WENT_WRONG)
              }
            )
          )
        }
      }
    )
  }

  ngOnDestroy() {
    if (this.subscriptions$.length) {
      this.subscriptions$.forEach(s => s.unsubscribe());
    }
    this.AllActivities$.unsubscribe();
  }

}
