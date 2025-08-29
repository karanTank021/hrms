import { FormDefaultActions, PageConfig, TableDefaultActions, ViewType } from "@core/services/gen.model";

export const NavigationPageConfig: PageConfig = {
	pageTitle: "Navigation",
	apiUrl: "api/Navigation",
	tableConfig: {
		apiData: [],
		isFilterable: true,
		isServerPagination: false,
		columnMapping: [
			{ key: "id", label: "Id", type: ViewType.Number, index: 1 },
			{ key: "icon", label: "Icon", type: ViewType.Upload, index: 2 },
			{ key: "name", label: "Navigation Name", type: ViewType.Text, index: 3 },
			{ key: "code", label: "Navigation Code", type: ViewType.Text, index: 4 },
			{ key: "pageTitle", label: "Page Title", type: ViewType.Text, index: 5 },
			{ key: "sortIndex", label: "Sort Index", type: ViewType.Number, index: 6 },
			{ key: "state", label: "State", type: ViewType.Text, index: 7 },
		],
		subTables: [
			{
				apiData: [], isServerPagination: false, actionMapping: [],
				subTableDataKey: 'children',
				columnMapping: [
					{ key: "id", label: "Id", type: ViewType.Number, index: 1 },
					{ key: "icon", label: "Icon", type: ViewType.Upload, index: 2 },
					{ key: "name", label: "Navigation Name", type: ViewType.Text, index: 3 },
					{ key: "code", label: "Navigation Code", type: ViewType.Text, index: 4 },
					{ key: "pageTitle", label: "Page Title", type: ViewType.Text, index: 5 },
					{ key: "sortIndex", label: "Sort Index", type: ViewType.Number, index: 6 },
					{ key: "state", label: "State", type: ViewType.Text, index: 7 },
				]
			}
		],
		actionMapping: [...TableDefaultActions],
	},
	formConfig: {
		formData: {},
		fieldMapping: [
			{ key: "", label: "Personal Document", type: ViewType.GroupLabel, index: 1 },
			{ key: "icon", label: "Icon", type: ViewType.Upload, index: 2 },
			{ key: "name", label: "Navigation Name", type: ViewType.Text, index: 3 },
			{ key: "code", label: "Navigation Code", type: ViewType.Text, index: 4 },
			{ key: "pageTitle", label: "Page Title", type: ViewType.Text, index: 5 },
			{ key: "sortIndex", label: "Sort Index", type: ViewType.Number, index: 6 },
			{ key: "state", label: "State", type: ViewType.Text, index: 7 },
		],
		subForms: [{
			formData: {}, actionMapping: [],
			subFormDataKey: 'children',
			fieldMapping: [
				{ key: "", label: "Children", type: ViewType.GroupLabel, index: 1 },
				{ key: "icon", label: "Icon", type: ViewType.Upload, index: 2 },
				{ key: "name", label: "Navigation Name", type: ViewType.Text, index: 3 },
				{ key: "code", label: "Navigation Code", type: ViewType.Text, index: 4 },
				{ key: "pageTitle", label: "Page Title", type: ViewType.Text, index: 5 },
				{ key: "sortIndex", label: "Sort Index", type: ViewType.Number, index: 6 },
				{ key: "state", label: "State", type: ViewType.Text, index: 7 }
			]
		}],
		actionMapping: [...FormDefaultActions]
	}
}