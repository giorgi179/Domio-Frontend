import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { CatalogService } from '../../services/catalog';
import { LocalizationService } from '../../services/localization';
import { siteContact } from '../footer/site-contact';
import * as i0 from "@angular/core";
const _c0 = a0 => ({ name: a0 });
function ProductDetailComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 1);
    i0.ɵɵelement(1, "span")(2, "span");
    i0.ɵɵelementEnd();
} }
function ProductDetailComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 2)(1, "span", 4);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(2, "svg", 5);
    i0.ɵɵelement(3, "path", 6)(4, "path", 7);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "a", 8);
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.unavailable"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.unavailableText"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.back"));
} }
function ProductDetailComponent_Conditional_3_Conditional_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("catalog.vip"));
} }
function ProductDetailComponent_Conditional_3_For_32_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 27);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    const image_r4 = ctx_r2.$implicit;
    const ɵ$index_83_r5 = ctx_r2.$index;
    const item_r6 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", image_r4)("alt", item_r6.title + " \u2014 " + (ɵ$index_83_r5 + 1));
} }
function ProductDetailComponent_Conditional_3_For_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, ProductDetailComponent_Conditional_3_For_32_Conditional_0_Template, 1, 2, "img", 27);
} if (rf & 2) {
    const ɵ$index_83_r5 = ctx.$index;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r0.galleryIndex() === ɵ$index_83_r5 ? 0 : -1);
} }
function ProductDetailComponent_Conditional_3_Conditional_33_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 28);
    i0.ɵɵlistener("click", function ProductDetailComponent_Conditional_3_Conditional_33_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.previousImage()); });
    i0.ɵɵtext(1, "\u2039");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 29);
    i0.ɵɵlistener("click", function ProductDetailComponent_Conditional_3_Conditional_33_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.nextImage()); });
    i0.ɵɵtext(3, "\u203A");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span", 30);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-label", ctx_r0.i18n.t("detail.previousImage"));
    i0.ɵɵadvance(2);
    i0.ɵɵattribute("aria-label", ctx_r0.i18n.t("detail.nextImage"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", ctx_r0.galleryIndex() + 1, " / ", ctx_r0.galleryImages(item_r6).length);
} }
function ProductDetailComponent_Conditional_3_Conditional_34_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 32);
    i0.ɵɵlistener("click", function ProductDetailComponent_Conditional_3_Conditional_34_For_2_Template_button_click_0_listener() { const ɵ$index_100_r9 = i0.ɵɵrestoreView(_r8).$index; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.showGalleryImage(ɵ$index_100_r9)); });
    i0.ɵɵelement(1, "img", 33);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const image_r10 = ctx.$implicit;
    const ɵ$index_100_r9 = ctx.$index;
    const item_r6 = i0.ɵɵnextContext(2);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("is-active", ctx_r0.galleryIndex() === ɵ$index_100_r9);
    i0.ɵɵattribute("aria-selected", ctx_r0.galleryIndex() === ɵ$index_100_r9);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", image_r10)("alt", item_r6.title + " \u2014 " + (ɵ$index_100_r9 + 1));
} }
function ProductDetailComponent_Conditional_3_Conditional_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 16);
    i0.ɵɵrepeaterCreate(1, ProductDetailComponent_Conditional_3_Conditional_34_For_2_Template, 2, 5, "button", 31, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-label", ctx_r0.i18n.t("detail.gallery"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.galleryImages(item_r6));
} }
function ProductDetailComponent_Conditional_3_Conditional_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "small");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.landArea"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", item_r6.landAreaM2, " m\u00B2");
} }
function ProductDetailComponent_Conditional_3_Conditional_56_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "small");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.rooms"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r6.rooms);
} }
function ProductDetailComponent_Conditional_3_Conditional_57_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "small");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.bedrooms"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r6.bedrooms);
} }
function ProductDetailComponent_Conditional_3_Conditional_58_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "small");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.bathrooms"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r6.bathrooms);
} }
function ProductDetailComponent_Conditional_3_Conditional_59_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "small");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.floor"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", item_r6.floor ?? "\u2014", " / ", item_r6.totalFloors ?? "\u2014");
} }
function ProductDetailComponent_Conditional_3_Conditional_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "small");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.yearBuilt"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r6.yearBuilt);
} }
function ProductDetailComponent_Conditional_3_Conditional_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "small");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.condition"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.conditionName(item_r6.condition));
} }
function ProductDetailComponent_Conditional_3_Conditional_72_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 25);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r6.contactPhone);
} }
function ProductDetailComponent_Conditional_3_Conditional_73_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext(2);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.deposit"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind2(5, 3, item_r6.deposit, "1.0-0"), " ", item_r6.currency);
} }
function ProductDetailComponent_Conditional_3_Conditional_73_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext(2);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.pledge"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind2(5, 3, item_r6.pledgeAmount, "1.0-0"), " ", item_r6.currency);
} }
function ProductDetailComponent_Conditional_3_Conditional_73_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 26)(1, "span", 20);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(5, ProductDetailComponent_Conditional_3_Conditional_73_Conditional_5_Template, 6, 6, "div");
    i0.ɵɵconditionalCreate(6, ProductDetailComponent_Conditional_3_Conditional_73_Conditional_6_Template, 6, 6, "div");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.financial"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.additionalAmounts"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.deposit ? 5 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.pledgeAmount ? 6 : -1);
} }
function ProductDetailComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 3)(1, "nav", 9)(2, "a", 10);
    i0.ɵɵtext(3, "Domio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5, "/");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "a", 8);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "span");
    i0.ɵɵtext(9, "/");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "header", 11)(13, "div")(14, "span", 12);
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "h1");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "p")(19, "span");
    i0.ɵɵtext(20, "\u2316");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "div", 13)(23, "small");
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "strong");
    i0.ɵɵtext(26);
    i0.ɵɵpipe(27, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(28, ProductDetailComponent_Conditional_3_Conditional_28_Template, 2, 1, "span");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(29, "section", 14);
    i0.ɵɵlistener("touchstart", function ProductDetailComponent_Conditional_3_Template_section_touchstart_29_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.onGalleryTouchStart($event)); })("touchend", function ProductDetailComponent_Conditional_3_Template_section_touchend_29_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.onGalleryTouchEnd($event)); });
    i0.ɵɵelementStart(30, "div", 15);
    i0.ɵɵrepeaterCreate(31, ProductDetailComponent_Conditional_3_For_32_Template, 1, 1, null, null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵconditionalCreate(33, ProductDetailComponent_Conditional_3_Conditional_33_Template, 6, 4);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(34, ProductDetailComponent_Conditional_3_Conditional_34_Template, 3, 1, "div", 16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "div", 17)(36, "main", 18)(37, "section", 19)(38, "span", 20);
    i0.ɵɵtext(39);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "h2");
    i0.ɵɵtext(41);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "p");
    i0.ɵɵtext(43);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(44, "section", 19)(45, "span", 20);
    i0.ɵɵtext(46);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "h2");
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "div", 21)(50, "div")(51, "small");
    i0.ɵɵtext(52);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(53, "strong");
    i0.ɵɵtext(54);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(55, ProductDetailComponent_Conditional_3_Conditional_55_Template, 5, 2, "div");
    i0.ɵɵconditionalCreate(56, ProductDetailComponent_Conditional_3_Conditional_56_Template, 5, 2, "div");
    i0.ɵɵconditionalCreate(57, ProductDetailComponent_Conditional_3_Conditional_57_Template, 5, 2, "div");
    i0.ɵɵconditionalCreate(58, ProductDetailComponent_Conditional_3_Conditional_58_Template, 5, 2, "div");
    i0.ɵɵconditionalCreate(59, ProductDetailComponent_Conditional_3_Conditional_59_Template, 5, 3, "div");
    i0.ɵɵconditionalCreate(60, ProductDetailComponent_Conditional_3_Conditional_60_Template, 5, 2, "div");
    i0.ɵɵconditionalCreate(61, ProductDetailComponent_Conditional_3_Conditional_61_Template, 5, 2, "div");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(62, "aside", 22)(63, "section", 23)(64, "span", 20);
    i0.ɵɵtext(65);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(66, "h2");
    i0.ɵɵtext(67);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "p");
    i0.ɵɵtext(69);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(70, "a", 24);
    i0.ɵɵtext(71);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(72, ProductDetailComponent_Conditional_3_Conditional_72_Template, 2, 2, "a", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(73, ProductDetailComponent_Conditional_3_Conditional_73_Template, 7, 4, "section", 26);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_34_0;
    const item_r6 = ctx;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r0.i18n.t("detail.breadcrumb"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("catalog.breadcrumb"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(item_r6.title);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate2("", ctx_r0.i18n.propertyTypeName(item_r6.propertyType), " \u00B7 ", ctx_r0.i18n.dealTypeName(item_r6.dealType));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r6.title);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate3("", item_r6.address, ", ", item_r6.district, ", ", item_r6.city);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.askingPrice"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind2(27, 37, item_r6.price, "1.0-0"), " ", item_r6.currency);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(item_r6.isPromoted ? 28 : -1);
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r0.i18n.t("detail.gallery"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.galleryImages(item_r6));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.galleryImages(item_r6).length > 1 ? 33 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.galleryImages(item_r6).length > 1 ? 34 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.overview"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.description"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r6.description || ctx_r0.i18n.t("detail.noDescription"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.features"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.details"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.area"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", item_r6.areaM2, " m\u00B2");
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.landAreaM2 != null ? 55 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.rooms != null ? 56 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.bedrooms != null ? 57 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.bathrooms != null ? 58 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.floor != null || item_r6.totalFloors != null ? 59 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.yearBuilt != null ? 60 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.condition ? 61 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.interested"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.format("detail.contactOwner", i0.ɵɵpureFunction1(40, _c0, item_r6.ownerName || ctx_r0.i18n.t("account.defaultUser"))));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.askSchedule"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", ctx_r0.inquiryHref(), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("detail.sendInquiry"));
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_34_0 = ctx_r0.phoneHref(item_r6.contactPhone)) ? 72 : -1, tmp_34_0);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.deposit || item_r6.pledgeAmount ? 73 : -1);
} }
export class ProductDetailComponent {
    route = inject(ActivatedRoute);
    catalog = inject(CatalogService);
    i18n = inject(LocalizationService);
    contact = siteContact;
    product = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "product" }] : /* istanbul ignore next */ []));
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    galleryIndex = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "galleryIndex" }] : /* istanbul ignore next */ []));
    touchStartX = 0;
    constructor() {
        const id = this.route.snapshot.paramMap.get('id');
        if (!id) {
            this.error.set(true);
            this.loading.set(false);
            return;
        }
        this.catalog.listing(id).subscribe({
            next: value => this.product.set(value),
            error: () => this.error.set(true),
            complete: () => this.loading.set(false)
        });
    }
    phoneHref(phone) {
        const cleaned = (phone ?? '').replace(/[^\d+]/g, '');
        return cleaned.length >= 7 ? `tel:${cleaned}` : null;
    }
    galleryImages(item) {
        return item.images?.length
            ? item.images
            : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90'];
    }
    showGalleryImage(index) {
        const item = this.product();
        if (!item)
            return;
        const count = this.galleryImages(item).length;
        this.galleryIndex.set((index + count) % count);
    }
    previousImage() {
        this.showGalleryImage(this.galleryIndex() - 1);
    }
    nextImage() {
        this.showGalleryImage(this.galleryIndex() + 1);
    }
    onGalleryTouchStart(event) {
        this.touchStartX = event.changedTouches[0]?.clientX ?? 0;
    }
    onGalleryTouchEnd(event) {
        const endX = event.changedTouches[0]?.clientX ?? this.touchStartX;
        const distance = endX - this.touchStartX;
        if (Math.abs(distance) < 45)
            return;
        distance < 0 ? this.nextImage() : this.previousImage();
    }
    inquiryHref() {
        return `mailto:${this.contact.email}?subject=${encodeURIComponent(this.i18n.t('detail.inquirySubject'))}`;
    }
    static ɵfac = function ProductDetailComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ProductDetailComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ProductDetailComponent, selectors: [["app-product-detail"]], decls: 4, vars: 1, consts: [[1, "detail-page"], [1, "detail-loading"], [1, "detail-error"], [1, "detail-shell"], ["aria-hidden", "true"], ["viewBox", "0 0 24 24"], ["d", "m3 11 9-7 9 7v9H3v-9Z"], ["d", "M9 20v-6h6v6"], ["routerLink", "/products"], [1, "detail-breadcrumb"], ["routerLink", "/auth/home"], [1, "detail-header"], [1, "kicker"], [1, "detail-price"], [1, "property-gallery", 3, "touchstart", "touchend"], [1, "gallery-main"], ["role", "tablist", 1, "gallery-thumbnails"], [1, "detail-grid"], [1, "detail-content"], [1, "detail-card"], [1, "card-kicker"], [1, "spec-grid"], [1, "detail-aside"], [1, "contact-card"], [3, "href"], [1, "secondary", 3, "href"], [1, "detail-card", "financial"], [3, "src", "alt"], ["type", "button", 1, "gallery-arrow", "gallery-prev", 3, "click"], ["type", "button", 1, "gallery-arrow", "gallery-next", 3, "click"], [1, "gallery-count"], ["type", "button", "role", "tab", 3, "is-active"], ["type", "button", "role", "tab", 3, "click"], ["loading", "lazy", 3, "src", "alt"]], template: function ProductDetailComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵconditionalCreate(1, ProductDetailComponent_Conditional_1_Template, 3, 0, "div", 1)(2, ProductDetailComponent_Conditional_2_Template, 11, 3, "section", 2)(3, ProductDetailComponent_Conditional_3_Template, 74, 42, "section", 3);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() ? 1 : ctx.error() ? 2 : (tmp_0_0 = ctx.product()) ? 3 : -1, tmp_0_0);
        } }, dependencies: [RouterLink, DecimalPipe], styles: ["[_nghost-%COMP%]{--%NS%ink:#17362a;--%NS%muted:#718176;--%NS%green:#2f7e43;--%NS%line:#dbe7dd;display:block;color:var(--%NS%ink);background:#f7faf7;}\r\n.detail-page[_ngcontent-%COMP%]{min-height:600px}.detail-shell[_ngcontent-%COMP%]{width:min(100% - 2rem,76rem);margin:auto;padding:26px 0 70px}.detail-breadcrumb[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin-bottom:22px;color:#829087;font-size:.72rem}.detail-breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--%NS%green);text-decoration:none}.detail-breadcrumb[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\r\n.detail-header[_ngcontent-%COMP%]{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:20px}.kicker[_ngcontent-%COMP%]{color:var(--%NS%green);font-size:.68rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase}.detail-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:6px 0 8px;font-size:clamp(2rem,4vw,3.2rem);letter-spacing:-.05em}.detail-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--%NS%muted);font-size:.82rem}.detail-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--%NS%green);margin-right:5px}\r\n.detail-price[_ngcontent-%COMP%]{min-width:220px;padding:14px 16px;text-align:right;background:#fff;border:1px solid var(--%NS%line);border-radius:12px}.detail-price[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .detail-price[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.detail-price[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.68rem}.detail-price[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin:3px 0 5px;color:var(--%NS%green);font-size:1.35rem}.detail-price[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:inline-block;padding:5px 8px;color:#81631d;background:#f4e9c9;border-radius:999px;font-size:.62rem;font-weight:900}\r\n.property-gallery[_ngcontent-%COMP%]{display:grid;gap:10px}.gallery-main[_ngcontent-%COMP%]{position:relative;height:min(520px,52vw);min-height:300px;overflow:hidden;background:#edf2ed;border-radius:18px}.gallery-main[_ngcontent-%COMP%] > img[_ngcontent-%COMP%]{width:100%;height:100%;display:block;object-fit:cover}.gallery-arrow[_ngcontent-%COMP%]{position:absolute;top:50%;z-index:2;display:grid;width:46px;height:46px;place-items:center;padding:0;transform:translateY(-50%);color:#17362a;background:rgb(255 255 255 / 92%);border:1px solid rgb(255 255 255 / 70%);border-radius:50%;box-shadow:0 8px 20px rgb(18 54 41 / 18%);font:700 28px/1 Georgia,serif;cursor:pointer}.gallery-arrow[_ngcontent-%COMP%]:hover{background:#fff}.gallery-prev[_ngcontent-%COMP%]{left:18px}.gallery-next[_ngcontent-%COMP%]{right:18px}.gallery-count[_ngcontent-%COMP%]{position:absolute;right:16px;bottom:16px;padding:7px 10px;color:#fff;background:rgb(18 54 41 / 82%);border:1px solid rgb(255 255 255 / 18%);border-radius:999px;font-size:.72rem;font-weight:800}.gallery-thumbnails[_ngcontent-%COMP%]{display:flex;gap:8px;padding:2px 0 4px;overflow-x:auto;overscroll-behavior-inline:contain;scrollbar-width:thin}.gallery-thumbnails[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:0 0 94px;height:72px;overflow:hidden;padding:3px;background:#fff;border:1px solid var(--%NS%line);border-radius:10px;cursor:pointer}.gallery-thumbnails[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;display:block;object-fit:cover;border-radius:7px}.gallery-thumbnails[_ngcontent-%COMP%]   button.is-active[_ngcontent-%COMP%]{border:2px solid var(--%NS%green);box-shadow:0 5px 14px rgb(47 126 67 / 16%)}\r\n.detail-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;margin-top:18px}.detail-card[_ngcontent-%COMP%], .contact-card[_ngcontent-%COMP%]{padding:24px;background:#fff;border:1px solid var(--%NS%line);border-radius:14px}.detail-content[_ngcontent-%COMP%]{display:grid;gap:18px}.card-kicker[_ngcontent-%COMP%]{color:var(--%NS%green);font-size:.64rem;font-weight:900;letter-spacing:.12em}.detail-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .contact-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:7px 0 12px;font-size:1.25rem}.detail-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--%NS%muted);line-height:1.75}\r\n.spec-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.spec-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{min-height:72px;padding:12px;background:#f7faf7;border:1px solid #edf1ed;border-radius:9px}.spec-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .spec-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.spec-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.66rem}.spec-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:5px;font-size:.86rem}\r\n.detail-aside[_ngcontent-%COMP%]{display:grid;align-content:start;gap:18px}.contact-card[_ngcontent-%COMP%]{background:linear-gradient(145deg,#17382a,#10271e);color:#fff}.contact-card[_ngcontent-%COMP%]   .card-kicker[_ngcontent-%COMP%]{color:#b9dd96}.contact-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0 0 16px;color:#bfd0c5;font-size:.78rem}.contact-card[_ngcontent-%COMP%] > a[_ngcontent-%COMP%]{display:grid;place-items:center;min-height:44px;margin-top:8px;color:#17362a;background:#c9e49f;border-radius:8px;font-size:.78rem;font-weight:900;text-decoration:none}.contact-card[_ngcontent-%COMP%] > a.secondary[_ngcontent-%COMP%]{color:#dfeae2;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}\r\n.financial[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid #edf1ed;font-size:.78rem}.financial[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--%NS%muted)}\r\n.detail-loading[_ngcontent-%COMP%]{width:min(100% - 2rem,76rem);display:grid;grid-template-columns:2fr 1fr;margin:auto;padding:50px 0}.detail-loading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{height:420px;background:linear-gradient(90deg,#edf1ed,#f7faf7,#edf1ed);border-radius:16px}.detail-loading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child{margin-left:10px}\r\n.detail-error[_ngcontent-%COMP%]{min-height:500px;display:grid;place-items:center;align-content:center;text-align:center}.detail-error[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{width:58px;height:58px;display:grid;place-items:center;color:var(--%NS%green);background:#edf5ec;border-radius:50%;font-size:1.4rem}.detail-error[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:12px 0 5px}.detail-error[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:var(--%NS%muted)}.detail-error[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{margin-top:10px;padding:11px 16px;color:#fff;background:var(--%NS%green);border-radius:8px;text-decoration:none;font-weight:800}\r\n@media(max-width:800px){.detail-header[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column}.detail-price[_ngcontent-%COMP%]{text-align:left}.gallery-main[_ngcontent-%COMP%]{height:300px;min-height:300px}.detail-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.detail-aside[_ngcontent-%COMP%]{grid-row:1}.spec-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}\r\n@media(max-width:520px){.detail-shell[_ngcontent-%COMP%]{width:min(100% - 1.25rem,76rem)}.gallery-main[_ngcontent-%COMP%]{height:230px;min-height:230px}.gallery-arrow[_ngcontent-%COMP%]{width:40px;height:40px}.gallery-prev[_ngcontent-%COMP%]{left:10px}.gallery-next[_ngcontent-%COMP%]{right:10px}.gallery-thumbnails[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex-basis:78px;height:62px}.detail-price[_ngcontent-%COMP%]{width:100%}.spec-grid[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.detail-card[_ngcontent-%COMP%], .contact-card[_ngcontent-%COMP%]{padding:18px}}\r\n@media(max-width:380px){.detail-shell[_ngcontent-%COMP%]{width:calc(100% - 1rem)}.detail-breadcrumb[_ngcontent-%COMP%]{min-width:0;flex-wrap:wrap}.detail-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:1.75rem;overflow-wrap:anywhere}.gallery-main[_ngcontent-%COMP%]{height:210px;min-height:210px}.detail-price[_ngcontent-%COMP%]{min-width:0;overflow-wrap:anywhere}.detail-card[_ngcontent-%COMP%], .contact-card[_ngcontent-%COMP%]{min-width:0;padding:14px}.spec-grid[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}.spec-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%], .spec-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{min-width:0;overflow-wrap:anywhere}.contact-card[_ngcontent-%COMP%] > a[_ngcontent-%COMP%]{min-width:0;overflow-wrap:anywhere;text-align:center}}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProductDetailComponent, [{
        type: Component,
        args: [{ standalone: true, selector: 'app-product-detail', imports: [RouterLink, DecimalPipe], template: "<div class=\"detail-page\">\r\n  @if (loading()) {\r\n    <div class=\"detail-loading\"><span></span><span></span></div>\r\n  } @else if (error()) {\r\n    <section class=\"detail-error\"><span aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m3 11 9-7 9 7v9H3v-9Z\"/><path d=\"M9 20v-6h6v6\"/></svg></span><h1>{{ i18n.t('detail.unavailable') }}</h1><p>{{ i18n.t('detail.unavailableText') }}</p><a routerLink=\"/products\">{{ i18n.t('detail.back') }}</a></section>\r\n  } @else if (product(); as item) {\r\n    <section class=\"detail-shell\">\r\n      <nav class=\"detail-breadcrumb\" [attr.aria-label]=\"i18n.t('detail.breadcrumb')\"><a routerLink=\"/auth/home\">Domio</a><span>/</span><a routerLink=\"/products\">{{ i18n.t('catalog.breadcrumb') }}</a><span>/</span><strong>{{ item.title }}</strong></nav>\r\n      <header class=\"detail-header\">\r\n        <div><span class=\"kicker\">{{ i18n.propertyTypeName(item.propertyType) }} \u00B7 {{ i18n.dealTypeName(item.dealType) }}</span><h1>{{ item.title }}</h1><p><span>\u2316</span>{{ item.address }}, {{ item.district }}, {{ item.city }}</p></div>\r\n        <div class=\"detail-price\"><small>{{ i18n.t('detail.askingPrice') }}</small><strong>{{ item.price | number:'1.0-0' }} {{ item.currency }}</strong>@if (item.isPromoted) { <span>{{ i18n.t('catalog.vip') }}</span> }</div>\r\n      </header>\r\n\r\n      <section\r\n        class=\"property-gallery\"\r\n        [attr.aria-label]=\"i18n.t('detail.gallery')\"\r\n        (touchstart)=\"onGalleryTouchStart($event)\"\r\n        (touchend)=\"onGalleryTouchEnd($event)\"\r\n      >\r\n        <div class=\"gallery-main\">\r\n          @for (image of galleryImages(item); track image; let i = $index) {\r\n            @if (galleryIndex() === i) {\r\n              <img [src]=\"image\" [alt]=\"item.title + ' \u2014 ' + (i + 1)\" />\r\n            }\r\n          }\r\n          @if (galleryImages(item).length > 1) {\r\n            <button class=\"gallery-arrow gallery-prev\" type=\"button\" [attr.aria-label]=\"i18n.t('detail.previousImage')\" (click)=\"previousImage()\">\u2039</button>\r\n            <button class=\"gallery-arrow gallery-next\" type=\"button\" [attr.aria-label]=\"i18n.t('detail.nextImage')\" (click)=\"nextImage()\">\u203A</button>\r\n            <span class=\"gallery-count\">{{ galleryIndex() + 1 }} / {{ galleryImages(item).length }}</span>\r\n          }\r\n        </div>\r\n        @if (galleryImages(item).length > 1) {\r\n          <div class=\"gallery-thumbnails\" role=\"tablist\" [attr.aria-label]=\"i18n.t('detail.gallery')\">\r\n            @for (image of galleryImages(item); track image; let i = $index) {\r\n              <button\r\n                type=\"button\"\r\n                role=\"tab\"\r\n                [attr.aria-selected]=\"galleryIndex() === i\"\r\n                [class.is-active]=\"galleryIndex() === i\"\r\n                (click)=\"showGalleryImage(i)\"\r\n              >\r\n                <img [src]=\"image\" [alt]=\"item.title + ' \u2014 ' + (i + 1)\" loading=\"lazy\" />\r\n              </button>\r\n            }\r\n          </div>\r\n        }\r\n      </section>\r\n\r\n      <div class=\"detail-grid\">\r\n        <main class=\"detail-content\">\r\n          <section class=\"detail-card\"><span class=\"card-kicker\">{{ i18n.t('detail.overview') }}</span><h2>{{ i18n.t('detail.description') }}</h2><p>{{ item.description || i18n.t('detail.noDescription') }}</p></section>\r\n          <section class=\"detail-card\"><span class=\"card-kicker\">{{ i18n.t('detail.features') }}</span><h2>{{ i18n.t('detail.details') }}</h2><div class=\"spec-grid\">\r\n            <div><small>{{ i18n.t('detail.area') }}</small><strong>{{ item.areaM2 }} m\u00B2</strong></div>\r\n            @if (item.landAreaM2 != null) { <div><small>{{ i18n.t('detail.landArea') }}</small><strong>{{ item.landAreaM2 }} m\u00B2</strong></div> }\r\n            @if (item.rooms != null) { <div><small>{{ i18n.t('detail.rooms') }}</small><strong>{{ item.rooms }}</strong></div> }\r\n            @if (item.bedrooms != null) { <div><small>{{ i18n.t('detail.bedrooms') }}</small><strong>{{ item.bedrooms }}</strong></div> }\r\n            @if (item.bathrooms != null) { <div><small>{{ i18n.t('detail.bathrooms') }}</small><strong>{{ item.bathrooms }}</strong></div> }\r\n            @if (item.floor != null || item.totalFloors != null) { <div><small>{{ i18n.t('detail.floor') }}</small><strong>{{ item.floor ?? '\u2014' }} / {{ item.totalFloors ?? '\u2014' }}</strong></div> }\r\n            @if (item.yearBuilt != null) { <div><small>{{ i18n.t('detail.yearBuilt') }}</small><strong>{{ item.yearBuilt }}</strong></div> }\r\n            @if (item.condition) { <div><small>{{ i18n.t('detail.condition') }}</small><strong>{{ i18n.conditionName(item.condition) }}</strong></div> }\r\n          </div></section>\r\n        </main>\r\n        <aside class=\"detail-aside\">\r\n          <section class=\"contact-card\"><span class=\"card-kicker\">{{ i18n.t('detail.interested') }}</span><h2>{{ i18n.format('detail.contactOwner', { name: item.ownerName || i18n.t('account.defaultUser') }) }}</h2><p>{{ i18n.t('detail.askSchedule') }}</p><a [href]=\"inquiryHref()\">{{ i18n.t('detail.sendInquiry') }}</a>@if (phoneHref(item.contactPhone); as tel) { <a class=\"secondary\" [href]=\"tel\">{{ item.contactPhone }}</a> }</section>\r\n          @if (item.deposit || item.pledgeAmount) {\r\n            <section class=\"detail-card financial\"><span class=\"card-kicker\">{{ i18n.t('detail.financial') }}</span><h2>{{ i18n.t('detail.additionalAmounts') }}</h2>@if (item.deposit) { <div><span>{{ i18n.t('detail.deposit') }}</span><strong>{{ item.deposit | number:'1.0-0' }} {{ item.currency }}</strong></div>}@if (item.pledgeAmount) { <div><span>{{ i18n.t('detail.pledge') }}</span><strong>{{ item.pledgeAmount | number:'1.0-0' }} {{ item.currency }}</strong></div>}</section>\r\n          }\r\n        </aside>\r\n      </div>\r\n    </section>\r\n  }\r\n</div>\r\n", styles: [":host{--ink:#17362a;--muted:#718176;--green:#2f7e43;--line:#dbe7dd;display:block;color:var(--ink);background:#f7faf7;}\r\n.detail-page{min-height:600px}.detail-shell{width:min(100% - 2rem,76rem);margin:auto;padding:26px 0 70px}.detail-breadcrumb{display:flex;align-items:center;gap:8px;margin-bottom:22px;color:#829087;font-size:.72rem}.detail-breadcrumb a{color:var(--green);text-decoration:none}.detail-breadcrumb strong{max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\r\n.detail-header{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:20px}.kicker{color:var(--green);font-size:.68rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase}.detail-header h1{margin:6px 0 8px;font-size:clamp(2rem,4vw,3.2rem);letter-spacing:-.05em}.detail-header p{margin:0;color:var(--muted);font-size:.82rem}.detail-header p span{color:var(--green);margin-right:5px}\r\n.detail-price{min-width:220px;padding:14px 16px;text-align:right;background:#fff;border:1px solid var(--line);border-radius:12px}.detail-price small,.detail-price strong{display:block}.detail-price small{color:var(--muted);font-size:.68rem}.detail-price strong{margin:3px 0 5px;color:var(--green);font-size:1.35rem}.detail-price span{display:inline-block;padding:5px 8px;color:#81631d;background:#f4e9c9;border-radius:999px;font-size:.62rem;font-weight:900}\r\n.property-gallery{display:grid;gap:10px}.gallery-main{position:relative;height:min(520px,52vw);min-height:300px;overflow:hidden;background:#edf2ed;border-radius:18px}.gallery-main>img{width:100%;height:100%;display:block;object-fit:cover}.gallery-arrow{position:absolute;top:50%;z-index:2;display:grid;width:46px;height:46px;place-items:center;padding:0;transform:translateY(-50%);color:#17362a;background:rgb(255 255 255 / 92%);border:1px solid rgb(255 255 255 / 70%);border-radius:50%;box-shadow:0 8px 20px rgb(18 54 41 / 18%);font:700 28px/1 Georgia,serif;cursor:pointer}.gallery-arrow:hover{background:#fff}.gallery-prev{left:18px}.gallery-next{right:18px}.gallery-count{position:absolute;right:16px;bottom:16px;padding:7px 10px;color:#fff;background:rgb(18 54 41 / 82%);border:1px solid rgb(255 255 255 / 18%);border-radius:999px;font-size:.72rem;font-weight:800}.gallery-thumbnails{display:flex;gap:8px;padding:2px 0 4px;overflow-x:auto;overscroll-behavior-inline:contain;scrollbar-width:thin}.gallery-thumbnails button{flex:0 0 94px;height:72px;overflow:hidden;padding:3px;background:#fff;border:1px solid var(--line);border-radius:10px;cursor:pointer}.gallery-thumbnails button img{width:100%;height:100%;display:block;object-fit:cover;border-radius:7px}.gallery-thumbnails button.is-active{border:2px solid var(--green);box-shadow:0 5px 14px rgb(47 126 67 / 16%)}\r\n.detail-grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;margin-top:18px}.detail-card,.contact-card{padding:24px;background:#fff;border:1px solid var(--line);border-radius:14px}.detail-content{display:grid;gap:18px}.card-kicker{color:var(--green);font-size:.64rem;font-weight:900;letter-spacing:.12em}.detail-card h2,.contact-card h2{margin:7px 0 12px;font-size:1.25rem}.detail-card p{margin:0;color:var(--muted);line-height:1.75}\r\n.spec-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.spec-grid div{min-height:72px;padding:12px;background:#f7faf7;border:1px solid #edf1ed;border-radius:9px}.spec-grid small,.spec-grid strong{display:block}.spec-grid small{color:var(--muted);font-size:.66rem}.spec-grid strong{margin-top:5px;font-size:.86rem}\r\n.detail-aside{display:grid;align-content:start;gap:18px}.contact-card{background:linear-gradient(145deg,#17382a,#10271e);color:#fff}.contact-card .card-kicker{color:#b9dd96}.contact-card p{margin:0 0 16px;color:#bfd0c5;font-size:.78rem}.contact-card>a{display:grid;place-items:center;min-height:44px;margin-top:8px;color:#17362a;background:#c9e49f;border-radius:8px;font-size:.78rem;font-weight:900;text-decoration:none}.contact-card>a.secondary{color:#dfeae2;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}\r\n.financial div{display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid #edf1ed;font-size:.78rem}.financial div span{color:var(--muted)}\r\n.detail-loading{width:min(100% - 2rem,76rem);display:grid;grid-template-columns:2fr 1fr;margin:auto;padding:50px 0}.detail-loading span{height:420px;background:linear-gradient(90deg,#edf1ed,#f7faf7,#edf1ed);border-radius:16px}.detail-loading span:last-child{margin-left:10px}\r\n.detail-error{min-height:500px;display:grid;place-items:center;align-content:center;text-align:center}.detail-error>span{width:58px;height:58px;display:grid;place-items:center;color:var(--green);background:#edf5ec;border-radius:50%;font-size:1.4rem}.detail-error h1{margin:12px 0 5px}.detail-error p{color:var(--muted)}.detail-error a{margin-top:10px;padding:11px 16px;color:#fff;background:var(--green);border-radius:8px;text-decoration:none;font-weight:800}\r\n@media(max-width:800px){.detail-header{align-items:flex-start;flex-direction:column}.detail-price{text-align:left}.gallery-main{height:300px;min-height:300px}.detail-grid{grid-template-columns:1fr}.detail-aside{grid-row:1}.spec-grid{grid-template-columns:repeat(2,1fr)}}\r\n@media(max-width:520px){.detail-shell{width:min(100% - 1.25rem,76rem)}.gallery-main{height:230px;min-height:230px}.gallery-arrow{width:40px;height:40px}.gallery-prev{left:10px}.gallery-next{right:10px}.gallery-thumbnails button{flex-basis:78px;height:62px}.detail-price{width:100%}.spec-grid{grid-template-columns:1fr 1fr}.detail-card,.contact-card{padding:18px}}\r\n@media(max-width:380px){.detail-shell{width:calc(100% - 1rem)}.detail-breadcrumb{min-width:0;flex-wrap:wrap}.detail-header h1{font-size:1.75rem;overflow-wrap:anywhere}.gallery-main{height:210px;min-height:210px}.detail-price{min-width:0;overflow-wrap:anywhere}.detail-card,.contact-card{min-width:0;padding:14px}.spec-grid{grid-template-columns:minmax(0,1fr)}.spec-grid div,.spec-grid strong{min-width:0;overflow-wrap:anywhere}.contact-card>a{min-width:0;overflow-wrap:anywhere;text-align:center}}\r\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ProductDetailComponent, { className: "ProductDetailComponent", filePath: "src/app/components/products/product-detail.ts", lineNumber: 16 }); })();
