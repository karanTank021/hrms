import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptionviewComponent } from './optionview.component';

describe('OptionviewComponent', () => {
  let component: OptionviewComponent;
  let fixture: ComponentFixture<OptionviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OptionviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OptionviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
