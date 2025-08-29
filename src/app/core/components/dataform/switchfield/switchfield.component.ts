import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-switchfield',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './switchfield.component.html',
  styleUrl: './switchfield.component.scss'
})
export class SwitchfieldComponent {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;
}
