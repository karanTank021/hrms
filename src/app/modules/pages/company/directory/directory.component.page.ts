import { FileContentTypes } from "@core/models/filecontent.model";
import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const CompanydirectoryPageConfig: PageConfig = {
	pageTitle: "Company",
	apiUrl: "api/company",
	tableConfig: {
		apiData: [],
		isFilterable: true,
		isServerPagination: false,
		columnMapping: [
			{ key: "id", label: "Id", type: ViewType.Number, index: 1 },
			{ key: "companyLogo", label: "Company Logo", type: ViewType.Upload, index: 2 },
			{ key: "name", label: "Name", type: ViewType.Text, index: 3 },
			{ key: "proprietor", label: "Proprietor", type: ViewType.Text, index: 4 },
		],
		actionMapping: [...TableDefaultActions],
	},
	formConfig: {
		formData: {},
		fieldMapping: [
			{ key: "", label: "General Information", type: ViewType.GroupLabel, index: 1 },
			{ key: "companyLogo", label: "Company Logo", type: ViewType.Upload, index: 3, fileType: FileContentTypes.Image, isMultiple: false },
			{ key: "name", label: "Name", type: ViewType.Text, index: 4, validation: [{ type: ValidatorNames.Required }] },
			{ key: "code", label: "Code", type: ViewType.Text, index: 5, validation: [{ type: ValidatorNames.Required }] },
			{ key: "proprietor", label: "Proprietor", type: ViewType.Text, index: 6 },
			{ key: "brandName", label: "Brand Name", type: ViewType.Text, index: 7, validation: [{ type: ValidatorNames.Required }] },
			{ key: "contactemail", label: "Contact Email", type: ViewType.Email, index: 8, validation: [{ type: ValidatorNames.Email }] },
			{ key: "contactNumber", label: "Contact Number", type: ViewType.Number, index: 9 },
			{ key: "addressLine1", label: "Address Line 1", type: ViewType.Text, index: 9, validation: [{ type: ValidatorNames.Required }] },
			{ key: "addressLine2", label: "Address Line 2", type: ViewType.Text, index: 10 },
			{ key: "timeZone", label: "Time Zone", type: ViewType.Select, index: 11, validation: [{ type: ValidatorNames.Required }] },
			{ key: "registrationNumber", label: "Registration Number", type: ViewType.Text, index: 12 },

			{ key: "", label: "Default HR Employee", type: ViewType.GroupLabel, index: 13 },
			{ key: "username", label: "User Name", type: ViewType.Text, index: 14, validation: [{ type: ValidatorNames.Required }] },
			{ key: "temppassword", label: "Temporary Password", type: ViewType.Text, index: 15, validation: [{ type: ValidatorNames.Required }] },
		],
		actionMapping: [...FormDefaultActions]
	}
}