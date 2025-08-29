import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingIncrementComponent } from './upcoming-increment.component';

describe('UpcomingIncrementComponent', () => {
  let component: UpcomingIncrementComponent;
  let fixture: ComponentFixture<UpcomingIncrementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomingIncrementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpcomingIncrementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
