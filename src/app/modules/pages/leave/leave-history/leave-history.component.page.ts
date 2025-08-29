import { FileContentTypes } from "@core/models/filecontent.model";
import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const MyhistoryPageConfig: PageConfig = {
  pageTitle: "Leave History",
  apiUrl: "api/Leave",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "leave type", label: "Leave Type", type: ViewType.Select, index: 1 },
      { key: "from", label: "From", type: ViewType.Date, index: 2 },
      { key: "to", label: "To", type: ViewType.Date, index: 3 },
      { key: "No. of Days/Hours", label: "No. of Days/Hours", type: ViewType.Text, index: 4 },
      { key: "Added date", label: "Added date", type: ViewType.Select, index: 5, },
      { key: "Reason", label: "Reason", type: ViewType.Text, index: 6 },
      { key: "Action By", label: "Action By", type: ViewType.Text, index: 7 },
      { key: "Status", label: "Status", type: ViewType.Text, index: 8 },
      
    ],
    actionMapping: [...TableDefaultActions],
  },
  formConfig: {
    formData: {},
    fieldMapping: [
      { key: "", label: "Leave History", type: ViewType.GroupLabel, index: 12 },
      { key: "leave type", label: "Leave Type", type: ViewType.Select, index: 13, validation: [{ type: ValidatorNames.Required }], optionsTransfer: { table: "CompanyDepartment", key: "Id", value: "Name" } },
      { key: "from", label: "From", type: ViewType.Select, index: 14, validation: [{ type: ValidatorNames.Required }], optionsTransfer: { table: "CompanyDesignation", key: "Id", value: "Name" } },
      { key: "to", label: "To", type: ViewType.Text, index: 15, validation: [{ type: ValidatorNames.Required }] },
      { key: "no. of days/hours", label: "No. of Days/Hours", type: ViewType.Text, index: 16, validation: [{ type: ValidatorNames.Required }] },
      { key: "added date", label: "Added Date", type: ViewType.Text, index: 17, validation: [{ type: ValidatorNames.Required }] },
      { key: "reason", label: "Reason", type: ViewType.Text, index: 18, validation: [{ type: ValidatorNames.Required }] },
      { key: "status", label: "Status", type: ViewType.Text, index: 19, validation: [{ type: ValidatorNames.Required }] },
    ],
    actionMapping: [...FormDefaultActions]
  }
}
