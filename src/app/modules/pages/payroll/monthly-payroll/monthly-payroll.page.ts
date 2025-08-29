import { FileContentTypes } from "@core/models/filecontent.model";
import {PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const MonthlyPayrollPageConfig: PageConfig = {
  pageTitle: "Monthly Payroll",
  apiUrl: "api/Payroll",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "Emp Id", label: "Emp Id", type: ViewType.Number, index: 1 },
      { key: "Name", label: "Name", type: ViewType.Text, index: 2 },
      { key: "Department", label: "Department", type: ViewType.Text, index: 3,},
      { key: "Designation", label: "Designation", type: ViewType.Text, index: 4,},
      { key: "Full Day", label: "Full Day", type: ViewType.Number, index: 5,},
      { key: "Half Day", label: "Half Day", type: ViewType.Number, index: 6,},
      { key: "Off Day", label: "Off Day", type: ViewType.Number, index: 7,},
      { key: "Paid Leave", label: "Paid Leave", type: ViewType.Number, index: 8 },
      { key: "Unpaid Leave", label: "Unpaid Leave", type: ViewType.Number, index: 9, },
      { key: "Overtime", label: "Overtime", type: ViewType.Number, index: 10, },
      { key: "Loan & Advance", label: "Loan & Advance", type: ViewType.Text, index: 11, },
      { key: "Extras", label: "Extras", type: ViewType.Text, index: 12, },
      { key: "Gross Earnings", label: "Gross Earnings", type: ViewType.Text, index: 13, },
    ],
    actionMapping: [...TableDefaultActions],
  },
}