import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyassetsComponent } from './myassets.component';

describe('MyassetsComponent', () => {
  let component: MyassetsComponent;
  let fixture: ComponentFixture<MyassetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyassetsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyassetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
