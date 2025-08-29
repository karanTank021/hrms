import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const DesignationsPageConfig: PageConfig = {
  pageTitle: "Designations",
  apiUrl: "api/CompanyDesignation",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "id", label: "Id", type: ViewType.Number, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 1 },
      { key: "employeeCount", label: "Employee Count", type: ViewType.Text, index: 2 }
    ],
    actionMapping: [...TableDefaultActions],
  },
  formConfig: {
    formData: {},
    fieldMapping: [
      { key: "", label: "Designation Information", type: ViewType.GroupLabel, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] }
    ],
    actionMapping: [...FormDefaultActions]
  }
}