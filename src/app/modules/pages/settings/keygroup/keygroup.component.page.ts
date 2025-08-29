import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const KeyGroupPageConfig: PageConfig = {
  pageTitle: "Key Group",
  apiUrl: "api/KeyGroup",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "id", label: "Id", type: ViewType.Number, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 2 },
      { key: "isGeneric", label: "Is Generic", type: ViewType.Boolean, index: 3 },
    ],
    subTables: [
      {
        apiData: [], isServerPagination: false, actionMapping: [],
        subTableDataKey: 'keyStore',
        columnMapping: [
          { key: "id", label: "Id", type: ViewType.Number, index: 1 },
          { key: "key", label: "Key", type: ViewType.Text, index: 2 },
          { key: "value", label: "Value", type: ViewType.Text, index: 3 },
          { key: "subValue", label: "SubValue", type: ViewType.Text, index: 4 }
        ]
      }
    ],
    actionMapping: [...TableDefaultActions],
  },
  formConfig: {
    formData: {},
    fieldMapping: [
      { key: "", label: "Key Group", type: ViewType.GroupLabel, index: 1 },
      { key: "name", label: "Name", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] },
      { key: "isGeneric", label: "Is Generic", type: ViewType.Boolean, index: 3 }
    ],
    subForms: [{
      formData: {}, actionMapping: [],
      subFormDataKey: 'keyStore',
      fieldMapping: [
        { key: "", label: "Key Store", type: ViewType.GroupLabel, index: 1 },
        { key: "key", label: "Key", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] },
        { key: "value", label: "Value", type: ViewType.Text, index: 3, validation: [{ type: ValidatorNames.Required }] },
        { key: "subValue", label: "Sub Value", type: ViewType.Text, index: 4 }
      ]
    }],
    actionMapping: [...FormDefaultActions]
  }
}