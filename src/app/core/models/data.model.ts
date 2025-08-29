// // export enum ApprovedStatus {
// //   Pending = 0,
// //   Approved = 1,
// //   Rejected = 2,
// // }

// // export enum AssetsStatus {
// //   Assigned=1,
// //   Returned=2,
// //   Damaged=3,
// //   Lost=4
// // }

// // export enum HrRequest{
// //   LeaveApplication = 'leaveApplication',
// //   LoanList=  'loanList',
// //   EmployeeSalary ='employeeSalary',
// //   AttendanceRegularizations ='attendanceRegularizations'
// // }

// // // Use this for the Code in HrmsOption API
// // export const OptionsAPIFlags = {
// //   Country: 1,
// //   State: 2,
// //   City: 3,
// //   Department: 4,
// //   Designation: 5,
// //   Group: 6,
// //   Delegation: 7,
// //   Roles: 8,
// //   Assets: 9,
// //   EmployeeGrade: 10,
// //   Employeecategories: 11,
// //   Navigation: 12,
// //   Allowance: 13,
// //   Deduction: 14,
// //   LeaveType: 15,
// // };



// // export const eMessageType = {
// //   Error: 'error',
// //   Success: 'success',
// //   Info: 'info',
// //   Warning: 'warning',
// //   Question: 'question',
// // };

// // export const Status = {
// //   0: 'Pending',
// //   1: 'Approved',
// //   2: 'Rejected',
// // };

// // export const PunchTypes = {
// //   ClockIn: 1,
// //   ClockOut: 2,
// //   BreakIn: 3,
// //   BreakOut: 4,
// // };

// // export interface Company {
// //   id: number;
// //   companyName: string;
// //   proprietor: string;
// //   addressLine1: string;
// //   addressLine2: string;
// //   companyLogo: string;
// //   contactInfo: string;
// //   workingDay: string; // Consider changing to number if numeric operations are needed
// //   gstin: string;
// //   pancard: string;
// //   timeZone: string;
// //   currency: string;
// //   lutArn: string;
// //   groupCode: number;
// //   isSelf: boolean;
// //   brandName: string;
// //   registerNumber: string;
// //   createdBy: number;
// //   createdDate: string; // ISO date string; can be `Date` if parsing is applied
// //   updatedBy: number;
// //   updatedDate: string; // ISO date string
// // }

// // export interface EmployeeDocument {
// //   id: number;
// //   employeeId: number;
// //   employee: Employee;
// //   documentName?: string;
// //   number: string;
// //   documentUrl: string;
// //   isHidden:boolean;
// // }

// // export interface EmployeeAppraisal {
// //   id: number;
// //   employeeId: number;
// //   employee: string;
// //   revisedDesignation: string;
// //   appraisalDate: string;
// //   revisedCtc: number;
// // }

// // export interface EmployeeBank {
// //   id: number;
// //   name: string;
// //   bankName: string;
// //   ifscCode: string;
// //   accountNumber: string;
// //   accountType: string;
// //   swiftCode: string;
// //   iban: string;
// //   employeeId: number;
// //   employee: string;
// // }

// // export interface Department {
// //   id: number;
// //   name: string;
// //   isActive: boolean;
// //   departmentHead: string;
// //   companyId: number;
// //   employees: string[];
// //   employeeCount?: number;
// // }

// // export interface HrmsCompanyDepartment {
// //   id: number;
// //   name: string;
// //   isActive: boolean;
// //   departmentHead: string;
// //   companyId: number;
// //   employees?: Employee[];
// // }

// // export interface Employee {
// //   id: number;
// //   name: string;
// //   userName: string;
// //   passWord: string;
// //   salutation: string;
// //   shortName: string;
// //   code: string;
// //   designation: any;
// //   designationId? :number;
// //   ctc: number;
// //   joiningDate: string; // ISO string
// //   dateOfBirth: string; // ISO string
// //   isFullTime: boolean;
// //   isGenerateDocuments: boolean;
// //   confirmationDate: string;
// //   relievingDate: string;
// //   profileUrl: string;
// //   currentSalary: number;
// //   categoryId: number | null;
// //   gradeId: number | null;
// //   userId: number;
// //   companyId: number;
// //   countryId: number | null;
// //   stateId: number | null;
// //   cityId: number | null;
// //   departmentId: number;

// //   addressLine1: string;
// //   addressLine2?: string;
// //   state: string;
// //   pincode: string;
// //   email: string;
// //   contactNumber: string;
// //   pancard: string;

// //   department: Department;
// //   category: any; // Replace with Category interface if defined
// //   grade: any; // Replace with Grade interface if defined
// //   country: any; // Replace with Country interface if defined
// //   city: any; // Replace with City interface if defined
// //   user: User;
// //   hrmsCompany: Company;
// //   documents: Document[];
// //   appraisals: Appraisal[];
// //   banks?: Bank[];
// //   salaries: Salary[];

// //   createdBy: number;
// //   createdDate: string;
// //   updatedBy: number | null;
// //   updatedDate: string;
// // }
// // export interface Document {
// //   id: number;
// //   employeeId: number;
// //   documentName: string;
// //   number: string;
// //   documentUrl: string;
// // }
// // export interface Appraisal {
// //   id: number;
// //   employeeId: number;
// //   revisedDesignation: string;
// //   appraisalDate: string; // ISO date string
// //   revisedCtc: number;
// // }
// // export interface Bank {
// //   id: number;
// //   name: string;
// //   bankName: string;
// //   ifscCode: string;
// //   accountNumber: string;
// //   accountType: string;
// //   swiftCode: string;
// //   iban: string;
// //   employeeId: number;
// // }

// // export interface Salary {
// //   id: number;
// //   employeeId: number;
// //   employee: string;
// //   date: string;
// //   workingDays: number;
// //   leaves: number;
// //   fixSalary: number;
// //   bonus: number;
// //   description: string;
// //   allowances?: Allowances,
// //   deductions?: [],
// //   totalDeductions?: number,
// //   totalAllowances?: number,
// // }

// // export interface Filter {
// //   additionalProp1?: string;
// //   additionalProp2?: string;
// //   additionalProp3?: string;
// // }

// // export interface PaginatedResponse<T = any> {
// //   pageSize: number;
// //   currentPage: number;
// //   recordsCount: number;
// //   isClientSide: boolean;
// //   data: T;
// //   filter: Filter;
// // }

// // export interface HrmsAllowance {
// //   allowanceName: string;
// //   description: string;
// //   allowanceType: Option;
// //   amount: number;
// //   date: string;
// //   id?: number;
// //   allowanceTypeId: number;
// //   employeeId: number;
// //   paidDate: string;
// //   isPercentage: boolean;
// // }

// // export interface HrmsDeduction {
// //   deductionName: string;
// //   description: string;
// //   deductionType: Option;
// //   amount: number;
// //   date: string;
// //   id?: number;
// //   deductionTypeId: number;
// //   employeeId: number;
// //   paidDate: string;
// //   isPercentage: boolean;
// // }

// // export interface HrmsLoan {
// //   loanAmount: number;
// //   loanType: string;
// //   interestRate: number;
// //   startDate: string;
// //   endDate: string;
// //   installments: number;
// //   monthlyInstallment?: number;
// //   status: number;
// // }

// // export interface GratuityPlan {
// //   id: number;
// //   employeeId: number;
// //   planName: string;
// //   gratuityPercentage: number;
// //   minimumServiceYears: number;
// //   maximumServiceYears: number;
// //   isActive: boolean;
// //   employee: Employee;
// // }

// // export interface HrmsLoanInstallment {
// //   id: number;
// //   loanId: number;
// //   loan?: HrmsLoan;
// //   installmentDate: string;
// //   amount: number;
// //   paidBy: string;
// //   receivedBy: string;
// // }

// // export interface HrmsAirTicket {
// //   ticketNumber: string;
// //   airlineName: string;
// //   travelDate: string;
// //   fromLocation: string;
// //   toLocation: string;
// //   passengerName: string;
// //   ticketPrice: number;
// //   bookingReference: string;
// // }

// // export interface Option {
// //   id?: number;
// //   name: string;
// //   type: string | number;
// //   code: string;
// //   parentId?: number;
// //   createdBy?: number;
// //   createdDate?: string;
// //   updatedBy?: number | null;
// //   updatedDate?: string | null;
// //   isDeleted?: boolean;
// //   parentHrmsOption?: Option;
// // }

// // export interface Appraisal {
// //   id: number;
// //   employeeId: number;
// //   employee: string;
// //   revisedDesignation: string;
// //   appraisalDate: string;
// //   revisedCtc: number;
// // }


// // export interface PagedRequest<T> {
// //   pageSize: number;
// //   currentPage: number;
// //   recordsCount: number;
// //   isClientSide: boolean;
// //   data: T;
// //   filter: Filter;
// // }
// // export interface ModalEvents {
// //   onOpen: () => void;
// //   onClose: () => void;
// //   onSave?: (data: any) => void; // optional
// // }

// // export interface UserType {
// //   id: number;
// //   name: string;
// //   isAdmin: boolean;
// //   isActive: boolean;
// //   isDeleted: boolean;
// //   navigation: any | null; // Update with correct type if known
// //   createdBy: number;
// //   createdDate: string; // ISO date string
// //   updatedBy: number | null;
// //   updatedDate: string; // ISO date string
// // }

// // export interface User {
// //   id: number;
// //   username: string;
// //   password: string;
// //   isUniversal: boolean;
// //   isActive: boolean;
// //   isDeleted: boolean;
// //   userTypeId: number;
// //   userType: UserType;
// //   tenantCode: string | null;
// //   accessToken: string | null;
// //   userTypeName: string | null;
// //   navigation: any | null; // Update if structure is known
// //   createdBy: number;
// //   createdDate: string; // ISO date string
// //   updatedBy: number | null;
// //   updatedDate: string; // ISO date string
// // }

// // export interface Navigation {
// //   id: number;
// //   code: string;
// //   isCreate: boolean;
// //   isEdit: boolean;
// //   isView: boolean;
// //   isDelete: boolean;
// //   userTypeId: number;
// //   userTypes: string;
// // }

// // export interface Role {
// //   id: number;
// //   createdBy: number;
// //   createdDate: string; // ISO format date string
// //   updatedBy: number | null;
// //   updatedDate: string; // ISO format date string
// //   name: string;
// //   isAdmin: boolean;
// //   isActive: boolean;
// //   isDeleted: boolean;
// //   navigation: Navigation[] | any;
// // }

// // export interface LeaveApplication {
// //   id: number;
// //   createdBy?: number;
// //   createdDate?: string;
// //   updatedBy?: number | null;
// //   updatedDate?: string;
// //   employeeId: number;
// //   requestDate: string;
// //   leaveTypeId: number;
// //   fromDate: string;
// //   toDate: string;
// //   reason: string;
// //   attachmentUrl: string;
// //   status: number;
// //   approvedBy?: number;
// //   approvedDate?: string;
// //   employee?: Employee;
// //   submittedTo?: number[]; // Array of user IDs
// //   submittedValue?: string;
// //   submittedDate?:string;
// // }

// // export interface CompanyDocument {
// //   id?: number;
// //   createdBy?: number;
// //   createdDate?: string; // ISO date string
// //   updatedBy?: number;
// //   updatedDate?: string; // ISO date string
// //   documentName: string;
// //   documentUrl: string;
// //   description: string;  // If it's a typo and should be "description", change accordingly
// //   companyId: number;
// //   company?: Company;
// // }
// // export interface PunchRecord {
// //   id: number;
// //   employeeId: number;
// //   date: string;
// //   punchType: number;
// //   employee?: Employee;
// //   employeeName : string;
// //   time :string;

// // }

// // export interface DayWiseDuration {
// //   day: number;
// //   beforeBreak: number;
// //   break: number;
// //   afterBreak: number;
// // }

// // export interface EmployeeLoanInstallments {
// //   id: number;
// //   loanId: number;
// //   loan?: EmployeeLoan;
// //   installmentDate: string;
// //   amount: number;
// //   paidBy: string;
// //   receivedBy: string;
// //   createdBy: number;
// //   createdDate: string;
// //   updatedBy: number | null;
// //   updatedDate: string;
// // }

// // export interface EmployeeLoan {
// //   id: number;
// //   loanAmount: number;
// //   loanType: string;
// //   interestRate: number;
// //   startDate: string;
// //   endDate: string;
// //   installments: number;
// //   monthlyInstallment: number;
// //   status: number;
// //   approvedBy: number;
// //   approvedDate: string;
// //   employeeId: number;
// //   employee: Employee;
// // }
// // export interface AssetAssignment {
// //   createdBy?: number;
// //   createdDate?: string;
// //   updatedBy?: number | null;
// //   updatedDate?: string;
// //   id: number;
// //   assetId: number;
// //   issuedToEmployeeId: number;
// //   issuedByEmployeeId: number | null;
// //   issuedDate: string;
// //   expectedReturnDate: string;
// //   actualReturnDate: string;
// //   status: number;
// //   conditionAtIssue: string;
// //   conditionAtReturn: string;
// //   remarks: string;
// //   isActive: boolean;
// //   amount: number;
// //   asset?: Asset;
// //   issuedToEmployee?: Employee;
// //   issuedByEmployee?: Employee;
// //   isDeleted?: boolean;
// // }

// // export interface Asset {
// //   assetName: string;
// //   serialNumber: string;
// //   description: string;
// //   assetTypeId: number;
// //   assetType: Option;
// //   assetAssignments: AssetAssignment;
// //   id: number;
// //   createdBy: number;
// //   createdDate: string;
// //   updatedBy: number | null;
// //   updatedDate: string;
// // }

// // export interface EmpoyeeEndOfService {
// //   name: string;
// //   id: number;
// //   designation: string;
// //   department: string;
// //   dateOfJoining: string;
// //   dateOfLeaving: string;
// //   serviceDuration: string;
// //   lastSalary: number;
// //   leaveEncashment: number;
// //   gratuity: number;
// //   bonus: number;
// //   deductions: number;
// //   netPayable: number;
// // }

// // export interface AttendanceRecord {
// //   records: EmployeeRecord[];
// //   summary: Summary;
// // }

// // export interface HrmsPunchingStatus {
// //   // Assuming the list items are empty, define as needed later
// // }

// // export interface EmployeePayRoll {
// //   date: string;
// //   workingDays: number;
// //   leaves: number;
// //   fixSalary: number;
// //   bonus: number;
// //   description: string;
// //   allowances: Allowances[] | null;
// //   deductions: null;   // change this accordingly
// //   totalDeductions: number;
// //   totalAllowances: number;
// //   viewDate: string;
// //   totalAmount: number;
// //   employeeId: number;
// //   employee: Employee;
// //   id: number;
// //   createdBy: number;
// //   createdDate: string;
// //   updatedBy: number | null;
// //   updatedDate: string;
// //   isApprovedByHr: boolean;
// //   isApprovedByGl: boolean;
// //   approvedDateByHr: string,
// //   approvedDateByGl: string,
// //   approvedByHr: boolean | null,
// //   approvedByGl: boolean | null,
// //   approvedStatusForHR?: number,
// //   approvedStatusForGL?: number

// // }

// // export interface Allowances {
// //   allowanceName: string;
// //   description: string;
// //   allowanceTypeId: number;
// //   employeeId: number;
// //   amount: number;
// //   date: string;
// //   paidDate: string;
// //   allowanceType: null;
// //   id: number;
// //   createdBy: number;
// //   createdDate: string;
// //   updatedBy: number;
// //   updatedDate: string;
// // }

// // export interface holiday {
// //   holidayName: string;
// //   holidayDate: string; // ISO string
// //   description: string;
// //   isOptional: boolean;
// //   isPublicHoliday: boolean;
// //   companyId: number;
// //   hrmsCompany: Company;
// //   id: number;
// //   createdBy: number;
// //   createdDate: string;
// //   updatedBy: number | null;
// //   updatedDate: string;
// // }

// // export interface EmployeeRecord {
// //   totalWorkingHours: number;
// //   isPresent: boolean;
// //   isEarlyOut: boolean;
// //   remainingTime: string;
// //   inTime: string;
// //   outTime: string;
// //   totalBreakTime: number;
// //   overtimeHours: number;
// //   attendanceStatus: string;
// //   isApproved: boolean;
// //   remarks: string;
// //   employeeId: number;
// //   hrmsPunchingStatusesList: HrmsPunchingStatus[];
// //   id: number;
// //   createdBy: number;
// //   createdDate: string;
// //   updatedBy: number | null;
// //   updatedDate: string;
// //   hrmsEmployee:Employee;
// // }

// // export interface Summary {
// //   totalPresent: number;
// //   totalAbsent: number;
// // }
