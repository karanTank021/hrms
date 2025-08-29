import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { DatatableComponent } from '@core/components/datatable/datatable.component';
import { CRUDService } from '@services/crud.service';
import { ActionEvent, ActionRequest } from '@services/gen.model';
import { Modules } from '@urls';
import { Subscription } from 'rxjs';
import { ShiftDirectoryPageConfig } from './directory.component.page';
import { FormArray } from '@angular/forms';

@Component({
  selector: 'app-directory',
  imports: [CommonModule, DatatableComponent, DataformComponent],
  templateUrl: './directory.component.html',
  styleUrl: './directory.component.scss',
  providers: [CRUDService]
})
export class DirectoryComponent {
  public crudService = inject(CRUDService);
  private formSubscription: Subscription = new Subscription();

  ngOnInit(): void {
    this.crudService.loadData(ShiftDirectoryPageConfig);
    this.getAssignment();
  }

  getAssignment(): void {
    this.crudService.dataService.getData<[]>(Modules.CompanyDepartment).then((response: any) => {
      if (response.length && this.crudService.pageConfig.formConfig && this.crudService.pageConfig.formConfig.fieldMapping) {
        this.crudService.pageConfig.formConfig?.fieldMapping.forEach((e) => {
          if (e.key == 'assignedEmployeeList') { e.options = response; }
        });
      }
    });
  }

  createAction() {
    this.crudService.createAction();
    this.formEvent();
    this.subFormCreation(false);
  }

  cancelAction() {
    if (this.formSubscription) { this.formSubscription.unsubscribe(); }
    this.crudService.cancelAction();
  }

  formEvent() {
    if (this.formSubscription) { this.formSubscription.unsubscribe(); }
    const isAllDaysControl = this.crudService.dataForm?.get('isAllDays');
    if (isAllDaysControl) {
      this.formSubscription = isAllDaysControl.valueChanges.subscribe((isAllDaysValue) => this.visibilityAction(isAllDaysValue));
    }
  }

  visibilityAction(isAllDays: boolean) {
    const fieldMappings = this.crudService.pageConfig?.formConfig?.fieldMapping;
    if (fieldMappings) { for (let i = 3; i <= 4 && i < fieldMappings.length; i++) { fieldMappings[i].isHidden = !isAllDays; } }
    this.subFormCreation(isAllDays);
  }

  subFormCreation(isAllDays: boolean) {
    const shiftDaysSubForm = this.crudService.pageConfig?.formConfig?.subForms?.find(sub => sub.subFormDataKey === 'shiftdays');
    if (shiftDaysSubForm) {
      shiftDaysSubForm.fieldMapping.forEach(field => field.isHidden = isAllDays);
      if (this.crudService.dataForm.value.id === 0) {
        const formArray = this.crudService.dataForm.get('shiftdays') as FormArray;
        formArray.clear();
        if (!isAllDays) {
          const weekdayField = shiftDaysSubForm.fieldMapping.find(field => field.key === 'weekday');
          const formConfig = this.crudService.pageConfig.formConfig?.subForms?.find(d => d.subFormDataKey === 'shiftdays');
          const currentValue = this.crudService.dataForm.value; const fromTime = currentValue.fromTime ?? ''; const toTime = currentValue.fromTime ?? '';
          if (formConfig && weekdayField && weekdayField.options) {
            weekdayField.options.forEach((option: any) => {
              formArray.push(this.crudService.prepareFormGroup(formConfig,
                { id: 0, weekday: option.key, weekoff: false, fromTime: fromTime, toTime: toTime }));
            });
          }
        }
      }
    }
  }

  actionEvent(action: ActionRequest) {
    this.crudService.actionEvent(action);
    if (action.event === ActionEvent.Edit) { this.formEvent(); this.visibilityAction(action.data.isAllDays); }
  }

  ngOnDestroy() {
    if (this.formSubscription) { this.formSubscription.unsubscribe(); }
  }
}
