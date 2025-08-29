import { Component, inject } from '@angular/core';
import { CRUDService } from '@services/crud.service';
import { ActionRequest, ActionEvent } from '@services/gen.model';
import { DatatableComponent } from '@core/components/datatable/datatable.component';
import { CommonModule } from '@angular/common';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { MonthlyPayrollPageConfig } from './monthly-payroll.page';

@Component({
  selector: 'app-monthly-payroll',
  imports: [DatatableComponent, DataformComponent, CommonModule],
  templateUrl: './monthly-payroll.component.html',
  styleUrl: './monthly-payroll.component.scss',
  providers: [CRUDService]
})
export class MonthlyPayrollComponent {
  public crudService = inject(CRUDService);

  ngOnInit(): void {
    this.crudService.loadData(MonthlyPayrollPageConfig);
  }

  actionEvent(action: ActionRequest) {
    if (action.event === ActionEvent.Edit) {
      const fieldMapping = this.crudService.pageConfig?.formConfig?.fieldMapping;
      if (fieldMapping) {
        for (let i = 11; i < fieldMapping.length; i++) {
          fieldMapping[i].isHidden = true;
        }
      }
    }
    this.crudService.actionEvent(action);
}

  createAction() {
    const fieldMapping = this.crudService.pageConfig?.formConfig?.fieldMapping;
    if (fieldMapping) {
      for (let i = 11; i < fieldMapping.length; i++) {
        fieldMapping[i].isHidden = false;
      }
    }

    this.crudService.createAction();
  }
}
