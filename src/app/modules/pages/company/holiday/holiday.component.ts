import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { HolidayPageConfig } from './holiday.component.page';
import { Modules } from '@urls';

@Component({
  selector: 'app-holiday',
  imports: [CrudComponent],
  templateUrl: './holiday.component.html',
  styleUrl: './holiday.component.scss',
  providers: [CRUDService]
})
export class HolidayComponent {
  public crudService = inject(CRUDService);
  
  ngOnInit(): void {
    this.crudService.loadData(HolidayPageConfig);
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
}
