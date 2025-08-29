import { inject } from "@angular/core"
import { Router } from "@angular/router"
import { FixedRoutes } from "@urls";

export const AuthActivateGuard = () => localStorage.AccessToken ? true : inject(Router).navigateByUrl(FixedRoutes.Auth);
