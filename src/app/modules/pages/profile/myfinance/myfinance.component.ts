import { CommonModule } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import { DataformComponent } from '@core/components/dataform/dataform.component';
import { DatatableComponent } from '@core/components/datatable/datatable.component';
import { CRUDService } from '@services/crud.service';
import { MyFinancePageConfig } from './myfinance.component.page';
import { GenModalComponent } from '@core/components/modal/modal.component';
import { ActionEvent } from '@services/gen.model';

@Component({
  selector: 'app-myfinance',
  imports: [
    DatatableComponent,
    CommonModule,
    GenModalComponent,
  ],
  templateUrl: './myfinance.component.html',
  styleUrl: './myfinance.component.scss',
  providers: [CRUDService],
})
export class MyfinanceComponent {
  public isModalVisible: boolean = false;

  @ViewChild(GenModalComponent) modalComponent!: GenModalComponent;
  public crudService = inject(CRUDService);

  ngOnInit(): void {
    this.crudService.loadData(MyFinancePageConfig);
  }

  openCreateForm() {
    this.crudService.createAction();
    this.isModalVisible = true;
    setTimeout(() => {
      if (this.modalComponent) {
        this.modalComponent.openModal();
      }
    }, 50);  // Allow the DOM to update first
  }

  openEditForm(data: any) {
    this.crudService.actionEvent({ event: ActionEvent.Edit, data: data });
    this.modalComponent.openModal();
  }

  closeModal() {
    this.isModalVisible = false;
    this.crudService.cancelAction();
  }

  handleModalFormAction(event: any) {
    this.crudService.actionEvent(event);
  }
}
