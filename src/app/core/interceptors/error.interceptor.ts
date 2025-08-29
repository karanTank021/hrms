import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { eMessageType } from '@services/data.model';

export const ErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  return next(req).pipe(
    catchError((err) => {
      if (err && err.status === 401) {
        authService.dataService.notify.next({ key: eMessageType.Error, value:  "Session Expired. Logging out...!" })
        authService.logout();
      }
      const error = err?.error?.message || err?.statusText || 'An unknown error occurred';
      return throwError(() => error);
    })
  )
};
