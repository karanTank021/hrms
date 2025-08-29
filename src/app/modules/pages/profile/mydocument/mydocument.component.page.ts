import { FileContentTypes } from "@core/models/filecontent.model";
import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const MyDocumentPageConfig: PageConfig = {
	pageTitle: "Document",
	apiUrl: "api/MyDocument",
	tableConfig: {
		apiData: [],
		isFilterable: true,
		isServerPagination: false,
		columnMapping: [
			{ key: "id", label: "Id", type: ViewType.Number, index: 1 },
			{ key: "documentUrl", label: "Upload Document", type: ViewType.Upload, index: 2 },
			{ key: "documentType", label: "Document Type", type: ViewType.Text, index: 4 },
			{ key: "number", label: "Number", type: ViewType.Text, index: 5 },
			{ key: "note", label: "Note", type: ViewType.Text, index: 6 },
		],
		actionMapping: [...TableDefaultActions],
	},
	formConfig: {
		formData: {},
		fieldMapping: [
			{ key: "", label: "Personal Document", type: ViewType.GroupLabel, index: 1 },
			{ key: "documentUrl", label: "Upload Document", type: ViewType.Upload, index: 2, fileType: FileContentTypes.Pdf, isMultiple: false },
			{ key: "documentType", label: "Document Type", type: ViewType.Text, index: 3, validation: [{ type: ValidatorNames.Required }] },
			{ key: "number", label: "Number", type: ViewType.Text, index: 3 },
			{ key: "note", label: "Note", type: ViewType.Text, index: 6 },
		],
		actionMapping: [...FormDefaultActions]
	}
}
