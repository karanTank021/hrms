import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZunderdevComponent } from './zunderdev.component';

describe('ZunderdevComponent', () => {
  let component: ZunderdevComponent;
  let fixture: ComponentFixture<ZunderdevComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZunderdevComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZunderdevComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
