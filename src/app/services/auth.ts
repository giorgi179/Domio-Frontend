import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { computed, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { Observable, finalize, of, shareReplay, tap, throwError } from 'rxjs';
import { environment } from '../enviroments/environment.development';
import {
  AuthSession,
  AuthTokens,
  CheckIdentifierDto,
  CheckIdentifierResponse,
  CurrentUser,
  FacebookLoginDto,
  GoogleLoginDto,
  LoginDto,
  LoginResponse,
  ResendVerificationDto,
  RegisterUserDto,
  VerificationCodeDto
} from '../models/auth';

export const AUTH_SESSION_STORAGE_KEY = 'auth_session';
export const AUTH_USER_ROLE_STORAGE_KEY = 'auth_user_role';
export const AUTH_PENDING_EMAIL_STORAGE_KEY = 'auth_pending_email';

function isUsableSession(session: AuthTokens | null): boolean {
  if (!session?.accessToken.trim() || !session.refreshToken.trim()) return false;
  const accessExpiresAt = Date.parse(session.accessTokenExpiresAt);
  const refreshExpiresAt = Date.parse(session.refreshTokenExpiresAt);
  return Number.isFinite(accessExpiresAt) &&
    Number.isFinite(refreshExpiresAt) &&
    refreshExpiresAt > Date.now();
}

function isAuthTokens(value: unknown): value is AuthTokens {
  if (typeof value !== 'object' || value === null) return false;
  if (
    !('accessToken' in value) ||
    !('accessTokenExpiresAt' in value) ||
    !('refreshToken' in value) ||
    !('refreshTokenExpiresAt' in value)
  ) {
    return false;
  }

  return typeof value.accessToken === 'string' &&
    typeof value.accessTokenExpiresAt === 'string' &&
    typeof value.refreshToken === 'string' &&
    typeof value.refreshTokenExpiresAt === 'string';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly api = environment.apiUrl;

  private pendingEmailValue: string | null = null;
  private pendingRegistrationCredentials: Pick<RegisterUserDto, 'email' | 'password'> | null = null;
  private readonly sessionState = signal<AuthTokens | null>(null);
  private refreshRequest: Observable<LoginResponse> | null = null;
  private currentUserValue: CurrentUser | null = null;
  private currentUserRequest: Observable<CurrentUser> | null = null;
  private currentUserGeneration = 0;
  readonly currentRole = signal<string | null>(null);
  readonly isAuthenticated = computed(() => isUsableSession(this.sessionState()));

  constructor() {
    this.sessionState.set(this.restoreSession());
    this.currentRole.set(this.restoreRole());
    this.pendingEmailValue = this.restorePendingEmail();
  }

  get pendingEmail(): string | null {
    return this.pendingEmailValue;
  }

  get currentSession(): AuthTokens | null {
    return this.sessionState();
  }

  get accessToken(): string | null {
    return this.sessionState()?.accessToken ?? null;
  }

  hasValidSession(): boolean {
    const session = this.sessionState();
    if (!session) return false;
    if (isUsableSession(session)) return true;

    this.clearSession();
    return false;
  }

  panelPathForRole(role: string | null | undefined): string | null {
    const normalizedRole = role?.trim().toLowerCase();
    if (!normalizedRole) return null;
    if (normalizedRole === 'admin') return '/admin';
    if (normalizedRole === 'agent') return '/agent';
    if (normalizedRole === 'support') return '/support';
    return '/auth/account';
  }

  /** 1 ნაბიჯი: POST /api/User/register-action — სერვერი აგზავნის კოდს */
  registerAction(dto: RegisterUserDto): Observable<unknown> {
    return this.http
      .post(`${this.api}/User/register-action`, dto)
      .pipe(tap(() => {
        this.pendingRegistrationCredentials = {
          email: dto.email.trim(),
          password: dto.password
        };
        this.savePendingEmail(dto.email);
      }));
  }

  /** კოდის ხელახლა გაგზავნა: POST /api/User/register-verification */
  resendCode(): Observable<unknown> {
    if (!this.pendingEmailValue) return throwError(() => new Error('NO_PENDING'));
    const dto: ResendVerificationDto = { email: this.pendingEmailValue };
    return this.http.post(`${this.api}/User/register-verification`, dto);
  }

  /** კოდის დადასტურება: POST /api/User/verify-email */
  verifyEmail(code: string): Observable<unknown> {
    if (!this.pendingEmailValue) return throwError(() => new Error('NO_PENDING'));
    const dto: VerificationCodeDto = { email: this.pendingEmailValue, code };
    return this.http
      .post(`${this.api}/User/verify-email`, dto)
      .pipe(tap(() => this.clearPendingEmail()));
  }

  loginAfterVerification(): Observable<LoginResponse> {
    const credentials = this.pendingRegistrationCredentials;
    this.pendingRegistrationCredentials = null;
    if (!credentials) return throwError(() => new Error('NO_PENDING_CREDENTIALS'));
    return this.login({ identifier: credentials.email, password: credentials.password });
  }

  checkIdentifier(identifier: string): Observable<CheckIdentifierResponse> {
    const dto: CheckIdentifierDto = { identifier };
    return this.http.post<CheckIdentifierResponse>(`${this.api}/Auth/check-identifier`, dto);
  }

  login(dto: LoginDto): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.api}/Auth/login`, dto)
      .pipe(tap(response => this.saveSession(response.data)));
  }

  adminLogin(dto: LoginDto): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.api}/admin/auth/login`, dto)
      .pipe(tap(response => this.saveSession(response.data)));
  }

  loginWithGoogle(dto: GoogleLoginDto): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.api}/Auth/google`, dto)
      .pipe(tap(response => this.saveSession(response.data)));
  }

  loginWithFacebook(dto: FacebookLoginDto): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.api}/Auth/facebook`, dto)
      .pipe(tap(response => this.saveSession(response.data)));
  }

  getCurrentUser(): Observable<CurrentUser> {
    if (this.currentUserValue) return of(this.currentUserValue);
    if (this.currentUserRequest) return this.currentUserRequest;

    const generation = this.currentUserGeneration;
    let request: Observable<CurrentUser>;
    request = this.http
      .get<CurrentUser>(`${this.api}/Auth/me`)
      .pipe(
        tap(user => {
          if (generation !== this.currentUserGeneration) return;
          this.currentUserValue = user;
          this.saveUserRole(user.role);
        }),
        finalize(() => {
          if (this.currentUserRequest === request) this.currentUserRequest = null;
        }),
        shareReplay({ bufferSize: 1, refCount: false })
      );
    this.currentUserRequest = request;
    return request;
  }

  refreshSession(): Observable<LoginResponse> {
    const session = this.sessionState();
    if (!session) return throwError(() => new Error('NO_SESSION'));
    if (this.refreshRequest) return this.refreshRequest;

    this.refreshRequest = this.http
      .post<LoginResponse>(`${this.api}/Auth/refresh`, { refreshToken: session.refreshToken })
      .pipe(
        tap(response => this.saveSession(response.data)),
        finalize(() => (this.refreshRequest = null)),
        shareReplay({ bufferSize: 1, refCount: false })
      );

    return this.refreshRequest;
  }

  logout(): Observable<unknown> {
    const session = this.sessionState();
    if (!session) return throwError(() => new Error('NO_SESSION'));
    return this.http
      .post(`${this.api}/Auth/logout`, { refreshToken: session.refreshToken })
      .pipe(tap(() => this.clearSession()));
  }

  clearSession(): void {
    this.invalidateCurrentUser();
    this.sessionState.set(null);
    this.currentRole.set(null);
    this.refreshRequest = null;
    this.pendingRegistrationCredentials = null;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
      localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
    }
  }

  private saveSession(session: AuthSession): void {
    this.invalidateCurrentUser();
    this.pendingRegistrationCredentials = null;
    const tokens: AuthTokens = {
      accessToken: session.accessToken,
      accessTokenExpiresAt: session.accessTokenExpiresAt,
      refreshToken: session.refreshToken,
      refreshTokenExpiresAt: session.refreshTokenExpiresAt
    };
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(tokens));
    }
    this.sessionState.set(tokens);
    this.saveUserRole(session.user.role);
  }

  private invalidateCurrentUser(): void {
    this.currentUserGeneration++;
    this.currentUserValue = null;
    this.currentUserRequest = null;
  }

  private saveUserRole(role: string | null | undefined): void {
    const normalizedRole = role?.trim() || null;
    this.currentRole.set(normalizedRole);
    if (!isPlatformBrowser(this.platformId)) return;
    if (normalizedRole) {
      localStorage.setItem(AUTH_USER_ROLE_STORAGE_KEY, normalizedRole);
    } else {
      localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
    }
  }

  private restoreRole(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    return localStorage.getItem(AUTH_USER_ROLE_STORAGE_KEY)?.trim() || null;
  }

  private savePendingEmail(email: string): void {
    this.pendingEmailValue = email.trim();
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.setItem(AUTH_PENDING_EMAIL_STORAGE_KEY, this.pendingEmailValue);
    }
  }

  private clearPendingEmail(): void {
    this.pendingEmailValue = null;
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.removeItem(AUTH_PENDING_EMAIL_STORAGE_KEY);
    }
  }

  private restorePendingEmail(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    const email = sessionStorage.getItem(AUTH_PENDING_EMAIL_STORAGE_KEY)?.trim();
    return email || null;
  }

  private restoreSession(): AuthTokens | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    const stored = localStorage.getItem(AUTH_SESSION_STORAGE_KEY);
    if (!stored) return null;

    let parsed: unknown;
    try {
      parsed = JSON.parse(stored);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
      localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
      console.error('Stored authentication session is invalid JSON and was removed.');
      return null;
    }

    if (!isAuthTokens(parsed) || !isUsableSession(parsed)) {
      localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
      localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
      return null;
    }

    return parsed;
  }
}