export interface Role {
  name: string;
  code: string;
  isActive: boolean;
  navigation: any;
  id: number;
  createdBy: number;
  createdDate: string;
  updatedBy: any;
  updatedDate: string;
}

export interface EmployeeProfile {
  id: number;
  role: any;
  name: string;
  username: string;
  profileUrl: string;
  currentCompanyId: number,
  isTempPassword: boolean,
  workEmail: string,
  personalEmail: string,
  contactNumber: string,
  companies: Company[]
}


export interface Company {
  id: number;
  name: string;
  companyLogo?: string;
  brandName?: string;
}