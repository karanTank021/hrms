import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FileviewComponent } from '@core/components/fileview/fileview.component';
import { TriStateCheckDirective } from '@core/directives/tri-state-check.directive';
import { IndexsortPipe } from '@core/pipes/indexsort.pipe';
import { OptionsPipe } from '@core/pipes/options.pipe';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { ActionRequest, TableConfig, ViewType } from '@services/gen.model';
import { TableService } from '@services/table.service';

@Component({
  selector: 'core-datatable',
  imports: [CommonModule, NgbPaginationModule, FormsModule, IndexsortPipe, OptionsPipe, FileviewComponent, TriStateCheckDirective],
  templateUrl: './datatable.component.html',
  styleUrl: './datatable.component.scss',
  providers: [TableService]
})
export class DatatableComponent {
  public viewType = ViewType;
  public tableService = inject(TableService);

  @Input() set tableConfig(value: TableConfig | undefined) { this.tableService.loadData(value); }

  @Output() actionData: EventEmitter<ActionRequest> = new EventEmitter<ActionRequest>();

  buttonAction(event: string, data: any) { this.actionData.emit({ event: event, data: data }); }
}
