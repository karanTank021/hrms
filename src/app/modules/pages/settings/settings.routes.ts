import { Route } from "@angular/router";
import { FixedRoutes } from "@urls";
import { KeygroupComponent } from "./keygroup/keygroup.component";
import { NavigationComponent } from "./navigation/navigation.component";
import { PermissionComponent } from "./permission/permission.component";
import { RoleComponent } from "./role/role.component";

export const SETTINGS_ROUTES: Route[] = [
  { path: FixedRoutes.Root, redirectTo: FixedRoutes.Settings.Keygroup, pathMatch: 'full' },
  { path: FixedRoutes.Settings.Keygroup, component: KeygroupComponent },
  { path: FixedRoutes.Settings.Navigation, component: NavigationComponent },
  { path: FixedRoutes.Settings.Permission, component: PermissionComponent },
  { path: FixedRoutes.Settings.Role, component: RoleComponent },
  { path: FixedRoutes.Wildcard, redirectTo: FixedRoutes.Settings.Keygroup, pathMatch: 'full' },
];