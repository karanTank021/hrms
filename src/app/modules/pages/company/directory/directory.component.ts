import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { DatatableComponent } from '@core/components/datatable/datatable.component';
import { WorldTimeZones } from '@core/models/timezones.data';
import { CRUDService } from '@services/crud.service';
import { ActionEvent, ActionRequest } from '@services/gen.model';
import { CompanydirectoryPageConfig } from './directory.component.page';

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
    const pageConfig = CompanydirectoryPageConfig;
    const timezoneField = pageConfig.formConfig?.fieldMapping?.find(field => field.key === 'timeZone');
    if (timezoneField) {
      timezoneField.options = WorldTimeZones.map(tz => ({ label: tz, value: tz }))
    }

    this.crudService.loadData(pageConfig);
  }

  actionEvent(action: ActionRequest) {
    if (action.event === ActionEvent.Edit) {
      const fieldMapping = this.crudService.pageConfig?.formConfig?.fieldMapping;
      if (fieldMapping) {
        for (let i = 12; i < fieldMapping.length; i++) {
          fieldMapping[i].isHidden = true;
        }
      }
    }
    this.crudService.actionEvent(action);
  }

  createAction() {
    const fieldMapping = this.crudService.pageConfig?.formConfig?.fieldMapping;
    if (fieldMapping) {
      for (let i = 12; i < fieldMapping.length; i++) {
        fieldMapping[i].isHidden = false;
      }
    }

    this.crudService.createAction();
  }
}
