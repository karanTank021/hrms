import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { CRUDService } from '@services/crud.service';
import { PersonalProfilePageConfig } from './personal.component.page';

@Component({
  selector: 'app-personal',
  imports: [DataformComponent, CommonModule],
  templateUrl: './personal.component.html',
  styleUrl: './personal.component.scss',
  providers: [CRUDService]
})
export class PersonalComponent {
  public crudService = inject(CRUDService);
  ngOnInit(): void {
    this.crudService.loadData(PersonalProfilePageConfig);
  }
}
