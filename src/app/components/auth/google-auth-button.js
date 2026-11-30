import { isPlatformBrowser } from '@angular/common';
import { Component, EventEmitter, Input, Output, PLATFORM_ID, ViewChild, effect, inject, signal } from '@angular/core';
import { environment } from '../../enviroments/environment.development';
import { LocalizationService } from '../../services/localization';
import * as i0 from "@angular/core";
const _c0 = ["googleButton"];
function GoogleAuthButtonComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("google.loading"));
} }
let googleScriptLoad = null;
function loadGoogleIdentityServices() {
    if (window.google)
        return Promise.resolve();
    if (googleScriptLoad)
        return googleScriptLoad;
    googleScriptLoad = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Google Identity Services failed to load.'));
        document.head.appendChild(script);
    });
    return googleScriptLoad;
}
export class GoogleAuthButtonComponent {
    platformId = inject(PLATFORM_ID);
    i18n = inject(LocalizationService);
    destroyed = false;
    googleReady = false;
    languageEffect = effect(() => {
        const language = this.i18n.language();
        if (!isPlatformBrowser(this.platformId))
            return;
        const google = window.google;
        if (this.googleReady && !this.destroyed && google)
            this.renderButton(google, language);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "languageEffect" }] : /* istanbul ignore next */ []));
    disabled = false;
    context = 'signin';
    credential = new EventEmitter();
    loadError = new EventEmitter();
    googleButton;
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    ngAfterViewInit() {
        this.initialize();
    }
    ngOnDestroy() {
        this.destroyed = true;
    }
    initialize() {
        if (!isPlatformBrowser(this.platformId))
            return;
        if (!environment.googleClientId) {
            this.loading.set(false);
            this.loadError.emit(this.i18n.t('errors.googleClient'));
            return;
        }
        void loadGoogleIdentityServices()
            .then(() => {
            if (this.destroyed)
                return;
            const google = window.google;
            if (!google)
                throw new Error('Google Identity Services did not initialize.');
            google.accounts.id.initialize({
                client_id: environment.googleClientId,
                context: this.context,
                ux_mode: 'popup',
                callback: response => {
                    if (!response.credential) {
                        this.loadError.emit(this.i18n.t('errors.googleToken'));
                        return;
                    }
                    this.credential.emit(response.credential);
                }
            });
            this.googleReady = true;
            this.renderButton(google, this.i18n.language());
        })
            .catch(error => {
            if (this.destroyed)
                return;
            this.loadError.emit(this.i18n.t('errors.googleLoad'));
            console.error('Google Identity Services initialization failed.', error);
        })
            .finally(() => {
            if (!this.destroyed)
                this.loading.set(false);
        });
    }
    renderButton(google, locale) {
        const element = this.googleButton.nativeElement;
        const width = Math.min(400, Math.max(200, Math.floor(element.getBoundingClientRect().width)));
        element.replaceChildren();
        google.accounts.id.renderButton(element, {
            type: 'standard',
            theme: 'outline',
            size: 'large',
            text: 'continue_with',
            shape: 'rectangular',
            width,
            logo_alignment: 'left',
            locale
        });
    }
    static ɵfac = function GoogleAuthButtonComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || GoogleAuthButtonComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: GoogleAuthButtonComponent, selectors: [["app-google-auth-button"]], viewQuery: function GoogleAuthButtonComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 7);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.googleButton = _t.first);
        } }, inputs: { disabled: "disabled", context: "context" }, outputs: { credential: "credential", loadError: "loadError" }, decls: 3, vars: 4, consts: [["googleButton", ""], [1, "google-button"]], template: function GoogleAuthButtonComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "div", 1, 0);
            i0.ɵɵconditionalCreate(2, GoogleAuthButtonComponent_Conditional_2_Template, 2, 1, "span");
            i0.ɵɵdomElementEnd();
        } if (rf & 2) {
            i0.ɵɵclassProp("disabled", ctx.disabled);
            i0.ɵɵattribute("aria-busy", ctx.loading());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.loading() ? 2 : -1);
        } }, styles: ["[_nghost-%COMP%] {\r\n  display: block;\r\n  width: 100%;\r\n}\r\n\r\n.google-button[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 100%;\r\n  min-height: 40px;\r\n  place-items: center;\r\n  color: var(--%NS%muted);\r\n  font-size: 13px;\r\n\r\n  &.disabled[_ngcontent-%COMP%] { opacity: 0.65; pointer-events: none; }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(GoogleAuthButtonComponent, [{
        type: Component,
        args: [{ selector: 'app-google-auth-button', standalone: true, template: "<div #googleButton class=\"google-button\" [class.disabled]=\"disabled\" [attr.aria-busy]=\"loading()\">\r\n  @if (loading()) {\r\n    <span>{{ i18n.t('google.loading') }}</span>\r\n  }\r\n</div>\r\n", styles: [":host {\r\n  display: block;\r\n  width: 100%;\r\n}\r\n\r\n.google-button {\r\n  display: grid;\r\n  width: 100%;\r\n  min-height: 40px;\r\n  place-items: center;\r\n  color: var(--muted);\r\n  font-size: 13px;\r\n\r\n  &.disabled { opacity: 0.65; pointer-events: none; }\r\n}\r\n"] }]
    }], null, { disabled: [{
            type: Input
        }], context: [{
            type: Input
        }], credential: [{
            type: Output
        }], loadError: [{
            type: Output
        }], googleButton: [{
            type: ViewChild,
            args: ['googleButton', { static: true }]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(GoogleAuthButtonComponent, { className: "GoogleAuthButtonComponent", filePath: "src/app/components/auth/google-auth-button.ts", lineNumber: 67 }); })();
