import { PageConfig, ViewType } from "@core/services/gen.model";

export const MyAssetsPageConfig: PageConfig = {
	pageTitle: "Assets",
	apiUrl: "",
	tableConfig: {
		apiData: [],
		isFilterable: true,
		isServerPagination: false,
		columnMapping: [
			{ key: "assetId", label: "Asset Id", type: ViewType.Number, index: 1 },
			{ key: "assetName", label: "Asset Name", type: ViewType.Text, index: 2 },
			{ key: "category", label: "Category", type: ViewType.Text, index: 3 },
			{ key: "serialNumber", label: "Serial Number", type: ViewType.Number, index: 4 },
			{ key: "condition", label: "Condition", type: ViewType.Text, index: 5 },
		],
		actionMapping: []
	}
}
