import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeygroupComponent } from './keygroup.component';

describe('KeygroupComponent', () => {
  let component: KeygroupComponent;
  let fixture: ComponentFixture<KeygroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeygroupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KeygroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
