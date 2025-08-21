import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeWorkHistoryComponent } from './employee-work-history.component';

describe('EmployeeWorkHistoryComponent', () => {
  let component: EmployeeWorkHistoryComponent;
  let fixture: ComponentFixture<EmployeeWorkHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeWorkHistoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EmployeeWorkHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
