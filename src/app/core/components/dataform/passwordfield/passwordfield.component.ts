import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-passwordfield',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './passwordfield.component.html',
  styleUrl: './passwordfield.component.scss'
})
export class PasswordfieldComponent {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;
}
