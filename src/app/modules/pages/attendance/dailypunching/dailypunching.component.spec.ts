import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailypunchingComponent } from './dailypunching.component';

describe('DailypunchingComponent', () => {
  let component: DailypunchingComponent;
  let fixture: ComponentFixture<DailypunchingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailypunchingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailypunchingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
