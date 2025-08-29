import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { DatatableComponent } from '@core/components/datatable/datatable.component';
import { CRUDService } from '@services/crud.service';
import { ActionEvent, ActionRequest } from '@services/gen.model';
import { EmployeeDirectoryPageConfig } from './directory.component.page';

@Component({
  selector: 'app-directory',
  imports: [DatatableComponent, DataformComponent, CommonModule],
  templateUrl: './directory.component.html',
  styleUrl: './directory.component.scss',
  providers: [CRUDService]
})
export class DirectoryComponent {
  public crudService = inject(CRUDService);

  ngOnInit(): void {
    this.crudService.loadData(EmployeeDirectoryPageConfig);
  }

  actionEvent(action: ActionRequest) {
    if (action.event === ActionEvent.Edit) {
      const fieldMapping = this.crudService.pageConfig?.formConfig?.fieldMapping;
      if (fieldMapping) {
        for (let i = 18; i < fieldMapping.length; i++) {
          fieldMapping[i].isHidden = true;
        }
      }
    }
    this.crudService.actionEvent(action);
  }

  createAction() {
    const fieldMapping = this.crudService.pageConfig?.formConfig?.fieldMapping;
    if (fieldMapping) {
      for (let i = 18; i < fieldMapping.length; i++) {
        fieldMapping[i].isHidden = false;
      }
    }

    this.crudService.createAction();
  }
}
