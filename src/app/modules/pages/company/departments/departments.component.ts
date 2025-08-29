import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { DepartmentsPageConfig } from './departments.component.page';

@Component({
  selector: 'app-departments',
  imports: [CrudComponent],
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.scss',
  providers: [CRUDService]
})
export class DepartmentsComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(DepartmentsPageConfig);
  }
}
