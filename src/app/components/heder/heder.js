import { Component, computed, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LocalizationService } from '../../services/localization';
import { AuthService } from '../../services/auth';
import { LoginComponent } from '../login/login';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.value;
function Heder_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 30);
    i0.ɵɵlistener("click", function Heder_Conditional_26_Template_a_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeMenu()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", ctx_r1.panelPath());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.i18n.t("nav.panel"), " ");
} }
function Heder_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 31);
    i0.ɵɵlistener("click", function Heder_Conditional_27_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openLoginModal()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-expanded", ctx_r1.loginModalOpen());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.i18n.t("nav.login"), " ");
} }
function Heder_For_40_Case_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 34);
    i0.ɵɵelement(1, "rect", 37)(2, "path", 38)(3, "path", 39);
    i0.ɵɵelementEnd();
} }
function Heder_For_40_Case_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 34);
    i0.ɵɵelement(1, "rect", 40)(2, "path", 41)(3, "path", 42)(4, "path", 43)(5, "path", 44);
    i0.ɵɵelementEnd();
} }
function Heder_For_40_Case_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 34);
    i0.ɵɵelement(1, "rect", 37)(2, "path", 45)(3, "path", 46);
    i0.ɵɵelementEnd();
} }
function Heder_For_40_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 36);
    i0.ɵɵelement(1, "path", 47);
    i0.ɵɵelementEnd();
} }
function Heder_For_40_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 32);
    i0.ɵɵlistener("click", function Heder_For_40_Template_button_click_0_listener() { const option_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.selectLanguage(option_r5.value)); });
    i0.ɵɵelementStart(1, "span", 33);
    i0.ɵɵconditionalCreate(2, Heder_For_40_Case_2_Template, 4, 0, "svg", 34)(3, Heder_For_40_Case_3_Template, 6, 0, "svg", 34)(4, Heder_For_40_Case_4_Template, 4, 0, "svg", 34);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span", 35);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, Heder_For_40_Conditional_7_Template, 2, 0, "svg", 36);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_12_0;
    const option_r5 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵattribute("data-language", option_r5.value)("aria-pressed", ctx_r1.i18n.language() === option_r5.value);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional((tmp_12_0 = option_r5.value) === "ka" ? 2 : tmp_12_0 === "en" ? 3 : tmp_12_0 === "ru" ? 4 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t(option_r5.label));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.i18n.language() === option_r5.value ? 7 : -1);
} }
function Heder_Conditional_41_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 48);
    i0.ɵɵlistener("click", function Heder_Conditional_41_Template_div_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeLoginModal()); });
    i0.ɵɵelementStart(1, "section", 49);
    i0.ɵɵlistener("click", function Heder_Conditional_41_Template_section_click_1_listener($event) { return $event.stopPropagation(); });
    i0.ɵɵelementStart(2, "button", 50);
    i0.ɵɵlistener("click", function Heder_Conditional_41_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeLoginModal()); });
    i0.ɵɵelementStart(3, "span", 51);
    i0.ɵɵtext(4, "\u00D7");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "app-login", 52);
    i0.ɵɵlistener("close", function Heder_Conditional_41_Template_app_login_close_5_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeLoginModal()); });
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r1.i18n.t("login.title"));
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r1.i18n.t("dialog.close"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("modal", true);
} }
export class Heder {
    i18n = inject(LocalizationService);
    auth = inject(AuthService);
    host = inject((ElementRef));
    panelPath = computed(() => this.auth.panelPathForRole(this.auth.currentRole()) ?? '/auth/account', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "panelPath" }] : /* istanbul ignore next */ []));
    menuOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "menuOpen" }] : /* istanbul ignore next */ []));
    languageMenuOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "languageMenuOpen" }] : /* istanbul ignore next */ []));
    loginModalOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loginModalOpen" }] : /* istanbul ignore next */ []));
    languageOptions = [
        { value: 'ka', label: 'language.georgian' },
        { value: 'en', label: 'language.english' },
        { value: 'ru', label: 'language.russian' }
    ];
    ngOnInit() {
        if (!this.auth.hasValidSession() || this.auth.currentRole())
            return;
        this.auth.getCurrentUser().subscribe({
            error: () => console.warn('Could not resolve the signed-in user role for panel navigation.')
        });
    }
    toggleMenu() {
        const open = !this.menuOpen();
        if (open)
            this.closeLanguageMenu();
        this.menuOpen.set(open);
    }
    closeMenu() {
        this.menuOpen.set(false);
    }
    openLoginModal() {
        this.closeMenu();
        this.closeLanguageMenu();
        this.loginModalOpen.set(true);
    }
    closeLoginModal() {
        this.loginModalOpen.set(false);
    }
    toggleLanguageMenu() {
        const open = !this.languageMenuOpen();
        if (open)
            this.closeMenu();
        this.languageMenuOpen.set(open);
    }
    closeLanguageMenu() {
        this.languageMenuOpen.set(false);
    }
    selectLanguage(language) {
        this.i18n.setLanguage(language);
        this.closeLanguageMenu();
    }
    get selectedLanguageName() {
        const labels = {
            ka: 'language.georgian',
            en: 'language.english',
            ru: 'language.russian'
        };
        return this.i18n.t(labels[this.i18n.language()]);
    }
    closePopupsOnOutsideClick(event) {
        const target = event.target;
        if (!(target instanceof Node))
            return;
        const insideHeader = this.host.nativeElement.contains(target);
        const insideLoginModal = this.containsTarget(target, '.login-overlay');
        if (!insideHeader && !insideLoginModal) {
            this.closeMenu();
            this.closeLanguageMenu();
            this.closeLoginModal();
            return;
        }
        if (insideLoginModal && !this.containsTarget(target, '.login-dialog')) {
            this.closeLoginModal();
        }
        if (!insideHeader)
            return;
        if (!this.containsTarget(target, '.menu-toggle, .primary-nav'))
            this.closeMenu();
        if (!this.containsTarget(target, '.language-picker'))
            this.closeLanguageMenu();
    }
    closePopupsOnEscape() {
        this.closeMenu();
        this.closeLanguageMenu();
        this.closeLoginModal();
    }
    containsTarget(target, selector) {
        return this.host.nativeElement.querySelector(selector)?.contains(target) ?? false;
    }
    static ɵfac = function Heder_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Heder)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Heder, selectors: [["app-heder"]], hostBindings: function Heder_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("click", function Heder_click_HostBindingHandler($event) { return ctx.closePopupsOnOutsideClick($event); }, i0.ɵɵresolveDocument)("keydown.escape", function Heder_keydown_escape_HostBindingHandler() { return ctx.closePopupsOnEscape(); }, i0.ɵɵresolveDocument);
        } }, decls: 42, vars: 16, consts: [[1, "site-header"], [1, "header-inner"], ["routerLink", "/auth/home", 1, "brand"], ["src", "/images/domio-mark.png", "alt", "", "width", "355", "height", "285", 1, "brand-logo"], [1, "brand-copy"], [1, "brand-name"], [1, "brand-tagline"], ["type", "button", "aria-controls", "primary-navigation", 1, "menu-toggle", 3, "click"], ["viewBox", "0 0 32 32", "fill", "none", "aria-hidden", "true", "focusable", "false"], ["d", "M8 11h16", 1, "menu-line", "line-top"], ["d", "M8 16h16", 1, "menu-line", "line-middle"], ["d", "M8 21h16", 1, "menu-line", "line-bottom"], ["id", "primary-navigation", 1, "primary-nav"], ["routerLink", "/auth/home", "routerLinkActive", "is-active", "ariaCurrentWhenActive", "page", 3, "click"], ["routerLink", "/products", "routerLinkActive", "is-active", "ariaCurrentWhenActive", "page", 3, "click"], ["routerLink", "/contact", "routerLinkActive", "is-active", "ariaCurrentWhenActive", "page", 3, "click"], [1, "nav-login", 3, "routerLink"], ["type", "button", "aria-haspopup", "dialog", 1, "nav-login"], [1, "header-actions"], [1, "language-picker"], ["type", "button", "aria-controls", "language-options", 1, "language-trigger", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "aria-hidden", "true", "focusable", "false", 1, "language-globe"], ["cx", "12", "cy", "12", "r", "9"], ["d", "M3.5 9h17M3.5 15h17M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z"], [1, "language-current"], ["viewBox", "0 0 16 16", "fill", "none", "aria-hidden", "true", "focusable", "false", 1, "language-chevron"], ["d", "m4 6 4 4 4-4"], ["id", "language-options", "role", "group", 1, "language-menu", 3, "hidden"], ["type", "button", 1, "language-option"], [1, "login-overlay"], [1, "nav-login", 3, "click", "routerLink"], ["type", "button", "aria-haspopup", "dialog", 1, "nav-login", 3, "click"], ["type", "button", 1, "language-option", 3, "click"], ["aria-hidden", "true", 1, "language-flag"], ["viewBox", "0 0 30 20", "focusable", "false"], [1, "language-name"], ["viewBox", "0 0 20 20", "fill", "none", "aria-hidden", "true", "focusable", "false", 1, "language-check"], ["width", "30", "height", "20", "fill", "#fff"], ["d", "M0 8.5h30v3H0zM13.5 0h3v20h-3z", "fill", "#e31e24"], ["d", "M6 2h2v2h2v2H8v2H6V6H4V4h2zM22 2h2v2h2v2h-2v2h-2V6h-2V4h2zM6 12h2v2h2v2H8v2H6v-2H4v-2h2zM22 12h2v2h2v2h-2v2h-2v-2h-2v-2h2z", "fill", "#e31e24"], ["width", "30", "height", "20", "fill", "#012169"], ["d", "M0 0 30 20M30 0 0 20", "stroke", "#fff", "stroke-width", "5"], ["d", "M0 0 30 20M30 0 0 20", "stroke", "#c8102e", "stroke-width", "2"], ["d", "M15 0v20M0 10h30", "stroke", "#fff", "stroke-width", "7"], ["d", "M15 0v20M0 10h30", "stroke", "#c8102e", "stroke-width", "3.5"], ["d", "M0 6.67h30v6.66H0z", "fill", "#0039a6"], ["d", "M0 13.33h30V20H0z", "fill", "#d52b1e"], ["d", "m4.5 10 3.6 3.6 7.4-7.4"], [1, "login-overlay", 3, "click"], ["role", "dialog", "aria-modal", "true", 1, "login-dialog", 3, "click"], ["type", "button", 1, "login-close", 3, "click"], ["aria-hidden", "true"], [3, "close", "modal"]], template: function Heder_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "header", 0)(1, "div", 1)(2, "a", 2);
            i0.ɵɵelement(3, "img", 3);
            i0.ɵɵelementStart(4, "span", 4)(5, "span", 5);
            i0.ɵɵtext(6, "Domio");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "span", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(9, "button", 7);
            i0.ɵɵlistener("click", function Heder_Template_button_click_9_listener() { return ctx.toggleMenu(); });
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(10, "svg", 8);
            i0.ɵɵelement(11, "path", 9)(12, "path", 10)(13, "path", 11);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(14, "nav", 12)(15, "ul")(16, "li")(17, "a", 13);
            i0.ɵɵlistener("click", function Heder_Template_a_click_17_listener() { return ctx.closeMenu(); });
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li")(20, "a", 14);
            i0.ɵɵlistener("click", function Heder_Template_a_click_20_listener() { return ctx.closeMenu(); });
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "li")(23, "a", 15);
            i0.ɵɵlistener("click", function Heder_Template_a_click_23_listener() { return ctx.closeMenu(); });
            i0.ɵɵtext(24);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(25, "li");
            i0.ɵɵconditionalCreate(26, Heder_Conditional_26_Template, 2, 2, "a", 16)(27, Heder_Conditional_27_Template, 2, 2, "button", 17);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(28, "div", 18)(29, "div", 19)(30, "button", 20);
            i0.ɵɵlistener("click", function Heder_Template_button_click_30_listener() { return ctx.toggleLanguageMenu(); });
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(31, "svg", 21);
            i0.ɵɵelement(32, "circle", 22)(33, "path", 23);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(34, "span", 24);
            i0.ɵɵtext(35);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(36, "svg", 25);
            i0.ɵɵelement(37, "path", 26);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(38, "div", 27);
            i0.ɵɵrepeaterCreate(39, Heder_For_40_Template, 8, 5, "button", 28, _forTrack0);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵconditionalCreate(41, Heder_Conditional_41_Template, 6, 3, "div", 29);
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(ctx.i18n.t("brand.tagline"));
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-label", ctx.i18n.t(ctx.menuOpen() ? "nav.menuClose" : "nav.menuOpen"))("aria-expanded", ctx.menuOpen());
            i0.ɵɵadvance(5);
            i0.ɵɵclassProp("is-open", ctx.menuOpen());
            i0.ɵɵattribute("aria-label", ctx.i18n.t("nav.aria"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1(" ", ctx.i18n.t("nav.home"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.i18n.t("nav.listings"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.i18n.t("nav.contact"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.auth.isAuthenticated() ? 26 : 27);
            i0.ɵɵadvance(4);
            i0.ɵɵattribute("aria-label", ctx.i18n.t("language.label") + ": " + ctx.selectedLanguageName)("aria-expanded", ctx.languageMenuOpen());
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.selectedLanguageName);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("hidden", !ctx.languageMenuOpen());
            i0.ɵɵattribute("aria-label", ctx.i18n.t("language.label"));
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.languageOptions);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.loginModalOpen() ? 41 : -1);
        } }, dependencies: [RouterLink, RouterLinkActive, LoginComponent], styles: ["[_nghost-%COMP%] {\r\n  position: relative;\r\n  z-index: 10;\r\n  display: block;\r\n  --%NS%header-ink: #12262c;\r\n  --%NS%header-muted: #4b6168;\r\n  --%NS%header-green: #3c8b49;\r\n  --%NS%header-green-dark: #276d3b;\r\n  --%NS%header-green-soft: #eaf5e9;\r\n  --%NS%header-leaf: #a9d87c;\r\n  --%NS%header-line: #d7e8d7;\r\n}\r\n\r\n.site-header[_ngcontent-%COMP%] {\r\n  position: sticky;\r\n  top: 0;\r\n  background: rgb(255 255 255 / 94%);\r\n  border-bottom: 1px solid var(--%NS%header-line);\r\n  box-shadow: 0 8px 26px rgb(35 85 48 / 9%);\r\n  color: var(--%NS%header-ink);\r\n  backdrop-filter: blur(16px);\r\n  -webkit-backdrop-filter: blur(16px);\r\n}\r\n\r\n.header-inner[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  display: grid;\r\n  grid-template-columns: auto 1fr auto;\r\n  align-items: center;\r\n  gap: clamp(0.75rem, 2vw, 2rem);\r\n  width: min(100% - 2rem, 76rem);\r\n  min-height: 4.5rem;\r\n  margin-inline: auto;\r\n}\r\n\r\n.brand[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 0.55rem;\r\n  width: auto;\r\n  max-width: 100%;\r\n  height: 4rem;\r\n  min-width: 0;\r\n  text-decoration: none;\r\n\r\n  .brand-logo[_ngcontent-%COMP%] {\r\n    display: block;\r\n    flex: 0 0 3rem;\r\n    width: 3rem;\r\n    height: 3rem;\r\n    object-fit: contain;\r\n    object-position: center;\r\n  }\r\n\r\n  .brand-copy[_ngcontent-%COMP%] {\r\n    display: grid;\r\n    min-width: 0;\r\n    gap: 0.13rem;\r\n    color: #075236;\r\n  }\r\n\r\n  .brand-name[_ngcontent-%COMP%] {\r\n    font-family: 'Noto Sans Georgian', Arial, sans-serif;\r\n    font-size: 1.65rem;\r\n    font-weight: 700;\r\n    line-height: 1;\r\n    letter-spacing: -0.055em;\r\n  }\r\n\r\n  .brand-tagline[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.3rem;\r\n    color: #496c58;\r\n    font-size: 0.53rem;\r\n    font-weight: 500;\r\n    line-height: 1;\r\n    letter-spacing: 0.14em;\r\n    white-space: nowrap;\r\n\r\n    &[_ngcontent-%COMP%]::before, \r\n   &[_ngcontent-%COMP%]::after {\r\n      content: '';\r\n      flex: 1 1 0;\r\n      min-width: 0.35rem;\r\n      height: 1px;\r\n      background: #6b9b77;\r\n    }\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:focus-visible {\r\n    outline-color: var(--%NS%header-green);\r\n  }\r\n}\r\n\r\n.primary-nav[_ngcontent-%COMP%] {\r\n  justify-self: center;\r\n\r\n  ul[_ngcontent-%COMP%] {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: clamp(0.35rem, 1.5vw, 1.25rem);\r\n    margin: 0;\r\n    padding: 0;\r\n    list-style: none;\r\n  }\r\n\r\n  a[_ngcontent-%COMP%], \r\n   .nav-login[_ngcontent-%COMP%] {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    min-height: 2.75rem;\r\n    padding: 0.5rem 0.75rem;\r\n    color: var(--%NS%header-muted);\r\n    background: transparent;\r\n    border: 0;\r\n    border-radius: 0.65rem;\r\n    font: inherit;\r\n    font-size: 0.9rem;\r\n    font-weight: 600;\r\n    text-decoration: none;\r\n    cursor: pointer;\r\n    transition: color 150ms ease, background-color 150ms ease;\r\n\r\n    &[_ngcontent-%COMP%]:hover, \r\n   &.is-active[_ngcontent-%COMP%] {\r\n      color: var(--%NS%header-green-dark);\r\n      background: var(--%NS%header-green-soft);\r\n    }\r\n\r\n    &.is-active[_ngcontent-%COMP%] {\r\n      box-shadow: inset 0 -2px var(--%NS%header-leaf);\r\n    }\r\n\r\n    &[_ngcontent-%COMP%]:focus-visible {\r\n      outline: 2px solid var(--%NS%header-green);\r\n      outline-offset: 2px;\r\n    }\r\n  }\r\n}\r\n\r\n.login-overlay[_ngcontent-%COMP%] {\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 100;\r\n  display: grid;\r\n  place-items: center;\r\n  box-sizing: border-box;\r\n  padding: 1rem;\r\n  overflow-y: auto;\r\n  background: rgb(18 38 44 / 58%);\r\n  backdrop-filter: blur(4px);\r\n  -webkit-backdrop-filter: blur(4px);\r\n}\r\n\r\n.login-dialog[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  width: min(28rem, 100%);\r\n  max-height: calc(100vh - 2rem);\r\n  max-height: calc(100dvh - 2rem);\r\n  overflow: auto;\r\n  border-radius: 1.25rem;\r\n  box-shadow: 0 24px 70px rgb(18 38 44 / 30%);\r\n  animation: _ngcontent-%COMP%_menu-enter 180ms ease both;\r\n\r\n  app-login[_ngcontent-%COMP%] {\r\n    display: block;\r\n  }\r\n}\r\n\r\n.login-close[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  top: 0.55rem;\r\n  right: 0.55rem;\r\n  z-index: 2;\r\n  display: grid;\r\n  place-items: center;\r\n  width: 2.25rem;\r\n  height: 2.25rem;\r\n  padding: 0;\r\n  color: var(--%NS%header-green-dark);\r\n  background: #fff;\r\n  border: 1px solid var(--%NS%header-line);\r\n  border-radius: 50%;\r\n  font: inherit;\r\n  font-size: 1.5rem;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n\r\n  &[_ngcontent-%COMP%]:hover {\r\n    color: #fff;\r\n    background: var(--%NS%header-green);\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:focus-visible {\r\n    outline: 2px solid var(--%NS%header-green);\r\n    outline-offset: 2px;\r\n  }\r\n}\r\n\r\n.header-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-self: end;\r\n  gap: 0.8rem;\r\n}\r\n\r\n.language-picker[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-self: end;\r\n}\r\n\r\n.language-trigger[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.55rem;\r\n  min-height: 2.65rem;\r\n  padding: 0.45rem 0.75rem;\r\n  color: var(--%NS%header-green);\r\n  background: #fff;\r\n  border: 1px solid var(--%NS%header-line);\r\n  border-radius: 0.75rem;\r\n  box-shadow: 0 2px 6px rgb(35 85 48 / 5%);\r\n  font: inherit;\r\n  cursor: pointer;\r\n  transition: border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease;\r\n\r\n  .language-globe[_ngcontent-%COMP%] {\r\n    width: 1.1rem;\r\n    height: 1.1rem;\r\n    flex: 0 0 auto;\r\n    stroke: currentColor;\r\n    stroke-width: 1.6;\r\n  }\r\n\r\n  .language-current[_ngcontent-%COMP%] {\r\n    max-width: 8rem;\r\n    overflow: hidden;\r\n    color: var(--%NS%header-ink);\r\n    font-size: 0.82rem;\r\n    font-weight: 600;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n  }\r\n\r\n  .language-chevron[_ngcontent-%COMP%] {\r\n    width: 0.9rem;\r\n    height: 0.9rem;\r\n    flex: 0 0 auto;\r\n    stroke: currentColor;\r\n    stroke-width: 1.6;\r\n    stroke-linecap: round;\r\n    stroke-linejoin: round;\r\n    transition: transform 160ms ease;\r\n  }\r\n\r\n  &[aria-expanded='true'][_ngcontent-%COMP%]   .language-chevron[_ngcontent-%COMP%] {\r\n    transform: rotate(180deg);\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:hover, \r\n   &[_ngcontent-%COMP%]:focus-within {\r\n    background: #fbfdfd;\r\n    border-color: #a6cba8;\r\n    box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:focus-visible {\r\n    outline-color: var(--%NS%header-green);\r\n  }\r\n}\r\n\r\n.language-menu[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  top: calc(100% + 0.55rem);\r\n  right: 0;\r\n  z-index: 40;\r\n  display: grid;\r\n  gap: 0.25rem;\r\n  width: min(15rem, calc(100vw - 1rem));\r\n  padding: 0.55rem;\r\n  background: linear-gradient(180deg, #fff 0%, #fbfdfb 100%);\r\n  border: 1px solid var(--%NS%header-line);\r\n  border-top: 3px solid var(--%NS%header-green);\r\n  border-radius: 0.85rem 0.85rem 1rem 1rem;\r\n  box-shadow: 0 18px 38px rgb(35 85 48 / 20%), inset 0 1px #fff;\r\n  animation: _ngcontent-%COMP%_menu-enter 160ms ease both;\r\n}\r\n\r\n.language-menu[hidden][_ngcontent-%COMP%] {\r\n  display: none;\r\n}\r\n\r\n.language-option[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 2.1rem minmax(0, 1fr) 1rem;\r\n  align-items: center;\r\n  gap: 0.65rem;\r\n  width: 100%;\r\n  min-height: 3rem;\r\n  padding: 0.4rem 0.55rem;\r\n  color: var(--%NS%header-muted);\r\n  background: transparent;\r\n  border: 0;\r\n  border-radius: 0.6rem;\r\n  font: inherit;\r\n  font-size: 0.86rem;\r\n  text-align: left;\r\n  transition: color 140ms ease, background-color 140ms ease;\r\n\r\n  &[_ngcontent-%COMP%]:hover, \r\n   &[_ngcontent-%COMP%]:focus-visible, \r\n   &[aria-pressed='true'][_ngcontent-%COMP%] {\r\n    color: var(--%NS%header-green-dark);\r\n    background: var(--%NS%header-green-soft);\r\n  }\r\n\r\n  &[aria-pressed='true'][_ngcontent-%COMP%] {\r\n    font-weight: 600;\r\n  }\r\n}\r\n\r\n.language-flag[_ngcontent-%COMP%] {\r\n  display: block;\r\n  width: 2.1rem;\r\n  height: 1.4rem;\r\n  overflow: hidden;\r\n  border: 1px solid rgb(18 38 44 / 12%);\r\n  border-radius: 0.25rem;\r\n  box-shadow: 0 1px 3px rgb(18 38 44 / 12%);\r\n\r\n  svg[_ngcontent-%COMP%] {\r\n    display: block;\r\n    width: 100%;\r\n    height: 100%;\r\n  }\r\n}\r\n\r\n.language-check[_ngcontent-%COMP%] {\r\n  width: 1rem;\r\n  height: 1rem;\r\n  stroke: var(--%NS%header-green);\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n  stroke-width: 2;\r\n}\r\n\r\n.menu-toggle[_ngcontent-%COMP%] {\r\n  display: none;\r\n  place-items: center;\r\n  width: 2.9rem;\r\n  height: 2.9rem;\r\n  padding: 0.4rem;\r\n  color: #fff;\r\n  background: linear-gradient(145deg, var(--%NS%header-green), var(--%NS%header-green-dark));\r\n  border: 1px solid rgb(255 255 255 / 20%);\r\n  border-top: 2px solid var(--%NS%header-leaf);\r\n  border-radius: 0.8rem 0.8rem 0.65rem 0.65rem;\r\n  box-shadow: 0 5px 12px rgb(35 85 48 / 22%), inset 0 0 0 1px rgb(255 255 255 / 8%);\r\n  transition: transform 150ms ease, box-shadow 150ms ease, background-color 150ms ease;\r\n\r\n  svg[_ngcontent-%COMP%] {\r\n    width: 2rem;\r\n    height: 2rem;\r\n    overflow: visible;\r\n  }\r\n\r\n  .menu-line[_ngcontent-%COMP%] {\r\n    stroke: currentColor;\r\n    stroke-linecap: round;\r\n    stroke-linejoin: round;\r\n    stroke-width: 1.8;\r\n  }\r\n\r\n  .menu-line[_ngcontent-%COMP%] {\r\n    transform-box: fill-box;\r\n    transform-origin: center;\r\n    transition: transform 180ms cubic-bezier(0.2, 0.7, 0.2, 1), opacity 120ms ease;\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:hover {\r\n    transform: translateY(-1px);\r\n    box-shadow: 0 7px 16px rgb(35 85 48 / 26%), inset 0 0 0 1px rgb(255 255 255 / 8%);\r\n  }\r\n\r\n  &[aria-expanded='true'][_ngcontent-%COMP%] {\r\n    background: linear-gradient(145deg, #4a9d55, var(--%NS%header-green-dark));\r\n\r\n    .line-top[_ngcontent-%COMP%] {\r\n      transform: translateY(5px) rotate(45deg);\r\n    }\r\n\r\n    .line-middle[_ngcontent-%COMP%] {\r\n      opacity: 0;\r\n    }\r\n\r\n    .line-bottom[_ngcontent-%COMP%] {\r\n      transform: translateY(-5px) rotate(-45deg);\r\n    }\r\n  }\r\n\r\n  &[_ngcontent-%COMP%]:focus-visible {\r\n    outline-color: #a9d87c;\r\n    outline-offset: 3px;\r\n  }\r\n}\r\n\r\n@media (max-width: 708px) {\r\n  .site-header[_ngcontent-%COMP%] {\r\n    backdrop-filter: none;\r\n    -webkit-backdrop-filter: none;\r\n  }\r\n\r\n  .header-inner[_ngcontent-%COMP%] {\r\n    grid-template-columns: minmax(0, 1fr) auto auto;\r\n    gap: 0.65rem;\r\n    width: min(100% - 1.25rem, 76rem);\r\n    min-height: 4.5rem;\r\n  }\r\n\r\n  .brand[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    min-width: 0;\r\n    height: 3.25rem;\r\n\r\n    .brand-logo[_ngcontent-%COMP%] {\r\n      flex-basis: 2.65rem;\r\n      width: 2.65rem;\r\n      height: 2.65rem;\r\n    }\r\n\r\n    .brand-name[_ngcontent-%COMP%] {\r\n      font-size: 1.42rem;\r\n    }\r\n\r\n    .brand-tagline[_ngcontent-%COMP%] {\r\n      font-size: 0.47rem;\r\n      letter-spacing: 0.11em;\r\n    }\r\n  }\r\n\r\n  .menu-toggle[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    z-index: 30;\r\n    grid-column: 3;\r\n    grid-row: 1;\r\n    display: grid;\r\n  }\r\n\r\n  .primary-nav[_ngcontent-%COMP%] {\r\n    position: fixed;\r\n    top: 0;\r\n    left: 0;\r\n    right: auto;\r\n    bottom: auto;\r\n    z-index: 20;\r\n    display: none;\r\n    place-items: center;\r\n    box-sizing: border-box;\r\n    width: 100vw;\r\n    height: 100vh;\r\n    height: 100dvh;\r\n    min-height: 100vh;\r\n    min-height: 100dvh;\r\n    padding: 7rem 1.25rem 2rem;\r\n    overflow-y: auto;\r\n    overscroll-behavior: contain;\r\n    background:\r\n      radial-gradient(ellipse at 85% 12%, rgb(169 216 124 / 19%), transparent 34%),\r\n      linear-gradient(145deg, #f3f9f1 0%, #fff 54%, #eaf5e9 100%);\r\n    visibility: hidden;\r\n    opacity: 0;\r\n\r\n    ul[_ngcontent-%COMP%] {\r\n      display: grid;\r\n      width: min(100%, 34rem);\r\n      gap: 0.7rem;\r\n      margin: auto;\r\n      padding: 0;\r\n    }\r\n\r\n    li[_ngcontent-%COMP%] {\r\n      min-width: 0;\r\n    }\r\n\r\n    a[_ngcontent-%COMP%] {\r\n      position: relative;\r\n      display: flex;\r\n      width: 100%;\r\n      min-height: 4rem;\r\n      padding: 0.8rem 1rem;\r\n      color: var(--%NS%header-ink);\r\n      background: rgb(255 255 255 / 84%);\r\n      border: 1px solid rgb(215 232 215 / 85%);\r\n      border-radius: 0.9rem;\r\n      box-shadow: 0 5px 16px rgb(35 85 48 / 5%);\r\n      font-size: 1rem;\r\n      transition: color 150ms ease, background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;\r\n\r\n      &[_ngcontent-%COMP%]:hover {\r\n        color: var(--%NS%header-green-dark);\r\n        background: #fff;\r\n        border-color: #b6d5b6;\r\n        box-shadow: 0 8px 20px rgb(35 85 48 / 9%);\r\n      }\r\n    }\r\n\r\n    .nav-login[_ngcontent-%COMP%] {\r\n      width: 100%;\r\n      min-height: 4rem;\r\n      padding: 0.8rem 1rem;\r\n      color: var(--%NS%header-ink);\r\n      background: rgb(255 255 255 / 84%);\r\n      border: 1px solid rgb(215 232 215 / 85%);\r\n      border-radius: 0.9rem;\r\n      box-shadow: 0 5px 16px rgb(35 85 48 / 5%);\r\n      font-size: 1rem;\r\n      text-align: left;\r\n\r\n      &[_ngcontent-%COMP%]:hover, \r\n   &[aria-expanded='true'][_ngcontent-%COMP%] {\r\n        color: var(--%NS%header-green-dark);\r\n        background: #e7f3e5;\r\n        border-color: #c4dfbe;\r\n      }\r\n    }\r\n\r\n    a.is-active[_ngcontent-%COMP%] {\r\n      color: var(--%NS%header-green-dark);\r\n      background: #e7f3e5;\r\n      border-color: #c4dfbe;\r\n      box-shadow: inset 4px 0 var(--%NS%header-leaf), 0 5px 16px rgb(35 85 48 / 6%);\r\n\r\n      &.is-active[_ngcontent-%COMP%] {\r\n        color: var(--%NS%header-green-dark);\r\n        background: #e7f3e5;\r\n        border-color: #c4dfbe;\r\n        box-shadow: inset 4px 0 var(--%NS%header-leaf), 0 5px 16px rgb(35 85 48 / 6%);\r\n      }\r\n    }\r\n\r\n    &.is-open[_ngcontent-%COMP%] {\r\n      display: grid;\r\n      visibility: visible;\r\n      opacity: 1;\r\n      animation: _ngcontent-%COMP%_fullscreen-menu-enter 190ms ease both;\r\n    }\r\n  }\r\n\r\n  .header-actions[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    grid-column: 2;\r\n    grid-row: 1;\r\n    gap: 0.55rem;\r\n  }\r\n\r\n  .language-trigger[_ngcontent-%COMP%] {\r\n    min-height: 2.9rem;\r\n    gap: 0.4rem;\r\n    padding-inline: 0.6rem;\r\n    border-radius: 0.75rem;\r\n  }\r\n\r\n  .language-trigger[_ngcontent-%COMP%]   .language-current[_ngcontent-%COMP%] {\r\n    max-width: 6.2rem;\r\n    font-size: 0.78rem;\r\n  }\r\n}\r\n\r\n@keyframes _ngcontent-%COMP%_fullscreen-menu-enter {\r\n  from {\r\n    opacity: 0;\r\n    transform: translateY(0.5rem);\r\n  }\r\n  to {\r\n    opacity: 1;\r\n    transform: translateY(0);\r\n  }\r\n}\r\n\r\n@keyframes _ngcontent-%COMP%_menu-enter {\r\n  from {\r\n    opacity: 0;\r\n    transform: translateY(-0.45rem);\r\n  }\r\n  to {\r\n    opacity: 1;\r\n    transform: translateY(0);\r\n  }\r\n}\r\n\r\n@media (max-width: 480px) {\r\n  .brand-tagline[_ngcontent-%COMP%] {\r\n    display: none;\r\n  }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  .header-inner[_ngcontent-%COMP%] {\r\n    width: calc(100% - 1rem);\r\n    gap: 0.4rem;\r\n  }\r\n\r\n  .brand[_ngcontent-%COMP%] {\r\n    gap: 0.35rem;\r\n    height: 3rem;\r\n\r\n    .brand-logo[_ngcontent-%COMP%] {\r\n      flex-basis: 2.35rem;\r\n      width: 2.35rem;\r\n      height: 2.35rem;\r\n    }\r\n\r\n    .brand-name[_ngcontent-%COMP%] {\r\n      font-size: 1.3rem;\r\n    }\r\n\r\n    .brand-tagline[_ngcontent-%COMP%] {\r\n      display: none;\r\n    }\r\n  }\r\n\r\n  .header-actions[_ngcontent-%COMP%] {\r\n    gap: 0.35rem;\r\n  }\r\n\r\n  .language-trigger[_ngcontent-%COMP%] {\r\n    min-height: 2.65rem;\r\n    gap: 0.25rem;\r\n    padding-inline: 0.45rem;\r\n  }\r\n\r\n  .language-trigger[_ngcontent-%COMP%]   .language-current[_ngcontent-%COMP%] {\r\n    max-width: 4.8rem;\r\n    font-size: 0.74rem;\r\n  }\r\n\r\n  .menu-toggle[_ngcontent-%COMP%] {\r\n    width: 2.65rem;\r\n    height: 2.65rem;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .primary-nav[_ngcontent-%COMP%], \r\n   .language-trigger[_ngcontent-%COMP%], \r\n   .language-option[_ngcontent-%COMP%], \r\n   .menu-toggle[_ngcontent-%COMP%], \r\n   .menu-line[_ngcontent-%COMP%], \r\n   .login-dialog[_ngcontent-%COMP%] {\r\n    transition: none;\r\n    animation: none;\r\n  }\r\n\r\n  .primary-nav.is-open[_ngcontent-%COMP%] {\r\n    animation: none;\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Heder, [{
        type: Component,
        args: [{ standalone: true, imports: [RouterLink, RouterLinkActive, LoginComponent], selector: 'app-heder', template: "<header class=\"site-header\">\n  <div class=\"header-inner\">\n    <a class=\"brand\" routerLink=\"/auth/home\">\n      <img\n        class=\"brand-logo\"\n        src=\"/images/domio-mark.png\"\n        alt=\"\"\n        width=\"355\"\n        height=\"285\"\n      />\n      <span class=\"brand-copy\">\n        <span class=\"brand-name\">Domio</span>\n        <span class=\"brand-tagline\">{{ i18n.t('brand.tagline') }}</span>\n      </span>\n    </a>\n\n    <button\n      class=\"menu-toggle\"\n      type=\"button\"\n      [attr.aria-label]=\"i18n.t(menuOpen() ? 'nav.menuClose' : 'nav.menuOpen')\"\n      aria-controls=\"primary-navigation\"\n      [attr.aria-expanded]=\"menuOpen()\"\n      (click)=\"toggleMenu()\"\n    >\n      <svg viewBox=\"0 0 32 32\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\">\n        <path class=\"menu-line line-top\" d=\"M8 11h16\" />\n        <path class=\"menu-line line-middle\" d=\"M8 16h16\" />\n        <path class=\"menu-line line-bottom\" d=\"M8 21h16\" />\n      </svg>\n    </button>\n\n    <nav\n      id=\"primary-navigation\"\n      class=\"primary-nav\"\n      [class.is-open]=\"menuOpen()\"\n      [attr.aria-label]=\"i18n.t('nav.aria')\"\n    >\n      <ul>\n        <li>\n          <a routerLink=\"/auth/home\" routerLinkActive=\"is-active\" ariaCurrentWhenActive=\"page\" (click)=\"closeMenu()\">\n            {{ i18n.t('nav.home') }}\n          </a>\n        </li>\n        <li>\n          <a routerLink=\"/products\" routerLinkActive=\"is-active\" ariaCurrentWhenActive=\"page\" (click)=\"closeMenu()\">\n            {{ i18n.t('nav.listings') }}\n          </a>\n        </li>\n        <li>\n          <a routerLink=\"/contact\" routerLinkActive=\"is-active\" ariaCurrentWhenActive=\"page\" (click)=\"closeMenu()\">\n            {{ i18n.t('nav.contact') }}\n          </a>\n        </li>\n        <li>\n          @if (auth.isAuthenticated()) {\n            <a class=\"nav-login\" [routerLink]=\"panelPath()\" (click)=\"closeMenu()\">\n              {{ i18n.t('nav.panel') }}\n            </a>\n          } @else {\n            <button\n              class=\"nav-login\"\n              type=\"button\"\n              aria-haspopup=\"dialog\"\n              [attr.aria-expanded]=\"loginModalOpen()\"\n              (click)=\"openLoginModal()\"\n            >\n              {{ i18n.t('nav.login') }}\n            </button>\n          }\n        </li>\n      </ul>\n    </nav>\n\n    <div class=\"header-actions\">\n      <div class=\"language-picker\">\n        <button\n          class=\"language-trigger\"\n          type=\"button\"\n          [attr.aria-label]=\"i18n.t('language.label') + ': ' + selectedLanguageName\"\n          aria-controls=\"language-options\"\n          [attr.aria-expanded]=\"languageMenuOpen()\"\n          (click)=\"toggleLanguageMenu()\"\n        >\n          <svg class=\"language-globe\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\">\n            <circle cx=\"12\" cy=\"12\" r=\"9\" />\n            <path d=\"M3.5 9h17M3.5 15h17M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z\" />\n          </svg>\n          <span class=\"language-current\">{{ selectedLanguageName }}</span>\n          <svg class=\"language-chevron\" viewBox=\"0 0 16 16\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\">\n            <path d=\"m4 6 4 4 4-4\" />\n          </svg>\n        </button>\n\n        <div\n          id=\"language-options\"\n          class=\"language-menu\"\n          role=\"group\"\n          [attr.aria-label]=\"i18n.t('language.label')\"\n          [hidden]=\"!languageMenuOpen()\"\n        >\n          @for (option of languageOptions; track option.value) {\n            <button\n              class=\"language-option\"\n              type=\"button\"\n              [attr.data-language]=\"option.value\"\n              [attr.aria-pressed]=\"i18n.language() === option.value\"\n              (click)=\"selectLanguage(option.value)\"\n            >\n              <span class=\"language-flag\" aria-hidden=\"true\">\n                @switch (option.value) {\n                  @case ('ka') {\n                    <svg viewBox=\"0 0 30 20\" focusable=\"false\">\n                      <rect width=\"30\" height=\"20\" fill=\"#fff\" />\n                      <path d=\"M0 8.5h30v3H0zM13.5 0h3v20h-3z\" fill=\"#e31e24\" />\n                      <path d=\"M6 2h2v2h2v2H8v2H6V6H4V4h2zM22 2h2v2h2v2h-2v2h-2V6h-2V4h2zM6 12h2v2h2v2H8v2H6v-2H4v-2h2zM22 12h2v2h2v2h-2v2h-2v-2h-2v-2h2z\" fill=\"#e31e24\" />\n                    </svg>\n                  }\n                  @case ('en') {\n                    <svg viewBox=\"0 0 30 20\" focusable=\"false\">\n                      <rect width=\"30\" height=\"20\" fill=\"#012169\" />\n                      <path d=\"M0 0 30 20M30 0 0 20\" stroke=\"#fff\" stroke-width=\"5\" />\n                      <path d=\"M0 0 30 20M30 0 0 20\" stroke=\"#c8102e\" stroke-width=\"2\" />\n                      <path d=\"M15 0v20M0 10h30\" stroke=\"#fff\" stroke-width=\"7\" />\n                      <path d=\"M15 0v20M0 10h30\" stroke=\"#c8102e\" stroke-width=\"3.5\" />\n                    </svg>\n                  }\n                  @case ('ru') {\n                    <svg viewBox=\"0 0 30 20\" focusable=\"false\">\n                      <rect width=\"30\" height=\"20\" fill=\"#fff\" />\n                      <path d=\"M0 6.67h30v6.66H0z\" fill=\"#0039a6\" />\n                      <path d=\"M0 13.33h30V20H0z\" fill=\"#d52b1e\" />\n                    </svg>\n                  }\n                }\n              </span>\n              <span class=\"language-name\">{{ i18n.t(option.label) }}</span>\n              @if (i18n.language() === option.value) {\n                <svg class=\"language-check\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\">\n                  <path d=\"m4.5 10 3.6 3.6 7.4-7.4\" />\n                </svg>\n              }\n            </button>\n          }\n        </div>\n      </div>\n    </div>\n  </div>\n</header>\n\n@if (loginModalOpen()) {\n  <div class=\"login-overlay\" (click)=\"closeLoginModal()\">\n    <section\n      class=\"login-dialog\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      [attr.aria-label]=\"i18n.t('login.title')\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <button\n        class=\"login-close\"\n        type=\"button\"\n        [attr.aria-label]=\"i18n.t('dialog.close')\"\n        (click)=\"closeLoginModal()\"\n      >\n        <span aria-hidden=\"true\">&times;</span>\n      </button>\n      <app-login [modal]=\"true\" (close)=\"closeLoginModal()\" />\n    </section>\n  </div>\n\n}\n\n", styles: [":host {\r\n  position: relative;\r\n  z-index: 10;\r\n  display: block;\r\n  --header-ink: #12262c;\r\n  --header-muted: #4b6168;\r\n  --header-green: #3c8b49;\r\n  --header-green-dark: #276d3b;\r\n  --header-green-soft: #eaf5e9;\r\n  --header-leaf: #a9d87c;\r\n  --header-line: #d7e8d7;\r\n}\r\n\r\n.site-header {\r\n  position: sticky;\r\n  top: 0;\r\n  background: rgb(255 255 255 / 94%);\r\n  border-bottom: 1px solid var(--header-line);\r\n  box-shadow: 0 8px 26px rgb(35 85 48 / 9%);\r\n  color: var(--header-ink);\r\n  backdrop-filter: blur(16px);\r\n  -webkit-backdrop-filter: blur(16px);\r\n}\r\n\r\n.header-inner {\r\n  position: relative;\r\n  display: grid;\r\n  grid-template-columns: auto 1fr auto;\r\n  align-items: center;\r\n  gap: clamp(0.75rem, 2vw, 2rem);\r\n  width: min(100% - 2rem, 76rem);\r\n  min-height: 4.5rem;\r\n  margin-inline: auto;\r\n}\r\n\r\n.brand {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 0.55rem;\r\n  width: auto;\r\n  max-width: 100%;\r\n  height: 4rem;\r\n  min-width: 0;\r\n  text-decoration: none;\r\n\r\n  .brand-logo {\r\n    display: block;\r\n    flex: 0 0 3rem;\r\n    width: 3rem;\r\n    height: 3rem;\r\n    object-fit: contain;\r\n    object-position: center;\r\n  }\r\n\r\n  .brand-copy {\r\n    display: grid;\r\n    min-width: 0;\r\n    gap: 0.13rem;\r\n    color: #075236;\r\n  }\r\n\r\n  .brand-name {\r\n    font-family: 'Noto Sans Georgian', Arial, sans-serif;\r\n    font-size: 1.65rem;\r\n    font-weight: 700;\r\n    line-height: 1;\r\n    letter-spacing: -0.055em;\r\n  }\r\n\r\n  .brand-tagline {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.3rem;\r\n    color: #496c58;\r\n    font-size: 0.53rem;\r\n    font-weight: 500;\r\n    line-height: 1;\r\n    letter-spacing: 0.14em;\r\n    white-space: nowrap;\r\n\r\n    &::before,\r\n    &::after {\r\n      content: '';\r\n      flex: 1 1 0;\r\n      min-width: 0.35rem;\r\n      height: 1px;\r\n      background: #6b9b77;\r\n    }\r\n  }\r\n\r\n  &:focus-visible {\r\n    outline-color: var(--header-green);\r\n  }\r\n}\r\n\r\n.primary-nav {\r\n  justify-self: center;\r\n\r\n  ul {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: clamp(0.35rem, 1.5vw, 1.25rem);\r\n    margin: 0;\r\n    padding: 0;\r\n    list-style: none;\r\n  }\r\n\r\n  a,\r\n  .nav-login {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    min-height: 2.75rem;\r\n    padding: 0.5rem 0.75rem;\r\n    color: var(--header-muted);\r\n    background: transparent;\r\n    border: 0;\r\n    border-radius: 0.65rem;\r\n    font: inherit;\r\n    font-size: 0.9rem;\r\n    font-weight: 600;\r\n    text-decoration: none;\r\n    cursor: pointer;\r\n    transition: color 150ms ease, background-color 150ms ease;\r\n\r\n    &:hover,\r\n    &.is-active {\r\n      color: var(--header-green-dark);\r\n      background: var(--header-green-soft);\r\n    }\r\n\r\n    &.is-active {\r\n      box-shadow: inset 0 -2px var(--header-leaf);\r\n    }\r\n\r\n    &:focus-visible {\r\n      outline: 2px solid var(--header-green);\r\n      outline-offset: 2px;\r\n    }\r\n  }\r\n}\r\n\r\n.login-overlay {\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 100;\r\n  display: grid;\r\n  place-items: center;\r\n  box-sizing: border-box;\r\n  padding: 1rem;\r\n  overflow-y: auto;\r\n  background: rgb(18 38 44 / 58%);\r\n  backdrop-filter: blur(4px);\r\n  -webkit-backdrop-filter: blur(4px);\r\n}\r\n\r\n.login-dialog {\r\n  position: relative;\r\n  width: min(28rem, 100%);\r\n  max-height: calc(100vh - 2rem);\r\n  max-height: calc(100dvh - 2rem);\r\n  overflow: auto;\r\n  border-radius: 1.25rem;\r\n  box-shadow: 0 24px 70px rgb(18 38 44 / 30%);\r\n  animation: menu-enter 180ms ease both;\r\n\r\n  app-login {\r\n    display: block;\r\n  }\r\n}\r\n\r\n.login-close {\r\n  position: absolute;\r\n  top: 0.55rem;\r\n  right: 0.55rem;\r\n  z-index: 2;\r\n  display: grid;\r\n  place-items: center;\r\n  width: 2.25rem;\r\n  height: 2.25rem;\r\n  padding: 0;\r\n  color: var(--header-green-dark);\r\n  background: #fff;\r\n  border: 1px solid var(--header-line);\r\n  border-radius: 50%;\r\n  font: inherit;\r\n  font-size: 1.5rem;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n\r\n  &:hover {\r\n    color: #fff;\r\n    background: var(--header-green);\r\n  }\r\n\r\n  &:focus-visible {\r\n    outline: 2px solid var(--header-green);\r\n    outline-offset: 2px;\r\n  }\r\n}\r\n\r\n.header-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-self: end;\r\n  gap: 0.8rem;\r\n}\r\n\r\n.language-picker {\r\n  position: relative;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-self: end;\r\n}\r\n\r\n.language-trigger {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.55rem;\r\n  min-height: 2.65rem;\r\n  padding: 0.45rem 0.75rem;\r\n  color: var(--header-green);\r\n  background: #fff;\r\n  border: 1px solid var(--header-line);\r\n  border-radius: 0.75rem;\r\n  box-shadow: 0 2px 6px rgb(35 85 48 / 5%);\r\n  font: inherit;\r\n  cursor: pointer;\r\n  transition: border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease;\r\n\r\n  .language-globe {\r\n    width: 1.1rem;\r\n    height: 1.1rem;\r\n    flex: 0 0 auto;\r\n    stroke: currentColor;\r\n    stroke-width: 1.6;\r\n  }\r\n\r\n  .language-current {\r\n    max-width: 8rem;\r\n    overflow: hidden;\r\n    color: var(--header-ink);\r\n    font-size: 0.82rem;\r\n    font-weight: 600;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n  }\r\n\r\n  .language-chevron {\r\n    width: 0.9rem;\r\n    height: 0.9rem;\r\n    flex: 0 0 auto;\r\n    stroke: currentColor;\r\n    stroke-width: 1.6;\r\n    stroke-linecap: round;\r\n    stroke-linejoin: round;\r\n    transition: transform 160ms ease;\r\n  }\r\n\r\n  &[aria-expanded='true'] .language-chevron {\r\n    transform: rotate(180deg);\r\n  }\r\n\r\n  &:hover,\r\n  &:focus-within {\r\n    background: #fbfdfd;\r\n    border-color: #a6cba8;\r\n    box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  }\r\n\r\n  &:focus-visible {\r\n    outline-color: var(--header-green);\r\n  }\r\n}\r\n\r\n.language-menu {\r\n  position: absolute;\r\n  top: calc(100% + 0.55rem);\r\n  right: 0;\r\n  z-index: 40;\r\n  display: grid;\r\n  gap: 0.25rem;\r\n  width: min(15rem, calc(100vw - 1rem));\r\n  padding: 0.55rem;\r\n  background: linear-gradient(180deg, #fff 0%, #fbfdfb 100%);\r\n  border: 1px solid var(--header-line);\r\n  border-top: 3px solid var(--header-green);\r\n  border-radius: 0.85rem 0.85rem 1rem 1rem;\r\n  box-shadow: 0 18px 38px rgb(35 85 48 / 20%), inset 0 1px #fff;\r\n  animation: menu-enter 160ms ease both;\r\n}\r\n\r\n.language-menu[hidden] {\r\n  display: none;\r\n}\r\n\r\n.language-option {\r\n  display: grid;\r\n  grid-template-columns: 2.1rem minmax(0, 1fr) 1rem;\r\n  align-items: center;\r\n  gap: 0.65rem;\r\n  width: 100%;\r\n  min-height: 3rem;\r\n  padding: 0.4rem 0.55rem;\r\n  color: var(--header-muted);\r\n  background: transparent;\r\n  border: 0;\r\n  border-radius: 0.6rem;\r\n  font: inherit;\r\n  font-size: 0.86rem;\r\n  text-align: left;\r\n  transition: color 140ms ease, background-color 140ms ease;\r\n\r\n  &:hover,\r\n  &:focus-visible,\r\n  &[aria-pressed='true'] {\r\n    color: var(--header-green-dark);\r\n    background: var(--header-green-soft);\r\n  }\r\n\r\n  &[aria-pressed='true'] {\r\n    font-weight: 600;\r\n  }\r\n}\r\n\r\n.language-flag {\r\n  display: block;\r\n  width: 2.1rem;\r\n  height: 1.4rem;\r\n  overflow: hidden;\r\n  border: 1px solid rgb(18 38 44 / 12%);\r\n  border-radius: 0.25rem;\r\n  box-shadow: 0 1px 3px rgb(18 38 44 / 12%);\r\n\r\n  svg {\r\n    display: block;\r\n    width: 100%;\r\n    height: 100%;\r\n  }\r\n}\r\n\r\n.language-check {\r\n  width: 1rem;\r\n  height: 1rem;\r\n  stroke: var(--header-green);\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n  stroke-width: 2;\r\n}\r\n\r\n.menu-toggle {\r\n  display: none;\r\n  place-items: center;\r\n  width: 2.9rem;\r\n  height: 2.9rem;\r\n  padding: 0.4rem;\r\n  color: #fff;\r\n  background: linear-gradient(145deg, var(--header-green), var(--header-green-dark));\r\n  border: 1px solid rgb(255 255 255 / 20%);\r\n  border-top: 2px solid var(--header-leaf);\r\n  border-radius: 0.8rem 0.8rem 0.65rem 0.65rem;\r\n  box-shadow: 0 5px 12px rgb(35 85 48 / 22%), inset 0 0 0 1px rgb(255 255 255 / 8%);\r\n  transition: transform 150ms ease, box-shadow 150ms ease, background-color 150ms ease;\r\n\r\n  svg {\r\n    width: 2rem;\r\n    height: 2rem;\r\n    overflow: visible;\r\n  }\r\n\r\n  .menu-line {\r\n    stroke: currentColor;\r\n    stroke-linecap: round;\r\n    stroke-linejoin: round;\r\n    stroke-width: 1.8;\r\n  }\r\n\r\n  .menu-line {\r\n    transform-box: fill-box;\r\n    transform-origin: center;\r\n    transition: transform 180ms cubic-bezier(0.2, 0.7, 0.2, 1), opacity 120ms ease;\r\n  }\r\n\r\n  &:hover {\r\n    transform: translateY(-1px);\r\n    box-shadow: 0 7px 16px rgb(35 85 48 / 26%), inset 0 0 0 1px rgb(255 255 255 / 8%);\r\n  }\r\n\r\n  &[aria-expanded='true'] {\r\n    background: linear-gradient(145deg, #4a9d55, var(--header-green-dark));\r\n\r\n    .line-top {\r\n      transform: translateY(5px) rotate(45deg);\r\n    }\r\n\r\n    .line-middle {\r\n      opacity: 0;\r\n    }\r\n\r\n    .line-bottom {\r\n      transform: translateY(-5px) rotate(-45deg);\r\n    }\r\n  }\r\n\r\n  &:focus-visible {\r\n    outline-color: #a9d87c;\r\n    outline-offset: 3px;\r\n  }\r\n}\r\n\r\n@media (max-width: 708px) {\r\n  .site-header {\r\n    backdrop-filter: none;\r\n    -webkit-backdrop-filter: none;\r\n  }\r\n\r\n  .header-inner {\r\n    grid-template-columns: minmax(0, 1fr) auto auto;\r\n    gap: 0.65rem;\r\n    width: min(100% - 1.25rem, 76rem);\r\n    min-height: 4.5rem;\r\n  }\r\n\r\n  .brand {\r\n    position: relative;\r\n    min-width: 0;\r\n    height: 3.25rem;\r\n\r\n    .brand-logo {\r\n      flex-basis: 2.65rem;\r\n      width: 2.65rem;\r\n      height: 2.65rem;\r\n    }\r\n\r\n    .brand-name {\r\n      font-size: 1.42rem;\r\n    }\r\n\r\n    .brand-tagline {\r\n      font-size: 0.47rem;\r\n      letter-spacing: 0.11em;\r\n    }\r\n  }\r\n\r\n  .menu-toggle {\r\n    position: relative;\r\n    z-index: 30;\r\n    grid-column: 3;\r\n    grid-row: 1;\r\n    display: grid;\r\n  }\r\n\r\n  .primary-nav {\r\n    position: fixed;\r\n    top: 0;\r\n    left: 0;\r\n    right: auto;\r\n    bottom: auto;\r\n    z-index: 20;\r\n    display: none;\r\n    place-items: center;\r\n    box-sizing: border-box;\r\n    width: 100vw;\r\n    height: 100vh;\r\n    height: 100dvh;\r\n    min-height: 100vh;\r\n    min-height: 100dvh;\r\n    padding: 7rem 1.25rem 2rem;\r\n    overflow-y: auto;\r\n    overscroll-behavior: contain;\r\n    background:\r\n      radial-gradient(ellipse at 85% 12%, rgb(169 216 124 / 19%), transparent 34%),\r\n      linear-gradient(145deg, #f3f9f1 0%, #fff 54%, #eaf5e9 100%);\r\n    visibility: hidden;\r\n    opacity: 0;\r\n\r\n    ul {\r\n      display: grid;\r\n      width: min(100%, 34rem);\r\n      gap: 0.7rem;\r\n      margin: auto;\r\n      padding: 0;\r\n    }\r\n\r\n    li {\r\n      min-width: 0;\r\n    }\r\n\r\n    a {\r\n      position: relative;\r\n      display: flex;\r\n      width: 100%;\r\n      min-height: 4rem;\r\n      padding: 0.8rem 1rem;\r\n      color: var(--header-ink);\r\n      background: rgb(255 255 255 / 84%);\r\n      border: 1px solid rgb(215 232 215 / 85%);\r\n      border-radius: 0.9rem;\r\n      box-shadow: 0 5px 16px rgb(35 85 48 / 5%);\r\n      font-size: 1rem;\r\n      transition: color 150ms ease, background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;\r\n\r\n      &:hover {\r\n        color: var(--header-green-dark);\r\n        background: #fff;\r\n        border-color: #b6d5b6;\r\n        box-shadow: 0 8px 20px rgb(35 85 48 / 9%);\r\n      }\r\n    }\r\n\r\n    .nav-login {\r\n      width: 100%;\r\n      min-height: 4rem;\r\n      padding: 0.8rem 1rem;\r\n      color: var(--header-ink);\r\n      background: rgb(255 255 255 / 84%);\r\n      border: 1px solid rgb(215 232 215 / 85%);\r\n      border-radius: 0.9rem;\r\n      box-shadow: 0 5px 16px rgb(35 85 48 / 5%);\r\n      font-size: 1rem;\r\n      text-align: left;\r\n\r\n      &:hover,\r\n      &[aria-expanded='true'] {\r\n        color: var(--header-green-dark);\r\n        background: #e7f3e5;\r\n        border-color: #c4dfbe;\r\n      }\r\n    }\r\n\r\n    a.is-active {\r\n      color: var(--header-green-dark);\r\n      background: #e7f3e5;\r\n      border-color: #c4dfbe;\r\n      box-shadow: inset 4px 0 var(--header-leaf), 0 5px 16px rgb(35 85 48 / 6%);\r\n\r\n      &.is-active {\r\n        color: var(--header-green-dark);\r\n        background: #e7f3e5;\r\n        border-color: #c4dfbe;\r\n        box-shadow: inset 4px 0 var(--header-leaf), 0 5px 16px rgb(35 85 48 / 6%);\r\n      }\r\n    }\r\n\r\n    &.is-open {\r\n      display: grid;\r\n      visibility: visible;\r\n      opacity: 1;\r\n      animation: fullscreen-menu-enter 190ms ease both;\r\n    }\r\n  }\r\n\r\n  .header-actions {\r\n    position: relative;\r\n    grid-column: 2;\r\n    grid-row: 1;\r\n    gap: 0.55rem;\r\n  }\r\n\r\n  .language-trigger {\r\n    min-height: 2.9rem;\r\n    gap: 0.4rem;\r\n    padding-inline: 0.6rem;\r\n    border-radius: 0.75rem;\r\n  }\r\n\r\n  .language-trigger .language-current {\r\n    max-width: 6.2rem;\r\n    font-size: 0.78rem;\r\n  }\r\n}\r\n\r\n@keyframes fullscreen-menu-enter {\r\n  from {\r\n    opacity: 0;\r\n    transform: translateY(0.5rem);\r\n  }\r\n  to {\r\n    opacity: 1;\r\n    transform: translateY(0);\r\n  }\r\n}\r\n\r\n@keyframes menu-enter {\r\n  from {\r\n    opacity: 0;\r\n    transform: translateY(-0.45rem);\r\n  }\r\n  to {\r\n    opacity: 1;\r\n    transform: translateY(0);\r\n  }\r\n}\r\n\r\n@media (max-width: 480px) {\r\n  .brand-tagline {\r\n    display: none;\r\n  }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  .header-inner {\r\n    width: calc(100% - 1rem);\r\n    gap: 0.4rem;\r\n  }\r\n\r\n  .brand {\r\n    gap: 0.35rem;\r\n    height: 3rem;\r\n\r\n    .brand-logo {\r\n      flex-basis: 2.35rem;\r\n      width: 2.35rem;\r\n      height: 2.35rem;\r\n    }\r\n\r\n    .brand-name {\r\n      font-size: 1.3rem;\r\n    }\r\n\r\n    .brand-tagline {\r\n      display: none;\r\n    }\r\n  }\r\n\r\n  .header-actions {\r\n    gap: 0.35rem;\r\n  }\r\n\r\n  .language-trigger {\r\n    min-height: 2.65rem;\r\n    gap: 0.25rem;\r\n    padding-inline: 0.45rem;\r\n  }\r\n\r\n  .language-trigger .language-current {\r\n    max-width: 4.8rem;\r\n    font-size: 0.74rem;\r\n  }\r\n\r\n  .menu-toggle {\r\n    width: 2.65rem;\r\n    height: 2.65rem;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .primary-nav,\r\n  .language-trigger,\r\n  .language-option,\r\n  .menu-toggle,\r\n  .menu-line,\r\n  .login-dialog {\r\n    transition: none;\r\n    animation: none;\r\n  }\r\n\r\n  .primary-nav.is-open {\r\n    animation: none;\r\n  }\r\n}"] }]
    }], null, { closePopupsOnOutsideClick: [{
            type: HostListener,
            args: ['document:click', ['$event']]
        }], closePopupsOnEscape: [{
            type: HostListener,
            args: ['document:keydown.escape']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Heder, { className: "Heder", filePath: "src/app/components/heder/heder.ts", lineNumber: 15 }); })();
