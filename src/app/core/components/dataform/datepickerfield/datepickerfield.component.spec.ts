import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatepickerfieldComponent } from './datepickerfield.component';

describe('DatepickerfieldComponent', () => {
  let component: DatepickerfieldComponent;
  let fixture: ComponentFixture<DatepickerfieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatepickerfieldComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatepickerfieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
