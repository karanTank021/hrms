import { Route } from "@angular/router";
import { FixedRoutes } from "@urls";
import { ATTENDANCE_ROUTE } from "./attendance/attendance.routes";
import { CalendarComponent } from "./calendar/calendar.component";
import { CompanyComponent } from "./company/company.component";
import { COMPANY_ROUTES } from "./company/company.routes";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { EmployeeComponent } from "./employee/employee.component";
import { EMPLOYEE_ROUTES } from "./employee/employee.routes";
import { LeaveComponent } from "./leave/leave.component";
import { LEAVE_ROUTES } from "./leave/leave.routes";
import { PayrollComponent } from "./payroll/payroll.component";
import { PAYROLL_ROUTE } from "./payroll/payroll.routes";
import { ProfileComponent } from "./profile/profile.component";
import { PROFILE_ROUTES } from "./profile/profile.routes";
import { SettingsComponent } from "./settings/settings.component";
import { SETTINGS_ROUTES } from "./settings/settings.routes";
import { ZunderdevComponent } from "./zunderdev/zunderdev.component";
import { SHIFT_ROUTES } from "./shift/shift.routes";
import { ShiftComponent } from "./shift/shift.component";
import { NewComponent } from "./dashboard/new/new.component";

export const PAGE_ROUTES: Route[] = [
  { path: FixedRoutes.Root, redirectTo: FixedRoutes.Dashboard, pathMatch: 'full' },
  { path: FixedRoutes.Dashboard, component: NewComponent, data: { title: 'Dashboard' } },
  { path: FixedRoutes.DashboardMain, component: DashboardComponent, data: { title: 'Dashboard' } },
  
  { path: FixedRoutes.Company.Url, component: CompanyComponent, data: { title: 'Company Management' }, children: COMPANY_ROUTES },
  { path: FixedRoutes.Employee.Url, component: EmployeeComponent, data: { title: 'Employee' }, children: EMPLOYEE_ROUTES },
  { path: FixedRoutes.Profile.Url, component: ProfileComponent, data: { title: 'Profile' }, children: PROFILE_ROUTES },
  { path: FixedRoutes.Shift.Url, component: ShiftComponent, data: { title: 'Shift' }, children: SHIFT_ROUTES },
  { path: FixedRoutes.Settings.Url, component: SettingsComponent, data: { title: 'Settings' }, children: SETTINGS_ROUTES },
  { path: FixedRoutes.Leave.Url, component: LeaveComponent, data: { title: 'Leave' }, children: LEAVE_ROUTES },
  { path: FixedRoutes.Attendance.Url, component: EmployeeComponent, data: { title: 'Attendance' }, children: ATTENDANCE_ROUTE },
  { path: FixedRoutes.Payroll, component: PayrollComponent, data: { title: 'Payroll' }, children: PAYROLL_ROUTE },
  
  { path: FixedRoutes.Calendar, component: CalendarComponent, data: { title: 'Calendar' } },
  { path: FixedRoutes.Wildcard, component: ZunderdevComponent, data: { title: 'Under Development' } },
];
