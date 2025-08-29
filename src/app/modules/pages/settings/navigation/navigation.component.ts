import { Component, inject } from '@angular/core';
import { CrudComponent } from '@core/components/crud/crud.component';
import { CRUDService } from '@services/crud.service';
import { NavigationPageConfig } from './navigation.component.page';

@Component({
  selector: 'app-navigation',
  imports: [CrudComponent],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
  providers: [CRUDService]
})
export class NavigationComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(NavigationPageConfig);
  }
}
