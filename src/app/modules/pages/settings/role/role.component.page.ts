
import { FormDefaultActions, PageConfig, TableDefaultActions, ViewType } from "@core/services/gen.model";

export const RolePageConfig: PageConfig = {
  pageTitle: "Role",
  apiUrl: "api/Role",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "id", label: "Id", type: ViewType.Number, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 3 },
      { key: "code", label: "Code", type: ViewType.Text, index: 4 },
    ],
    actionMapping: [...TableDefaultActions],
  },
  formConfig: {
    formData: {},
    fieldMapping: [
      { key: "", label: "Personal Document", type: ViewType.GroupLabel, index: 1 },
      { key: "name", label: "Navigation Name", type: ViewType.Text, index: 3 },
      { key: "code", label: "Navigation Code", type: ViewType.Text, index: 4 },
    ],
    actionMapping: [...FormDefaultActions]
  }
}