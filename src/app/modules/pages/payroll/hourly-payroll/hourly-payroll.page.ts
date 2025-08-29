import { FileContentTypes } from "@core/models/filecontent.model";
import {PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const HourlyPayrollPageConfig: PageConfig = {
  pageTitle: "Hourly Payroll",
  apiUrl: "api/Payroll",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "Emp ID", label: "Emp ID", type: ViewType.Number, index: 1 },
      { key: "Name", label: "Name", type: ViewType.Text, index: 2 },
      { key: "Department", label: "Department", type: ViewType.Text, index: 3,},
      { key: "Designation", label: "Designation", type: ViewType.Text, index: 4,},
      { key: "Hourly Wage", label: "Total Time", type: ViewType.Text, index: 5,},
      { key: "Overtime Hours", label: "Overtime Hours", type: ViewType.Number, index: 6,},
      { key: "Total Work Hours", label: "Total Work Hours", type: ViewType.Number, index: 7 },
      { key: "Overtime Pay", label: "Overtime Pay", type: ViewType.Number, index: 8, },
      { key: "Gross Pay", label: "Gross Pay", type: ViewType.Number, index: 9, },
    ],
    actionMapping: [...TableDefaultActions],
  },
}