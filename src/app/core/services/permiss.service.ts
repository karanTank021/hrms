import { inject, Injectable } from "@angular/core";
import { Modules } from "@urls";
import { DataService } from "./data.service";
import { Nav } from "./nav.model";
import { PermissionAssignment, PermissionDataModel } from "./permiss.model";
import { ApiResponse, eMessageType, StatusFlags } from "./data.model";

@Injectable()
export class PermissionService {
  public dataService = inject(DataService);
  public allNavigations: Nav[] = [];
  public allRoles: PermissionDataModel[] = [];
  public allEmployees: PermissionDataModel[] = [];
  public isRoleSelected: boolean = true;
  public selectedName!: string;
  public currentAssignment!: PermissionAssignment[];

  constructor() {
    this.getAllNavigations();
    this.getAllRoles();
    this.getAllEmployees();
  }

  public getAllNavigations() {
    this.dataService.getData<Nav[]>(`${Modules.Navigation}`).then((response: Nav[]) => {
      if (response && response.length) {
        this.allNavigations = response;
      }
    })
  }

  public getAllRoles() {
    this.dataService.getData<PermissionDataModel[]>(`${Modules.RoleNavigation}`).then((response: PermissionDataModel[]) => {
      if (response && response.length) {
        this.allRoles = response.map((d) => { return { ...d, isRole: true } });
      }
    })
  }

  public getAllEmployees() {
    this.dataService.getData<PermissionDataModel[]>(`${Modules.EmployeeNavigation}`).then((response: PermissionDataModel[]) => {
      if (response && response.length) {
        this.allEmployees = response.map((d) => { return { ...d, isRole: false } });
      }
    })
  }

  public onSelect(data: any, isRole: boolean) {
    this.selectedName = isRole ? data.name : data.username; this.isRoleSelected = isRole;
    this.currentAssignment = this.prepareAssignment(this.allNavigations, data.navigation, data.id);
  }

  private prepareAssignment(navList: Nav[], data: PermissionAssignment[], id: number): PermissionAssignment[] {
    const assignment: PermissionAssignment[] = [];
    navList.forEach((nav: any) => {
      const navPermission = data.find((u) => u.code === nav.code);
      let permission: PermissionAssignment = {
        code: nav.code, name: nav.name,
        isCreate: navPermission?.isCreate || false,
        isEdit: navPermission?.isEdit || false,
        isDelete: navPermission?.isDelete || false,
        isView: navPermission?.isView || false,

        roleId: id, employeeId: id,
        id: nav.id, children: [], isFull: false, parentNavigationId: nav.parentNavigationId
      };
      if (permission && permission.isEdit && permission.isView && permission.isCreate && permission.isDelete) { permission.isFull = true; }
      if (nav.children && nav.children.length) { permission.children = this.prepareAssignment(nav.children, data, id) }
      assignment.push(permission);
    });
    return assignment;
  }

  public onAssignAll(item: PermissionAssignment) {
    item.isCreate = item.isFull; item.isEdit = item.isFull; item.isView = item.isFull; item.isDelete = item.isFull;
    if (item.children) { item.children.forEach((d) => { d.isFull = item.isFull; this.onAssignAll(d); }); }
  }

  public onCheckAssignAll(item: PermissionAssignment) {
    item.isFull = item.isEdit && item.isView && item.isCreate && item.isDelete;
  }

  private prepareList(data: PermissionAssignment[]): PermissionAssignment[] {
    let prepareAssignment: PermissionAssignment[] = [];
    if (data) {
      data.forEach(item => {
        prepareAssignment.push({ ...item, id: 0 });
        if (item.children && item.children.length) { prepareAssignment = [...prepareAssignment, ...this.prepareList(item.children)]; }
      });
    }
    return prepareAssignment;
  }

  public handleSubmit() {
    this.dataService.post(this.isRoleSelected ? Modules.RoleNavigation : Modules.EmployeeNavigation, this.prepareList(this.currentAssignment))
      .then((response: ApiResponse<any>) => {
        if (response.status === StatusFlags.Success) {
          this.dataService.notify.next({ key: eMessageType.Success, value: `Permissions saved successfully` });
          this.isRoleSelected ? this.getAllRoles() : this.getAllEmployees()
        }
      });
  }
}