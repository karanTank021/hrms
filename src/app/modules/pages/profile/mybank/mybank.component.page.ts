import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const MyBankPageConfig: PageConfig = {
	pageTitle: "Bank",
	apiUrl: "api/MyBank",
	tableConfig: {
		apiData: [],
		isFilterable: true,
		isServerPagination: false,
		columnMapping: [
			{ key: "id", label: "Id", type: ViewType.Number, index: 1 },
			{ key: "name", label: "Name Per Account", type: ViewType.Text, index: 1 },
			{ key: "bankName", label: "Bank Name", type: ViewType.Text, index: 2 },
			{ key: "accountNumber", label: "Account Number", type: ViewType.Text, index: 4 },
			{ key: "accountType", label: "Account Type", type: ViewType.Text, index: 5 },
			{ key: "ifscCode", label: "IFSC Code", type: ViewType.Text, index: 6 },
		],
		actionMapping: [...TableDefaultActions],
	},
	formConfig: {
		formData: {},
		fieldMapping: [
			{ key: "", label: "Bank Information", type: ViewType.GroupLabel, index: 1 },
			{ key: "name", label: "Name Per Account", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] },
			{ key: "bankName", label: "Bank Name", type: ViewType.Text, index: 3, validation: [{ type: ValidatorNames.Required }] },
			{ key: "accountNumber", label: "Account Number", type: ViewType.Number, index: 5 },
			{ key: "accountType", label: "Account Type", type: ViewType.Text, index: 6 },
			{ key: "ifscCode", label: "IFSC Code", type: ViewType.Text, index: 7 },
			{ key: "employeeId", label: "Employee Id", type: ViewType.Number, index: 8, isHidden: true },
		],
		actionMapping: [...FormDefaultActions]
	}
}