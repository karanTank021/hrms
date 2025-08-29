import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { MyEducationPageConfig } from './myeducation.component.page';

@Component({
  selector: 'app-myeducation',
  imports: [CrudComponent],
  templateUrl: './myeducation.component.html',
  styleUrl: './myeducation.component.scss',
  providers: [CRUDService]
})
export class MyeducationComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(MyEducationPageConfig);
  }
}
