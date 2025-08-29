import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternProbationComponent } from './intern-probation.component';

describe('InternProbationComponent', () => {
  let component: InternProbationComponent;
  let fixture: ComponentFixture<InternProbationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternProbationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InternProbationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
