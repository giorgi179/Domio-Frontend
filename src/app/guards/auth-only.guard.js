import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '../services/auth';
export const authOnlyGuard = (_route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (!auth.hasValidSession()) {
        return state.url.split('?')[0] === '/auth/login'
            ? router.parseUrl('/auth/home')
            : true;
    }
    const knownRolePath = auth.panelPathForRole(auth.currentRole());
    if (knownRolePath)
        return router.parseUrl(knownRolePath);
    return auth.getCurrentUser().pipe(map(user => router.parseUrl(auth.panelPathForRole(user.role) ?? '/auth/account')), catchError(() => of(auth.hasValidSession()
        ? router.parseUrl('/auth/account')
        : state.url.split('?')[0] === '/auth/login'
            ? router.parseUrl('/auth/home')
            : true)));
};
