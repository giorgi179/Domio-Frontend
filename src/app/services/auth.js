import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { computed, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { finalize, shareReplay, tap, throwError } from 'rxjs';
import { environment } from '../enviroments/environment.development';
import * as i0 from "@angular/core";
export const AUTH_SESSION_STORAGE_KEY = 'auth_session';
export const AUTH_USER_ROLE_STORAGE_KEY = 'auth_user_role';
export const AUTH_PENDING_EMAIL_STORAGE_KEY = 'auth_pending_email';
function isUsableSession(session) {
    if (!session?.accessToken.trim() || !session.refreshToken.trim())
        return false;
    const accessExpiresAt = Date.parse(session.accessTokenExpiresAt);
    const refreshExpiresAt = Date.parse(session.refreshTokenExpiresAt);
    return Number.isFinite(accessExpiresAt) &&
        Number.isFinite(refreshExpiresAt) &&
        refreshExpiresAt > Date.now();
}
function isAuthTokens(value) {
    if (typeof value !== 'object' || value === null)
        return false;
    if (!('accessToken' in value) ||
        !('accessTokenExpiresAt' in value) ||
        !('refreshToken' in value) ||
        !('refreshTokenExpiresAt' in value)) {
        return false;
    }
    return typeof value.accessToken === 'string' &&
        typeof value.accessTokenExpiresAt === 'string' &&
        typeof value.refreshToken === 'string' &&
        typeof value.refreshTokenExpiresAt === 'string';
}
export class AuthService {
    http = inject(HttpClient);
    platformId = inject(PLATFORM_ID);
    api = environment.apiUrl;
    pendingEmailValue = null;
    sessionState = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sessionState" }] : /* istanbul ignore next */ []));
    refreshRequest = null;
    currentRole = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "currentRole" }] : /* istanbul ignore next */ []));
    isAuthenticated = computed(() => isUsableSession(this.sessionState()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isAuthenticated" }] : /* istanbul ignore next */ []));
    constructor() {
        this.sessionState.set(this.restoreSession());
        this.currentRole.set(this.restoreRole());
        this.pendingEmailValue = this.restorePendingEmail();
    }
    get pendingEmail() {
        return this.pendingEmailValue;
    }
    get currentSession() {
        return this.sessionState();
    }
    get accessToken() {
        return this.sessionState()?.accessToken ?? null;
    }
    hasValidSession() {
        const session = this.sessionState();
        if (!session)
            return false;
        if (isUsableSession(session))
            return true;
        this.clearSession();
        return false;
    }
    panelPathForRole(role) {
        const normalizedRole = role?.trim().toLowerCase();
        if (!normalizedRole)
            return null;
        if (normalizedRole === 'admin')
            return '/admin';
        if (normalizedRole === 'agent')
            return '/agent';
        if (normalizedRole === 'support')
            return '/support';
        return '/auth/account';
    }
    /** 1 ნაბიჯი: POST /api/User/register-action — სერვერი აგზავნის კოდს */
    registerAction(dto) {
        return this.http
            .post(`${this.api}/User/register-action`, dto)
            .pipe(tap(() => this.savePendingEmail(dto.email)));
    }
    /** კოდის ხელახლა გაგზავნა: POST /api/User/register-verification */
    resendCode() {
        if (!this.pendingEmailValue)
            return throwError(() => new Error('NO_PENDING'));
        const dto = { email: this.pendingEmailValue };
        return this.http.post(`${this.api}/User/register-verification`, dto);
    }
    /** კოდის დადასტურება: POST /api/User/verify-email */
    verifyEmail(code) {
        if (!this.pendingEmailValue)
            return throwError(() => new Error('NO_PENDING'));
        const dto = { email: this.pendingEmailValue, code };
        return this.http
            .post(`${this.api}/User/verify-email`, dto)
            .pipe(tap(() => this.clearPendingEmail()));
    }
    checkIdentifier(identifier) {
        const dto = { identifier };
        return this.http.post(`${this.api}/Auth/check-identifier`, dto);
    }
    login(dto) {
        return this.http
            .post(`${this.api}/Auth/login`, dto)
            .pipe(tap(response => this.saveSession(response.data)));
    }
    adminLogin(dto) {
        return this.http
            .post(`${this.api}/admin/auth/login`, dto)
            .pipe(tap(response => this.saveSession(response.data)));
    }
    loginWithGoogle(dto) {
        return this.http
            .post(`${this.api}/Auth/google`, dto)
            .pipe(tap(response => this.saveSession(response.data)));
    }
    loginWithFacebook(dto) {
        return this.http
            .post(`${this.api}/Auth/facebook`, dto)
            .pipe(tap(response => this.saveSession(response.data)));
    }
    getCurrentUser() {
        return this.http
            .get(`${this.api}/Auth/me`)
            .pipe(tap(user => this.saveUserRole(user.role)));
    }
    refreshSession() {
        const session = this.sessionState();
        if (!session)
            return throwError(() => new Error('NO_SESSION'));
        if (this.refreshRequest)
            return this.refreshRequest;
        this.refreshRequest = this.http
            .post(`${this.api}/Auth/refresh`, { refreshToken: session.refreshToken })
            .pipe(tap(response => this.saveSession(response.data)), finalize(() => (this.refreshRequest = null)), shareReplay({ bufferSize: 1, refCount: false }));
        return this.refreshRequest;
    }
    logout() {
        const session = this.sessionState();
        if (!session)
            return throwError(() => new Error('NO_SESSION'));
        return this.http
            .post(`${this.api}/Auth/logout`, { refreshToken: session.refreshToken })
            .pipe(tap(() => this.clearSession()));
    }
    clearSession() {
        this.sessionState.set(null);
        this.currentRole.set(null);
        this.refreshRequest = null;
        if (isPlatformBrowser(this.platformId)) {
            localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
            localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
        }
    }
    saveSession(session) {
        const tokens = {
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
    saveUserRole(role) {
        const normalizedRole = role?.trim() || null;
        this.currentRole.set(normalizedRole);
        if (!isPlatformBrowser(this.platformId))
            return;
        if (normalizedRole) {
            localStorage.setItem(AUTH_USER_ROLE_STORAGE_KEY, normalizedRole);
        }
        else {
            localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
        }
    }
    restoreRole() {
        if (!isPlatformBrowser(this.platformId))
            return null;
        return localStorage.getItem(AUTH_USER_ROLE_STORAGE_KEY)?.trim() || null;
    }
    savePendingEmail(email) {
        this.pendingEmailValue = email.trim();
        if (isPlatformBrowser(this.platformId)) {
            sessionStorage.setItem(AUTH_PENDING_EMAIL_STORAGE_KEY, this.pendingEmailValue);
        }
    }
    clearPendingEmail() {
        this.pendingEmailValue = null;
        if (isPlatformBrowser(this.platformId)) {
            sessionStorage.removeItem(AUTH_PENDING_EMAIL_STORAGE_KEY);
        }
    }
    restorePendingEmail() {
        if (!isPlatformBrowser(this.platformId))
            return null;
        const email = sessionStorage.getItem(AUTH_PENDING_EMAIL_STORAGE_KEY)?.trim();
        return email || null;
    }
    restoreSession() {
        if (!isPlatformBrowser(this.platformId))
            return null;
        const stored = localStorage.getItem(AUTH_SESSION_STORAGE_KEY);
        if (!stored)
            return null;
        let parsed;
        try {
            parsed = JSON.parse(stored);
        }
        catch (error) {
            if (!(error instanceof SyntaxError))
                throw error;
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
    static ɵfac = function AuthService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuthService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AuthService, factory: AuthService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuthService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [], null); })();
