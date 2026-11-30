import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { finalize, switchMap } from 'rxjs';
import { AuthService } from '../../services/auth';
import { LocalizationService } from '../../services/localization';
import * as i0 from "@angular/core";
function AccountComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 1);
    i0.ɵɵelement(1, "div", 4)(2, "div", 5)(3, "div", 6);
    i0.ɵɵelementEnd();
} }
function AccountComponent_Conditional_2_Conditional_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 20)(1, "div")(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "a", 26);
    i0.ɵɵtext(9);
    i0.ɵɵelementStart(10, "span", 24);
    i0.ɵɵtext(11, "\u2192");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵariaProperty("aria-label", i0.ɵɵinterpolate(ctx_r1.i18n.t("account.workspace")));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.workspace"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t(ctx_r1.panelLabel()));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.workspaceText"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", ctx);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.i18n.t("account.openWorkspace"), " ");
} }
function AccountComponent_Conditional_2_Conditional_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 21);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.translateServerMessage(ctx_r1.error()));
} }
function AccountComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 2)(1, "div", 7)(2, "div", 8);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 9)(5, "span", 10);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h1", 11);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "span", 12);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div", 13)(14, "article")(15, "span", 14);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(16, "svg", 15);
    i0.ɵɵelement(17, "circle", 16)(18, "circle", 17);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(19, "div")(20, "span");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "strong");
    i0.ɵɵtext(23);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(24, "article")(25, "span", 14);
    i0.ɵɵtext(26, "@");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "div")(28, "span");
    i0.ɵɵtext(29);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "strong");
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(32, "article")(33, "span", 14);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(34, "svg", 15);
    i0.ɵɵelement(35, "circle", 18)(36, "path", 19);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(37, "div")(38, "span");
    i0.ɵɵtext(39);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "strong");
    i0.ɵɵtext(41);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵconditionalCreate(42, AccountComponent_Conditional_2_Conditional_42_Template, 12, 7, "section", 20);
    i0.ɵɵconditionalCreate(43, AccountComponent_Conditional_2_Conditional_43_Template, 2, 1, "p", 21);
    i0.ɵɵelementStart(44, "div", 22)(45, "button", 23);
    i0.ɵɵlistener("click", function AccountComponent_Conditional_2_Template_button_click_45_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.refreshSession()); });
    i0.ɵɵelementStart(46, "span", 24);
    i0.ɵɵtext(47, "\u21BB");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "button", 25);
    i0.ɵɵlistener("click", function AccountComponent_Conditional_2_Template_button_click_49_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.logout()); });
    i0.ɵɵelementStart(50, "span", 24);
    i0.ɵɵtext(51, "\u2192");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(52);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_13_0;
    const profile_r3 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.initials(profile_r3));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.profile"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(profile_r3.name || ctx_r1.i18n.t("account.defaultUser"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.signedIn"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.roleName(profile_r3.role));
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.name"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(profile_r3.name || ctx_r1.i18n.t("account.defaultUser"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.email"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(profile_r3.email || "\u2014");
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.role"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.roleName(profile_r3.role));
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_13_0 = ctx_r1.panelPath()) ? 42 : -1, tmp_13_0);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.error() ? 43 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.refreshing() || !ctx_r1.isAuthenticated());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.refreshing() ? ctx_r1.i18n.t("account.refreshing") : ctx_r1.i18n.t("account.refresh"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.loggingOut());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.loggingOut() ? ctx_r1.i18n.t("account.loggingOut") : ctx_r1.i18n.t("account.logout"), " ");
} }
function AccountComponent_Conditional_3_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 28);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.login"));
} }
function AccountComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 3)(1, "span", 14);
    i0.ɵɵtext(2, "!");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h1", 11);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p", 27);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, AccountComponent_Conditional_3_Conditional_7_Template, 2, 1, "a", 28);
    i0.ɵɵelementStart(8, "div", 22)(9, "button", 23);
    i0.ɵɵlistener("click", function AccountComponent_Conditional_3_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.refreshSession()); });
    i0.ɵɵelementStart(10, "span", 24);
    i0.ɵɵtext(11, "\u21BB");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 25);
    i0.ɵɵlistener("click", function AccountComponent_Conditional_3_Template_button_click_13_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.logout()); });
    i0.ɵɵelementStart(14, "span", 24);
    i0.ɵɵtext(15, "\u2192");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("account.title"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.translateServerMessage(ctx_r1.error()));
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.isAuthenticated() ? 7 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.refreshing() || !ctx_r1.isAuthenticated());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.refreshing() ? ctx_r1.i18n.t("account.refreshing") : ctx_r1.i18n.t("account.refresh"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.loggingOut());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.loggingOut() ? ctx_r1.i18n.t("account.loggingOut") : ctx_r1.i18n.t("account.logout"), " ");
} }
export class AccountComponent {
    auth = inject(AuthService);
    router = inject(Router);
    i18n = inject(LocalizationService);
    isAuthenticated = this.auth.isAuthenticated;
    user = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "user" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    refreshing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "refreshing" }] : /* istanbul ignore next */ []));
    loggingOut = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loggingOut" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    panelPath = () => {
        const role = this.user()?.role?.trim().toLowerCase();
        if (role === 'admin')
            return '/admin';
        if (role === 'agent')
            return '/agent';
        if (role === 'support')
            return '/support';
        return null;
    };
    panelLabel = () => {
        const role = this.user()?.role?.trim().toLowerCase();
        if (role === 'admin')
            return 'account.openAdmin';
        if (role === 'agent')
            return 'account.openAgent';
        if (role === 'support')
            return 'account.openSupport';
        return 'account.workspace';
    };
    initials(profile) {
        const source = `${profile.name || profile.email || ''}`.trim();
        const parts = source.split(/[\s@]+/).filter(Boolean);
        return (parts.length > 1
            ? `${parts[0][0]}${parts[1][0]}`
            : parts[0]?.slice(0, 2) || 'D').toUpperCase();
    }
    ngOnInit() {
        this.loadUser();
    }
    loadUser() {
        if (!this.auth.currentSession) {
            void this.router.navigate(['/auth/login']);
            return;
        }
        this.loading.set(true);
        this.error.set('');
        this.auth.getCurrentUser()
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: user => this.user.set(user),
            error: error => this.showLoadError(error)
        });
    }
    refreshSession() {
        if (this.refreshing() || !this.auth.currentSession)
            return;
        this.refreshing.set(true);
        this.error.set('');
        this.auth.refreshSession()
            .pipe(switchMap(() => this.auth.getCurrentUser()), finalize(() => this.refreshing.set(false)))
            .subscribe({
            next: user => this.user.set(user),
            error: error => this.showLoadError(error)
        });
    }
    logout() {
        if (this.loggingOut())
            return;
        this.loggingOut.set(true);
        this.error.set('');
        this.auth.logout()
            .pipe(finalize(() => this.loggingOut.set(false)))
            .subscribe({
            next: () => void this.router.navigate(['/auth/login']),
            error: error => this.error.set(this.i18n.apiError(error, 'errors.logout'))
        });
    }
    showLoadError(error) {
        if (!this.auth.currentSession) {
            this.error.set(this.i18n.t('errors.sessionExpired'));
            return;
        }
        this.error.set(error instanceof HttpErrorResponse
            ? this.i18n.apiError(error, 'errors.accountLoad')
            : this.i18n.t('errors.accountLoad'));
    }
    static ɵfac = function AccountComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AccountComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AccountComponent, selectors: [["app-account"]], decls: 4, vars: 1, consts: [[1, "account-page"], ["role", "status", 1, "account-card", "account-loading"], ["aria-labelledby", "account-title", 1, "account-card"], ["role", "alert", 1, "account-card", "account-empty"], [1, "profile-skeleton", "avatar-skeleton"], [1, "profile-skeleton", "name-skeleton"], [1, "profile-skeleton", "detail-skeleton"], [1, "account-hero"], ["aria-hidden", "true", 1, "account-avatar"], [1, "account-heading"], [1, "account-eyebrow"], ["id", "account-title"], [1, "role-badge"], [1, "account-details"], ["aria-hidden", "true", 1, "detail-icon"], ["viewBox", "0 0 24 24"], ["cx", "12", "cy", "12", "r", "8"], ["cx", "12", "cy", "12", "r", "3"], ["cx", "12", "cy", "8", "r", "3"], ["d", "M5 21v-2a7 7 0 0 1 14 0v2"], [1, "account-panel-callout", 3, "aria-label"], ["role", "alert", 1, "account-error"], [1, "account-actions"], ["type", "button", 1, "account-button", "secondary-btn", 3, "click", "disabled"], ["aria-hidden", "true"], ["type", "button", 1, "account-button", "logout-btn", 3, "click", "disabled"], [1, "account-link", "primary-link", 3, "routerLink"], [1, "account-error"], ["routerLink", "/auth/login", 1, "account-link", "primary-link"]], template: function AccountComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵconditionalCreate(1, AccountComponent_Conditional_1_Template, 4, 0, "section", 1)(2, AccountComponent_Conditional_2_Template, 53, 17, "section", 2)(3, AccountComponent_Conditional_3_Template, 17, 7, "section", 3);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() ? 1 : (tmp_0_0 = ctx.user()) ? 2 : 3, tmp_0_0);
        } }, dependencies: [RouterLink], styles: ["[_nghost-%COMP%] {\r\n  --%NS%account-ink: #16382b;\r\n  --%NS%account-muted: #5f7a6c;\r\n  --%NS%account-line: #d5e6da;\r\n  --%NS%account-green: #2f7e43;\r\n  --%NS%account-green-dark: #216536;\r\n  --%NS%account-tint: #e9f4e8;\r\n\r\n  display: block;\r\n  min-height: calc(100vh - var(--%NS%site-header-height, 4.5rem));\r\n  min-height: calc(100dvh - var(--%NS%site-header-height, 4.5rem));\r\n  padding: clamp(20px, 5vw, 56px) 16px;\r\n  background: #f3f8f3;\r\n  color: var(--%NS%account-ink);\r\n  font-family: system-ui, sans-serif;\r\n}\r\n\r\n.account-page[_ngcontent-%COMP%] {\r\n  width: min(100%, 720px);\r\n  margin: 0 auto;\r\n}\r\n\r\n.account-card[_ngcontent-%COMP%] {\r\n  padding: clamp(20px, 4vw, 36px);\r\n  overflow: hidden;\r\n  background: #fff;\r\n  border: 1px solid var(--%NS%account-line);\r\n  border-top: 3px solid var(--%NS%account-green);\r\n  border-radius: 18px;\r\n  box-shadow: 0 18px 42px rgba(33, 101, 54, 0.10);\r\n\r\n  h1[_ngcontent-%COMP%] { margin: 0; font-size: 26px; }\r\n}\r\n\r\n.account-hero[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 72px minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding-bottom: 24px;\r\n  border-bottom: 1px solid var(--%NS%account-line);\r\n}\r\n.account-avatar[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 72px;\r\n  height: 72px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border: 4px solid #edf6ed;\r\n  border-radius: 50%;\r\n  box-shadow: 0 8px 20px rgb(47 126 67 / 18%);\r\n  font-size: 1.15rem;\r\n  font-weight: 900;\r\n  letter-spacing: .04em;\r\n}\r\n.account-heading[_ngcontent-%COMP%] { min-width: 0; }\r\n.account-eyebrow[_ngcontent-%COMP%], \r\n.account-panel-callout[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  display: block;\r\n  color: var(--%NS%account-green);\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  letter-spacing: .12em;\r\n  text-transform: uppercase;\r\n}\r\n.account-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 5px 0 3px; overflow-wrap: anywhere; }\r\n.account-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; color: var(--%NS%account-muted); font-size: .82rem; }\r\n.role-badge[_ngcontent-%COMP%] {\r\n  width: max-content;\r\n  max-width: 100%;\r\n  padding: 7px 10px;\r\n  color: var(--%NS%account-green-dark);\r\n  background: var(--%NS%account-tint);\r\n  border: 1px solid #d0e4d1;\r\n  border-radius: 999px;\r\n  font-size: .72rem;\r\n  font-weight: 800;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.account-sub[_ngcontent-%COMP%] { margin: 8px 0 0; color: var(--%NS%account-muted); }\r\n\r\n.account-details[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 10px;\r\n  margin-top: 24px;\r\n\r\n  article[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 12px;\r\n    min-width: 0;\r\n    min-height: 76px;\r\n    padding: 12px;\r\n    border: 1px solid var(--%NS%account-line);\r\n    border-radius: 12px;\r\n    background: #f8fbf8;\r\n  }\r\n\r\n  article[_ngcontent-%COMP%]:last-child { grid-column: 1 / -1; }\r\n  article[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] { min-width: 0; }\r\n  article[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: block; color: var(--%NS%account-muted); font-size: 12px; }\r\n  strong[_ngcontent-%COMP%] { display: block; margin-top: 3px; color: var(--%NS%account-ink); font-size: 14px; overflow-wrap: anywhere; }\r\n}\r\n.detail-icon[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  flex: 0 0 38px;\r\n  place-items: center;\r\n  color: var(--%NS%account-green-dark);\r\n  background: #e7f3e7;\r\n  border-radius: 10px;\r\n  font-size: .9rem;\r\n  font-weight: 900;\r\n}\r\n.account-panel-callout[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 18px;\r\n  margin-top: 18px;\r\n  padding: 18px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #17382a, #1f5635);\r\n  border-radius: 14px;\r\n}\r\n.account-panel-callout[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] { min-width: 0; }\r\n.account-panel-callout[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: #b9dd96; }\r\n.account-panel-callout[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display: block; margin-top: 4px; font-size: 1.02rem; }\r\n.account-panel-callout[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 5px 0 0; color: #bed0c4; font-size: .78rem; line-height: 1.5; }\r\n.account-link[_ngcontent-%COMP%] { text-decoration: none; }\r\n.primary-link[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  min-height: 44px;\r\n  padding: 10px 14px;\r\n  color: #17362a;\r\n  background: #c7dd73;\r\n  border-radius: 9px;\r\n  border: 1px solid rgb(23 54 42 / 8%);\r\n  font-size: .82rem;\r\n  font-weight: 900;\r\n  transition: background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.primary-link[_ngcontent-%COMP%]:hover {\r\n  background: #d5e990;\r\n  border-color: rgb(23 54 42 / 16%);\r\n  box-shadow: 0 8px 18px rgb(23 54 42 / 16%);\r\n  transform: translateY(-1px);\r\n}\r\n\r\n.primary-link[_ngcontent-%COMP%]:active {\r\n  transform: translateY(0);\r\n  box-shadow: 0 3px 8px rgb(23 54 42 / 12%);\r\n}\r\n\r\n.primary-link[_ngcontent-%COMP%]:focus-visible, \r\n.account-button[_ngcontent-%COMP%]:focus-visible {\r\n  outline: 3px solid #86c995;\r\n  outline-offset: 3px;\r\n}\r\n\r\n.account-status[_ngcontent-%COMP%] {\r\n  margin: 24px 0;\r\n  color: var(--%NS%account-muted);\r\n  text-align: center;\r\n}\r\n\r\n.account-error[_ngcontent-%COMP%] {\r\n  margin: 20px 0 0;\r\n  color: #b42318;\r\n}\r\n\r\n.account-foot[_ngcontent-%COMP%] { margin: 16px 0 0; }\r\n.account-link.primary-link[_ngcontent-%COMP%] {\r\n  color: #17362a;\r\n  font-weight: 900;\r\n}\r\n\r\n.account-link.primary-link[_ngcontent-%COMP%]:hover {\r\n  color: #17362a;\r\n}\r\n\r\n.account-actions[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 10px;\r\n  margin-top: 22px;\r\n}\r\n\r\n.account-button[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  width: 100%;\r\n  min-height: 44px;\r\n  padding: 10px 16px;\r\n  color: #fff;\r\n  background: var(--%NS%account-green);\r\n  border: 0;\r\n  border-radius: 8px;\r\n  font: inherit;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  transition: background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease, color 160ms ease, transform 160ms ease;\r\n\r\n  &[_ngcontent-%COMP%]:hover:not(:disabled) { background: var(--%NS%account-green-dark); }\r\n  &[_ngcontent-%COMP%]:disabled { opacity: 0.55; cursor: not-allowed; }\r\n  &[_ngcontent-%COMP%]:active:not(:disabled) { transform: translateY(0); }\r\n}\r\n\r\n.secondary-btn[_ngcontent-%COMP%] {\r\n  color: var(--%NS%account-green-dark);\r\n  background: #edf6ed;\r\n  border: 1px solid #d1e3d2;\r\n  box-shadow: 0 2px 7px rgb(33 101 54 / 5%);\r\n}\r\n.secondary-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\r\n  color: #17382a;\r\n  background: #e2f0e2;\r\n  border-color: #b2cfb4;\r\n  box-shadow: 0 7px 16px rgb(33 101 54 / 10%);\r\n  transform: translateY(-1px);\r\n}\r\n.logout-btn[_ngcontent-%COMP%] {\r\n  background: #17382a;\r\n  border: 1px solid #17382a;\r\n  box-shadow: 0 4px 12px rgb(23 54 42 / 10%);\r\n}\r\n.logout-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\r\n  background: #22543a;\r\n  border-color: #22543a;\r\n  box-shadow: 0 8px 18px rgb(23 54 42 / 17%);\r\n  transform: translateY(-1px);\r\n}\r\n.account-loading[_ngcontent-%COMP%] { display: grid; justify-items: center; gap: 12px; }\r\n.profile-skeleton[_ngcontent-%COMP%] { background: linear-gradient(90deg, #edf3ee 25%, #f8fbf8 50%, #edf3ee 75%); background-size: 200% 100%; border-radius: 10px; animation: _ngcontent-%COMP%_account-shimmer 1.3s linear infinite; }\r\n.avatar-skeleton[_ngcontent-%COMP%] { width: 72px; height: 72px; border-radius: 50%; }\r\n.name-skeleton[_ngcontent-%COMP%] { width: 180px; max-width: 70%; height: 24px; }\r\n.detail-skeleton[_ngcontent-%COMP%] { width: 100%; height: 76px; }\r\n.account-empty[_ngcontent-%COMP%] { display: grid; justify-items: center; text-align: center; }\r\n.account-empty[_ngcontent-%COMP%]   .detail-icon[_ngcontent-%COMP%] { width: 48px; height: 48px; margin-bottom: 12px; }\r\n@keyframes _ngcontent-%COMP%_account-shimmer { to { background-position: -200% 0; } }\r\n\r\n@media (max-width: 620px) {\r\n  [_nghost-%COMP%] { padding-inline: 10px; }\r\n  .account-hero[_ngcontent-%COMP%] { grid-template-columns: 60px minmax(0, 1fr); }\r\n  .account-avatar[_ngcontent-%COMP%] { width: 60px; height: 60px; }\r\n  .role-badge[_ngcontent-%COMP%] { grid-column: 1 / -1; }\r\n  .account-details[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .account-details[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]:last-child { grid-column: auto; }\r\n  .account-panel-callout[_ngcontent-%COMP%] { align-items: flex-start; flex-direction: column; }\r\n  .primary-link[_ngcontent-%COMP%] { width: 100%; }\r\n  .account-actions[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AccountComponent, [{
        type: Component,
        args: [{ selector: 'app-account', standalone: true, imports: [RouterLink], template: "<div class=\"account-page\">\r\n  @if (loading()) {\r\n    <section class=\"account-card account-loading\" role=\"status\">\r\n      <div class=\"profile-skeleton avatar-skeleton\"></div>\r\n      <div class=\"profile-skeleton name-skeleton\"></div>\r\n      <div class=\"profile-skeleton detail-skeleton\"></div>\r\n    </section>\r\n  } @else if (user(); as profile) {\r\n    <section class=\"account-card\" aria-labelledby=\"account-title\">\r\n      <div class=\"account-hero\">\r\n        <div class=\"account-avatar\" aria-hidden=\"true\">{{ initials(profile) }}</div>\r\n        <div class=\"account-heading\">\r\n          <span class=\"account-eyebrow\">{{ i18n.t('account.profile') }}</span>\r\n          <h1 id=\"account-title\">{{ profile.name || i18n.t('account.defaultUser') }}</h1>\r\n          <p>{{ i18n.t('account.signedIn') }}</p>\r\n        </div>\r\n        <span class=\"role-badge\">{{ i18n.roleName(profile.role) }}</span>\r\n      </div>\r\n\r\n      <div class=\"account-details\">\r\n        <article>\r\n          <span class=\"detail-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg></span>\r\n          <div><span>{{ i18n.t('account.name') }}</span><strong>{{ profile.name || i18n.t('account.defaultUser') }}</strong></div>\r\n        </article>\r\n        <article>\r\n          <span class=\"detail-icon\" aria-hidden=\"true\">@</span>\r\n          <div><span>{{ i18n.t('account.email') }}</span><strong>{{ profile.email || '\u2014' }}</strong></div>\r\n        </article>\r\n        <article>\r\n          <span class=\"detail-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"3\"/><path d=\"M5 21v-2a7 7 0 0 1 14 0v2\"/></svg></span>\r\n          <div><span>{{ i18n.t('account.role') }}</span><strong>{{ i18n.roleName(profile.role) }}</strong></div>\r\n        </article>\r\n      </div>\r\n\r\n      @if (panelPath(); as path) {\r\n        <section class=\"account-panel-callout\" aria-label=\"{{ i18n.t('account.workspace') }}\">\r\n          <div>\r\n            <span>{{ i18n.t('account.workspace') }}</span>\r\n            <strong>{{ i18n.t(panelLabel()) }}</strong>\r\n            <p>{{ i18n.t('account.workspaceText') }}</p>\r\n          </div>\r\n          <a class=\"account-link primary-link\" [routerLink]=\"path\">{{ i18n.t('account.openWorkspace') }} <span aria-hidden=\"true\">\u2192</span></a>\r\n        </section>\r\n      }\r\n\r\n      @if (error()) {\r\n        <p class=\"account-error\" role=\"alert\">{{ i18n.translateServerMessage(error()) }}</p>\r\n      }\r\n\r\n      <div class=\"account-actions\">\r\n        <button class=\"account-button secondary-btn\" type=\"button\" [disabled]=\"refreshing() || !isAuthenticated()\" (click)=\"refreshSession()\">\r\n          <span aria-hidden=\"true\">\u21BB</span>\r\n          {{ refreshing() ? i18n.t('account.refreshing') : i18n.t('account.refresh') }}\r\n        </button>\r\n        <button class=\"account-button logout-btn\" type=\"button\" [disabled]=\"loggingOut()\" (click)=\"logout()\">\r\n          <span aria-hidden=\"true\">\u2192</span>\r\n          {{ loggingOut() ? i18n.t('account.loggingOut') : i18n.t('account.logout') }}\r\n        </button>\r\n      </div>\r\n    </section>\r\n  } @else {\r\n    <section class=\"account-card account-empty\" role=\"alert\">\r\n      <span class=\"detail-icon\" aria-hidden=\"true\">!</span>\r\n      <h1 id=\"account-title\">{{ i18n.t('account.title') }}</h1>\r\n      <p class=\"account-error\">{{ i18n.translateServerMessage(error()) }}</p>\r\n      @if (!isAuthenticated()) {\r\n        <a class=\"account-link primary-link\" routerLink=\"/auth/login\">{{ i18n.t('account.login') }}</a>\r\n      }\r\n      <div class=\"account-actions\">\r\n        <button class=\"account-button secondary-btn\" type=\"button\" [disabled]=\"refreshing() || !isAuthenticated()\" (click)=\"refreshSession()\">\r\n          <span aria-hidden=\"true\">\u21BB</span>\r\n          {{ refreshing() ? i18n.t('account.refreshing') : i18n.t('account.refresh') }}\r\n        </button>\r\n        <button class=\"account-button logout-btn\" type=\"button\" [disabled]=\"loggingOut()\" (click)=\"logout()\">\r\n          <span aria-hidden=\"true\">\u2192</span>\r\n          {{ loggingOut() ? i18n.t('account.loggingOut') : i18n.t('account.logout') }}\r\n        </button>\r\n      </div>\r\n    </section>\r\n  }\r\n</div>\r\n", styles: [":host {\r\n  --account-ink: #16382b;\r\n  --account-muted: #5f7a6c;\r\n  --account-line: #d5e6da;\r\n  --account-green: #2f7e43;\r\n  --account-green-dark: #216536;\r\n  --account-tint: #e9f4e8;\r\n\r\n  display: block;\r\n  min-height: calc(100vh - var(--site-header-height, 4.5rem));\r\n  min-height: calc(100dvh - var(--site-header-height, 4.5rem));\r\n  padding: clamp(20px, 5vw, 56px) 16px;\r\n  background: #f3f8f3;\r\n  color: var(--account-ink);\r\n  font-family: system-ui, sans-serif;\r\n}\r\n\r\n.account-page {\r\n  width: min(100%, 720px);\r\n  margin: 0 auto;\r\n}\r\n\r\n.account-card {\r\n  padding: clamp(20px, 4vw, 36px);\r\n  overflow: hidden;\r\n  background: #fff;\r\n  border: 1px solid var(--account-line);\r\n  border-top: 3px solid var(--account-green);\r\n  border-radius: 18px;\r\n  box-shadow: 0 18px 42px rgba(33, 101, 54, 0.10);\r\n\r\n  h1 { margin: 0; font-size: 26px; }\r\n}\r\n\r\n.account-hero {\r\n  display: grid;\r\n  grid-template-columns: 72px minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding-bottom: 24px;\r\n  border-bottom: 1px solid var(--account-line);\r\n}\r\n.account-avatar {\r\n  display: grid;\r\n  width: 72px;\r\n  height: 72px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border: 4px solid #edf6ed;\r\n  border-radius: 50%;\r\n  box-shadow: 0 8px 20px rgb(47 126 67 / 18%);\r\n  font-size: 1.15rem;\r\n  font-weight: 900;\r\n  letter-spacing: .04em;\r\n}\r\n.account-heading { min-width: 0; }\r\n.account-eyebrow,\r\n.account-panel-callout span {\r\n  display: block;\r\n  color: var(--account-green);\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  letter-spacing: .12em;\r\n  text-transform: uppercase;\r\n}\r\n.account-heading h1 { margin: 5px 0 3px; overflow-wrap: anywhere; }\r\n.account-heading p { margin: 0; color: var(--account-muted); font-size: .82rem; }\r\n.role-badge {\r\n  width: max-content;\r\n  max-width: 100%;\r\n  padding: 7px 10px;\r\n  color: var(--account-green-dark);\r\n  background: var(--account-tint);\r\n  border: 1px solid #d0e4d1;\r\n  border-radius: 999px;\r\n  font-size: .72rem;\r\n  font-weight: 800;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.account-sub { margin: 8px 0 0; color: var(--account-muted); }\r\n\r\n.account-details {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 10px;\r\n  margin-top: 24px;\r\n\r\n  article {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 12px;\r\n    min-width: 0;\r\n    min-height: 76px;\r\n    padding: 12px;\r\n    border: 1px solid var(--account-line);\r\n    border-radius: 12px;\r\n    background: #f8fbf8;\r\n  }\r\n\r\n  article:last-child { grid-column: 1 / -1; }\r\n  article div { min-width: 0; }\r\n  article div span { display: block; color: var(--account-muted); font-size: 12px; }\r\n  strong { display: block; margin-top: 3px; color: var(--account-ink); font-size: 14px; overflow-wrap: anywhere; }\r\n}\r\n.detail-icon {\r\n  display: grid;\r\n  width: 38px;\r\n  height: 38px;\r\n  flex: 0 0 38px;\r\n  place-items: center;\r\n  color: var(--account-green-dark);\r\n  background: #e7f3e7;\r\n  border-radius: 10px;\r\n  font-size: .9rem;\r\n  font-weight: 900;\r\n}\r\n.account-panel-callout {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 18px;\r\n  margin-top: 18px;\r\n  padding: 18px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #17382a, #1f5635);\r\n  border-radius: 14px;\r\n}\r\n.account-panel-callout div { min-width: 0; }\r\n.account-panel-callout span { color: #b9dd96; }\r\n.account-panel-callout strong { display: block; margin-top: 4px; font-size: 1.02rem; }\r\n.account-panel-callout p { margin: 5px 0 0; color: #bed0c4; font-size: .78rem; line-height: 1.5; }\r\n.account-link { text-decoration: none; }\r\n.primary-link {\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  min-height: 44px;\r\n  padding: 10px 14px;\r\n  color: #17362a;\r\n  background: #c7dd73;\r\n  border-radius: 9px;\r\n  border: 1px solid rgb(23 54 42 / 8%);\r\n  font-size: .82rem;\r\n  font-weight: 900;\r\n  transition: background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;\r\n}\r\n\r\n.primary-link:hover {\r\n  background: #d5e990;\r\n  border-color: rgb(23 54 42 / 16%);\r\n  box-shadow: 0 8px 18px rgb(23 54 42 / 16%);\r\n  transform: translateY(-1px);\r\n}\r\n\r\n.primary-link:active {\r\n  transform: translateY(0);\r\n  box-shadow: 0 3px 8px rgb(23 54 42 / 12%);\r\n}\r\n\r\n.primary-link:focus-visible,\r\n.account-button:focus-visible {\r\n  outline: 3px solid #86c995;\r\n  outline-offset: 3px;\r\n}\r\n\r\n.account-status {\r\n  margin: 24px 0;\r\n  color: var(--account-muted);\r\n  text-align: center;\r\n}\r\n\r\n.account-error {\r\n  margin: 20px 0 0;\r\n  color: #b42318;\r\n}\r\n\r\n.account-foot { margin: 16px 0 0; }\r\n.account-link.primary-link {\r\n  color: #17362a;\r\n  font-weight: 900;\r\n}\r\n\r\n.account-link.primary-link:hover {\r\n  color: #17362a;\r\n}\r\n\r\n.account-actions {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 10px;\r\n  margin-top: 22px;\r\n}\r\n\r\n.account-button {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  width: 100%;\r\n  min-height: 44px;\r\n  padding: 10px 16px;\r\n  color: #fff;\r\n  background: var(--account-green);\r\n  border: 0;\r\n  border-radius: 8px;\r\n  font: inherit;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n  transition: background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease, color 160ms ease, transform 160ms ease;\r\n\r\n  &:hover:not(:disabled) { background: var(--account-green-dark); }\r\n  &:disabled { opacity: 0.55; cursor: not-allowed; }\r\n  &:active:not(:disabled) { transform: translateY(0); }\r\n}\r\n\r\n.secondary-btn {\r\n  color: var(--account-green-dark);\r\n  background: #edf6ed;\r\n  border: 1px solid #d1e3d2;\r\n  box-shadow: 0 2px 7px rgb(33 101 54 / 5%);\r\n}\r\n.secondary-btn:hover:not(:disabled) {\r\n  color: #17382a;\r\n  background: #e2f0e2;\r\n  border-color: #b2cfb4;\r\n  box-shadow: 0 7px 16px rgb(33 101 54 / 10%);\r\n  transform: translateY(-1px);\r\n}\r\n.logout-btn {\r\n  background: #17382a;\r\n  border: 1px solid #17382a;\r\n  box-shadow: 0 4px 12px rgb(23 54 42 / 10%);\r\n}\r\n.logout-btn:hover:not(:disabled) {\r\n  background: #22543a;\r\n  border-color: #22543a;\r\n  box-shadow: 0 8px 18px rgb(23 54 42 / 17%);\r\n  transform: translateY(-1px);\r\n}\r\n.account-loading { display: grid; justify-items: center; gap: 12px; }\r\n.profile-skeleton { background: linear-gradient(90deg, #edf3ee 25%, #f8fbf8 50%, #edf3ee 75%); background-size: 200% 100%; border-radius: 10px; animation: account-shimmer 1.3s linear infinite; }\r\n.avatar-skeleton { width: 72px; height: 72px; border-radius: 50%; }\r\n.name-skeleton { width: 180px; max-width: 70%; height: 24px; }\r\n.detail-skeleton { width: 100%; height: 76px; }\r\n.account-empty { display: grid; justify-items: center; text-align: center; }\r\n.account-empty .detail-icon { width: 48px; height: 48px; margin-bottom: 12px; }\r\n@keyframes account-shimmer { to { background-position: -200% 0; } }\r\n\r\n@media (max-width: 620px) {\r\n  :host { padding-inline: 10px; }\r\n  .account-hero { grid-template-columns: 60px minmax(0, 1fr); }\r\n  .account-avatar { width: 60px; height: 60px; }\r\n  .role-badge { grid-column: 1 / -1; }\r\n  .account-details { grid-template-columns: 1fr; }\r\n  .account-details article:last-child { grid-column: auto; }\r\n  .account-panel-callout { align-items: flex-start; flex-direction: column; }\r\n  .primary-link { width: 100%; }\r\n  .account-actions { grid-template-columns: 1fr; }\r\n}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AccountComponent, { className: "AccountComponent", filePath: "src/app/components/account/account.ts", lineNumber: 16 }); })();
