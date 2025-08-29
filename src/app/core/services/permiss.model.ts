export interface PermissionConfig {
  title: string;
  navigationUrl: string;
  userNavigationUrl: string;
  userTypeNavigationUrl: string;
}

export interface PermissionDataModel {
  id: number;
  name?: string;
  isRole: boolean;
  username?: string;
  navigation: PermissionAssignment[];
}

export interface PermissionAssignment {
  id?: number | undefined;
  parentNavigationId?: number | undefined;
  name: string;
  code: string;
  isFull: boolean;
  isCreate: boolean;
  isEdit: boolean;
  isView: boolean;
  isDelete: boolean;
  
  employeeId?: number;
  roleId?: number;

  children: PermissionAssignment[];
  isExpanded?: boolean;
}
