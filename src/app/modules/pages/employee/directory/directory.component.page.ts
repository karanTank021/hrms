import { FileContentTypes } from "@core/models/filecontent.model";
import { FormDefaultActions, PageConfig, TableDefaultActions, ValidatorNames, ViewType } from "@core/services/gen.model";

export const EmployeeDirectoryPageConfig: PageConfig = {
  pageTitle: "Employee",
  apiUrl: "api/Employee",
  tableConfig: {
    apiData: [],
    isFilterable: true,
    isServerPagination: false,
    columnMapping: [
      { key: "id", label: "Id", type: ViewType.Number, index: 1 },
      { key: "profileUrl", label: "Profile", type: ViewType.Upload, index: 2 },
      { key: "name", label: "Name", type: ViewType.Text, index: 3 },
      { key: "code", label: "Code", type: ViewType.Number, index: 4 },
      { key: "departmentId", label: "Department", type: ViewType.Select, index: 5, optionsTransfer: { table: "CompanyDepartment", key: "Id", value: "Name" } },
      { key: "designationId", label: "Designation", type: ViewType.Select, index: 6, optionsTransfer: { table: "CompanyDesignation", key: "Id", value: "Name" } },
      { key: "joiningDate", label: "Joining Date", type: ViewType.Date, index: 7 },
      { key: "isActive", label: "Active", type: ViewType.Boolean, index: 8, },
    ],
    subTables: [{
      apiData: [], isServerPagination: false, actionMapping: [],
      subTableDataKey: 'addresses',
      columnMapping: [
        { key: "id", label: "Id", type: ViewType.Number, index: 1 },
        { key: "addressLine1", label: "Address Line1", type: ViewType.Text, index: 2 },
        { key: "addressLine2", label: "Address Line2", type: ViewType.Text, index: 3 },
        { key: "city", label: "City", type: ViewType.Text, index: 4 },
        { key: "state", label: "State", type: ViewType.Text, index: 5 },
        { key: "country", label: "Country", type: ViewType.Text, index: 6 },
        { key: "pincode", label: "Pincode", type: ViewType.Text, index: 7 }
      ]
    },
    {
      apiData: [], isServerPagination: false, actionMapping: [],
      subTableDataKey: 'banks',
      columnMapping: [
        { key: "id", label: "Id", type: ViewType.Number, index: 1 },
        { key: "name", label: "Account Holder Name", type: ViewType.Text, index: 2 },
        { key: "bankName", label: "Bank Name", type: ViewType.Text, index: 3 },
        { key: "ifscCode", label: "IFSC Code", type: ViewType.Text, index: 4 },
        { key: "accountNumber", label: "Account Number", type: ViewType.Text, index: 5 },
        { key: "accountType", label: "Account Type", type: ViewType.Text, index: 6 },
      ]
    }],
    actionMapping: [...TableDefaultActions],
  },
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
      { key: "personalEmail", label: "Personal Email", type: ViewType.Email, index: 10 },
      { key: "contactNumber", label: "Contact Number", type: ViewType.Number, index: 11, validation: [{ type: ValidatorNames.Required }] },

      { key: "", label: "Job Information", type: ViewType.GroupLabel, index: 12 },
      { key: "departmentId", label: "Department", type: ViewType.Select, index: 13, validation: [{ type: ValidatorNames.Required }], optionsTransfer: { table: "CompanyDepartment", key: "Id", value: "Name" } },
      { key: "designationId", label: "Designation", type: ViewType.Select, index: 14, validation: [{ type: ValidatorNames.Required }], optionsTransfer: { table: "CompanyDesignation", key: "Id", value: "Name" } },
      { key: "ctc", label: "CTC", type: ViewType.Text, index: 15, validation: [{ type: ValidatorNames.Required }] },
      { key: "code", label: "Employee Code", type: ViewType.Text, index: 16, validation: [{ type: ValidatorNames.Required }] },
      { key: "workEmail", label: "Work Email", type: ViewType.Text, index: 17, validation: [{ type: ValidatorNames.Required }] },
      { key: "joiningDate", label: "Joining Date", type: ViewType.Date, index: 18, validation: [{ type: ValidatorNames.Required }] },
      { key: "username", label: "User Name", type: ViewType.Text, index: 19, validation: [{ type: ValidatorNames.Required }] },
      { key: "password", label: "Password", type: ViewType.Text, index: 20, validation: [{ type: ValidatorNames.Required }] },
    ],
    subForms: [{
      formData: {}, actionMapping: [],
      subFormDataKey: 'addresses',
      fieldMapping: [
        { key: "", label: "Addresses", type: ViewType.GroupLabel, index: 1 },
        { key: "addressLine1", label: "Address Line1", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] },
        { key: "addressLine2", label: "Address Line2", type: ViewType.Text, index: 3 },
        { key: "city", label: "City", type: ViewType.Text, index: 4 },
        { key: "state", label: "State", type: ViewType.Text, index: 5 },
        { key: "country", label: "Country", type: ViewType.Text, index: 6 },
        { key: "pincode", label: "Pincode", type: ViewType.Text, index: 7 }
      ]
    }, {
      formData: {}, actionMapping: [],
      subFormDataKey: 'banks',
      fieldMapping: [
        { key: "", label: "Bank Details", type: ViewType.GroupLabel, index: 1 },
        { key: "name", label: "Account Holder Name", type: ViewType.Text, index: 2, validation: [{ type: ValidatorNames.Required }] },
        { key: "bankName", label: "Bank Name", type: ViewType.Text, index: 3, validation: [{ type: ValidatorNames.Required }] },
        { key: "ifscCode", label: "IFSC Code", type: ViewType.Text, index: 4, validation: [{ type: ValidatorNames.Required }] },
        { key: "accountNumber", label: "Account Number", type: ViewType.Text, index: 5, validation: [{ type: ValidatorNames.Required }] },
        { key: "accountType", label: "Account Type", type: ViewType.Text, index: 6, validation: [{ type: ValidatorNames.Required }] },
      ]
    }],
    actionMapping: [...FormDefaultActions]
  }
}