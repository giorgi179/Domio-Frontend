import { Component, DestroyRef, ViewChildren, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { finalize, interval, take } from 'rxjs';
import { AuthService } from '../../services/auth';
import { LocalizationService } from '../../services/localization';
import * as i0 from "@angular/core";
const _c0 = ["box"];
function VerifyComponent_For_18_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "input", 17, 0);
    i0.ɵɵlistener("input", function VerifyComponent_For_18_Template_input_input_0_listener($event) { const $index_r2 = i0.ɵɵrestoreView(_r1).$index; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.onInput($index_r2, $event)); })("keydown", function VerifyComponent_For_18_Template_input_keydown_0_listener($event) { const $index_r2 = i0.ɵɵrestoreView(_r1).$index; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.onKeydown($index_r2, $event)); })("paste", function VerifyComponent_For_18_Template_input_paste_0_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.onPaste($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r4 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("filled", d_r4)("ok", ctx_r2.success());
    i0.ɵɵattribute("aria-label", ctx_r2.i18n.t("verify.digit") + " " + ($index_r2 + 1));
} }
function VerifyComponent_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.i18n.t("verify.success"), " ");
} }
function VerifyComponent_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.i18n.translateServerMessage(ctx_r2.error()), " ");
} }
function VerifyComponent_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵelementStart(1, "b");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.i18n.t("verify.resendPrefix"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.countdown());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r2.i18n.t("verify.resendSuffix"), " ");
} }
function VerifyComponent_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 18);
    i0.ɵɵlistener("click", function VerifyComponent_Conditional_26_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.resend()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r2.resending());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.resending() ? ctx_r2.i18n.t("register.sending") : ctx_r2.i18n.t("verify.resend"), " ");
} }
const LEN = 6;
const COOLDOWN = 120;
export class VerifyComponent {
    auth = inject(AuthService);
    router = inject(Router);
    destroyRef = inject(DestroyRef);
    i18n = inject(LocalizationService);
    timer;
    boxes;
    email = this.auth.pendingEmail ?? '';
    digits = signal(Array(LEN).fill(''), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "digits" }] : /* istanbul ignore next */ []));
    seconds = signal(COOLDOWN, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "seconds" }] : /* istanbul ignore next */ []));
    countdown = computed(() => {
        const value = this.seconds();
        const minutes = Math.floor(value / 60).toString().padStart(2, '0');
        const seconds = (value % 60).toString().padStart(2, '0');
        return `${minutes}:${seconds}`;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "countdown" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    resending = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "resending" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    success = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "success" }] : /* istanbul ignore next */ []));
    complete = computed(() => this.digits().every(d => d !== ''), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "complete" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        // გვერდის განახლების შემდეგ მონაცემები აღარ არის — ვბრუნდებით რეგისტრაციაზე
        if (!this.email) {
            this.router.navigate(['/auth/register']);
            return;
        }
        this.startTimer();
    }
    ngAfterViewInit() {
        this.focus(0);
    }
    focus(i) {
        this.boxes?.get(i)?.nativeElement.focus();
    }
    startTimer() {
        this.timer?.unsubscribe();
        this.seconds.set(COOLDOWN);
        this.timer = interval(1000)
            .pipe(take(COOLDOWN), takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.seconds.update(s => s - 1));
    }
    setDigit(i, v) {
        this.digits.update(d => d.map((x, k) => (k === i ? v : x)));
    }
    onInput(i, ev) {
        const input = ev.target;
        const v = input.value.replace(/\D/g, '').slice(-1);
        input.value = v;
        this.setDigit(i, v);
        this.error.set('');
        if (v && i < LEN - 1)
            this.focus(i + 1);
        if (this.complete())
            this.submit();
    }
    onKeydown(i, ev) {
        if (ev.key === 'Backspace' && !this.digits()[i] && i > 0) {
            this.setDigit(i - 1, '');
            this.boxes.get(i - 1).nativeElement.value = '';
            this.focus(i - 1);
        }
        else if (ev.key === 'ArrowLeft' && i > 0) {
            this.focus(i - 1);
        }
        else if (ev.key === 'ArrowRight' && i < LEN - 1) {
            this.focus(i + 1);
        }
    }
    onPaste(ev) {
        const text = (ev.clipboardData?.getData('text') ?? '').replace(/\D/g, '').slice(0, LEN);
        if (!text)
            return;
        ev.preventDefault();
        const next = Array.from({ length: LEN }, (_, k) => text[k] ?? '');
        this.digits.set(next);
        this.boxes.forEach((b, k) => (b.nativeElement.value = next[k]));
        this.focus(Math.min(text.length, LEN - 1));
        if (this.complete())
            this.submit();
    }
    submit() {
        if (!this.complete() || this.loading())
            return;
        this.loading.set(true);
        this.error.set('');
        this.auth
            .verifyEmail(this.digits().join(''))
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: () => {
                this.success.set(true);
                setTimeout(() => this.router.navigate(['/auth/login']), 900);
            },
            error: e => this.error.set(this.i18n.apiError(e, 'errors.codeInvalid'))
        });
    }
    resend() {
        if (this.resending() || this.seconds() > 0)
            return;
        this.resending.set(true);
        this.error.set('');
        this.auth.resendCode().pipe(finalize(() => this.resending.set(false))).subscribe({
            next: () => {
                this.digits.set(Array(LEN).fill(''));
                this.boxes.forEach(b => (b.nativeElement.value = ''));
                this.startTimer();
                this.focus(0);
            },
            error: e => this.error.set(this.i18n.apiError(e, 'errors.codeSend'))
        });
    }
    static ɵfac = function VerifyComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VerifyComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VerifyComponent, selectors: [["app-verify"]], viewQuery: function VerifyComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.boxes = _t);
        } }, decls: 30, vars: 17, consts: [["box", ""], ["aria-labelledby", "ver-title", 1, "door"], [1, "badge"], ["viewBox", "0 0 24 24", "fill", "none", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "3"], ["d", "m4 7 8 6 8-6"], [1, "steps"], [1, "done"], ["id", "ver-title"], [1, "sub"], ["role", "group", 1, "otp"], ["inputmode", "numeric", "autocomplete", "one-time-code", "maxlength", "1", 3, "filled", "ok"], ["aria-live", "polite", 1, "status"], ["type", "button", 1, "btn", 3, "click", "disabled"], [1, "foot"], ["type", "button", 1, "link", "text-button", 3, "disabled"], ["routerLink", "/auth/register", 1, "link"], ["inputmode", "numeric", "autocomplete", "one-time-code", "maxlength", "1", 3, "input", "keydown", "paste"], ["type", "button", 1, "link", "text-button", 3, "click", "disabled"]], template: function VerifyComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 1)(1, "div", 2);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(2, "svg", 3);
            i0.ɵɵelement(3, "rect", 4)(4, "path", 5);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(5, "div", 6)(6, "span", 7);
            i0.ɵɵtext(7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "span", 7);
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "h1", 8);
            i0.ɵɵtext(11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "p", 9);
            i0.ɵɵtext(13);
            i0.ɵɵelementStart(14, "b");
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "div", 10);
            i0.ɵɵrepeaterCreate(17, VerifyComponent_For_18_Template, 2, 5, "input", 11, i0.ɵɵrepeaterTrackByIndex);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "p", 12);
            i0.ɵɵconditionalCreate(20, VerifyComponent_Conditional_20_Template, 1, 1)(21, VerifyComponent_Conditional_21_Template, 1, 1);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "button", 13);
            i0.ɵɵlistener("click", function VerifyComponent_Template_button_click_22_listener() { return ctx.submit(); });
            i0.ɵɵtext(23);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "p", 14);
            i0.ɵɵconditionalCreate(25, VerifyComponent_Conditional_25_Template, 4, 3)(26, VerifyComponent_Conditional_26_Template, 2, 2, "button", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "p", 14)(28, "a", 16);
            i0.ɵɵtext(29);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.i18n.t("steps.account"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("steps.verification"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("verify.title"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("", ctx.i18n.t("verify.codeSent"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.email);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("bad", ctx.error());
            i0.ɵɵattribute("aria-label", ctx.i18n.t("verify.codeLabel"));
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.digits());
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("error", ctx.error())("success", ctx.success());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.success() ? 20 : 21);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", !ctx.complete() || ctx.loading());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.loading() ? ctx.i18n.t("verify.checking") : ctx.i18n.t("verify.confirm"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.seconds() > 0 ? 25 : 26);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("verify.changeEmail"));
        } }, dependencies: [RouterLink], styles: ["//[_ngcontent-%COMP%]   OTP[_ngcontent-%COMP%]   \u10E3\u10EF\u10E0\u10D4\u10D1\u10D8[_ngcontent-%COMP%]   \u2014[_ngcontent-%COMP%]   \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0[_ngcontent-%COMP%]   \u10D7\u10D0\u10E6\u10DD\u10D5\u10D0\u10DC\u10D8[_ngcontent-%COMP%]   \u10E4\u10D0\u10DC\u10EF\u10E0\u10D4\u10D1\u10D8\r\n\r\n.otp[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 10px;\r\n  justify-content: center;\r\n  margin: 22px 0 4px;\r\n\r\n  input[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    max-width: 52px;\r\n    height: 68px;\r\n    padding: 0;\r\n    text-align: center;\r\n    font: 600 24px/1 inherit;\r\n    font-family: inherit;\r\n    color: var(--%NS%ink);\r\n    background: var(--%NS%bg2);\r\n    border: 2px solid var(--%NS%line);\r\n    border-radius: 26px 26px 10px 10px;\r\n    transition: border-color 0.15s, box-shadow 0.15s;\r\n\r\n    &[_ngcontent-%COMP%]:focus {\r\n      outline: none;\r\n      border-color: var(--%NS%g2);\r\n      box-shadow: 0 0 0 4px var(--%NS%tint);\r\n    }\r\n    &.filled[_ngcontent-%COMP%] { border-color: var(--%NS%g2); background: var(--%NS%tint); }\r\n    &.ok[_ngcontent-%COMP%] { border-color: var(--%NS%g); }\r\n  }\r\n\r\n  &.bad[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { border-color: var(--%NS%err); }\r\n}\r\n\r\n.status[_ngcontent-%COMP%] {\r\n  min-height: 20px;\r\n  margin: 8px 0 0;\r\n  text-align: center;\r\n  font-size: 13px;\r\n  &.error[_ngcontent-%COMP%] { color: var(--%NS%err); }\r\n  &.success[_ngcontent-%COMP%] { color: var(--%NS%g); font-weight: 600; }\r\n}\r\n\r\n@media (max-width: 560px) {\r\n  .otp[_ngcontent-%COMP%] { gap: 6px; input[_ngcontent-%COMP%] { height: 60px; } }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  .otp[_ngcontent-%COMP%] {\r\n    gap: 4px;\r\n\r\n    input[_ngcontent-%COMP%] {\r\n      flex: 1 1 0;\r\n      min-width: 0;\r\n      max-width: none;\r\n      height: 54px;\r\n      font-size: 20px;\r\n    }\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VerifyComponent, [{
        type: Component,
        args: [{ selector: 'app-verify', standalone: true, imports: [RouterLink], template: "<section class=\"door\" aria-labelledby=\"ver-title\">\n  <div class=\"badge\">\n    <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n      <rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\" /><path d=\"m4 7 8 6 8-6\" />\n    </svg>\n  </div>\n\n  <div class=\"steps\"><span class=\"done\">{{ i18n.t('steps.account') }}</span><span class=\"done\">{{ i18n.t('steps.verification') }}</span></div>\n  <h1 id=\"ver-title\">{{ i18n.t('verify.title') }}</h1>\n  <p class=\"sub\">{{ i18n.t('verify.codeSent') }} <b>{{ email }}</b></p>\n\n  <div class=\"otp\" [class.bad]=\"error()\" role=\"group\" [attr.aria-label]=\"i18n.t('verify.codeLabel')\">\n    @for (d of digits(); track $index) {\n      <input #box inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"1\"\n             [class.filled]=\"d\" [class.ok]=\"success()\"\n             [attr.aria-label]=\"i18n.t('verify.digit') + ' ' + ($index + 1)\"\n             (input)=\"onInput($index, $event)\"\n             (keydown)=\"onKeydown($index, $event)\"\n             (paste)=\"onPaste($event)\" />\n    }\n  </div>\n\n  <p class=\"status\" [class.error]=\"error()\" [class.success]=\"success()\" aria-live=\"polite\">\n    @if (success()) { {{ i18n.t('verify.success') }} } @else { {{ i18n.translateServerMessage(error()) }} }\n  </p>\n\n  <button class=\"btn\" type=\"button\" [disabled]=\"!complete() || loading()\" (click)=\"submit()\">\n    {{ loading() ? i18n.t('verify.checking') : i18n.t('verify.confirm') }}\n  </button>\n\n  <p class=\"foot\">\n    @if (seconds() > 0) {\n      {{ i18n.t('verify.resendPrefix') }} <b>{{ countdown() }}</b>{{ i18n.t('verify.resendSuffix') }}\n    } @else {\n      <button class=\"link text-button\" type=\"button\" [disabled]=\"resending()\" (click)=\"resend()\">\n        {{ resending() ? i18n.t('register.sending') : i18n.t('verify.resend') }}\n      </button>\n    }\n  </p>\n  <p class=\"foot\"><a class=\"link\" routerLink=\"/auth/register\">{{ i18n.t('verify.changeEmail') }}</a></p>\n</section>", styles: ["// OTP \u10E3\u10EF\u10E0\u10D4\u10D1\u10D8 \u2014 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0 \u10D7\u10D0\u10E6\u10DD\u10D5\u10D0\u10DC\u10D8 \u10E4\u10D0\u10DC\u10EF\u10E0\u10D4\u10D1\u10D8\r\n\r\n.otp {\r\n  display: flex;\r\n  gap: 10px;\r\n  justify-content: center;\r\n  margin: 22px 0 4px;\r\n\r\n  input {\r\n    width: 100%;\r\n    max-width: 52px;\r\n    height: 68px;\r\n    padding: 0;\r\n    text-align: center;\r\n    font: 600 24px/1 inherit;\r\n    font-family: inherit;\r\n    color: var(--ink);\r\n    background: var(--bg2);\r\n    border: 2px solid var(--line);\r\n    border-radius: 26px 26px 10px 10px;\r\n    transition: border-color 0.15s, box-shadow 0.15s;\r\n\r\n    &:focus {\r\n      outline: none;\r\n      border-color: var(--g2);\r\n      box-shadow: 0 0 0 4px var(--tint);\r\n    }\r\n    &.filled { border-color: var(--g2); background: var(--tint); }\r\n    &.ok { border-color: var(--g); }\r\n  }\r\n\r\n  &.bad input { border-color: var(--err); }\r\n}\r\n\r\n.status {\r\n  min-height: 20px;\r\n  margin: 8px 0 0;\r\n  text-align: center;\r\n  font-size: 13px;\r\n  &.error { color: var(--err); }\r\n  &.success { color: var(--g); font-weight: 600; }\r\n}\r\n\r\n@media (max-width: 560px) {\r\n  .otp { gap: 6px; input { height: 60px; } }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  .otp {\r\n    gap: 4px;\r\n\r\n    input {\r\n      flex: 1 1 0;\r\n      min-width: 0;\r\n      max-width: none;\r\n      height: 54px;\r\n      font-size: 20px;\r\n    }\r\n  }\r\n}"] }]
    }], null, { boxes: [{
            type: ViewChildren,
            args: ['box']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VerifyComponent, { className: "VerifyComponent", filePath: "src/app/components/verify/verify.ts", lineNumber: 18 }); })();
