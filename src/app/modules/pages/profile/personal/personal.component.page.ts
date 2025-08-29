import { FileContentTypes } from "@core/models/filecontent.model";
import { FormDefaultActions, PageConfig, ValidatorNames, ViewType } from "@core/services/gen.model";

export const PersonalProfilePageConfig: PageConfig = {
	pageTitle: "Personal",
	apiUrl: "api/MyProfile",
	formConfig: {
		formData: {},
		fieldMapping: [
			{ key: "", label: "Basic Information", type: ViewType.GroupLabel, index: 1 },
			{ key: "profileUrl", label: "Profile Picture", type: ViewType.Upload, index: 2, fileType: FileContentTypes.Image, isMultiple: false },
			{ key: "salutation", label: "Salutation", type: ViewType.Select, index: 3, optionsTransfer: { keyGroup: 'Salutation' }, validation: [{ type: ValidatorNames.Required }] },
			{ key: "firstName", label: "First Name", type: ViewType.Text, index: 4, validation: [{ type: ValidatorNames.Required }] },
			{ key: "middleName", label: "Middle Name", type: ViewType.Text, index: 5, validation: [{ type: ValidatorNames.Required }] },
			{ key: "lastName", label: "Last Name", type: ViewType.Text, index: 6, validation: [{ type: ValidatorNames.Required }] },
			{ key: "dateOfBirth", label: "Date of Birth", type: ViewType.Date, index: 7, validation: [{ type: ValidatorNames.Required }] },
			{ key: "maritalStatus", label: "Marital Status", type: ViewType.Select, index: 8, optionsTransfer: { keyGroup: 'Marital Status' } },
			{ key: "gender", label: "Gender", type: ViewType.Select, index: 9, optionsTransfer: { keyGroup: 'Gender' } },

			{ key: "", label: "Contact Information", type: ViewType.GroupLabel, index: 10 },
			{ key: "personalEmail", label: "Personal Email", type: ViewType.Email, index: 10 },
			{ key: "contactNumber", label: "Contact Number", type: ViewType.Number, index: 11, validation: [{ type: ValidatorNames.Required }] },
		],
		actionMapping: [...FormDefaultActions]
	}
}
