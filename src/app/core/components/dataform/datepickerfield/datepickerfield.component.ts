import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { convertToDateString } from '@core/helpers';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-datepickerfield',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './datepickerfield.component.html',
  styleUrl: './datepickerfield.component.scss'
})
export class DatepickerfieldComponent implements OnChanges {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;

  ngOnChanges(): void {
    if(this.formGroup && (this.config && this.config.key)) {
      const control = this.formGroup.get(this.config.key);
      if (control) {
        control.setValue(convertToDateString(control.value));
      }
    }
  }
}
