import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataheadComponent } from './datahead.component';

describe('DataheadComponent', () => {
  let component: DataheadComponent;
  let fixture: ComponentFixture<DataheadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataheadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataheadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
