import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, catchError, of } from 'rxjs';
import { AuthService } from '../services/auth';

export function roleGuard(allowedRoles: string[]): CanActivateFn {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (!auth.hasValidSession()) return router.createUrlTree(['/auth/login']);

    return auth.getCurrentUser().pipe(
      map(user => {
        const role = user.role?.trim().toLowerCase();
        return role && allowedRoles.includes(role)
          ? true
          : router.createUrlTree(['/auth/account']);
      }),
      catchError(() => of(router.createUrlTree(['/auth/login'])))
    );
  };
}
