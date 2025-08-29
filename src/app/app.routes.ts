import { Routes } from '@angular/router';
import { NavResolve } from '@core/guards/nav.resolve.guard';
import { AdminComponent } from '@layout/admin/admin.component';
import { FixedRoutes } from '@urls';
import { AuthActivateGuard } from './core/guards/auth.activate.guard';

export const APP_ROUTES: Routes = [
  {
    path: FixedRoutes.Root,
    children: [
      { path: FixedRoutes.Auth, loadChildren: () => import('./modules/auth/auth.routes').then((m) => m.AUTH_ROUTES) },
      {
        path: FixedRoutes.Root, component: AdminComponent, resolve: [NavResolve],
        canActivate: [AuthActivateGuard], loadChildren: () => import('./modules/pages/pages.routes').then((m) => m.PAGE_ROUTES)
      }
    ]
  }
];
