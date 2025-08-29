import { Component, inject } from '@angular/core';
import { CRUDService } from '@services/crud.service';
import { ActionRequest, ActionEvent } from '@services/gen.model';
import { LeaveBalancePageConfig } from './leave-balance.component.page';
import { CommonModule } from '@angular/common';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { DatatableComponent } from '@core/components/datatable/datatable.component';

@Component({
  selector: 'app-leave-balance',
  imports: [DatatableComponent, DataformComponent, CommonModule],
  templateUrl: './leave-balance.component.html',
  styleUrl: './leave-balance.component.scss',
  providers: [CRUDService]
})
export class LeaveBalanceComponent {

  public crudService = inject(CRUDService);

  ngOnInit(): void {
    this.crudService.loadData(LeaveBalancePageConfig);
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
