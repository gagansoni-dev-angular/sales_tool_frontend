import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportsComponent } from '../../reports.component';
import { EmployeeInterviewReportComponent } from './employee-interview-report.component';




describe('EmployeeInterviewReportComponent', () => {
  let component: EmployeeInterviewReportComponent;
  let fixture: ComponentFixture<EmployeeInterviewReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeInterviewReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeInterviewReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
