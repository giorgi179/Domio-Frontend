import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LocalizationService } from '../../services/localization';
import { siteContact } from '../footer/site-contact';
import { SupportMessengerComponent } from '../support-messenger/support-messenger';
import { isSiteInfoPageKey, siteInfoPages } from './site-info-content';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.title;
function SiteInfoPage_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "aside", 8);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(1, "svg", 11);
    i0.ɵɵelement(2, "circle", 12)(3, "path", 13);
    i0.ɵɵelementEnd();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t(ctx_r0.page.notice));
} }
function SiteInfoPage_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 14)(1, "a", 15)(2, "span", 16);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(3, "svg", 17);
    i0.ɵɵelement(4, "rect", 18)(5, "path", 19);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(6, "span", 20);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "a", 15)(11, "span", 16);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(12, "svg", 17);
    i0.ɵɵelement(13, "path", 21);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(14, "span", 20);
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "strong");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "div", 22)(19, "span", 16);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(20, "svg", 17);
    i0.ɵɵelement(21, "path", 23)(22, "circle", 24);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(23, "span", 20);
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "strong");
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelement(27, "app-support-messenger");
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", "mailto:" + ctx_r0.contact.email, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("footer.email"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.contact.email);
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", "tel:" + ctx_r0.contact.phone.replaceAll(" ", ""), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("footer.phone"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.contact.phone);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("footer.location"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.contact.location[ctx_r0.i18n.language()]);
} }
function SiteInfoPage_Conditional_18_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 25);
    i0.ɵɵelement(1, "span", 26);
    i0.ɵɵelementStart(2, "div")(3, "h2");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const section_r2 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t(section_r2.title));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t(section_r2.body));
} }
function SiteInfoPage_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 9);
    i0.ɵɵrepeaterCreate(1, SiteInfoPage_Conditional_18_For_2_Template, 7, 2, "article", 25, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.page.sections);
} }
function SiteInfoPage_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 10)(1, "p");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "a", 27);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("footer.ctaText"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("footer.ctaAction"));
} }
export class SiteInfoPage {
    i18n = inject(LocalizationService);
    contact = siteContact;
    pageKey;
    page;
    constructor() {
        const pageKey = inject(ActivatedRoute).snapshot.data['siteInfoPage'];
        if (!isSiteInfoPageKey(pageKey)) {
            throw new Error(`Unknown site information page: ${String(pageKey)}`);
        }
        this.pageKey = pageKey;
        this.page = siteInfoPages[pageKey];
    }
    static ɵfac = function SiteInfoPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SiteInfoPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SiteInfoPage, selectors: [["app-site-info"]], decls: 20, vars: 9, consts: [[1, "info-page"], [1, "info-shell"], [1, "breadcrumbs"], ["routerLink", "/auth/home"], ["viewBox", "0 0 16 16", "fill", "none", "aria-hidden", "true", "focusable", "false"], ["d", "m6 3 5 5-5 5"], [1, "info-header"], [1, "eyebrow"], [1, "review-notice"], [1, "info-sections"], [1, "info-action"], ["viewBox", "0 0 20 20", "fill", "none", "aria-hidden", "true", "focusable", "false"], ["cx", "10", "cy", "10", "r", "7.5"], ["d", "M10 9v4m0-6h.01"], [1, "contact-cards"], [1, "contact-card", 3, "href"], ["aria-hidden", "true", 1, "contact-icon"], ["viewBox", "0 0 24 24", "fill", "none", "focusable", "false"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "2.5"], ["d", "m4 7 8 6 8-6"], [1, "contact-label"], ["d", "M7.2 3.5h3l1.4 3.7-1.9 1.7a14 14 0 0 0 5.4 5.4l1.7-1.9 3.7 1.4v3a1.8 1.8 0 0 1-1.8 1.8A15.7 15.7 0 0 1 5.4 5.3a1.8 1.8 0 0 1 1.8-1.8Z"], [1, "contact-card"], ["d", "M20 10c0 5.2-8 11-8 11S4 15.2 4 10a8 8 0 1 1 16 0Z"], ["cx", "12", "cy", "10", "r", "2.5"], [1, "info-card"], ["aria-hidden", "true", 1, "section-mark"], ["routerLink", "/auth/register"]], template: function SiteInfoPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1)(2, "nav", 2)(3, "a", 3);
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(5, "svg", 4);
            i0.ɵɵelement(6, "path", 5);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(7, "span");
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "header", 6)(10, "span", 7);
            i0.ɵɵtext(11, "DOMIO");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "h1");
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "p");
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(16, SiteInfoPage_Conditional_16_Template, 6, 1, "aside", 8);
            i0.ɵɵconditionalCreate(17, SiteInfoPage_Conditional_17_Template, 28, 8);
            i0.ɵɵconditionalCreate(18, SiteInfoPage_Conditional_18_Template, 3, 0, "div", 9);
            i0.ɵɵconditionalCreate(19, SiteInfoPage_Conditional_19_Template, 5, 2, "div", 10);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-label", ctx.i18n.t("sitePage.breadcrumb"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("sitePage.home"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t(ctx.page.title));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.i18n.t(ctx.page.title));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t(ctx.page.intro));
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.page.notice ? 16 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.pageKey === "contact" ? 17 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.page.sections.length ? 18 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.pageKey !== "contact" ? 19 : -1);
        } }, dependencies: [RouterLink, SupportMessengerComponent], styles: [".info-page[_ngcontent-%COMP%] {\r\n  min-height: inherit;\r\n  padding: clamp(1.25rem, 4vw, 3rem) 1rem clamp(2.5rem, 7vw, 5rem);\r\n  background:\r\n    radial-gradient(ellipse at 88% 4%, rgb(197 226 185 / 35%), transparent 30rem),\r\n    linear-gradient(180deg, #f3f8f1 0%, #fbfcfa 32rem, #fff 100%);\r\n}\r\n\r\n.info-shell[_ngcontent-%COMP%] {\r\n  width: min(100%, 56rem);\r\n  margin-inline: auto;\r\n}\r\n\r\n.breadcrumbs[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.55rem;\r\n  min-height: 2.5rem;\r\n  margin-bottom: clamp(1.25rem, 4vw, 2.5rem);\r\n  color: #647a6b;\r\n  font-size: 0.8rem;\r\n\r\n  a[_ngcontent-%COMP%] {\r\n    color: #347848;\r\n    font-weight: 600;\r\n    text-decoration: none;\r\n  }\r\n\r\n  a[_ngcontent-%COMP%]:hover {\r\n    text-decoration: underline;\r\n  }\r\n\r\n  svg[_ngcontent-%COMP%] {\r\n    width: 0.85rem;\r\n    height: 0.85rem;\r\n    stroke: #8ca494;\r\n    stroke-linecap: round;\r\n    stroke-linejoin: round;\r\n    stroke-width: 1.7;\r\n  }\r\n\r\n  span[_ngcontent-%COMP%] {\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n  }\r\n}\r\n\r\n.info-header[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  overflow: hidden;\r\n  padding: clamp(1.5rem, 5vw, 3rem);\r\n  background: linear-gradient(130deg, #fff 0%, #fbfdfb 62%, #eef7eb 100%);\r\n  border: 1px solid #dbe9d9;\r\n  border-top: 3px solid #3c8b49;\r\n  border-radius: 1.25rem;\r\n  box-shadow: 0 16px 38px rgb(38 80 46 / 8%);\r\n\r\n  &[_ngcontent-%COMP%]::after {\r\n    position: absolute;\r\n    right: -3rem;\r\n    bottom: -7rem;\r\n    width: 15rem;\r\n    aspect-ratio: 1;\r\n    border: 1px solid rgb(91 153 94 / 12%);\r\n    border-radius: 50%;\r\n    box-shadow: 0 0 0 1.5rem rgb(91 153 94 / 4%), 0 0 0 3rem rgb(91 153 94 / 3%);\r\n    content: '';\r\n    pointer-events: none;\r\n  }\r\n\r\n  .eyebrow[_ngcontent-%COMP%] {\r\n    color: #3c8b49;\r\n    font-size: 0.7rem;\r\n    font-weight: 800;\r\n    letter-spacing: 0.17em;\r\n  }\r\n\r\n  h1[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    z-index: 1;\r\n    max-width: 44rem;\r\n    margin: 0.65rem 0 0.75rem;\r\n    color: #17362a;\r\n    font-size: clamp(1.65rem, 4.5vw, 2.5rem);\r\n    font-weight: 800;\r\n    line-height: 1.3;\r\n    letter-spacing: -0.035em;\r\n  }\r\n\r\n  p[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    z-index: 1;\r\n    max-width: 43rem;\r\n    margin: 0;\r\n    color: #536b5b;\r\n    font-size: clamp(0.92rem, 2vw, 1.04rem);\r\n    line-height: 1.8;\r\n  }\r\n}\r\n\r\n.review-notice[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 0.75rem;\r\n  margin-top: 1rem;\r\n  padding: 0.95rem 1.1rem;\r\n  color: #665020;\r\n  background: #fff9e9;\r\n  border: 1px solid #f0dfb5;\r\n  border-radius: 0.8rem;\r\n\r\n  svg[_ngcontent-%COMP%] {\r\n    flex: 0 0 1.15rem;\r\n    width: 1.15rem;\r\n    height: 1.15rem;\r\n    margin-top: 0.15rem;\r\n    stroke: #a8791d;\r\n    stroke-linecap: round;\r\n    stroke-width: 1.6;\r\n  }\r\n\r\n  p[_ngcontent-%COMP%] {\r\n    margin: 0;\r\n    font-size: 0.82rem;\r\n    line-height: 1.7;\r\n  }\r\n}\r\n\r\n.info-sections[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: 0.85rem;\r\n  margin-top: 1.25rem;\r\n}\r\n\r\n.info-card[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 0.35rem minmax(0, 1fr);\r\n  gap: 1rem;\r\n  padding: clamp(1rem, 3vw, 1.45rem);\r\n  background: rgb(255 255 255 / 94%);\r\n  border: 1px solid #e1ebe0;\r\n  border-radius: 0.95rem;\r\n  box-shadow: 0 6px 18px rgb(38 80 46 / 4%);\r\n\r\n  h2[_ngcontent-%COMP%] {\r\n    margin: -0.15rem 0 0.4rem;\r\n    color: #1d4430;\r\n    font-size: 1rem;\r\n    font-weight: 700;\r\n  }\r\n\r\n  p[_ngcontent-%COMP%] {\r\n    margin: 0;\r\n    color: #52665a;\r\n    font-size: 0.9rem;\r\n    line-height: 1.8;\r\n  }\r\n}\r\n\r\n.section-mark[_ngcontent-%COMP%] {\r\n  width: 0.25rem;\r\n  min-height: 2.5rem;\r\n  background: linear-gradient(180deg, #a9d87c, #3c8b49);\r\n  border-radius: 99px;\r\n}\r\n\r\n.contact-cards[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 0.85rem;\r\n  margin-top: 1.25rem;\r\n}\r\n\r\n.contact-card[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  min-width: 0;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  padding: 1.2rem;\r\n  color: inherit;\r\n  background: #fff;\r\n  border: 1px solid #dceadc;\r\n  border-radius: 0.95rem;\r\n  box-shadow: 0 8px 22px rgb(38 80 46 / 6%);\r\n  text-decoration: none;\r\n\r\n  strong[_ngcontent-%COMP%] {\r\n    max-width: 100%;\r\n    margin-top: 0.4rem;\r\n    color: #203d2c;\r\n    font-size: 0.87rem;\r\n    overflow-wrap: anywhere;\r\n  }\r\n\r\n  &[href][_ngcontent-%COMP%]:hover {\r\n    border-color: #a8cfa8;\r\n    box-shadow: 0 11px 26px rgb(38 80 46 / 10%);\r\n  }\r\n}\r\n\r\n.contact-icon[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 2.4rem;\r\n  height: 2.4rem;\r\n  color: #317746;\r\n  background: #edf6e9;\r\n  border-radius: 0.7rem;\r\n\r\n  svg[_ngcontent-%COMP%] {\r\n    width: 1.3rem;\r\n    height: 1.3rem;\r\n    stroke: currentColor;\r\n    stroke-linecap: round;\r\n    stroke-linejoin: round;\r\n    stroke-width: 1.6;\r\n  }\r\n}\r\n\r\n.contact-label[_ngcontent-%COMP%] {\r\n  margin-top: 0.9rem;\r\n  color: #6b8071;\r\n  font-size: 0.75rem;\r\n}\r\n\r\n.info-action[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 1rem;\r\n  margin-top: 1.5rem;\r\n  padding: 1.15rem 1.3rem;\r\n  background: #edf6e9;\r\n  border: 1px solid #dcebd7;\r\n  border-radius: 0.9rem;\r\n\r\n  p[_ngcontent-%COMP%] {\r\n    margin: 0;\r\n    color: #395844;\r\n    font-size: 0.87rem;\r\n  }\r\n\r\n  a[_ngcontent-%COMP%] {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n    align-items: center;\r\n    min-height: 2.65rem;\r\n    padding: 0.55rem 0.9rem;\r\n    color: #fff;\r\n    background: linear-gradient(135deg, #3c8b49, #276d3b);\r\n    border-radius: 0.65rem;\r\n    font-size: 0.82rem;\r\n    font-weight: 700;\r\n    text-decoration: none;\r\n\r\n    &[_ngcontent-%COMP%]:hover {\r\n      filter: brightness(1.08);\r\n    }\r\n  }\r\n}\r\n\r\n@media (max-width: 600px) {\r\n  .contact-cards[_ngcontent-%COMP%] {\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\r\n\r\n  .contact-card[_ngcontent-%COMP%] {\r\n    display: grid;\r\n    grid-template-columns: 2.5rem minmax(0, 1fr);\r\n    align-items: center;\r\n    column-gap: 0.8rem;\r\n\r\n    .contact-icon[_ngcontent-%COMP%] {\r\n      grid-row: 1 / span 2;\r\n    }\r\n\r\n    .contact-label[_ngcontent-%COMP%] {\r\n      margin-top: 0;\r\n    }\r\n\r\n    strong[_ngcontent-%COMP%] {\r\n      margin-top: 0.1rem;\r\n    }\r\n  }\r\n\r\n  .info-action[_ngcontent-%COMP%] {\r\n    align-items: stretch;\r\n    flex-direction: column;\r\n  }\r\n}\r\n\r\n@media (max-width: 380px) {\r\n  .info-page[_ngcontent-%COMP%] { padding-inline:.5rem; }\r\n  .info-header[_ngcontent-%COMP%], .info-card[_ngcontent-%COMP%] { min-width:0; overflow-wrap:anywhere; }\r\n  .info-header[_ngcontent-%COMP%] { padding:1.1rem; }\r\n  .info-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size:1.5rem; }\r\n  .info-card[_ngcontent-%COMP%] { grid-template-columns:.25rem minmax(0,1fr); gap:.7rem; }\r\n  .info-action[_ngcontent-%COMP%] { min-width:0; padding:.9rem; }\r\n  .info-action[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { justify-content:center; white-space:normal; text-align:center; }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SiteInfoPage, [{
        type: Component,
        args: [{ selector: 'app-site-info', standalone: true, imports: [RouterLink, SupportMessengerComponent], template: "<section class=\"info-page\">\r\n  <div class=\"info-shell\">\r\n    <nav class=\"breadcrumbs\" [attr.aria-label]=\"i18n.t('sitePage.breadcrumb')\">\r\n      <a routerLink=\"/auth/home\">{{ i18n.t('sitePage.home') }}</a>\r\n      <svg viewBox=\"0 0 16 16\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\">\r\n        <path d=\"m6 3 5 5-5 5\" />\r\n      </svg>\r\n      <span>{{ i18n.t(page.title) }}</span>\r\n    </nav>\r\n\r\n    <header class=\"info-header\">\r\n      <span class=\"eyebrow\">DOMIO</span>\r\n      <h1>{{ i18n.t(page.title) }}</h1>\r\n      <p>{{ i18n.t(page.intro) }}</p>\r\n    </header>\r\n\r\n    @if (page.notice) {\r\n      <aside class=\"review-notice\">\r\n        <svg viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\">\r\n          <circle cx=\"10\" cy=\"10\" r=\"7.5\" />\r\n          <path d=\"M10 9v4m0-6h.01\" />\r\n        </svg>\r\n        <p>{{ i18n.t(page.notice) }}</p>\r\n      </aside>\r\n    }\r\n\r\n    @if (pageKey === 'contact') {\r\n      <div class=\"contact-cards\">\r\n        <a class=\"contact-card\" [href]=\"'mailto:' + contact.email\">\r\n          <span class=\"contact-icon\" aria-hidden=\"true\">\r\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" focusable=\"false\">\r\n              <rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\" />\r\n              <path d=\"m4 7 8 6 8-6\" />\r\n            </svg>\r\n          </span>\r\n          <span class=\"contact-label\">{{ i18n.t('footer.email') }}</span>\r\n          <strong>{{ contact.email }}</strong>\r\n        </a>\r\n        <a class=\"contact-card\" [href]=\"'tel:' + contact.phone.replaceAll(' ', '')\">\r\n          <span class=\"contact-icon\" aria-hidden=\"true\">\r\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" focusable=\"false\">\r\n              <path d=\"M7.2 3.5h3l1.4 3.7-1.9 1.7a14 14 0 0 0 5.4 5.4l1.7-1.9 3.7 1.4v3a1.8 1.8 0 0 1-1.8 1.8A15.7 15.7 0 0 1 5.4 5.3a1.8 1.8 0 0 1 1.8-1.8Z\" />\r\n            </svg>\r\n          </span>\r\n          <span class=\"contact-label\">{{ i18n.t('footer.phone') }}</span>\r\n          <strong>{{ contact.phone }}</strong>\r\n        </a>\r\n        <div class=\"contact-card\">\r\n          <span class=\"contact-icon\" aria-hidden=\"true\">\r\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" focusable=\"false\">\r\n              <path d=\"M20 10c0 5.2-8 11-8 11S4 15.2 4 10a8 8 0 1 1 16 0Z\" />\r\n              <circle cx=\"12\" cy=\"10\" r=\"2.5\" />\r\n            </svg>\r\n          </span>\r\n          <span class=\"contact-label\">{{ i18n.t('footer.location') }}</span>\r\n          <strong>{{ contact.location[i18n.language()] }}</strong>\r\n        </div>\r\n      </div>\r\n      <app-support-messenger />\r\n    }\r\n\r\n    @if (page.sections.length) {\r\n      <div class=\"info-sections\">\r\n        @for (section of page.sections; track section.title) {\r\n          <article class=\"info-card\">\r\n            <span class=\"section-mark\" aria-hidden=\"true\"></span>\r\n            <div>\r\n              <h2>{{ i18n.t(section.title) }}</h2>\r\n              <p>{{ i18n.t(section.body) }}</p>\r\n            </div>\r\n          </article>\r\n        }\r\n      </div>\r\n    }\r\n\r\n    @if (pageKey !== 'contact') {\r\n    <div class=\"info-action\">\r\n      <p>{{ i18n.t('footer.ctaText') }}</p>\r\n      <a routerLink=\"/auth/register\">{{ i18n.t('footer.ctaAction') }}</a>\r\n    </div>\r\n    }\r\n  </div>\r\n</section>\r\n", styles: [".info-page {\r\n  min-height: inherit;\r\n  padding: clamp(1.25rem, 4vw, 3rem) 1rem clamp(2.5rem, 7vw, 5rem);\r\n  background:\r\n    radial-gradient(ellipse at 88% 4%, rgb(197 226 185 / 35%), transparent 30rem),\r\n    linear-gradient(180deg, #f3f8f1 0%, #fbfcfa 32rem, #fff 100%);\r\n}\r\n\r\n.info-shell {\r\n  width: min(100%, 56rem);\r\n  margin-inline: auto;\r\n}\r\n\r\n.breadcrumbs {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.55rem;\r\n  min-height: 2.5rem;\r\n  margin-bottom: clamp(1.25rem, 4vw, 2.5rem);\r\n  color: #647a6b;\r\n  font-size: 0.8rem;\r\n\r\n  a {\r\n    color: #347848;\r\n    font-weight: 600;\r\n    text-decoration: none;\r\n  }\r\n\r\n  a:hover {\r\n    text-decoration: underline;\r\n  }\r\n\r\n  svg {\r\n    width: 0.85rem;\r\n    height: 0.85rem;\r\n    stroke: #8ca494;\r\n    stroke-linecap: round;\r\n    stroke-linejoin: round;\r\n    stroke-width: 1.7;\r\n  }\r\n\r\n  span {\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n  }\r\n}\r\n\r\n.info-header {\r\n  position: relative;\r\n  overflow: hidden;\r\n  padding: clamp(1.5rem, 5vw, 3rem);\r\n  background: linear-gradient(130deg, #fff 0%, #fbfdfb 62%, #eef7eb 100%);\r\n  border: 1px solid #dbe9d9;\r\n  border-top: 3px solid #3c8b49;\r\n  border-radius: 1.25rem;\r\n  box-shadow: 0 16px 38px rgb(38 80 46 / 8%);\r\n\r\n  &::after {\r\n    position: absolute;\r\n    right: -3rem;\r\n    bottom: -7rem;\r\n    width: 15rem;\r\n    aspect-ratio: 1;\r\n    border: 1px solid rgb(91 153 94 / 12%);\r\n    border-radius: 50%;\r\n    box-shadow: 0 0 0 1.5rem rgb(91 153 94 / 4%), 0 0 0 3rem rgb(91 153 94 / 3%);\r\n    content: '';\r\n    pointer-events: none;\r\n  }\r\n\r\n  .eyebrow {\r\n    color: #3c8b49;\r\n    font-size: 0.7rem;\r\n    font-weight: 800;\r\n    letter-spacing: 0.17em;\r\n  }\r\n\r\n  h1 {\r\n    position: relative;\r\n    z-index: 1;\r\n    max-width: 44rem;\r\n    margin: 0.65rem 0 0.75rem;\r\n    color: #17362a;\r\n    font-size: clamp(1.65rem, 4.5vw, 2.5rem);\r\n    font-weight: 800;\r\n    line-height: 1.3;\r\n    letter-spacing: -0.035em;\r\n  }\r\n\r\n  p {\r\n    position: relative;\r\n    z-index: 1;\r\n    max-width: 43rem;\r\n    margin: 0;\r\n    color: #536b5b;\r\n    font-size: clamp(0.92rem, 2vw, 1.04rem);\r\n    line-height: 1.8;\r\n  }\r\n}\r\n\r\n.review-notice {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 0.75rem;\r\n  margin-top: 1rem;\r\n  padding: 0.95rem 1.1rem;\r\n  color: #665020;\r\n  background: #fff9e9;\r\n  border: 1px solid #f0dfb5;\r\n  border-radius: 0.8rem;\r\n\r\n  svg {\r\n    flex: 0 0 1.15rem;\r\n    width: 1.15rem;\r\n    height: 1.15rem;\r\n    margin-top: 0.15rem;\r\n    stroke: #a8791d;\r\n    stroke-linecap: round;\r\n    stroke-width: 1.6;\r\n  }\r\n\r\n  p {\r\n    margin: 0;\r\n    font-size: 0.82rem;\r\n    line-height: 1.7;\r\n  }\r\n}\r\n\r\n.info-sections {\r\n  display: grid;\r\n  gap: 0.85rem;\r\n  margin-top: 1.25rem;\r\n}\r\n\r\n.info-card {\r\n  display: grid;\r\n  grid-template-columns: 0.35rem minmax(0, 1fr);\r\n  gap: 1rem;\r\n  padding: clamp(1rem, 3vw, 1.45rem);\r\n  background: rgb(255 255 255 / 94%);\r\n  border: 1px solid #e1ebe0;\r\n  border-radius: 0.95rem;\r\n  box-shadow: 0 6px 18px rgb(38 80 46 / 4%);\r\n\r\n  h2 {\r\n    margin: -0.15rem 0 0.4rem;\r\n    color: #1d4430;\r\n    font-size: 1rem;\r\n    font-weight: 700;\r\n  }\r\n\r\n  p {\r\n    margin: 0;\r\n    color: #52665a;\r\n    font-size: 0.9rem;\r\n    line-height: 1.8;\r\n  }\r\n}\r\n\r\n.section-mark {\r\n  width: 0.25rem;\r\n  min-height: 2.5rem;\r\n  background: linear-gradient(180deg, #a9d87c, #3c8b49);\r\n  border-radius: 99px;\r\n}\r\n\r\n.contact-cards {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 0.85rem;\r\n  margin-top: 1.25rem;\r\n}\r\n\r\n.contact-card {\r\n  display: flex;\r\n  min-width: 0;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  padding: 1.2rem;\r\n  color: inherit;\r\n  background: #fff;\r\n  border: 1px solid #dceadc;\r\n  border-radius: 0.95rem;\r\n  box-shadow: 0 8px 22px rgb(38 80 46 / 6%);\r\n  text-decoration: none;\r\n\r\n  strong {\r\n    max-width: 100%;\r\n    margin-top: 0.4rem;\r\n    color: #203d2c;\r\n    font-size: 0.87rem;\r\n    overflow-wrap: anywhere;\r\n  }\r\n\r\n  &[href]:hover {\r\n    border-color: #a8cfa8;\r\n    box-shadow: 0 11px 26px rgb(38 80 46 / 10%);\r\n  }\r\n}\r\n\r\n.contact-icon {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 2.4rem;\r\n  height: 2.4rem;\r\n  color: #317746;\r\n  background: #edf6e9;\r\n  border-radius: 0.7rem;\r\n\r\n  svg {\r\n    width: 1.3rem;\r\n    height: 1.3rem;\r\n    stroke: currentColor;\r\n    stroke-linecap: round;\r\n    stroke-linejoin: round;\r\n    stroke-width: 1.6;\r\n  }\r\n}\r\n\r\n.contact-label {\r\n  margin-top: 0.9rem;\r\n  color: #6b8071;\r\n  font-size: 0.75rem;\r\n}\r\n\r\n.info-action {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 1rem;\r\n  margin-top: 1.5rem;\r\n  padding: 1.15rem 1.3rem;\r\n  background: #edf6e9;\r\n  border: 1px solid #dcebd7;\r\n  border-radius: 0.9rem;\r\n\r\n  p {\r\n    margin: 0;\r\n    color: #395844;\r\n    font-size: 0.87rem;\r\n  }\r\n\r\n  a {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n    align-items: center;\r\n    min-height: 2.65rem;\r\n    padding: 0.55rem 0.9rem;\r\n    color: #fff;\r\n    background: linear-gradient(135deg, #3c8b49, #276d3b);\r\n    border-radius: 0.65rem;\r\n    font-size: 0.82rem;\r\n    font-weight: 700;\r\n    text-decoration: none;\r\n\r\n    &:hover {\r\n      filter: brightness(1.08);\r\n    }\r\n  }\r\n}\r\n\r\n@media (max-width: 600px) {\r\n  .contact-cards {\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\r\n\r\n  .contact-card {\r\n    display: grid;\r\n    grid-template-columns: 2.5rem minmax(0, 1fr);\r\n    align-items: center;\r\n    column-gap: 0.8rem;\r\n\r\n    .contact-icon {\r\n      grid-row: 1 / span 2;\r\n    }\r\n\r\n    .contact-label {\r\n      margin-top: 0;\r\n    }\r\n\r\n    strong {\r\n      margin-top: 0.1rem;\r\n    }\r\n  }\r\n\r\n  .info-action {\r\n    align-items: stretch;\r\n    flex-direction: column;\r\n  }\r\n}\r\n\r\n@media (max-width: 380px) {\r\n  .info-page { padding-inline:.5rem; }\r\n  .info-header,.info-card { min-width:0; overflow-wrap:anywhere; }\r\n  .info-header { padding:1.1rem; }\r\n  .info-header h1 { font-size:1.5rem; }\r\n  .info-card { grid-template-columns:.25rem minmax(0,1fr); gap:.7rem; }\r\n  .info-action { min-width:0; padding:.9rem; }\r\n  .info-action a { justify-content:center; white-space:normal; text-align:center; }\r\n}\r\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SiteInfoPage, { className: "SiteInfoPage", filePath: "src/app/components/site-info/site-info.ts", lineNumber: 15 }); })();
