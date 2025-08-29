import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { DesignationsPageConfig } from './designations.component.page';

@Component({
  selector: 'app-designations',
  imports: [CrudComponent],
  templateUrl: './designations.component.html',
  styleUrl: './designations.component.scss',
  providers: [CRUDService]
})
export class DesignationsComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(DesignationsPageConfig);
  }
}
