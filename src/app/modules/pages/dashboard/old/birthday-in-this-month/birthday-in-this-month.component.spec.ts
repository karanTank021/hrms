import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BirthdayInThisMonthComponent } from './birthday-in-this-month.component';

describe('BirthdayInThisMonthComponent', () => {
  let component: BirthdayInThisMonthComponent;
  let fixture: ComponentFixture<BirthdayInThisMonthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BirthdayInThisMonthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BirthdayInThisMonthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
