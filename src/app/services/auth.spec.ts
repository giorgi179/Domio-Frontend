import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../enviroments/environment.development';
import { AuthSession, AuthTokens, RegisterUserDto } from '../models/auth';
import { SupportMessagesService } from './support-messages';
import {
  AUTH_PENDING_EMAIL_STORAGE_KEY,
  AUTH_SESSION_STORAGE_KEY,
  AUTH_USER_ROLE_STORAGE_KEY,
  AuthService
} from './auth';
import { authInterceptor } from './auth.interceptor';
import { LocalizationService } from './localization';

describe('AuthService authentication requests', () => {
  let service: AuthService;
  let http: HttpTestingController;

  const registration: RegisterUserDto = {
    firstName: 'Nino',
    lastName: 'Test',
    email: 'nino@example.com',
    password: 'StrongPass123!'
  };

  const tokens: AuthTokens = {
    accessToken: 'access-token-1',
    accessTokenExpiresAt: '2026-11-28T00:00:00Z',
    refreshToken: 'refresh-token-1',
    refreshTokenExpiresAt: '2026-12-28T00:00:00Z'
  };

  const session: AuthSession = {
    ...tokens,
    user: {
      id: 'user-id',
      firstName: 'Nino',
      lastName: 'Test',
      email: registration.email,
      phone: null,
      userIMG: null,
      role: 'User'
    }
  };

  beforeEach(() => {
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_PENDING_EMAIL_STORAGE_KEY);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_PENDING_EMAIL_STORAGE_KEY);
    localStorage.removeItem('app_language');
  });

  function registerPendingUser(): void {
    service.registerAction(registration).subscribe();
    http.expectOne(`${environment.apiUrl}/User/register-action`).flush({ message: 'sent' });
  }

  function loginUser(): void {
    service.login({ identifier: registration.email, password: registration.password }).subscribe();
    http.expectOne(`${environment.apiUrl}/Auth/login`).flush({ message: 'ok', data: session });
  }

  it('resends a verification code with only the email', () => {
    registerPendingUser();

    expect(sessionStorage.getItem(AUTH_PENDING_EMAIL_STORAGE_KEY)).toBe(registration.email);
    service.resendCode().subscribe();
    const request = http.expectOne(`${environment.apiUrl}/User/register-verification`);

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ email: registration.email });
    request.flush({ message: 'resent' });
  });

  it('sends the selected language to the API', () => {
    TestBed.inject(LocalizationService).setLanguage('ru');
    service.registerAction(registration).subscribe();
    const request = http.expectOne(`${environment.apiUrl}/User/register-action`);

    expect(request.request.headers.get('Accept-Language')).toBe('ru');
    request.flush({ message: 'sent' });
  });

  it('verifies the email and code through the verify-email endpoint', () => {
    registerPendingUser();

    service.verifyEmail('241662').subscribe();
    const request = http.expectOne(`${environment.apiUrl}/User/verify-email`);

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ email: registration.email, code: '241662' });
    request.flush({ message: 'verified' });
    expect(service.pendingEmail).toBeNull();
    expect(sessionStorage.getItem(AUTH_PENDING_EMAIL_STORAGE_KEY)).toBeNull();
  });

  it('signs the new user in after verification using credentials held only in memory', () => {
    registerPendingUser();
    service.verifyEmail('241662').subscribe();
    http.expectOne(`${environment.apiUrl}/User/verify-email`).flush({ message: 'verified' });

    service.loginAfterVerification().subscribe();
    const request = http.expectOne(`${environment.apiUrl}/Auth/login`);
    expect(request.request.body).toEqual({
      identifier: registration.email,
      password: registration.password
    });
    request.flush({ message: 'ok', data: session });

    expect(service.currentSession).toEqual(tokens);
    expect(localStorage.getItem(AUTH_SESSION_STORAGE_KEY)).not.toBeNull();
    expect(sessionStorage.getItem(AUTH_PENDING_EMAIL_STORAGE_KEY)).toBeNull();
  });

  it('restores a pending verification email after a reload without storing the password', () => {
    registerPendingUser();
    expect(sessionStorage.getItem(AUTH_PENDING_EMAIL_STORAGE_KEY)).toBe(registration.email);

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);

    expect(service.pendingEmail).toBe(registration.email);
    service.resendCode().subscribe();
    http.expectOne(`${environment.apiUrl}/User/register-verification`)
      .flush({ message: 'resent' });
  });

  it('logs in and stores the returned session for reloads', () => {
    service.login({ identifier: registration.email, password: registration.password }).subscribe();
    const request = http.expectOne(`${environment.apiUrl}/Auth/login`);

    expect(request.request.body).toEqual({
      identifier: registration.email,
      password: registration.password
    });
    request.flush({ message: 'ok', data: session });

    expect(service.currentSession).toEqual(tokens);
    expect(JSON.parse(localStorage.getItem(AUTH_SESSION_STORAGE_KEY) ?? 'null')).toEqual(tokens);
    expect(localStorage.getItem(AUTH_USER_ROLE_STORAGE_KEY)).toBe('User');
  });

  it('maps every supported role to its own panel route', () => {
    expect(service.panelPathForRole('Admin')).toBe('/admin');
    expect(service.panelPathForRole('Agent')).toBe('/agent');
    expect(service.panelPathForRole('Support')).toBe('/support');
    expect(service.panelPathForRole('Customer')).toBe('/auth/account');
    expect(service.panelPathForRole(null)).toBeNull();
  });

  it('clears an expired session instead of treating its stored tokens as authentication', () => {
    localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify({
      ...tokens,
      refreshTokenExpiresAt: '2020-01-01T00:00:00Z'
    }));
    localStorage.setItem(AUTH_USER_ROLE_STORAGE_KEY, 'Admin');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);

    expect(service.hasValidSession()).toBe(false);
    expect(service.currentSession).toBeNull();
    expect(localStorage.getItem(AUTH_SESSION_STORAGE_KEY)).toBeNull();
    expect(localStorage.getItem(AUTH_USER_ROLE_STORAGE_KEY)).toBeNull();
  });

  it('logs in through the admin-only endpoint for an admin identifier', () => {
    service.adminLogin({ identifier: 'configured-admin', password: 'StrongPass123!' }).subscribe();
    const request = http.expectOne(`${environment.apiUrl}/admin/auth/login`);

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      identifier: 'configured-admin',
      password: 'StrongPass123!'
    });
    request.flush({ message: 'ok', data: { ...session, user: { ...session.user, role: 'Admin' } } });

    expect(service.currentSession).toEqual(tokens);
  });

  it('restores a valid session from localStorage', () => {
    loginUser();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);

    expect(service.currentSession).toEqual(tokens);
  });

  it('loads the current user with the in-memory access token', () => {
    loginUser();

    service.getCurrentUser().subscribe();
    const request = http.expectOne(`${environment.apiUrl}/Auth/me`);

    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush({ id: 'user-id', email: registration.email, name: 'Nino Test', role: 'User' });
  });

  it('shares and caches the current-user lookup for the active session', () => {
    loginUser();
    const results: unknown[] = [];

    service.getCurrentUser().subscribe(user => results.push(user));
    service.getCurrentUser().subscribe(user => results.push(user));
    const request = http.expectOne(`${environment.apiUrl}/Auth/me`);
    const user = { id: 'user-id', email: registration.email, name: 'Nino Test', role: 'User' };
    request.flush(user);

    expect(results).toEqual([user, user]);
    service.getCurrentUser().subscribe(value => results.push(value));
    expect(results).toEqual([user, user, user]);
    http.expectNone(`${environment.apiUrl}/Auth/me`);
  });

  it('clears the current-user cache when a new session is saved', () => {
    loginUser();
    service.getCurrentUser().subscribe();
    http.expectOne(`${environment.apiUrl}/Auth/me`).flush({
      id: 'user-id', email: registration.email, name: 'Nino Test', role: 'User'
    });

    service.login({ identifier: registration.email, password: registration.password }).subscribe();
    http.expectOne(`${environment.apiUrl}/Auth/login`).flush({
      message: 'ok',
      data: { ...session, user: { ...session.user, role: 'Agent' } }
    });

    service.getCurrentUser().subscribe();
    http.expectOne(`${environment.apiUrl}/Auth/me`).flush({
      id: 'user-id', email: registration.email, name: 'Nino Test', role: 'Agent'
    });
    expect(service.currentRole()).toBe('Agent');
  });

  it('refreshes the session using the in-memory refresh token', () => {
    loginUser();

    service.refreshSession().subscribe();
    const request = http.expectOne(`${environment.apiUrl}/Auth/refresh`);

    expect(request.request.body).toEqual({ refreshToken: 'refresh-token-1' });
    request.flush({
      message: 'refreshed',
      data: { ...session, accessToken: 'access-token-2', refreshToken: 'refresh-token-2' }
    });

    expect(service.accessToken).toBe('access-token-2');
  });

  it('refreshes and retries the current-user request after an expired access token', () => {
    loginUser();

    let currentUser: unknown;
    service.getCurrentUser().subscribe(user => (currentUser = user));
    http.expectOne(`${environment.apiUrl}/Auth/me`).flush(
      { message: 'expired' },
      { status: 401, statusText: 'Unauthorized' }
    );

    const refresh = http.expectOne(`${environment.apiUrl}/Auth/refresh`);
    refresh.flush({
      message: 'refreshed',
      data: { ...session, accessToken: 'access-token-2', refreshToken: 'refresh-token-2' }
    });

    const retry = http.expectOne(`${environment.apiUrl}/Auth/me`);
    expect(retry.request.headers.get('Authorization')).toBe('Bearer access-token-2');
    const response = { id: 'user-id', email: registration.email, name: 'Nino Test', role: 'User' };
    retry.flush(response);

    expect(currentUser).toEqual(response);
  });

  it('refreshes and retries support requests after an expired access token', () => {
    loginUser();

    let conversations: unknown;
    TestBed.inject(SupportMessagesService).list().subscribe(result => (conversations = result));
    const request = http.expectOne(`${environment.apiUrl}/support/conversations?page=1&pageSize=20`);
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(
      { message: 'expired' },
      { status: 401, statusText: 'Unauthorized' }
    );

    const refresh = http.expectOne(`${environment.apiUrl}/Auth/refresh`);
    refresh.flush({
      message: 'refreshed',
      data: { ...session, accessToken: 'access-token-2', refreshToken: 'refresh-token-2' }
    });

    const retry = http.expectOne(`${environment.apiUrl}/support/conversations?page=1&pageSize=20`);
    expect(retry.request.headers.get('Authorization')).toBe('Bearer access-token-2');
    const response = { items: [], page: 1, pageSize: 20, totalCount: 0 };
    retry.flush(response);

    expect(conversations).toEqual(response);
  });

  it('does not refresh or clear the current session when login credentials are rejected', () => {
    loginUser();

    service.login({ identifier: registration.email, password: 'WrongPass123!' }).subscribe({
      error: () => undefined
    });
    http.expectOne(`${environment.apiUrl}/Auth/login`).flush(
      { message: 'invalid credentials' },
      { status: 401, statusText: 'Unauthorized' }
    );

    http.expectNone(`${environment.apiUrl}/Auth/refresh`);
    expect(service.accessToken).toBe('access-token-1');
  });

  it('logs out with the refresh token and clears the in-memory session', () => {
    loginUser();

    service.logout().subscribe();
    const request = http.expectOne(`${environment.apiUrl}/Auth/logout`);

    expect(request.request.body).toEqual({ refreshToken: 'refresh-token-1' });
    request.flush({ message: 'logged out' });

    expect(service.currentSession).toBeNull();
  });

  it('sends social provider tokens to their auth endpoints', () => {
    service.loginWithGoogle({ idToken: 'google-id-token' }).subscribe();
    const google = http.expectOne(`${environment.apiUrl}/Auth/google`);
    expect(google.request.body).toEqual({ idToken: 'google-id-token' });
    google.flush({ message: 'ok', data: session });

    service.loginWithFacebook({ accessToken: 'facebook-access-token' }).subscribe();
    const facebook = http.expectOne(`${environment.apiUrl}/Auth/facebook`);
    expect(facebook.request.body).toEqual({ accessToken: 'facebook-access-token' });
    facebook.flush({ message: 'ok', data: session });
  });
});
