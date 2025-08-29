import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-emailfield',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './emailfield.component.html',
  styleUrl: './emailfield.component.scss'
})
export class EmailfieldComponent {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;
}
