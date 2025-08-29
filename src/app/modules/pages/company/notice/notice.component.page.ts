import { FileContentTypes } from "@core/models/filecontent.model";
import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const NoticePageConfig: PageConfig = {
  pageTitle: "Notice",
  apiUrl: "api/CompanyNotice",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "id", label: "Id", type: ViewType.Number, index: 1 },
      { key: "imageUrl", label: "Image", type: ViewType.Upload, index: 2 },
      { key: "name", label: "Name", type: ViewType.Text, index: 3 },
      { key: "description", label: "Description", type: ViewType.Text, index: 3 },
      { key: "startDate", label: "StartDate", type: ViewType.Date, index: 4 },
      { key: "endDate", label: "EndDate", type: ViewType.Date, index: 5 },
    ],
    actionMapping: [...TableDefaultActions],
  },
  formConfig: {
    formData: {},
    fieldMapping: [
      { key: "", label: "Notice Information", type: ViewType.GroupLabel, index: 1 },
      { key: "imageUrl", label: "Image", type: ViewType.Upload, index: 2, fileType: FileContentTypes.Image, isMultiple: false },
      { key: "name", label: "Name", type: ViewType.Text, index: 3, validation: [{ type: ValidatorNames.Required }] },
      { key: "description", label: "Description", type: ViewType.Text, index: 4, validation: [{ type: ValidatorNames.Required }] },
      { key: "startDate", label: "Start Date", type: ViewType.Date, index: 5 },
      { key: "endDate", label: "End Date", type: ViewType.Date, index: 6 },
    ],
    actionMapping: [...FormDefaultActions]
  }
}