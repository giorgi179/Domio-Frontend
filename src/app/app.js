import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Heder } from './components/heder/heder';
import { LocalizationService } from './services/localization';
import * as i0 from "@angular/core";
export class App {
    i18n = inject(LocalizationService);
    static ɵfac = function App_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || App)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: App, selectors: [["app-root"]], decls: 6, vars: 1, consts: [["href", "#main-content", 1, "skip-link"], ["id", "main-content", 1, "app-main"]], template: function App_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "a", 0);
            i0.ɵɵtext(1);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(2, "app-heder");
            i0.ɵɵelementStart(3, "main", 1);
            i0.ɵɵelement(4, "router-outlet");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(5, "app-footer");
        } if (rf & 2) {
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.i18n.t("accessibility.skipToContent"));
        } }, dependencies: [RouterOutlet, Heder, Footer], styles: ["[_nghost-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 100vh;\r\n  min-height: 100dvh;\r\n}\r\n\r\n.app-main[_ngcontent-%COMP%] {\r\n  flex: 0 0 auto;\r\n  display: block;\r\n}\r\n\r\n.skip-link[_ngcontent-%COMP%] {\r\n  position: fixed;\r\n  top: 0.75rem;\r\n  left: 0.75rem;\r\n  z-index: 100;\r\n  padding: 0.7rem 1rem;\r\n  transform: translateY(calc(-100% - 1rem));\r\n  color: #fff;\r\n  background: #216536;\r\n  border-radius: 0.5rem;\r\n  font-weight: 600;\r\n  text-decoration: none;\r\n\r\n  &[_ngcontent-%COMP%]:focus {\r\n    transform: translateY(0);\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(App, [{
        type: Component,
        args: [{ imports: [RouterOutlet, Heder, Footer], selector: 'app-root', template: "\r\n<a class=\"skip-link\" href=\"#main-content\">{{ i18n.t('accessibility.skipToContent') }}</a>\r\n<app-heder></app-heder>\r\n<main id=\"main-content\" class=\"app-main\">\r\n  <router-outlet></router-outlet>\r\n</main>\r\n<app-footer></app-footer>\r\n\r\n", styles: [":host {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 100vh;\r\n  min-height: 100dvh;\r\n}\r\n\r\n.app-main {\r\n  flex: 0 0 auto;\r\n  display: block;\r\n}\r\n\r\n.skip-link {\r\n  position: fixed;\r\n  top: 0.75rem;\r\n  left: 0.75rem;\r\n  z-index: 100;\r\n  padding: 0.7rem 1rem;\r\n  transform: translateY(calc(-100% - 1rem));\r\n  color: #fff;\r\n  background: #216536;\r\n  border-radius: 0.5rem;\r\n  font-weight: 600;\r\n  text-decoration: none;\r\n\r\n  &:focus {\r\n    transform: translateY(0);\r\n  }\r\n}"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 13 }); })();
