import { HttpInterceptorFn } from '@angular/common/http';

export const JwtInterceptor: HttpInterceptorFn = (req, next) => {
  if (localStorage.AccessToken) { req = req.clone({ setHeaders: { Authorization: `Bearer ${localStorage.AccessToken}` } }); }
  return next(req);
};
