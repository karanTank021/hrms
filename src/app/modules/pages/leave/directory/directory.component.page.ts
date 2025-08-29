import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const LeaveDirectoryPageConfig: PageConfig = {
	pageTitle: "Leave",
	apiUrl: "api/Leave",
	tableConfig: {
		apiData: [],
		isFilterable: true,
		isServerPagination: false,
		columnMapping: [
			{ key: "id", label: "Id", type: ViewType.Number, index: 1 },
			{ key: "name", label: "Name", type: ViewType.Text, index: 2 },
			{ key: "view", label: "Auto Allocation", type: ViewType.Text, index: 3 },
			{ key: "description", label: "Description", type: ViewType.Text, index: 6 }
		],
		actionMapping: [...TableDefaultActions],
	},
	formConfig: {
		formData: {},
		fieldMapping: [
			{ key: "", label: "Leave Details", type: ViewType.GroupLabel, index: 1 },
			{ key: "name", label: "Name", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] },
			{ key: "description", label: "Description", type: ViewType.Text, index: 3 },
			{ key: "autoAllocateNumber", label: "Number of auto allocation leave", type: ViewType.Number, index: 4, validation: [{ type: ValidatorNames.Required }] },
			{ key: "everyMonth", label: "Frequency", type: ViewType.Select, index: 5, validation: [{ type: ValidatorNames.Required }], options: [{ key: true, value: "Every Month" }, { key: false, value: "Every Year" }] },
			{ key: "carryForward", label: "Carry forwoard number of leave", type: ViewType.Number, index: 6, validation: [{ type: ValidatorNames.Required }] },
			{ key: "carryForwardEveryMonth", label: "Carry forwoard frequency", type: ViewType.Select, index: 7, validation: [{ type: ValidatorNames.Required }], options: [{ key: true, value: "End of Every Month" }, { key: false, value: "End of Every Year" }] },
			{ key: "assignedEmployeeList", label: "Select Employee", type: ViewType.ListSelect, index: 7, options: [] },
		],
		actionMapping: [...FormDefaultActions]
	}
}
