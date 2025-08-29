import { Route } from "@angular/router";
import { FixedRoutes } from "@urls";
import { DailypunchingComponent } from "./dailypunching/dailypunching.component";
import { MonthlyComponent } from "./monthly/monthly.component";
import { AttendanceLogComponent } from "./dailypunching/attendance-log/attendance-log.component";

export const ATTENDANCE_ROUTE: Route[] = [
  { path: FixedRoutes.Root, redirectTo: FixedRoutes.Attendance.Dailypunching, pathMatch: 'full' },
  { path: FixedRoutes.Attendance.Dailypunching, component: DailypunchingComponent },
  { path: FixedRoutes.Attendance.Monthly, component: MonthlyComponent },
  { path: FixedRoutes.Attendance.Attendancelog, component: AttendanceLogComponent },
  { path: FixedRoutes.Wildcard, redirectTo: FixedRoutes.Attendance.Dailypunching, pathMatch: 'full' },
];