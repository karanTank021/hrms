import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { DataheadComponent } from '@common/datahead/datahead.component';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { DatatableComponent } from '@core/components/datatable/datatable.component';
import { CRUDService } from '@services/crud.service';

@Component({
  selector: 'core-crud',
  imports: [CommonModule, DataformComponent, DatatableComponent, DataheadComponent],
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.scss'
})
export class CrudComponent {
  @Input() crudService!: CRUDService;
}
