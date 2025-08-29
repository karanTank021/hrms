import { FormDefaultActions, PageConfig, TableDefaultActions, ViewType } from "@core/services/gen.model";

export const MyFinancePageConfig: PageConfig = {
	pageTitle: "Finance",
	apiUrl: "",
	tableConfig: {
		apiData: [],
		isFilterable: true,
		isServerPagination: false,
		columnMapping: [
			{ key: "financialYear", label: "Financial Year", type: ViewType.Number, index: 1 },
			{ key: "taxRegime", label: "Tax Regime", type: ViewType.Text, index: 2 },
		],
		actionMapping: [...TableDefaultActions],
	},
	formConfig: {
		formData: {},
		fieldMapping: [
			{ key: "", label: "My Finance", type: ViewType.GroupLabel, index: 1 },
			{ key: "financialYear", label: "Financial Year", type: ViewType.Number, index: 2 },
			{ key: "taxRegime", label: "Tax Regime", type: ViewType.Text, index: 3 },

		],
		actionMapping: [...FormDefaultActions]
	}
}
