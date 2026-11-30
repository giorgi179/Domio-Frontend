import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const sessionGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.hasValidSession() ? true : inject(Router).createUrlTree(['/auth/login']);
};
