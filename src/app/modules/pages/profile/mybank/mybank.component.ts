import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { MyBankPageConfig } from './mybank.component.page';

@Component({
  selector: 'app-mybank',
  imports: [CrudComponent],
  templateUrl: './mybank.component.html',
  styleUrl: './mybank.component.scss',
  providers: [CRUDService]
})

export class MybankComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(MyBankPageConfig);
  }
}
