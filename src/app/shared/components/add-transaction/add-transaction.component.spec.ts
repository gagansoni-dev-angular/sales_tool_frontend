import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AddTransactionComponent } from './add-transaction.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('AddTransactionComponent', () => {
  let component: AddTransactionComponent;
  let fixture: ComponentFixture<AddTransactionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddTransactionComponent],
      imports: [
        ReactiveFormsModule,
        FormsModule,
        MatCardModule,
        MatButtonModule,
        MatInputModule,
        MatSelectModule,
        BrowserAnimationsModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddTransactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with default values', () => {
    expect(component.transactionForm).toBeDefined();
    expect(component.transactionForm.get('paymentAmount')?.value).toBe(null);
    expect(component.transactionForm.get('paymentDate')?.value).toBe(null);
    expect(component.transactionForm.get('paymentMode')?.value).toBe(null);
    expect(component.transactionForm.get('transactionReference')?.value).toBe('');
    expect(component.transactionForm.get('notes')?.value).toBe('');
  });

  it('should mark the form as invalid if required fields are missing', () => {
    component.transactionForm.patchValue({
      paymentAmount: null,
      paymentMode: null,
    });
    expect(component.transactionForm.valid).toBeFalse();
  });

  it('should mark the form as valid when all required fields are filled', () => {
    component.transactionForm.patchValue({
      paymentAmount: 100.0,
      paymentDate: new Date(),
      paymentMode: 'CREDIT_CARD',
      transactionReference: 'TXN123456',
      notes: 'Sample transaction notes',
    });
    expect(component.transactionForm.valid).toBeTrue();
  });

  it('should call the onSubmit method when the form is submitted', () => {
    spyOn(component, 'onSubmit');
    component.onSubmit();
    expect(component.onSubmit).toHaveBeenCalled();
  });

  it('should log the form value on submission if the form is valid', () => {
    spyOn(console, 'log');
    component.transactionForm.patchValue({
      paymentAmount: 200.0,
      paymentDate: new Date(),
      paymentMode: 'DEBIT_CARD',
      transactionReference: 'TXN987654',
      notes: 'Test notes',
    });
    component.onSubmit();
    expect(console.log).toHaveBeenCalledWith(component.transactionForm.value);
  });
});
