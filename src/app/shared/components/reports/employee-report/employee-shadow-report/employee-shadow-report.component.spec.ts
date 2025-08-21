import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportsComponent } from '../../reports.component';
import { EmployeeShadowReportComponent } from './employee-shadow-report.component';




describe('EmployeeShadowReportComponent', () => {
  let component: EmployeeShadowReportComponent;
  let fixture: ComponentFixture<EmployeeShadowReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeShadowReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeShadowReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
