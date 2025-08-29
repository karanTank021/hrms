import { Component, Input, input } from '@angular/core';
import { CRUDService } from '@services/crud.service';

@Component({
  selector: 'com-datahead',
  imports: [],
  templateUrl: './datahead.component.html',
  styleUrl: './datahead.component.scss'
})
export class DataheadComponent {
  @Input() crudService!: CRUDService;
}
