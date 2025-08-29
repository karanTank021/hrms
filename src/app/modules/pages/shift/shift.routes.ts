import { Route } from "@angular/router";
import { FixedRoutes } from "@urls";
import { DirectoryComponent } from "./directory/directory.component";
import { RosterComponent } from "./roster/roster.component";

export const SHIFT_ROUTES: Route[] = [
  { path: FixedRoutes.Root, redirectTo: FixedRoutes.Shift.Directory, pathMatch: 'full' },
  { path: FixedRoutes.Shift.Directory, component: DirectoryComponent },
  { path: FixedRoutes.Shift.Roster, component: RosterComponent },
  { path: FixedRoutes.Wildcard, redirectTo: FixedRoutes.Shift.Directory, pathMatch: 'full' },
];