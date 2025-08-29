import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyfinanceComponent } from './myfinance.component';

describe('MyfinanceComponent', () => {
  let component: MyfinanceComponent;
  let fixture: ComponentFixture<MyfinanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyfinanceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyfinanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
