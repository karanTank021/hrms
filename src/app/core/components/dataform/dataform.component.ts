import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { IndexsortPipe } from '@core/pipes/indexsort.pipe';
import { ActionEvent, ActionRequest, FormConfig, ViewType } from '@services/gen.model';
import { CheckboxfieldComponent } from './checkboxfield/checkboxfield.component';
import { DatepickerfieldComponent } from './datepickerfield/datepickerfield.component';
import { EmailfieldComponent } from './emailfield/emailfield.component';
import { NumberfieldComponent } from './numberfield/numberfield.component';
import { SelectfieldComponent } from './selectfield/selectfield.component';
import { TextfieldComponent } from './textfield/textfield.component';
import { UploadfieldComponent } from './uploadfield/uploadfield.component';
import { ListselectfielsComponent } from './listselectfiels/listselectfiels.component';
import { TimefieldComponent } from './timefield/timefield.component';

@Component({
  selector: 'core-dataform',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IndexsortPipe,
    TextfieldComponent,
    UploadfieldComponent,
    NumberfieldComponent,
    SelectfieldComponent,
    EmailfieldComponent,
    DatepickerfieldComponent,
    CheckboxfieldComponent,
    ListselectfielsComponent,
    TimefieldComponent
  ],
  templateUrl: './dataform.component.html',
  styleUrl: './dataform.component.scss',
})
export class DataformComponent {
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;

  @Input() set formConfig(value: FormConfig | undefined) { if (value) { this.config = value; } }
  @Output() actionData: EventEmitter<ActionRequest> = new EventEmitter<ActionRequest>();

  public config!: FormConfig;
  public viewType = ViewType;
  public actionEvent = ActionEvent;

  buttonAction(event: string, data: any = null) { this.actionData.emit({ event: event, data: data }); }

  getFormArrayControls(key: string): FormGroup[] {
    const control = this.formGroup.get(key);
    if (control instanceof FormArray) { return control.controls as FormGroup[]; }
    return [];
  }
}
