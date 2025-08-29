import { inject, Injectable } from "@angular/core";
import { DatafilterPipe } from "@core/pipes/datafilter.pipe";
import { AlertService } from "./alerts.service";
import { ColumnMapping, TableConfig } from "./gen.model";
import { DataTableFilter } from "./table.model";

@Injectable()
export class TableService {
  public alertService = inject(AlertService);
  public datafilterPipe = inject(DatafilterPipe);

  public config!: TableConfig;
  public viewData: any[] = [];
  public dataFilter: DataTableFilter = {
    filter: [],
    currentPage: 1,
    itemsPerPage: 15,
    showFilter: true,
    filterCount: 0,
    orderBy: { key: '', value: '' },
  };

  public loadData(tableConfig: TableConfig | undefined) {
    if (tableConfig) {
      this.config = tableConfig;
      this.prepareFilter();

      this.dataFilter.showFilter = tableConfig.isFilterable ?? true;
      if (this.config.apiData) {
        this.config.apiData.forEach((row: any) => row.isExpanded = false);
        this.filterData();
      } else { this.viewData = []; }
    }
  }

  public clearAction() {
    this.dataFilter.orderBy = { key: '', value: '' };
    this.dataFilter.filter.forEach((filter) => filter[Object.keys(filter)[0]] = '');
    this.filterData();
  }

  public orderAction(event: string) {
    if (this.dataFilter.orderBy && this.dataFilter.orderBy.key === event && this.dataFilter.orderBy.value === 'asc') {
      this.dataFilter.orderBy.value = 'des';
    } else {
      this.dataFilter.orderBy = { key: event, value: 'asc' };
    }
    this.viewData = this.datafilterPipe.transform([...this.config.apiData], this.dataFilter);
  }

  public pageAction(event: number) {
    this.dataFilter.currentPage = event;
    this.filterData();
  }
  
  public filterAction(event: any | null, column: ColumnMapping) {
    const filterIndex = this.dataFilter.filter.findIndex((f) => f.hasOwnProperty(column.key));
    if (filterIndex !== -1) {
      this.dataFilter.filter[filterIndex][column.key] = event;
    }
    this.filterData();
  }

  private prepareFilter() {
    this.dataFilter.filter = [];
    if (this.config.columnMapping) {
      this.config.columnMapping.forEach((column) => this.dataFilter.filter.push({ [column.key]: '' }));
    }
  }

  private filterData() {
    this.viewData = this.datafilterPipe.transform(this.config.apiData, this.dataFilter);
  }
}
