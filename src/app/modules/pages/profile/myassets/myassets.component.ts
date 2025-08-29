import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { DatatableComponent } from '@core/components/datatable/datatable.component';
import { CRUDService } from '@services/crud.service';
import { MyAssetsPageConfig } from './myassets.component.page';

@Component({
  selector: 'app-myassets',
  imports: [DatatableComponent, DataformComponent, CommonModule],
  templateUrl: './myassets.component.html',
  styleUrl: './myassets.component.scss',
  providers: [CRUDService]
})
export class MyassetsComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(MyAssetsPageConfig);
  }
}
