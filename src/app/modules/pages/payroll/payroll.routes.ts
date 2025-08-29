import { Route } from "@angular/router";
import { HourlyPayrollComponent } from "./hourly-payroll/hourly-payroll.component";
import { MonthlyPayrollComponent } from "./monthly-payroll/monthly-payroll.component";
// import { FinalizedPayrollComponent } from "./finalized-payroll/finalized-payroll.component";
import { AttendancePayrollComponent } from "./attendance-payroll/attendance-payroll.component";

export const PAYROLL_ROUTE: Route[] = [
  { path: '', redirectTo: 'hourly-payroll', pathMatch: 'full' },
  { path: 'hourly-payroll', component: HourlyPayrollComponent },
  // { path: 'finalized-payroll', component: FinalizedPayrollComponent },
  { path: 'monthly-payroll', component: MonthlyPayrollComponent },
  { path: 'attendance-payroll', component: AttendancePayrollComponent },
];
