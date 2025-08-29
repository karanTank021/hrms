import { Route } from "@angular/router";
import { FixedRoutes } from "@urls";
import { DepartmentsComponent } from "./departments/departments.component";
import { DesignationsComponent } from "./designations/designations.component";
import { DirectoryComponent } from "./directory/directory.component";
import { NoticeComponent } from "./notice/notice.component";
import { HolidayComponent } from "./holiday/holiday.component";

export const COMPANY_ROUTES: Route[] = [
  { path: FixedRoutes.Root, redirectTo: FixedRoutes.Company.Directory, pathMatch: 'full' },
  { path: FixedRoutes.Company.Directory, component: DirectoryComponent },
  { path: FixedRoutes.Company.Departments, component: DepartmentsComponent },
  { path: FixedRoutes.Company.Designations, component: DesignationsComponent },
  { path: FixedRoutes.Company.Notice, component: NoticeComponent },
  { path: FixedRoutes.Company.Holiday, component: HolidayComponent },
  { path: FixedRoutes.Wildcard, redirectTo: FixedRoutes.Company.Directory, pathMatch: 'full' },
];
