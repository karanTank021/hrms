import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { NoticePageConfig } from './notice.component.page';

@Component({
  selector: 'app-notice',
  imports: [CrudComponent],
  templateUrl: './notice.component.html',
  styleUrl: './notice.component.scss',
  providers: [CRUDService]
})
export class NoticeComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(NoticePageConfig);
  }
}
