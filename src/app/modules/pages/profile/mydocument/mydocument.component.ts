import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { MyDocumentPageConfig } from './mydocument.component.page';

@Component({
  selector: 'app-mydocument',
  imports: [CrudComponent],
  templateUrl: './mydocument.component.html',
  styleUrl: './mydocument.component.scss',
  providers: [CRUDService]
})
export class MydocumentComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(MyDocumentPageConfig);
  }
}
