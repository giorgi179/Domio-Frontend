import { Component } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterOutlet, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { Observable } from 'rxjs';
import { authOnlyGuard } from './auth-only.guard';
import { AuthTokens } from '../models/auth';
import { AUTH_SESSION_STORAGE_KEY, AUTH_USER_ROLE_STORAGE_KEY, AuthService } from '../services/auth';
import { authInterceptor } from '../services/auth.interceptor';

@Component({ standalone: true, template: '' })
class RouteStub {}

@Component({ standalone: true, imports: [RouterOutlet], template: '<router-outlet />' })
class RouterHost {}

describe('authOnlyGuard', () => {
  let fixture: ComponentFixture<RouterHost>;

  const tokens: AuthTokens = {
    accessToken: 'test-access-token',
    accessTokenExpiresAt: '2027-01-01T00:00:00Z',
    refreshToken: 'test-refresh-token',
    refreshTokenExpiresAt: '2027-01-02T00:00:00Z'
  };

  beforeEach(() => {
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([
          {
            path: 'auth',
            children: [
              { path: 'login', canActivate: [authOnlyGuard], component: RouteStub },
              { path: 'register', canActivate: [authOnlyGuard], component: RouteStub },
              { path: 'verify', canActivate: [authOnlyGuard], component: RouteStub },
              { path: 'account', component: RouteStub },
              { path: 'home', component: RouteStub }
            ]
          },
          { path: 'admin', component: RouteStub },
          { path: 'agent', component: RouteStub },
          { path: 'support', component: RouteStub }
        ])
      ]
    });
    fixture = TestBed.createComponent(RouterHost);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    TestBed.inject(HttpTestingController).verify();
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
  });

  it('redirects signed-in users away from login, registration, and verification URLs to their panel', async () => {
    localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(tokens));
    localStorage.setItem(AUTH_USER_ROLE_STORAGE_KEY, 'Admin');
    const router = TestBed.inject(Router);

    for (const path of ['/auth/login', '/auth/register', '/auth/verify']) {
      await router.navigateByUrl(path);
      expect(router.url).toBe('/admin');
    }

    TestBed.inject(HttpTestingController).expectNone(request => request.url.endsWith('/Auth/me'));
  });

  it('looks up the role for an existing session without a saved role', async () => {
    localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(tokens));
    const auth = TestBed.inject(AuthService);
    expect(auth.currentSession).toEqual(tokens);
    expect(auth.currentRole()).toBeNull();
    expect(auth.hasValidSession()).toBe(true);

    const router = TestBed.inject(Router);
    const result = TestBed.runInInjectionContext(() =>
      authOnlyGuard(
        {} as ActivatedRouteSnapshot,
        { url: '/auth/login' } as RouterStateSnapshot
      )
    );
    let destination: boolean | UrlTree | undefined;
    (result as Observable<boolean | UrlTree>).subscribe(value => (destination = value));
    const request = TestBed.inject(HttpTestingController).expectOne(request =>
      request.url.endsWith('/Auth/me')
    );

    request.flush({ id: 'user-id', email: 'agent@example.com', name: 'Agent', role: 'Agent' });
    await router.navigateByUrl(destination as UrlTree);

    expect(router.url).toBe('/agent');
  });

  it('clears a rejected session and resolves a direct login URL to home', async () => {
    localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(tokens));
    const router = TestBed.inject(Router);
    const result = TestBed.runInInjectionContext(() =>
      authOnlyGuard(
        {} as ActivatedRouteSnapshot,
        { url: '/auth/login' } as RouterStateSnapshot
      )
    );
    let destination: boolean | UrlTree | undefined;
    (result as Observable<boolean | UrlTree>).subscribe(value => (destination = value));

    TestBed.inject(HttpTestingController)
      .expectOne(request => request.url.endsWith('/Auth/me'))
      .flush({ message: 'unauthorized' }, { status: 401, statusText: 'Unauthorized' });
    TestBed.inject(HttpTestingController)
      .expectOne(request => request.url.endsWith('/Auth/refresh'))
      .flush({ message: 'unauthorized' }, { status: 401, statusText: 'Unauthorized' });

    await router.navigateByUrl(destination as UrlTree);

    expect(router.url).toBe('/auth/home');
    expect(localStorage.getItem(AUTH_SESSION_STORAGE_KEY)).toBeNull();
  });

  it('resolves a direct login URL to home instead of rendering a full-page login form', async () => {
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/auth/login');

    expect(router.url).toBe('/auth/home');
  });

  it('keeps registration and verification available when signed out', async () => {
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/auth/register');
    expect(router.url).toBe('/auth/register');
    await router.navigateByUrl('/auth/verify');
    expect(router.url).toBe('/auth/verify');
  });

  it('clears expired tokens and allows the user to open an auth page', async () => {
    localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify({
      ...tokens,
      refreshTokenExpiresAt: '2020-01-01T00:00:00Z'
    }));
    localStorage.setItem(AUTH_USER_ROLE_STORAGE_KEY, 'Admin');
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/auth/login');

    expect(router.url).toBe('/auth/home');
    expect(localStorage.getItem(AUTH_SESSION_STORAGE_KEY)).toBeNull();
    expect(localStorage.getItem(AUTH_USER_ROLE_STORAGE_KEY)).toBeNull();
  });
});
