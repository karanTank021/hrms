import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-selectfield',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './selectfield.component.html',
  styleUrl: './selectfield.component.scss'
})
export class SelectfieldComponent {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;
}
