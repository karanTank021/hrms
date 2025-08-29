import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-checkboxfield',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkboxfield.component.html',
  styleUrl: './checkboxfield.component.scss'
})
export class CheckboxfieldComponent {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;
}
