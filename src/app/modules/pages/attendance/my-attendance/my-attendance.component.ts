import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CRUDService } from '@services/crud.service';
import { ActionEvent, ActionRequest } from '@services/gen.model';
import { MyAttendancePageConfig } from './my-attendance.page';

@Component({
  selector: 'app-my-attendance',
  imports: [CommonModule],
  templateUrl: './my-attendance.component.html',
  styleUrl: './my-attendance.component.scss',
  providers: [CRUDService]
})
export class MyAttendanceComponent {
  public crudService = inject(CRUDService);

  ngOnInit(): void {
    this.crudService.loadData(MyAttendancePageConfig);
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
