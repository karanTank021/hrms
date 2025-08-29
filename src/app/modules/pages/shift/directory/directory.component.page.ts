import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const ShiftDirectoryPageConfig: PageConfig = {
  pageTitle: "Shift",
  apiUrl: "api/ShiftTemplate",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "id", label: "Id", type: ViewType.Number, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 2 },
      { key: "notes", label: "Notes", type: ViewType.Text, index: 3 },
      { key: "workingDays", label: "Shift Days", type: ViewType.DayList, index: 4 },
      { key: "employees", label: "Employees", type: ViewType.Number, index: 5 },
    ],
    subTables: [],
    actionMapping: [...TableDefaultActions],
  },
  formConfig: {
    formData: {},
    fieldMapping: [
      { key: "", label: "Shift Information", type: ViewType.GroupLabel, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] },
      { key: "isAllDays", label: "All Days", type: ViewType.Boolean, index: 3 },
      { key: "fromTime", label: "From", type: ViewType.DateTime, index: 4, validation: [{ type: ValidatorNames.Required }], isHidden: true },
      { key: "toTime", label: "To", type: ViewType.DateTime, index: 5, validation: [{ type: ValidatorNames.Required }], isHidden: true },
      { key: "notes", label: "Notes", type: ViewType.Text, index: 6 },
      { key: "assignedEmployeeList", label: "Select Employee", type: ViewType.ListSelect, index: 7, options: [] },
    ],
    subForms: [{
      formData: {}, actionMapping: [],
      subFormDataKey: 'shiftdays',
      fieldMapping: [
        { key: "", label: "Week Days", type: ViewType.GroupLabel, index: 1 },
        { key: "weekday", label: "Day", type: ViewType.Select, index: 2, validation: [{ type: ValidatorNames.Required }], optionsTransfer: { keyGroup: "Weekdays" } },
        { key: "fromTime", label: "From", type: ViewType.DateTime, index: 3 },
        { key: "toTime", label: "To", type: ViewType.DateTime, index: 4 },
        { key: "weekoff", label: "Week Off", type: ViewType.Boolean, index: 5 },
      ]
    }],
    actionMapping: [...FormDefaultActions]
  }
}
