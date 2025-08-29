import { Route } from '@angular/router';
import { FixedRoutes } from '@urls';
import { LockComponent } from './lock/lock.component';
import { ResetComponent } from './reset/reset.component';
import { SigninComponent } from './signin/signin.component';
import { SignupComponent } from './signup/signup.component';
import { ForgotComponent } from './forgot/forgot.component';
import { AuthComponent } from '@layout/auth/auth.component';
import { OnboardingComponent } from './onboarding/onboarding.component';

export const AUTH_ROUTES: Route[] = [
	{
		path: FixedRoutes.Root, component: AuthComponent,
		children: [
			{ path: FixedRoutes.Root, component: SigninComponent, data: { title: 'Sign In' } },
			{ path: FixedRoutes.Lock, component: LockComponent, data: { title: 'Lock Screen' } },
			{ path: FixedRoutes.SignUp, component: SignupComponent, data: { title: 'Sign Up' } },
			{ path: FixedRoutes.ResetPass, component: ResetComponent, data: { title: 'Reset Password' } },
			{ path: FixedRoutes.ForgotPass, component: ForgotComponent, data: { title: 'Forgot Password' } },
		]
	},
	{
		path: FixedRoutes.Root,
		children: [
			{ path: FixedRoutes.Onboarding, component: OnboardingComponent, data: { title: 'Oboarding' } },
			{ path: FixedRoutes.Wildcard, redirectTo: FixedRoutes.SignUp },
		]
	},
];
