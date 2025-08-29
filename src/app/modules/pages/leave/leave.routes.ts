import { Route } from "@angular/router";
import { FixedRoutes } from "@urls";
import { DirectoryComponent } from "./directory/directory.component";
import { LeaveBalanceComponent } from "./leave-balance/leave-balance.component";
import { LeaveHistoryComponent } from "./leave-history/leave-history.component";

export const LEAVE_ROUTES: Route[] = [
  { path: FixedRoutes.Root, redirectTo: FixedRoutes.Leave.Directory, pathMatch: 'full' },
  { path: FixedRoutes.Leave.Directory, component: DirectoryComponent },
  { path: FixedRoutes.Leave.History, component: LeaveHistoryComponent },
  { path: FixedRoutes.Leave.Balance, component: LeaveBalanceComponent },
  { path: FixedRoutes.Wildcard, redirectTo: FixedRoutes.Shift.Directory, pathMatch: 'full' },
];