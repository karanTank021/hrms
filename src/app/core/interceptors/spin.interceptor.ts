import { HttpInterceptorFn } from '@angular/common/http';
import { SpinService } from '../services/spin.service';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';

export const SpinInterceptor: HttpInterceptorFn = (req, next) => {
  const spinService = inject(SpinService); spinService.show();
  return next(req).pipe(finalize(() => spinService.hide()));
};