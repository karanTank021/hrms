import { Route } from '@angular/router';
import { DirectoryComponent } from './directory/directory.component';
import { FixedRoutes } from '@urls';

export const EMPLOYEE_ROUTES: Route[] = [
  { path: FixedRoutes.Root, redirectTo: FixedRoutes.Employee.Directory, pathMatch: 'full' },
  { path: FixedRoutes.Employee.Directory, component: DirectoryComponent },
  { path: FixedRoutes.Wildcard, redirectTo: FixedRoutes.Employee.Directory, pathMatch: 'full' },
];


// { path: 'internship', component: EmployeeComponent },
// { path: 'employee-exits', component: EmployeeComponent },
// { path: 'agreement-list', component: EmployeeComponent },
// { path: 'emp-exit-req', component: EmployeeComponent },
