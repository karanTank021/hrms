import { FormDefaultActions, PageConfig, TableDefaultActions, ViewType } from "@core/services/gen.model";

export const MyEducationPageConfig: PageConfig = {
  pageTitle: "Education",
  apiUrl: "api/MyEducation",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "id", label: "Id", type: ViewType.Number, index: 1 },
      { key: "degree", label: "Degree", type: ViewType.Text, index: 1 },
      { key: "collegeName", label: "College / University Name", type: ViewType.Text, index: 2 },
      { key: "specialization", label: "Specialization", type: ViewType.Text, index: 3 },
      { key: "startDate", label: "Start Date", type: ViewType.Date, index: 4 },
      { key: "endDate", label: "End Date", type: ViewType.Date, index: 5 },
    ],
    actionMapping: [...TableDefaultActions],
  },
  formConfig: {
    formData: {},
    fieldMapping: [
      { key: "", label: "Education", type: ViewType.GroupLabel, index: 1 },
      { key: "degree", label: "Degree", type: ViewType.Text, index: 2, },
      { key: "collegeName", label: "College/University Name", type: ViewType.Text, index: 3 },
      { key: "specialization", label: "Specialization", type: ViewType.Text, index: 4 },
      { key: "startDate", label: "Start Date", type: ViewType.Date, index: 5 },
      { key: "endDate", label: "End Date", type: ViewType.Date, index: 6 },
    ],
    actionMapping: [...FormDefaultActions]
  }
}
