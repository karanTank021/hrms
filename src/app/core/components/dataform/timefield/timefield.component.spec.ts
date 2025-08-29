import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimefieldComponent } from './timefield.component';

describe('TimefieldComponent', () => {
  let component: TimefieldComponent;
  let fixture: ComponentFixture<TimefieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimefieldComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimefieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
