import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HourlyPayrollComponent } from './hourly-payroll.component';

describe('HourlyPayrollComponent', () => {
  let component: HourlyPayrollComponent;
  let fixture: ComponentFixture<HourlyPayrollComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HourlyPayrollComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HourlyPayrollComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
