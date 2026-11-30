import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth';
import { LocalizationService } from '../../services/localization';
import { GoogleAuthButtonComponent } from '../auth/google-auth-button';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
function RegisterComponent_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 20);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("register.firstNameRequired"));
} }
function RegisterComponent_Conditional_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 20);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("register.lastNameRequired"));
} }
function RegisterComponent_Conditional_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 20);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("register.emailInvalid"));
} }
function RegisterComponent_Conditional_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 20);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("register.termsRequired"));
} }
function RegisterComponent_Conditional_56_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.translateServerMessage(ctx_r0.serverError()));
} }
function RegisterComponent_Conditional_64_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 39);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.translateServerMessage(ctx_r0.socialError()));
} }
export class RegisterComponent {
    fb = inject(FormBuilder);
    auth = inject(AuthService);
    router = inject(Router);
    i18n = inject(LocalizationService);
    form = this.fb.nonNullable.group({
        firstName: ['', [Validators.required, Validators.maxLength(50)]],
        lastName: ['', [Validators.required, Validators.maxLength(50)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [
                Validators.required,
                Validators.minLength(12),
                Validators.pattern(/(?=.*[a-z])/),
                Validators.pattern(/(?=.*[A-Z])/),
                Validators.pattern(/(?=.*\d)/),
                Validators.pattern(/(?=.*[^\w\s])/)
            ]],
        terms: [false, Validators.requiredTrue]
    });
    showPassword = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showPassword" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    serverError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "serverError" }] : /* istanbul ignore next */ []));
    socialError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "socialError" }] : /* istanbul ignore next */ []));
    strengthLabelKeys = [
        'password.strength0',
        'password.strength1',
        'password.strength2',
        'password.strength3',
        'password.strength4',
        'password.strength5'
    ];
    /** 0–5: სიგრძე, პატარა ასო, დიდი ასო, ციფრი, სპეციალური სიმბოლო */
    get strength() {
        const v = this.form.controls.password.value;
        return [
            v.length >= 12,
            /[a-z]/.test(v),
            /[A-Z]/.test(v),
            /\d/.test(v),
            /[^\w\s]/.test(v)
        ].filter(Boolean).length;
    }
    get strengthLabel() {
        return this.i18n.t(this.strengthLabelKeys[this.strength]);
    }
    invalid(name) {
        const c = this.form.controls[name];
        return c.invalid && (c.touched || c.dirty);
    }
    submit() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.loading.set(true);
        this.serverError.set('');
        const { terms, ...dto } = this.form.getRawValue();
        this.auth
            .registerAction(dto)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: () => this.router.navigate(['/auth/verify']),
            error: e => this.serverError.set(this.i18n.apiError(e, 'errors.register'))
        });
    }
    authenticateWithGoogle(idToken) {
        if (this.loading())
            return;
        this.loading.set(true);
        this.socialError.set('');
        this.auth.loginWithGoogle({ idToken })
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: response => void this.router.navigateByUrl(this.auth.panelPathForRole(response.data.user.role) ?? '/auth/account'),
            error: error => this.socialError.set(this.i18n.apiError(error, 'errors.googleRegister'))
        });
    }
    static ɵfac = function RegisterComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RegisterComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RegisterComponent, selectors: [["app-register"]], decls: 76, vars: 47, consts: [["aria-hidden", "true", 1, "scene"], [1, "sun"], [1, "layer", "layer-far"], [1, "layer", "layer-mid"], [1, "layer", "layer-front"], [1, "layer", "layer-lights"], ["aria-labelledby", "reg-title", 1, "door", "register-door"], [1, "badge"], ["viewBox", "0 0 24 24", "fill", "none", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["d", "M3 11 12 4l9 7v9H3z"], ["d", "M12 11v5m-2.5-2.5h5"], [1, "steps", 3, "aria-label"], [1, "done"], ["id", "reg-title"], [1, "sub"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "two"], [1, "field"], ["for", "firstName"], ["id", "firstName", "type", "text", "formControlName", "firstName", "autocomplete", "given-name"], [1, "field-error"], ["for", "lastName"], ["id", "lastName", "type", "text", "formControlName", "lastName", "autocomplete", "family-name"], ["for", "email"], ["id", "email", "type", "email", "formControlName", "email", "autocomplete", "email", "placeholder", "name@mail.com"], ["for", "password"], [1, "pw-wrap"], ["id", "password", "formControlName", "password", "autocomplete", "new-password", 3, "type"], ["type", "button", 1, "eye", 3, "click"], [1, "bar"], [1, "hint"], [1, "check"], ["type", "checkbox", "formControlName", "terms"], ["routerLink", "/terms", 1, "link"], ["role", "alert", 1, "server-error"], ["type", "submit", 1, "btn", 3, "disabled"], [1, "social-divider"], [1, "social-buttons"], ["context", "signup", 3, "credential", "loadError", "disabled"], ["role", "alert", 1, "field-error"], ["type", "button", "disabled", "", 1, "provider-btn"], ["aria-hidden", "true", 1, "provider-icon", "facebook-icon"], [1, "provider-label"], [1, "foot"], ["routerLink", "/auth/login", 1, "link"]], template: function RegisterComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵelement(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "section", 6)(7, "div", 7);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(8, "svg", 8);
            i0.ɵɵelement(9, "path", 9)(10, "path", 10);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(11, "div", 11)(12, "span", 12);
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "span");
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "h1", 13);
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "p", 14);
            i0.ɵɵtext(19);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "form", 15);
            i0.ɵɵlistener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_20_listener() { return ctx.submit(); });
            i0.ɵɵelementStart(21, "div", 16)(22, "div", 17)(23, "label", 18);
            i0.ɵɵtext(24);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "input", 19);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(26, RegisterComponent_Conditional_26_Template, 2, 1, "p", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "div", 17)(28, "label", 21);
            i0.ɵɵtext(29);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "input", 22);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(31, RegisterComponent_Conditional_31_Template, 2, 1, "p", 20);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "div", 17)(33, "label", 23);
            i0.ɵɵtext(34);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "input", 24);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(36, RegisterComponent_Conditional_36_Template, 2, 1, "p", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "div", 17)(38, "label", 25);
            i0.ɵɵtext(39);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "div", 26)(41, "input", 27);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "button", 28);
            i0.ɵɵlistener("click", function RegisterComponent_Template_button_click_42_listener() { return ctx.showPassword.set(!ctx.showPassword()); });
            i0.ɵɵtext(43);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(44, "div", 29);
            i0.ɵɵelement(45, "span");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "p", 30);
            i0.ɵɵtext(47);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(48, "div", 31)(49, "label")(50, "input", 32);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "span");
            i0.ɵɵtext(52);
            i0.ɵɵelementStart(53, "a", 33);
            i0.ɵɵtext(54);
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(55, RegisterComponent_Conditional_55_Template, 2, 1, "p", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(56, RegisterComponent_Conditional_56_Template, 2, 1, "p", 34);
            i0.ɵɵelementStart(57, "button", 35);
            i0.ɵɵtext(58);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(59, "div", 36)(60, "span");
            i0.ɵɵtext(61);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(62, "div", 37)(63, "app-google-auth-button", 38);
            i0.ɵɵlistener("credential", function RegisterComponent_Template_app_google_auth_button_credential_63_listener($event) { return ctx.authenticateWithGoogle($event); })("loadError", function RegisterComponent_Template_app_google_auth_button_loadError_63_listener($event) { return ctx.socialError.set($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(64, RegisterComponent_Conditional_64_Template, 2, 1, "p", 39);
            i0.ɵɵelementStart(65, "button", 40)(66, "span", 41);
            i0.ɵɵtext(67, "f");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "span", 42);
            i0.ɵɵtext(69);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "small");
            i0.ɵɵtext(71);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(72, "p", 43);
            i0.ɵɵtext(73);
            i0.ɵɵelementStart(74, "a", 44);
            i0.ɵɵtext(75);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(11);
            i0.ɵɵariaProperty("aria-label", i0.ɵɵinterpolate(ctx.i18n.t("steps.account")));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("steps.account"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("steps.verification"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("register.title"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("register.subtitle"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("register.firstName"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("invalid", ctx.invalid("firstName"));
            i0.ɵɵattribute("aria-invalid", ctx.invalid("firstName"));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.invalid("firstName") ? 26 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("register.lastName"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("invalid", ctx.invalid("lastName"));
            i0.ɵɵattribute("aria-invalid", ctx.invalid("lastName"));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.invalid("lastName") ? 31 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("register.email"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("invalid", ctx.invalid("email"));
            i0.ɵɵattribute("aria-invalid", ctx.invalid("email"));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.invalid("email") ? 36 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("register.password"));
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("invalid", ctx.invalid("password"));
            i0.ɵɵproperty("type", ctx.showPassword() ? "text" : "password");
            i0.ɵɵattribute("aria-invalid", ctx.invalid("password"));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.showPassword() ? ctx.i18n.t("password.hide") : ctx.i18n.t("password.show"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵstyleProp("width", ctx.strength * 20, "%");
            i0.ɵɵadvance();
            i0.ɵɵclassProp("field-error", ctx.invalid("password"));
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.invalid("password") ? ctx.i18n.t("register.passwordHint") : ctx.strengthLabel, " ");
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("", ctx.i18n.t("register.terms"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("register.termsLink"));
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.invalid("terms") ? 55 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.serverError() ? 56 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.loading());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.loading() ? ctx.i18n.t("register.sending") : ctx.i18n.t("register.continue"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("social.or"));
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-label", ctx.i18n.t("login.socialLabel"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.loading());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.socialError() ? 64 : -1);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.i18n.t("social.facebook"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("social.comingSoon"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("", ctx.i18n.t("register.haveAccount"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("nav.login"));
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.CheckboxControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, RouterLink, GoogleAuthButtonComponent], styles: ["@use '../login/login.scss' as *;\r\n\r\n.register-door[_ngcontent-%COMP%] {\r\n  max-width: 32rem;\r\n}\r\n\r\n.steps[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: center;\r\n  gap: 1.75rem;\r\n  margin: -0.25rem 0 1rem;\r\n  font-size: 0.78rem;\r\n  font-weight: 600;\r\n  color: var(--%NS%ink-faint);\r\n\r\n  span[_ngcontent-%COMP%] {\r\n    position: relative;\r\n\r\n    &[_ngcontent-%COMP%]:first-child::after {\r\n      content: '';\r\n      position: absolute;\r\n      top: 50%;\r\n      left: calc(100% + 0.55rem);\r\n      width: 0.65rem;\r\n      height: 1px;\r\n      background: var(--%NS%line-strong);\r\n    }\r\n  }\r\n\r\n  .done[_ngcontent-%COMP%] {\r\n    color: var(--%NS%brand-green);\r\n  }\r\n}\r\n\r\n.two[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 0.75rem;\r\n}\r\n\r\n.bar[_ngcontent-%COMP%] {\r\n  height: 0.25rem;\r\n  overflow: hidden;\r\n  background: var(--%NS%line);\r\n  border-radius: 999px;\r\n\r\n  span[_ngcontent-%COMP%] {\r\n    display: block;\r\n    height: 100%;\r\n    min-width: 0;\r\n    background: var(--%NS%brand-green-light);\r\n    border-radius: inherit;\r\n    transition: width 180ms ease;\r\n  }\r\n}\r\n\r\n.hint[_ngcontent-%COMP%] {\r\n  margin: -0.05rem 0 0;\r\n  min-height: 1.15rem;\r\n  font-size: 0.75rem;\r\n  line-height: 1.4;\r\n  color: var(--%NS%ink-faint);\r\n}\r\n\r\n.check[_ngcontent-%COMP%] {\r\n  label[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    align-items: flex-start;\r\n    gap: 0.65rem;\r\n    font-size: 0.825rem;\r\n    line-height: 1.5;\r\n    color: var(--%NS%ink-soft);\r\n  }\r\n\r\n  input[_ngcontent-%COMP%] {\r\n    width: 1.05rem;\r\n    height: 1.05rem;\r\n    margin: 0.15rem 0 0;\r\n    accent-color: var(--%NS%brand-green);\r\n  }\r\n\r\n  .field-error[_ngcontent-%COMP%] {\r\n    margin-top: 0.35rem;\r\n  }\r\n}\r\n\r\n@media (max-width: 480px) {\r\n  .register-door[_ngcontent-%COMP%] {\r\n    max-width: 28rem;\r\n  }\r\n\r\n  .register-door[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\r\n    gap: 0.85rem;\r\n  }\r\n\r\n  .steps[_ngcontent-%COMP%] {\r\n    gap: 1.35rem;\r\n  }\r\n\r\n  .register-door[_ngcontent-%COMP%]   .social-divider[_ngcontent-%COMP%] {\r\n    margin: 0.9rem 0 0.7rem;\r\n  }\r\n\r\n  .register-door[_ngcontent-%COMP%]   .social-buttons[_ngcontent-%COMP%] {\r\n    gap: 0.55rem;\r\n  }\r\n\r\n  .register-door[_ngcontent-%COMP%]   .foot[_ngcontent-%COMP%] {\r\n    margin-top: 0.9rem;\r\n    padding-top: 0.7rem;\r\n  }\r\n\r\n  .check[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\r\n    font-size: 0.8rem;\r\n  }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  .two[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RegisterComponent, [{
        type: Component,
        args: [{ selector: 'app-register', standalone: true, imports: [ReactiveFormsModule, RouterLink, GoogleAuthButtonComponent], template: "<div class=\"scene\" aria-hidden=\"true\">\n  <div class=\"sun\"></div>\n  <div class=\"layer layer-far\"></div>\n  <div class=\"layer layer-mid\"></div>\n  <div class=\"layer layer-front\"></div>\n  <div class=\"layer layer-lights\"></div>\n</div>\n\n<section class=\"door register-door\" aria-labelledby=\"reg-title\">\n  <div class=\"badge\">\n    <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"\n      aria-hidden=\"true\">\n      <path d=\"M3 11 12 4l9 7v9H3z\" />\n      <path d=\"M12 11v5m-2.5-2.5h5\" />\n    </svg>\n  </div>\n\n  <div class=\"steps\" aria-label=\"{{ i18n.t('steps.account') }}\">\n    <span class=\"done\">{{ i18n.t('steps.account') }}</span>\n    <span>{{ i18n.t('steps.verification') }}</span>\n  </div>\n  <h1 id=\"reg-title\">{{ i18n.t('register.title') }}</h1>\n  <p class=\"sub\">{{ i18n.t('register.subtitle') }}</p>\n\n  <form [formGroup]=\"form\" (ngSubmit)=\"submit()\" novalidate>\n    <div class=\"two\">\n      <div class=\"field\">\n        <label for=\"firstName\">{{ i18n.t('register.firstName') }}</label>\n        <input id=\"firstName\" type=\"text\" formControlName=\"firstName\" autocomplete=\"given-name\"\n          [class.invalid]=\"invalid('firstName')\" [attr.aria-invalid]=\"invalid('firstName')\" />\n        @if (invalid('firstName')) { <p class=\"field-error\">{{ i18n.t('register.firstNameRequired') }}</p> }\n      </div>\n      <div class=\"field\">\n        <label for=\"lastName\">{{ i18n.t('register.lastName') }}</label>\n        <input id=\"lastName\" type=\"text\" formControlName=\"lastName\" autocomplete=\"family-name\"\n          [class.invalid]=\"invalid('lastName')\" [attr.aria-invalid]=\"invalid('lastName')\" />\n        @if (invalid('lastName')) { <p class=\"field-error\">{{ i18n.t('register.lastNameRequired') }}</p> }\n      </div>\n    </div>\n\n    <div class=\"field\">\n      <label for=\"email\">{{ i18n.t('register.email') }}</label>\n      <input id=\"email\" type=\"email\" formControlName=\"email\" autocomplete=\"email\" placeholder=\"name@mail.com\"\n        [class.invalid]=\"invalid('email')\" [attr.aria-invalid]=\"invalid('email')\" />\n      @if (invalid('email')) { <p class=\"field-error\">{{ i18n.t('register.emailInvalid') }}</p> }\n    </div>\n\n    <div class=\"field\">\n      <label for=\"password\">{{ i18n.t('register.password') }}</label>\n      <div class=\"pw-wrap\">\n        <input id=\"password\" [type]=\"showPassword() ? 'text' : 'password'\" formControlName=\"password\"\n          autocomplete=\"new-password\" [class.invalid]=\"invalid('password')\" [attr.aria-invalid]=\"invalid('password')\" />\n        <button type=\"button\" class=\"eye\" (click)=\"showPassword.set(!showPassword())\">\n          {{ showPassword() ? i18n.t('password.hide') : i18n.t('password.show') }}\n        </button>\n      </div>\n      <div class=\"bar\"><span [style.width.%]=\"strength * 20\"></span></div>\n      <p class=\"hint\" [class.field-error]=\"invalid('password')\">\n        {{ invalid('password') ? i18n.t('register.passwordHint') : strengthLabel }}\n      </p>\n    </div>\n\n    <div class=\"check\">\n      <label>\n        <input type=\"checkbox\" formControlName=\"terms\" />\n        <span>{{ i18n.t('register.terms') }} <a class=\"link\" routerLink=\"/terms\">{{ i18n.t('register.termsLink')\n            }}</a></span>\n      </label>\n      @if (invalid('terms')) { <p class=\"field-error\">{{ i18n.t('register.termsRequired') }}</p> }\n    </div>\n\n    @if (serverError()) { <p class=\"server-error\" role=\"alert\">{{ i18n.translateServerMessage(serverError()) }}</p> }\n\n    <button class=\"btn\" type=\"submit\" [disabled]=\"loading()\">\n      {{ loading() ? i18n.t('register.sending') : i18n.t('register.continue') }}\n    </button>\n  </form>\n\n  <div class=\"social-divider\"><span>{{ i18n.t('social.or') }}</span></div>\n  <div class=\"social-buttons\" [attr.aria-label]=\"i18n.t('login.socialLabel')\">\n    <app-google-auth-button context=\"signup\" [disabled]=\"loading()\" (credential)=\"authenticateWithGoogle($event)\"\n      (loadError)=\"socialError.set($event)\" />\n    @if (socialError()) { <p class=\"field-error\" role=\"alert\">{{ i18n.translateServerMessage(socialError()) }}</p> }\n    <button class=\"provider-btn\" type=\"button\" disabled>\n      <span class=\"provider-icon facebook-icon\" aria-hidden=\"true\">f</span>\n      <span class=\"provider-label\">{{ i18n.t('social.facebook') }}</span>\n      <small>{{ i18n.t('social.comingSoon') }}</small>\n    </button>\n  </div>\n\n  <p class=\"foot\">{{ i18n.t('register.haveAccount') }} <a class=\"link\" routerLink=\"/auth/login\">{{ i18n.t('nav.login')\n      }}</a></p>\n</section>\n", styles: ["@use '../login/login.scss' as *;\r\n\r\n.register-door {\r\n  max-width: 32rem;\r\n}\r\n\r\n.steps {\r\n  display: flex;\r\n  justify-content: center;\r\n  gap: 1.75rem;\r\n  margin: -0.25rem 0 1rem;\r\n  font-size: 0.78rem;\r\n  font-weight: 600;\r\n  color: var(--ink-faint);\r\n\r\n  span {\r\n    position: relative;\r\n\r\n    &:first-child::after {\r\n      content: '';\r\n      position: absolute;\r\n      top: 50%;\r\n      left: calc(100% + 0.55rem);\r\n      width: 0.65rem;\r\n      height: 1px;\r\n      background: var(--line-strong);\r\n    }\r\n  }\r\n\r\n  .done {\r\n    color: var(--brand-green);\r\n  }\r\n}\r\n\r\n.two {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 0.75rem;\r\n}\r\n\r\n.bar {\r\n  height: 0.25rem;\r\n  overflow: hidden;\r\n  background: var(--line);\r\n  border-radius: 999px;\r\n\r\n  span {\r\n    display: block;\r\n    height: 100%;\r\n    min-width: 0;\r\n    background: var(--brand-green-light);\r\n    border-radius: inherit;\r\n    transition: width 180ms ease;\r\n  }\r\n}\r\n\r\n.hint {\r\n  margin: -0.05rem 0 0;\r\n  min-height: 1.15rem;\r\n  font-size: 0.75rem;\r\n  line-height: 1.4;\r\n  color: var(--ink-faint);\r\n}\r\n\r\n.check {\r\n  label {\r\n    display: flex;\r\n    align-items: flex-start;\r\n    gap: 0.65rem;\r\n    font-size: 0.825rem;\r\n    line-height: 1.5;\r\n    color: var(--ink-soft);\r\n  }\r\n\r\n  input {\r\n    width: 1.05rem;\r\n    height: 1.05rem;\r\n    margin: 0.15rem 0 0;\r\n    accent-color: var(--brand-green);\r\n  }\r\n\r\n  .field-error {\r\n    margin-top: 0.35rem;\r\n  }\r\n}\r\n\r\n@media (max-width: 480px) {\r\n  .register-door {\r\n    max-width: 28rem;\r\n  }\r\n\r\n  .register-door form {\r\n    gap: 0.85rem;\r\n  }\r\n\r\n  .steps {\r\n    gap: 1.35rem;\r\n  }\r\n\r\n  .register-door .social-divider {\r\n    margin: 0.9rem 0 0.7rem;\r\n  }\r\n\r\n  .register-door .social-buttons {\r\n    gap: 0.55rem;\r\n  }\r\n\r\n  .register-door .foot {\r\n    margin-top: 0.9rem;\r\n    padding-top: 0.7rem;\r\n  }\r\n\r\n  .check label {\r\n    font-size: 0.8rem;\r\n  }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  .two {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src/app/components/register/register.ts", lineNumber: 17 }); })();
