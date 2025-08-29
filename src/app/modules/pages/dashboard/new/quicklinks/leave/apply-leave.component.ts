// leave.component.ts
import { Component, inject, Input } from '@angular/core';
import { CRUDService } from '@services/crud.service';
import { Modules } from '@urls';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DataService } from '@services/data.service';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './apply-leave.component.html',
  styleUrls: ['./apply-leave.component.scss'],
  providers: [CRUDService],
})
export class ApplyLeaveComponent {
  leaveForm: FormGroup;
  leaveOptions: { key: string; value: string }[] = [];
  constructor(private fb: FormBuilder, private dataService: DataService) {
    this.leaveForm = this.fb.group({
      leaveType: ['', Validators.required],
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required],
      reason: ['', Validators.required],
      fileName: [''],
    });
  }
  ngOnInit(): void {
    this.getLeaveOptions();
  }
  onSubmit() {}
  getLeaveOptions() {
    const requestPayload = [{ keyGroup: 'Leave' }];
    this.dataService
      .postData(`${Modules.Option}`, requestPayload)
      .then((response: any) => {
        if (response && Array.isArray(response)) {
          this.leaveOptions = response[0]?.options || [];
        }
      });
  }
}
