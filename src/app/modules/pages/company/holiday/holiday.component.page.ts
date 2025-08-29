import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const HolidayPageConfig: PageConfig = {
  pageTitle: "Holiday",
  apiUrl: "api/CompanyHoliday",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "id", label: "Id", type: ViewType.Number, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 3 },
      { key: "description", label: "Description", type: ViewType.Text, index: 4 },
    ],
    subTables: [
      {
        apiData: [], isServerPagination: false, actionMapping: [],
        subTableDataKey: 'holidays',
        columnMapping: [
          { key: "id", label: "Id", type: ViewType.Number, index: 1 },
          { key: "icon", label: "Icon", type: ViewType.Upload, index: 2 },
          { key: "name", label: "Navigation Name", type: ViewType.Text, index: 3 },
          { key: "date", label: "Date", type: ViewType.Date, index: 4 },
        ]
      }
    ],
    actionMapping: [...TableDefaultActions],
  },
  formConfig: {
    formData: {},
    fieldMapping: [
      { key: "", label: "Holiday Template", type: ViewType.GroupLabel, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 3, validation: [{ type: ValidatorNames.Required }] },
      { key: "description", label: "Description", type: ViewType.Text, index: 4 },
			{ key: "assignedEmployeeList", label: "Select Employee", type: ViewType.ListSelect, index: 7, options: [] }
    ],
    subForms: [{
      formData: {}, actionMapping: [],
      subFormDataKey: 'holidays',
      fieldMapping: [
        { key: "", label: "Holiday", type: ViewType.GroupLabel, index: 1 },
        { key: "icon", label: "Icon", type: ViewType.Upload, index: 2 },
        { key: "name", label: "Name", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] },
        { key: "date", label: "Date", type: ViewType.Date, index: 4, validation: [{ type: ValidatorNames.Required }] },
      ]
    }],
    actionMapping: [...FormDefaultActions]
  }
}