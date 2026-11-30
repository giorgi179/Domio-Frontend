import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import * as i0 from "@angular/core";
/** Auth page layout for registration and email verification. */
export class AuthShellComponent {
    static ɵfac = function AuthShellComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuthShellComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AuthShellComponent, selectors: [["app-auth-shell"]], decls: 7, vars: 0, consts: [[1, "auth-shell"], ["viewBox", "0 0 1440 400", "preserveAspectRatio", "xMidYMax slice", "aria-hidden", "true", 1, "skyline"], ["fill", "var(--sky1)", "d", "M0 400V250l70-50 70 50v-30l60-50 60 50v-20l80-60 80 60v40l70-60 70 60v-40l90-70 90 70v30l70-50 70 50v-20l80-60 80 60v20l70-40 70 40v-30l90-60 90 60v230z"], ["fill", "var(--sky2)", "d", "M0 400V310l60-40 60 40v-20l70-50 70 50v30l80-60 80 60v-30l60-40 60 40v20l90-70 90 70v-20l70-50 70 50v20l80-60 80 60v-30l70-50 70 50v90z"], ["fill", "var(--sky3)", "d", "M0 400V350l80-50 80 50v-10l70-40 70 40v20l90-60 90 60v-10l80-50 80 50v-20l90-60 90 60v30l80-50 80 50v-10l70-40 70 40v70z"], [1, "stage"]], template: function AuthShellComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(1, "svg", 1);
            i0.ɵɵelement(2, "path", 2)(3, "path", 3)(4, "path", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(5, "div", 5);
            i0.ɵɵelement(6, "router-outlet");
            i0.ɵɵelementEnd()();
        } }, dependencies: [RouterOutlet], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuthShellComponent, [{
        type: Component,
        args: [{
                selector: 'app-auth-shell',
                standalone: true,
                imports: [RouterOutlet],
                template: `
    <div class="auth-shell">
      <svg class="skyline" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path fill="var(--sky1)" d="M0 400V250l70-50 70 50v-30l60-50 60 50v-20l80-60 80 60v40l70-60 70 60v-40l90-70 90 70v30l70-50 70 50v-20l80-60 80 60v20l70-40 70 40v-30l90-60 90 60v230z" />
        <path fill="var(--sky2)" d="M0 400V310l60-40 60 40v-20l70-50 70 50v30l80-60 80 60v-30l60-40 60 40v20l90-70 90 70v-20l70-50 70 50v20l80-60 80 60v-30l70-50 70 50v90z" />
        <path fill="var(--sky3)" d="M0 400V350l80-50 80 50v-10l70-40 70 40v20l90-60 90 60v-10l80-50 80 50v-20l90-60 90 60v30l80-50 80 50v-10l70-40 70 40v70z" />
      </svg>

      <div class="stage"><router-outlet /></div>
    </div>
  `
            }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AuthShellComponent, { className: "AuthShellComponent", filePath: "src/app/components/auth/authshellcomponent.ts", lineNumber: 21 }); })();
