import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadfieldComponent } from './uploadfield.component';

describe('UploadfieldComponent', () => {
  let component: UploadfieldComponent;
  let fixture: ComponentFixture<UploadfieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadfieldComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadfieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
