import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-timefield',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './timefield.component.html',
  styleUrl: './timefield.component.scss'
})
export class TimefieldComponent {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;
}
