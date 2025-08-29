import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { JwtInterceptor } from './core/interceptors/jwt.interceptor';
import { SpinInterceptor } from './core/interceptors/spin.interceptor';
import { APP_ROUTES } from './app.routes';
import { ErrorInterceptor } from '@core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(APP_ROUTES),
    provideAnimations(),
    provideHttpClient(withInterceptors([SpinInterceptor, JwtInterceptor, ErrorInterceptor])),
    provideTranslateService(),
  ],
};
