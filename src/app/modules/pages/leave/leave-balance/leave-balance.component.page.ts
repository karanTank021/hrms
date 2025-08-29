import { FileContentTypes } from "@core/models/filecontent.model";
import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const LeaveBalancePageConfig: PageConfig = {
  pageTitle: "Leave Balance",
  apiUrl: "api/Leave",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "employee name", label: "Employee Name", type: ViewType.Text, index: 1 },
      { key: "user name", label: "User Name", type: ViewType.Text, index: 2 },
      { key: "department", label: "Department", type: ViewType.Text, index: 3,},
      { key: "location", label: "Location", type: ViewType.Text, index: 4 },
      { key: "company", label: "Company", type: ViewType.Text, index: 5 },
      { key: "paid leave", label: "Paid Leave", type: ViewType.Text, index: 6 },
      { key: "unpaid leave", label: "Unpaid Leave", type: ViewType.Text, index: 7 },
      { key: "hourly leave", label: "Hourly Leave", type: ViewType.Text, index: 8 },
    ],
    actionMapping: [...TableDefaultActions],
  },
  // formConfig: {
  //   formData: {},
  //   fieldMapping: [
  //     { key: "", label: "Leave Balance", type: ViewType.GroupLabel, index: 12 },
  //     { key: "leave name", label: "Leave Name", type: ViewType.Select, index: 13, validation: [{ type: ValidatorNames.Required }], optionsTransfer: { table: "CompanyDepartment", key: "Id", value: "Name" } },
  //     { key: "description", label: "Description", type: ViewType.Select, index: 14, validation: [{ type: ValidatorNames.Required }], optionsTransfer: { table: "CompanyDesignation", key: "Id", value: "Name" } },
  //     { key: "number of auto allocation leaves", label: "Number Of Auto Allocation Leaves", type: ViewType.Text, index: 15, validation: [{ type: ValidatorNames.Required }] },
  //     { key: "every month", label: "Every Month", type: ViewType.Text, index: 16, validation: [{ type: ValidatorNames.Required }] },
  //     { key: "every calendar year", label: "Every Calendar Year", type: ViewType.Text, index: 17, validation: [{ type: ValidatorNames.Required }] },
  //     { key: "carry forwoard", label: "Carry Forwoard", type: ViewType.Text, index: 18, validation: [{ type: ValidatorNames.Required }] },
  //     { key: "end of every month", label: "End Of Every Month", type: ViewType.Text, index: 19, validation: [{ type: ValidatorNames.Required }] },
  //     { key: "end of every calendar year", label: "End Of Every Calendar Year", type: ViewType.Text, index: 20, validation: [{ type: ValidatorNames.Required }] },
  //   ],
  //   actionMapping: [...FormDefaultActions]
  // }
}
