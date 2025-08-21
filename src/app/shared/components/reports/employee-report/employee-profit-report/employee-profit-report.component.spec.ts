import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportsComponent } from '../../reports.component';
import { EmployeeProfitReportComponent } from './employee-profit-report.component';



describe('EmployeeProfitReportComponent', () => {
  let component: EmployeeProfitReportComponent;
  let fixture: ComponentFixture<EmployeeProfitReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeProfitReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeProfitReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
