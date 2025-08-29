// import { inject, Injectable } from '@angular/core';
// import { Modules } from '../core.urls';
// import { ApiResponse, StatusFlags } from './data.model';
// import { DataService } from './data.service';
// import { formatTitle, isDateTime, newRandomNumber } from '../helper';
// import { TableConfig, ViewType, ColumnMapping } from './gen.model';

// @Injectable({ providedIn: 'root' })
// export class GenService {
//   public dataService = inject(DataService);

//   public apiData: [] = [];
//   public singleObj: any = {};
//   public apiUrl: string = 'api/config/mynavigations';
//   public tableConfig!: TableConfig;
//   public columnTypes = Object.entries(ViewType).map(([key, value]) => ({ key, value }));
//   public viewTypes = ViewType;

//   processUrl(url: string): void {
//     this.dataService.get(`${Modules.Base}${url}`).then((response: ApiResponse<any>) => {
//       if (response.status === StatusFlags.Success && response.data) {
//         this.apiData = response.data;
//         this.singleObj = Array.isArray(response.data) ? response.data[0] : response.data;
//         this.tableConfig = this.prepareTableConfig(this.singleObj, url);
//         console.log(this.tableConfig)
//       }
//     });
//   }

//   prepareTableConfig(object: any, api: string): TableConfig {
//     const tableConfig: TableConfig = { apiUrl: api, columnMapping: [], actionMapping: [], apiData: this.apiData };
//     let i = 1;

//     Object.keys(object).forEach((key) => {
//       let viewType = ViewType.Text;
//       const dataType = typeof (object[key]);

//       if (dataType == 'boolean') { viewType = ViewType.Boolean }
//       else if (dataType == 'number') { viewType = ViewType.Number }
//       else if (dataType == 'object') { viewType = ViewType.SubTable }
//       else if (isDateTime(object[key])) { viewType = ViewType.DateTime }
//       const columnMapping: ColumnMapping = { key: key, label: formatTitle(key), type: viewType, index: i };
//       tableConfig.columnMapping.push(columnMapping);
//       i = i + 1;
//     });

//     tableConfig.actionMapping.push({ event: 'Edit', icon: 'bx-edit', class: "btn-soft-secondary", index: 1 });
//     tableConfig.actionMapping.push({ event: 'Delete', icon: 'bx-trash', class: "btn-soft-danger", index: 2 });

//     return tableConfig;
//   }

//   prepareFormConfig(object: any, api: string): TableConfig {
//     const tableConfig: TableConfig = { apiUrl: api, columnMapping: [], actionMapping: [], apiData: this.apiData };
//     let i = 1;

//     Object.keys(object).forEach((key) => {
//       let viewType = ViewType.Text;
//       const dataType = typeof (object[key]);

//       if (dataType == 'boolean') { viewType = ViewType.Boolean }
//       else if (dataType == 'number') { viewType = ViewType.Number }
//       else if (dataType == 'object') { viewType = ViewType.SubTable }
//       else if (isDateTime(object[key])) { viewType = ViewType.DateTime }
//       const columnMapping: ColumnMapping = { key: key, label: formatTitle(key), type: viewType, index: i };
//       tableConfig.columnMapping.push(columnMapping);
//       i = i + 1;
//     });

//     tableConfig.actionMapping.push({ event: 'Edit', icon: 'bx-edit', class: "btn-soft-secondary", index: 1 });
//     tableConfig.actionMapping.push({ event: 'Delete', icon: 'bx-trash', class: "btn-soft-danger", index: 2 });

//     return tableConfig;
//   }


//   deleteColumnMapping(column: ColumnMapping) {
//     this.tableConfig.columnMapping = this.tableConfig.columnMapping.filter((t) => t !== column);
//   }

//   downloadJson(data: any, filename: string = 'data.json'): void {
//     const url = window.URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
//     const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
//     window.URL.revokeObjectURL(url);
//   }
// }

