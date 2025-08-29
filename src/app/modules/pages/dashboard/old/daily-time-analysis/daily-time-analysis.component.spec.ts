import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyTimeAnalysisComponent } from './daily-time-analysis.component';

describe('DailyTimeAnalysisComponent', () => {
  let component: DailyTimeAnalysisComponent;
  let fixture: ComponentFixture<DailyTimeAnalysisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyTimeAnalysisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyTimeAnalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
