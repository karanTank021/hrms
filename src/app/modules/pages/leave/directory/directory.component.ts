import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { Modules } from '@urls';
import { LeaveDirectoryPageConfig } from './directory.component.page';

@Component({
  selector: 'app-directory',
  imports: [CrudComponent],
  templateUrl: './directory.component.html',
  styleUrl: './directory.component.scss',
  providers: [CRUDService],
})
export class DirectoryComponent {
  public crudService = inject(CRUDService);

  ngOnInit(): void {
    this.crudService.loadData(LeaveDirectoryPageConfig);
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
