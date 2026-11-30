import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../enviroments/environment.development';
import { AuthService } from './auth';
import { LocalizationService } from './localization';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthService);
  const localization = inject(LocalizationService);
  const isApiRequest = request.url.startsWith(`${environment.apiUrl}/`);
  const token = auth.accessToken;
  const isPublicAuthenticationRequest =
    request.url.startsWith(`${environment.apiUrl}/User/`) ||
    [
      '/Auth/check-identifier',
      '/Auth/facebook',
      '/Auth/google',
      '/Auth/login',
      '/Auth/logout',
      '/admin/auth/login'
    ].some(path => request.url === `${environment.apiUrl}${path}`);
  const outgoing = isApiRequest
    ? request.clone({
      setHeaders: {
        'Accept-Language': localization.language(),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    })
    : request;

  return next(outgoing).pipe(
    catchError((error: unknown) => {
      if (
        !(error instanceof HttpErrorResponse) ||
        error.status !== 401 ||
        !token ||
        !isApiRequest ||
        isPublicAuthenticationRequest ||
        request.url.endsWith('/Auth/refresh')
      ) {
        return throwError(() => error);
      }

      return auth.refreshSession().pipe(
        switchMap(() => {
          const refreshedToken = auth.accessToken;
          if (!refreshedToken) return throwError(() => new Error('NO_SESSION'));
          return next(request.clone({
            setHeaders: {
              Authorization: `Bearer ${refreshedToken}`,
              'Accept-Language': localization.language()
            }
          }));
        }),
        catchError(refreshError => {
          auth.clearSession();
          return throwError(() => refreshError);
        })
      );
    })
  );
};
