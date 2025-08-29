import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { RolePageConfig } from './role.component.page';

@Component({
  selector: 'app-role',
  imports: [CrudComponent],
  templateUrl: './role.component.html',
  styleUrl: './role.component.scss',
  providers: [CRUDService]
})
export class RoleComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(RolePageConfig);
  }
}
