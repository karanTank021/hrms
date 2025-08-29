import { Route } from '@angular/router';
import { FixedRoutes } from '@urls';
import { MybankComponent } from './mybank/mybank.component';
import { MydocumentComponent } from './mydocument/mydocument.component';
import { MyeducationComponent } from './myeducation/myeducation.component';
import { MytimelineComponent } from './mytimeline/mytimeline.component';
import { PersonalComponent } from './personal/personal.component';

export const PROFILE_ROUTES: Route[] = [
  { path: FixedRoutes.Root, redirectTo: FixedRoutes.Profile.Personal, pathMatch: 'full' },
  { path: FixedRoutes.Profile.Personal, component: PersonalComponent },
  { path: FixedRoutes.Profile.Education, component: MyeducationComponent },
  { path: FixedRoutes.Profile.BankInfo, component: MybankComponent },
  { path: FixedRoutes.Profile.Documents, component: MydocumentComponent },
  { path: FixedRoutes.Profile.Timeline, component: MytimelineComponent },
  { path: FixedRoutes.Wildcard, redirectTo: FixedRoutes.Profile.Personal, pathMatch: 'full' },
];