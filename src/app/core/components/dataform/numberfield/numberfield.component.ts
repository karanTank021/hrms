import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-numberfield',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './numberfield.component.html',
  styleUrl: './numberfield.component.scss'
})
export class NumberfieldComponent {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;
}
