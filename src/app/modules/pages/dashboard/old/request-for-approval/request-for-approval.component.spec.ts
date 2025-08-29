import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestForApprovalComponent } from './request-for-approval.component';

describe('RequestForApprovalComponent', () => {
  let component: RequestForApprovalComponent;
  let fixture: ComponentFixture<RequestForApprovalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestForApprovalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequestForApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
