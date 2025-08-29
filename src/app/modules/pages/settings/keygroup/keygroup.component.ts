import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { KeyGroupPageConfig } from './keygroup.component.page';

@Component({
  selector: 'app-keygroup',
  imports: [CrudComponent],
  templateUrl: './keygroup.component.html',
  styleUrl: './keygroup.component.scss',
  providers: [CRUDService]
})
export class KeygroupComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(KeyGroupPageConfig);
  }
}
