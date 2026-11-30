import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LocalizationService } from '../../services/localization';
import { AuthService } from '../../services/auth';
import { CatalogService } from '../../services/catalog';
import { siteContact } from '../footer/site-contact';
import { CustomSelectComponent } from '../shared/custom-select';
import { LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES } from '../../models/listing-options';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _c0 = a0 => ["/products", a0];
const _forTrack0 = ($index, $item) => $item.key;
const _forTrack1 = ($index, $item) => $item.id;
const _forTrack2 = ($index, $item) => $item.city;
function Home_Conditional_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl", 23)(1, "div")(2, "dt");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "dd");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div")(8, "dt");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "dd");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div")(14, "dt");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "dd");
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "number");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const s_r1 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.stats.listings"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(6, 6, s_r1.activeListings));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.stats.cities"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(12, 8, s_r1.cityCount));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.stats.agents"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(18, 10, s_r1.activeAgents));
} }
function Home_Conditional_38_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 47);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.call"));
} }
function Home_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 24);
    i0.ɵɵelement(1, "img", 43);
    i0.ɵɵelementStart(2, "div", 44)(3, "span", 45);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 46)(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(11, Home_Conditional_38_Conditional_11_Template, 2, 2, "a", 47);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_7_0;
    const hero_r3 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r1.image(hero_r3))("alt", hero_r3.title);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", hero_r3.city, "", hero_r3.district ? ", " + hero_r3.district : "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(hero_r3.title);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind2(10, 8, hero_r3.price, "1.0-0"), " ", hero_r3.currency);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional((tmp_7_0 = ctx_r1.phoneHref(hero_r3.contactPhone)) ? 11 : -1, tmp_7_0);
} }
function Home_Conditional_67_For_9_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const listing_r4 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", listing_r4.areaM2, " \u10DB\u00B2");
} }
function Home_Conditional_67_For_9_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const listing_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", listing_r4.rooms, " ", ctx_r1.i18n.t("home.rooms"));
} }
function Home_Conditional_67_For_9_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const listing_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("", listing_r4.floor, "", listing_r4.totalFloors ? "/" + listing_r4.totalFloors : "", " ", ctx_r1.i18n.t("home.floor"));
} }
function Home_Conditional_67_For_9_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 61);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(1, "svg", 13);
    i0.ɵɵelement(2, "path", 63);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const listing_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
    i0.ɵɵattribute("aria-label", ctx_r1.i18n.t("home.call") + ": " + listing_r4.contactPhone);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", listing_r4.contactPhone, " ");
} }
function Home_Conditional_67_For_9_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 62);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.noPhone"));
} }
function Home_Conditional_67_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 50)(1, "a", 51);
    i0.ɵɵelement(2, "img", 52);
    i0.ɵɵelementStart(3, "span", 53);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span", 54);
    i0.ɵɵtext(6, "VIP");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 55)(8, "p", 56);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "h3")(11, "a", 57);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "ul", 58);
    i0.ɵɵconditionalCreate(14, Home_Conditional_67_For_9_Conditional_14_Template, 2, 1, "li");
    i0.ɵɵconditionalCreate(15, Home_Conditional_67_For_9_Conditional_15_Template, 2, 2, "li");
    i0.ɵɵconditionalCreate(16, Home_Conditional_67_For_9_Conditional_16_Template, 2, 3, "li");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 59)(18, "strong", 60);
    i0.ɵɵtext(19);
    i0.ɵɵpipe(20, "number");
    i0.ɵɵelementStart(21, "small");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(23, Home_Conditional_67_For_9_Conditional_23_Template, 4, 3, "a", 61)(24, Home_Conditional_67_For_9_Conditional_24_Template, 2, 1, "span", 62);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_26_0;
    const listing_r4 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵattribute("data-vip-level", listing_r4.promotionLevel)("data-vip-placement", listing_r4.promotionPlacement);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(20, _c0, listing_r4.id));
    i0.ɵɵattribute("aria-label", listing_r4.title);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r1.image(listing_r4))("alt", listing_r4.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.dealLabel(listing_r4.dealType));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("", listing_r4.city, "", listing_r4.district ? ", " + listing_r4.district : "");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(22, _c0, listing_r4.id));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(listing_r4.title);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(listing_r4.areaM2 ? 14 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(listing_r4.rooms ? 15 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(listing_r4.floor ? 16 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(20, 17, listing_r4.price, "1.0-0"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(listing_r4.currency);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_26_0 = ctx_r1.phoneHref(listing_r4.contactPhone)) ? 23 : 24, tmp_26_0);
} }
function Home_Conditional_67_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 29)(1, "div", 31)(2, "div")(3, "h2", 48);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "div", 49);
    i0.ɵɵrepeaterCreate(8, Home_Conditional_67_For_9_Template, 25, 24, "article", 50, _forTrack1);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.vipTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.vipSubtitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.homeVipListings());
} }
function Home_For_74_Case_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 68);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Case_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 69)(2, "path", 70);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Case_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 71);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Case_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 72);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Case_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 73);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Case_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 74)(2, "path", 75);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Case_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 76);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Case_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 77)(2, "path", 78);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Case_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 66);
    i0.ɵɵelement(1, "path", 79)(2, "path", 80);
    i0.ɵɵelementEnd();
} }
function Home_For_74_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 64);
    i0.ɵɵlistener("click", function Home_For_74_Template_button_click_0_listener() { const category_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openCategory(category_r6.key)); });
    i0.ɵɵelementStart(1, "span", 65);
    i0.ɵɵconditionalCreate(2, Home_For_74_Case_2_Template, 2, 0, "svg", 66)(3, Home_For_74_Case_3_Template, 3, 0, "svg", 66)(4, Home_For_74_Case_4_Template, 2, 0, "svg", 66)(5, Home_For_74_Case_5_Template, 2, 0, "svg", 66)(6, Home_For_74_Case_6_Template, 2, 0, "svg", 66)(7, Home_For_74_Case_7_Template, 3, 0, "svg", 66)(8, Home_For_74_Case_8_Template, 2, 0, "svg", 66)(9, Home_For_74_Case_9_Template, 3, 0, "svg", 66)(10, Home_For_74_Case_10_Template, 3, 0, "svg", 66);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "span", 67)(12, "strong");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "small");
    i0.ɵɵtext(15);
    i0.ɵɵpipe(16, "number");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_10_0;
    const category_r6 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵconditional((tmp_10_0 = category_r6.key) === "Apartment" ? 2 : tmp_10_0 === "House" ? 3 : tmp_10_0 === "Cottage" ? 4 : tmp_10_0 === "Commercial" ? 5 : tmp_10_0 === "Office" ? 6 : tmp_10_0 === "Warehouse" ? 7 : tmp_10_0 === "Hotel" ? 8 : tmp_10_0 === "Garage" ? 9 : 10);
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate(ctx_r1.categoryName(category_r6.key));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(16, 4, category_r6.count), " ", ctx_r1.i18n.t("home.listings"));
} }
function Home_Conditional_75_For_11_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 86);
    i0.ɵɵlistener("click", function Home_Conditional_75_For_11_Template_button_click_0_listener() { const city_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openCity(city_r9.city)); });
    i0.ɵɵelementStart(1, "span", 87);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 88)(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(9, "svg", 89);
    i0.ɵɵelement(10, "path", 90);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const city_r9 = ctx.$implicit;
    const ɵ$index_337_r10 = ctx.$index;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵattribute("data-index", ɵ$index_337_r10 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("0", ɵ$index_337_r10 + 1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(city_r9.city);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(8, 5, city_r9.count), " ", ctx_r1.i18n.t("home.listings"));
} }
function Home_Conditional_75_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 35)(1, "div", 31)(2, "div")(3, "span", 81);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2", 82);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 83);
    i0.ɵɵlistener("click", function Home_Conditional_75_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.submitSearch()); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 84);
    i0.ɵɵrepeaterCreate(10, Home_Conditional_75_For_11_Template, 11, 7, "button", 85, _forTrack2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.citiesKicker"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.citiesTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.viewAll"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.topCities());
} }
function Home_Conditional_76_Conditional_7_For_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 94);
    i0.ɵɵelement(1, "div", 95);
    i0.ɵɵelementStart(2, "div", 55);
    i0.ɵɵelement(3, "i")(4, "i")(5, "i");
    i0.ɵɵelementEnd()();
} }
function Home_Conditional_76_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, Home_Conditional_76_Conditional_7_For_1_Template, 6, 0, "div", 94, i0.ɵɵrepeaterTrackByIdentity);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵrepeater(ctx_r1.skeletons);
} }
function Home_Conditional_76_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 93)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 96);
    i0.ɵɵlistener("click", function Home_Conditional_76_Conditional_8_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.loadListings()); });
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.loadError"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.retry"));
} }
function Home_Conditional_76_Conditional_9_For_1_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const listing_r12 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", listing_r12.areaM2, " \u10DB\u00B2");
} }
function Home_Conditional_76_Conditional_9_For_1_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const listing_r12 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", listing_r12.rooms, " ", ctx_r1.i18n.t("home.rooms"));
} }
function Home_Conditional_76_Conditional_9_For_1_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const listing_r12 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("", listing_r12.floor, "", listing_r12.totalFloors ? "/" + listing_r12.totalFloors : "", " ", ctx_r1.i18n.t("home.floor"));
} }
function Home_Conditional_76_Conditional_9_For_1_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 61);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(1, "svg", 13);
    i0.ɵɵelement(2, "path", 63);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const listing_r12 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
    i0.ɵɵattribute("aria-label", ctx_r1.i18n.t("home.call") + ": " + listing_r12.contactPhone);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", listing_r12.contactPhone, " ");
} }
function Home_Conditional_76_Conditional_9_For_1_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 62);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.noPhone"));
} }
function Home_Conditional_76_Conditional_9_For_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 50)(1, "a", 51);
    i0.ɵɵelement(2, "img", 52);
    i0.ɵɵelementStart(3, "span", 53);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 55)(6, "p", 56);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "h3")(9, "a", 57);
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "ul", 58);
    i0.ɵɵconditionalCreate(12, Home_Conditional_76_Conditional_9_For_1_Conditional_12_Template, 2, 1, "li");
    i0.ɵɵconditionalCreate(13, Home_Conditional_76_Conditional_9_For_1_Conditional_13_Template, 2, 2, "li");
    i0.ɵɵconditionalCreate(14, Home_Conditional_76_Conditional_9_For_1_Conditional_14_Template, 2, 3, "li");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 59)(16, "strong", 60);
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "number");
    i0.ɵɵelementStart(19, "small");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(21, Home_Conditional_76_Conditional_9_For_1_Conditional_21_Template, 4, 3, "a", 61)(22, Home_Conditional_76_Conditional_9_For_1_Conditional_22_Template, 2, 1, "span", 62);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_25_0;
    const listing_r12 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(18, _c0, listing_r12.id));
    i0.ɵɵattribute("aria-label", listing_r12.title);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r1.image(listing_r12))("alt", listing_r12.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.dealLabel(listing_r12.dealType));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", listing_r12.city, "", listing_r12.district ? ", " + listing_r12.district : "");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(20, _c0, listing_r12.id));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(listing_r12.title);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(listing_r12.areaM2 ? 12 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(listing_r12.rooms ? 13 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(listing_r12.floor ? 14 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(18, 15, listing_r12.price, "1.0-0"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(listing_r12.currency);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_25_0 = ctx_r1.phoneHref(listing_r12.contactPhone)) ? 21 : 22, tmp_25_0);
} }
function Home_Conditional_76_Conditional_9_ForEmpty_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 97)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.noListings"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.noListingsText"));
} }
function Home_Conditional_76_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, Home_Conditional_76_Conditional_9_For_1_Template, 23, 22, "article", 50, _forTrack1, false, Home_Conditional_76_Conditional_9_ForEmpty_2_Template, 5, 2, "div", 97);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵrepeater(ctx_r1.featuredListings());
} }
function Home_Conditional_76_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 36)(1, "div", 31)(2, "h2", 91);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "a", 92);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div", 49);
    i0.ɵɵconditionalCreate(7, Home_Conditional_76_Conditional_7_Template, 2, 0)(8, Home_Conditional_76_Conditional_8_Template, 5, 2, "div", 93)(9, Home_Conditional_76_Conditional_9_Template, 3, 1);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.featuredTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.viewAll"));
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-busy", ctx_r1.loading());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.loading() ? 7 : ctx_r1.failed() ? 8 : 9);
} }
function Home_Conditional_77_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 37)(1, "div", 98)(2, "div", 99)(3, "span", 81);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2", 100);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "a", 101);
    i0.ɵɵtext(10);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(11, "svg", 89);
    i0.ɵɵelement(12, "path", 90);
    i0.ɵɵelementEnd()()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(13, "div", 102)(14, "article")(15, "strong");
    i0.ɵɵtext(16);
    i0.ɵɵpipe(17, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "span");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "article")(21, "strong");
    i0.ɵɵtext(22);
    i0.ɵɵpipe(23, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "span");
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(26, "article")(27, "strong");
    i0.ɵɵtext(28);
    i0.ɵɵpipe(29, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "span");
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const market_r13 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.marketKicker"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.marketTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.marketText"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.i18n.t("home.marketAction"), " ");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(17, 10, market_r13.activeListings));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.stats.listings"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(23, 12, market_r13.cityCount));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.stats.cities"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(29, 14, market_r13.activeAgents));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.stats.agents"));
} }
function Home_Conditional_99_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h2");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 103);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.ctaTitle"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", ctx_r1.currentRole() === "agent" ? "/agent" : "/admin");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.panel"));
} }
function Home_Conditional_100_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "a", 104);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.agent.title"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("home.agent.text"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", ctx_r1.supportPhoneHref, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.supportPhone);
} }
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80';
export class Home {
    i18n = inject(LocalizationService);
    auth = inject(AuthService);
    catalog = inject(CatalogService);
    router = inject(Router);
    destroyRef = inject(DestroyRef);
    supportPhone = siteContact.phone;
    supportPhoneHref = `tel:${siteContact.phone.replace(/[^\d+]/g, '')}`;
    // ძებნის ფორმა
    searchLocation = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchLocation" }] : /* istanbul ignore next */ []));
    dealType = signal('Sale', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dealType" }] : /* istanbul ignore next */ []));
    dealTypes = LISTING_DEAL_TYPES;
    propertyType = signal('Apartment', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "propertyType" }] : /* istanbul ignore next */ []));
    propertyTypes = LISTING_PROPERTY_TYPES;
    dealOptions = computed(() => this.dealTypes.map(type => ({ value: type, label: this.i18n.dealTypeName(type) })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dealOptions" }] : /* istanbul ignore next */ []));
    propertyOptions = computed(() => this.propertyTypes.map(type => ({ value: type, label: this.i18n.propertyTypeName(type) })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "propertyOptions" }] : /* istanbul ignore next */ []));
    // მონაცემები
    listings = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "listings" }] : /* istanbul ignore next */ []));
    summary = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "summary" }] : /* istanbul ignore next */ []));
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    failed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "failed" }] : /* istanbul ignore next */ []));
    skeletons = [1, 2, 3, 4, 5, 6];
    // როლი (მხოლოდ Admin/Agent-ს უჩანს პანელის ღილაკი)
    currentRole = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "currentRole" }] : /* istanbul ignore next */ []));
    canManageListings = computed(() => ['admin', 'agent'].includes(this.currentRole()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "canManageListings" }] : /* istanbul ignore next */ []));
    vipListings = computed(() => this.listings()
        .filter(listing => (listing.promotionLevel ?? 0) > 0 && !!listing.promotionPackageCode && this.promotionIsCurrent(listing)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "vipListings" }] : /* istanbul ignore next */ []));
    homeVipListings = computed(() => this.vipListings(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "homeVipListings" }] : /* istanbul ignore next */ []));
    featuredListings = computed(() => this.listings().filter(listing => !this.vipListings().includes(listing)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "featuredListings" }] : /* istanbul ignore next */ []));
    showcase = computed(() => this.featuredListings()[0] ?? null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showcase" }] : /* istanbul ignore next */ []));
    categories = computed(() => {
        const counts = this.summary()?.propertyTypes ?? [];
        return this.propertyTypes.map(key => ({
            key,
            count: counts.find(c => c.propertyType.toLowerCase() === key.toLowerCase())?.count ?? 0,
        }));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "categories" }] : /* istanbul ignore next */ []));
    topCities = computed(() => [...(this.summary()?.cities ?? [])]
        .sort((a, b) => b.count - a.count)
        .slice(0, 6), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topCities" }] : /* istanbul ignore next */ []));
    constructor() {
        this.loadListings();
        this.catalog
            .summary()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({ next: value => this.summary.set(value), error: () => this.summary.set(null) });
        if (this.auth.currentSession) {
            this.auth
                .getCurrentUser()
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe({
                next: user => this.currentRole.set(user.role?.trim().toLowerCase() ?? ''),
                error: () => this.currentRole.set(''),
            });
        }
    }
    loadListings() {
        this.loading.set(true);
        this.failed.set(false);
        this.catalog
            .listings({ pageSize: 6 })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: page => {
                this.listings.set(page.items ?? []);
                this.loading.set(false);
            },
            error: () => {
                this.failed.set(true);
                this.loading.set(false);
            },
        });
    }
    submitSearch() {
        this.goToCatalog(this.propertyType());
    }
    openCategory(key) {
        this.propertyType.set(key);
        this.goToCatalog(key);
    }
    openCity(city) {
        void this.router.navigate(['/products'], {
            queryParams: {
                dealType: this.dealType(),
                propertyType: this.propertyType(),
                search: city,
            },
        });
    }
    goToCatalog(property) {
        void this.router.navigate(['/products'], {
            queryParams: {
                dealType: this.dealType(),
                propertyType: property,
                search: this.searchLocation().trim() || null,
            },
        });
    }
    categoryName(key) {
        return this.i18n.propertyTypeName(key);
    }
    dealLabel(dealType) {
        return this.i18n.t(dealType?.toLowerCase() === 'rent' ? 'home.rent' : 'home.buy');
    }
    image(listing) {
        return listing.mainImageUrl || FALLBACK_IMAGE;
    }
    phoneHref(phone) {
        const cleaned = (phone ?? '').replace(/[^\d+]/g, '');
        return cleaned.length >= 7 ? `tel:${cleaned}` : null;
    }
    isActiveVip(listing) {
        return this.vipListings().includes(listing);
    }
    promotionIsCurrent(listing) {
        return !listing.promotionExpiresAt || new Date(listing.promotionExpiresAt).getTime() > Date.now();
    }
    static ɵfac = function Home_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Home)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Home, selectors: [["app-home"]], decls: 101, vars: 40, consts: [[1, "home-page"], ["aria-labelledby", "home-title", 1, "hero"], [1, "hero-shell"], [1, "hero-main"], [1, "hero-eyebrow"], ["id", "home-title"], [1, "hero-lead"], [1, "search-panel", 3, "submit"], [1, "deal-type-select"], ["name", "deal", 3, "valueChange", "options", "value", "ariaLabel"], [1, "search-fields"], [1, "search-field"], [1, "field-control"], ["viewBox", "0 0 24 24", "aria-hidden", "true"], ["d", "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"], ["cx", "12", "cy", "10", "r", "2.5"], ["type", "search", "name", "location", "autocomplete", "off", 3, "ngModelChange", "ngModel", "placeholder"], ["d", "m3 11 9-7 9 7v9H3v-9Z"], ["d", "M9 20v-6h6v6"], ["name", "property", 3, "valueChange", "options", "value", "ariaLabel"], ["type", "submit", 1, "search-button"], ["cx", "11", "cy", "11", "r", "6"], ["d", "m16 16 5 5"], [1, "hero-stats"], [1, "showcase"], [1, "trust-strip", 3, "aria-label"], ["aria-hidden", "true", 1, "trust-icon"], ["viewBox", "0 0 24 24"], ["d", "m5 12 4 4 10-10"], ["aria-labelledby", "vip-title", 1, "section", "vip-section"], ["aria-labelledby", "categories-title", 1, "section"], [1, "section-heading"], ["id", "categories-title"], [1, "category-grid"], ["type", "button", 1, "category-card"], ["aria-labelledby", "cities-title", 1, "section", "city-section"], ["id", "featured", "aria-labelledby", "featured-title", 1, "section", "featured"], ["aria-labelledby", "market-title", 1, "market-panel"], ["aria-labelledby", "how-title", 1, "section", "how"], ["id", "how-title"], [1, "steps"], [1, "cta"], [1, "cta-shell"], [3, "src", "alt"], [1, "showcase-info"], [1, "showcase-where"], [1, "showcase-row"], [1, "call-btn", "call-btn-light", 3, "href"], ["id", "vip-title"], [1, "listing-grid"], [1, "listing-card"], [1, "listing-image", 3, "routerLink"], ["loading", "lazy", 3, "src", "alt"], [1, "badge", "badge-deal"], [1, "badge", "badge-vip"], [1, "listing-body"], [1, "listing-location"], [3, "routerLink"], [1, "specs"], [1, "listing-footer"], [1, "price"], [1, "call-btn", 3, "href"], [1, "no-phone"], ["d", "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"], ["type", "button", 1, "category-card", 3, "click"], [1, "category-icon"], ["viewBox", "0 0 32 32", "aria-hidden", "true"], [1, "category-text"], ["d", "M7 28V7h18v21M12 12h3M20 12h1M12 17h3M20 17h1M12 22h3M20 22h1M4 28h24"], ["d", "m4 15 12-10 12 10v13H4V15Z"], ["d", "M12 28v-9h8v9"], ["d", "m4 16 12-11 12 11M7 14v14h18V14M13 28v-9h6v9"], ["d", "M5 28V10h22v18M10 14h4M18 14h4M10 20h4M18 20h4M13 28v-4h6v4"], ["d", "M7 28V5h18v23M11 10h3M18 10h3M11 16h3M18 16h3M11 22h3M18 22h3"], ["d", "M4 13 16 5l12 8v15H4V13Z"], ["d", "M9 17h14v11H9z"], ["d", "M7 28V5h18v23M11 10h3M18 10h3M11 16h3M18 16h3M13 28v-6h6v6"], ["d", "m4 13 12-8 12 8v15H4V13Z"], ["d", "M9 17h14v11H9zM12 20h8"], ["d", "M6 26 12 8l5 12 4-8 5 14H6Z"], ["d", "M5 26h22"], [1, "section-kicker"], ["id", "cities-title"], ["type", "button", 1, "view-all", "text-button", 3, "click"], [1, "city-grid"], ["type", "button", 1, "city-card"], ["type", "button", 1, "city-card", 3, "click"], [1, "city-index"], [1, "city-copy"], ["viewBox", "0 0 20 20", "aria-hidden", "true"], ["d", "M4 10h11m-4-4 4 4-4 4"], ["id", "featured-title"], ["routerLink", "/products", 1, "view-all"], ["role", "alert", 1, "listing-state"], ["aria-hidden", "true", 1, "listing-card", "skeleton"], [1, "listing-image"], ["type", "button", 3, "click"], [1, "listing-state"], [1, "market-shell"], [1, "market-copy"], ["id", "market-title"], ["routerLink", "/products", 1, "market-link"], [1, "market-stats"], [1, "cta-link", 3, "routerLink"], [1, "cta-link", 3, "href"]], template: function Home_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "section", 1)(2, "div", 2)(3, "div", 3)(4, "span", 4);
            i0.ɵɵtext(5);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "h1", 5);
            i0.ɵɵtext(7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "p", 6);
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "form", 7);
            i0.ɵɵlistener("submit", function Home_Template_form_submit_10_listener($event) { $event.preventDefault(); return ctx.submitSearch(); });
            i0.ɵɵelementStart(11, "label", 8)(12, "span");
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "app-custom-select", 9);
            i0.ɵɵlistener("valueChange", function Home_Template_app_custom_select_valueChange_14_listener($event) { return ctx.dealType.set($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "div", 10)(16, "label", 11)(17, "span");
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "span", 12);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(20, "svg", 13);
            i0.ɵɵelement(21, "path", 14)(22, "circle", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(23, "input", 16);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function Home_Template_input_ngModelChange_23_listener($event) { return ctx.searchLocation.set($event); });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(24, "label", 11)(25, "span");
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "span", 12);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(28, "svg", 13);
            i0.ɵɵelement(29, "path", 17)(30, "path", 18);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(31, "app-custom-select", 19);
            i0.ɵɵlistener("valueChange", function Home_Template_app_custom_select_valueChange_31_listener($event) { return ctx.propertyType.set($event); });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(32, "button", 20);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(33, "svg", 13);
            i0.ɵɵelement(34, "circle", 21)(35, "path", 22);
            i0.ɵɵelementEnd();
            i0.ɵɵtext(36);
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(37, Home_Conditional_37_Template, 19, 12, "dl", 23);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(38, Home_Conditional_38_Template, 12, 11, "article", 24);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(39, "section", 25)(40, "article")(41, "span", 26);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(42, "svg", 27);
            i0.ɵɵelement(43, "path", 28);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(44, "div")(45, "strong");
            i0.ɵɵtext(46);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "p");
            i0.ɵɵtext(48);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(49, "article")(50, "span", 26);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(51, "svg", 27);
            i0.ɵɵelement(52, "path", 17)(53, "path", 18);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(54, "div")(55, "strong");
            i0.ɵɵtext(56);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(57, "p");
            i0.ɵɵtext(58);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(59, "article")(60, "span", 26);
            i0.ɵɵtext(61, "\u25CE");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(62, "div")(63, "strong");
            i0.ɵɵtext(64);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "p");
            i0.ɵɵtext(66);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵconditionalCreate(67, Home_Conditional_67_Template, 10, 2, "section", 29);
            i0.ɵɵelementStart(68, "section", 30)(69, "div", 31)(70, "h2", 32);
            i0.ɵɵtext(71);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(72, "div", 33);
            i0.ɵɵrepeaterCreate(73, Home_For_74_Template, 17, 6, "button", 34, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(75, Home_Conditional_75_Template, 12, 3, "section", 35);
            i0.ɵɵconditionalCreate(76, Home_Conditional_76_Template, 10, 4, "section", 36);
            i0.ɵɵconditionalCreate(77, Home_Conditional_77_Template, 32, 16, "section", 37);
            i0.ɵɵelementStart(78, "section", 38)(79, "h2", 39);
            i0.ɵɵtext(80);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "ol", 40)(82, "li")(83, "strong");
            i0.ɵɵtext(84);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(85, "p");
            i0.ɵɵtext(86);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(87, "li")(88, "strong");
            i0.ɵɵtext(89);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "p");
            i0.ɵɵtext(91);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(92, "li")(93, "strong");
            i0.ɵɵtext(94);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(95, "p");
            i0.ɵɵtext(96);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(97, "section", 41)(98, "div", 42);
            i0.ɵɵconditionalCreate(99, Home_Conditional_99_Template, 4, 3)(100, Home_Conditional_100_Template, 7, 4);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            let tmp_17_0;
            let tmp_18_0;
            let tmp_31_0;
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("has-showcase", ctx.showcase());
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.heroEyebrow"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.title"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.subtitle"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.dealType"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("options", ctx.dealOptions())("value", ctx.dealType())("ariaLabel", ctx.i18n.t("home.dealType"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.location"));
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngModel", ctx.searchLocation())("placeholder", ctx.i18n.t("home.locationPlaceholder"));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.property"));
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("options", ctx.propertyOptions())("value", ctx.propertyType())("ariaLabel", ctx.i18n.t("home.property"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", ctx.i18n.t("home.search"), " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_17_0 = ctx.summary()) ? 37 : -1, tmp_17_0);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_18_0 = ctx.showcase()) ? 38 : -1, tmp_18_0);
            i0.ɵɵadvance();
            i0.ɵɵariaProperty("aria-label", i0.ɵɵinterpolate(ctx.i18n.t("home.trust.title")));
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.trust.verified"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.trust.verifiedText"));
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.trust.direct"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.trust.directText"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.trust.support"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.trust.supportText"));
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.loading() && ctx.homeVipListings().length ? 67 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.categoriesTitle"));
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.categories());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.topCities().length ? 75 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() || ctx.failed() || ctx.featuredListings().length ? 76 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_31_0 = ctx.summary()) ? 77 : -1, tmp_31_0);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.how.title"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.how.1.title"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.how.1.text"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.how.2.title"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.how.2.text"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.how.3.title"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("home.how.3.text"));
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.canManageListings() ? 99 : 100);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.NgModel, i1.NgForm, RouterLink, CustomSelectComponent, DecimalPipe], styles: ["[_nghost-%COMP%] {\r\n  --%NS%green: #2f7e43;\r\n  --%NS%green-dark: #1d5a34;\r\n  --%NS%forest: #123629;\r\n  --%NS%ink: #17362a;\r\n  --%NS%muted: #62786b;\r\n  --%NS%line: #dce9df;\r\n  --%NS%soft: #f3f8f3;\r\n  --%NS%gold: #b38b2c;\r\n  display: block;\r\n  color: var(--%NS%ink);\r\n  background: #fff;\r\n}\r\n\r\n.home-page[_ngcontent-%COMP%] { overflow-x: clip; }\r\n\r\na[_ngcontent-%COMP%] { color: inherit; }\r\n[_ngcontent-%COMP%]:focus-visible { outline: 3px solid #86c995; outline-offset: 2px; }\r\n\r\n\r\n.hero[_ngcontent-%COMP%] {\r\n  background:\r\n    radial-gradient(circle at 90% 0%, rgba(169, 216, 124, .28), transparent 26rem),\r\n    linear-gradient(160deg, #eef6ec, #f9fcf8 60%);\r\n  border-bottom: 1px solid var(--%NS%line);\r\n}\r\n.hero-shell[_ngcontent-%COMP%] {\r\n  width: min(100% - 2rem, 76rem);\r\n  margin-inline: auto;\r\n  padding: 64px 0 56px;\r\n  display: grid;\r\n  gap: 40px;\r\n  align-items: center;\r\n}\r\n.hero-shell.has-showcase[_ngcontent-%COMP%] { grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); }\r\n\r\n.hero-main[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  margin: 0 0 14px;\r\n  max-width: 14ch;\r\n  font-size: clamp(2.5rem, 5.2vw, 4.6rem);\r\n  line-height: 1.02;\r\n  letter-spacing: -.045em;\r\n}\r\n.hero-eyebrow[_ngcontent-%COMP%], \r\n.section-kicker[_ngcontent-%COMP%] {\r\n  display: inline-block;\r\n  margin-bottom: 10px;\r\n  color: var(--%NS%green);\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  letter-spacing: .14em;\r\n  text-transform: uppercase;\r\n}\r\n.hero-lead[_ngcontent-%COMP%] { margin: 0 0 28px; max-width: 52ch; color: var(--%NS%muted); font-size: clamp(1rem, 1.6vw, 1.15rem); line-height: 1.6; }\r\n\r\n.search-panel[_ngcontent-%COMP%] {\r\n  background: #fff;\r\n  border: 1px solid #cfe0d2;\r\n  border-radius: 16px;\r\n  box-shadow: 0 16px 44px rgba(29, 90, 52, .12);\r\n}\r\n.deal-tabs[_ngcontent-%COMP%] { display: flex; gap: 4px; padding: 8px 8px 0; border-bottom: 1px solid #edf2ee; }\r\n.deal-tabs[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\r\n  position: relative; min-width: 110px; padding: 11px 18px; text-align: center;\r\n  color: var(--%NS%muted); border-radius: 9px 9px 0 0; font-size: .9rem; font-weight: 700; cursor: pointer;\r\n}\r\n.deal-tabs[_ngcontent-%COMP%]   label.active[_ngcontent-%COMP%] { color: var(--%NS%green-dark); background: #e9f4e9; box-shadow: inset 0 -3px 0 var(--%NS%green); }\r\n.deal-tabs[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { position: absolute; opacity: 0; inset: 0; cursor: pointer; }\r\n.deal-tabs[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:focus-within { outline: 3px solid #86c995; outline-offset: -3px; }\r\n\r\n.search-fields[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1.3fr 1fr auto; gap: 10px; padding: 12px; align-items: end; }\r\n.search-field[_ngcontent-%COMP%] { display: grid; gap: 5px; color: var(--%NS%muted); font-size: .76rem; font-weight: 700; }\r\n.search-field[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:first-child { padding-left: 4px; }\r\n.field-control[_ngcontent-%COMP%] { display: flex; align-items: center; min-height: 56px; padding: 0 14px; background: #f8faf8; border: 1px solid #e0eae2; border-radius: 12px; }\r\n.field-control[_ngcontent-%COMP%]:focus-within { border-color: var(--%NS%green); background: #fff; }\r\n.field-control[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { width: 20px; height: 20px; margin-right: 9px; flex: none; fill: none; stroke: var(--%NS%green); stroke-width: 1.7; }\r\n.field-control[_ngcontent-%COMP%]   app-custom-select[_ngcontent-%COMP%] { flex: 1 1 auto; min-width: 0; }\r\n.field-control[_ngcontent-%COMP%]   app-custom-select[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%] {\r\n  min-height: 52px;\r\n  padding: 0;\r\n  background: transparent;\r\n  border: 0;\r\n  border-radius: 0;\r\n  box-shadow: none;\r\n}\r\n.field-control[_ngcontent-%COMP%]   app-custom-select[_ngcontent-%COMP%]   .custom-select-menu[_ngcontent-%COMP%] {\r\n  min-width: min(16rem, calc(100vw - 2rem));\r\n  left: -44px;\r\n  right: auto;\r\n}\r\n.field-control[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .field-control[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { width: 100%; height: 52px; color: var(--%NS%ink); background: transparent; border: 0; outline: 0; font: inherit; font-size: .94rem; font-weight: 600; }\r\n.field-control[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { appearance: none; cursor: pointer; }\r\n.search-button[_ngcontent-%COMP%] {\r\n  display: inline-flex; align-items: center; justify-content: center; gap: 9px;\r\n  min-width: 150px; height: 56px; color: #fff; background: var(--%NS%green);\r\n  border: 0; border-radius: 12px; font: inherit; font-weight: 800; cursor: pointer;\r\n  transition: background .15s;\r\n}\r\n.search-button[_ngcontent-%COMP%]:hover { background: var(--%NS%green-dark); }\r\n.search-button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { width: 19px; fill: none; stroke: currentColor; stroke-width: 2; }\r\n\r\n.hero-stats[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 12px 36px; margin: 26px 0 0; }\r\n.hero-stats[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] { display: flex; flex-direction: column-reverse; }\r\n.hero-stats[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] { color: var(--%NS%muted); font-size: .8rem; }\r\n.hero-stats[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] { margin: 0; color: var(--%NS%green-dark); font-size: 1.55rem; font-weight: 800; letter-spacing: -.02em; }\r\n\r\n.trust-strip[_ngcontent-%COMP%] {\r\n  width: min(100% - 2rem, 76rem);\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 12px;\r\n  margin: -18px auto 0;\r\n  padding: 0;\r\n  position: relative;\r\n  z-index: 2;\r\n}\r\n.trust-strip[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  min-width: 0;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 16px;\r\n  background: rgb(255 255 255 / 96%);\r\n  border: 1px solid var(--%NS%line);\r\n  border-radius: 14px;\r\n  box-shadow: 0 12px 28px rgba(29, 90, 52, .09);\r\n}\r\n.trust-icon[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 42px;\r\n  height: 42px;\r\n  flex: 0 0 42px;\r\n  place-items: center;\r\n  color: var(--%NS%green-dark);\r\n  background: #e6f3e5;\r\n  border-radius: 12px;\r\n  font-size: 1.05rem;\r\n  font-weight: 900;\r\n}\r\n.trust-strip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \r\n.trust-strip[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { display: block; min-width: 0; }\r\n.trust-strip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: var(--%NS%ink); font-size: .86rem; }\r\n.trust-strip[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 3px 0 0; color: var(--%NS%muted); font-size: .72rem; line-height: 1.45; }\r\n\r\n\r\n.showcase[_ngcontent-%COMP%] { position: relative; min-height: 440px; overflow: hidden; border-radius: 22px; background: var(--%NS%forest); box-shadow: 0 26px 60px rgba(18, 54, 41, .28); }\r\n.showcase[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\r\n.showcase[_ngcontent-%COMP%]::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(10, 32, 22, .92), transparent 58%); }\r\n.showcase-info[_ngcontent-%COMP%] { position: absolute; inset: auto 0 0; z-index: 1; padding: 24px; color: #fff; }\r\n.showcase-where[_ngcontent-%COMP%] { font-size: .82rem; color: #cfe5d4; }\r\n.showcase-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 4px 0 14px; font-size: 1.45rem; line-height: 1.2; }\r\n.showcase-row[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; gap: 12px; }\r\n.showcase-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 1.5rem; letter-spacing: -.02em; }\r\n\r\n\r\n.section[_ngcontent-%COMP%] { width: min(100% - 2rem, 76rem); margin-inline: auto; padding: 72px 0 0; }\r\n.section-heading[_ngcontent-%COMP%] { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 24px; }\r\n.section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 0; font-size: clamp(1.6rem, 2.6vw, 2.2rem); line-height: 1.15; letter-spacing: -.03em; }\r\n.view-all[_ngcontent-%COMP%] { color: var(--%NS%green-dark); font-weight: 800; font-size: .9rem; text-decoration: none; border-bottom: 2px solid #b9d9bf; }\r\n.view-all[_ngcontent-%COMP%]:hover { border-color: var(--%NS%green); }\r\n\r\n\r\n.category-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }\r\n.category-card[_ngcontent-%COMP%] {\r\n  display: flex; align-items: center; gap: 14px; padding: 16px; text-align: left;\r\n  color: var(--%NS%ink); background: var(--%NS%soft); border: 1px solid var(--%NS%line); border-radius: 12px;\r\n  font: inherit; cursor: pointer; transition: border-color .15s, background .15s;\r\n}\r\n.category-card[_ngcontent-%COMP%]:hover { background: #fff; border-color: #9fc7a6; }\r\n.category-icon[_ngcontent-%COMP%] { display: grid; place-items: center; width: 52px; height: 52px; flex: none; color: var(--%NS%green); background: #e3f1e4; border-radius: 10px; }\r\n.category-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { width: 28px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\r\n.category-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .category-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; }\r\n.category-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: .98rem; }\r\n.category-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { margin-top: 3px; color: var(--%NS%muted); font-size: .78rem; }\r\n\r\n.city-section[_ngcontent-%COMP%] {\r\n  padding-top: 62px;\r\n}\r\n.city-section[_ngcontent-%COMP%]   .section-heading[_ngcontent-%COMP%] {\r\n  align-items: end;\r\n}\r\n.city-section[_ngcontent-%COMP%]   .section-heading[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n}\r\n.text-button[_ngcontent-%COMP%] {\r\n  padding: 0;\r\n  background: transparent;\r\n  border: 0;\r\n  cursor: pointer;\r\n}\r\n.city-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 12px;\r\n}\r\n.city-card[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 44px minmax(0, 1fr) 18px;\r\n  align-items: center;\r\n  gap: 12px;\r\n  min-height: 96px;\r\n  padding: 16px;\r\n  color: var(--%NS%ink);\r\n  background:\r\n    linear-gradient(135deg, rgb(232 243 231 / 75%), rgb(255 255 255 / 95%)),\r\n    #fff;\r\n  border: 1px solid var(--%NS%line);\r\n  border-radius: 14px;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;\r\n}\r\n.city-card[_ngcontent-%COMP%]:hover {\r\n  transform: translateY(-3px);\r\n  border-color: #a6cba8;\r\n  box-shadow: 0 14px 28px rgba(29, 90, 52, .10);\r\n}\r\n.city-index[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 44px;\r\n  height: 44px;\r\n  place-items: center;\r\n  color: var(--%NS%green-dark);\r\n  background: #fff;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 50%;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n}\r\n.city-copy[_ngcontent-%COMP%] { min-width: 0; }\r\n.city-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \r\n.city-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; overflow-wrap: anywhere; }\r\n.city-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: .98rem; }\r\n.city-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { margin-top: 4px; color: var(--%NS%muted); font-size: .76rem; }\r\n.city-card[_ngcontent-%COMP%]    > svg[_ngcontent-%COMP%] {\r\n  width: 18px;\r\n  height: 18px;\r\n  fill: none;\r\n  stroke: var(--%NS%green);\r\n  stroke-width: 1.8;\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n}\r\n\r\n.market-panel[_ngcontent-%COMP%] {\r\n  width: min(100% - 2rem, 76rem);\r\n  margin: 72px auto 0;\r\n  overflow: hidden;\r\n  color: #fff;\r\n  background:\r\n    radial-gradient(circle at 88% 18%, rgb(169 216 124 / 18%), transparent 18rem),\r\n    linear-gradient(135deg, #17382a, #0e2a20);\r\n  border-radius: 20px;\r\n  box-shadow: 0 24px 48px rgba(18, 54, 41, .16);\r\n}\r\n.market-shell[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.3fr) minmax(280px, .7fr);\r\n  align-items: center;\r\n  gap: 32px;\r\n  min-height: 280px;\r\n  padding: clamp(24px, 5vw, 48px);\r\n}\r\n.market-copy[_ngcontent-%COMP%] { min-width: 0; }\r\n.market-copy[_ngcontent-%COMP%]   .section-kicker[_ngcontent-%COMP%] { color: #b9dd96; }\r\n.market-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\r\n  max-width: 18ch;\r\n  margin: 0 0 12px;\r\n  font-size: clamp(1.8rem, 4vw, 3.1rem);\r\n  line-height: 1.08;\r\n  letter-spacing: -.04em;\r\n}\r\n.market-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  max-width: 58ch;\r\n  margin: 0;\r\n  color: #c1d2c7;\r\n  line-height: 1.65;\r\n}\r\n.market-link[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-height: 44px;\r\n  margin-top: 22px;\r\n  padding: 10px 16px;\r\n  color: #17362a;\r\n  background: #c7dd73;\r\n  border-radius: 10px;\r\n  font-size: .84rem;\r\n  font-weight: 900;\r\n  text-decoration: none;\r\n}\r\n.market-link[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\r\n.market-stats[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 1fr;\r\n  gap: 8px;\r\n}\r\n.market-stats[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  min-height: 64px;\r\n  padding: 12px 16px;\r\n  background: rgb(255 255 255 / 7%);\r\n  border: 1px solid rgb(255 255 255 / 11%);\r\n  border-radius: 12px;\r\n}\r\n.market-stats[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 1.55rem; }\r\n.market-stats[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: #c1d2c7; font-size: .75rem; text-align: right; }\r\n\r\n\r\n.listing-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }\r\n.listing-card[_ngcontent-%COMP%] { display: flex; flex-direction: column; overflow: hidden; background: #fff; border: 1px solid var(--%NS%line); border-radius: 14px; }\r\n.listing-image[_ngcontent-%COMP%] { position: relative; display: block; height: 220px; overflow: hidden; background: #e9f0ea; }\r\n.listing-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .35s ease; }\r\n.listing-card[_ngcontent-%COMP%]:hover   .listing-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { transform: scale(1.04); }\r\n.badge[_ngcontent-%COMP%] { position: absolute; top: 12px; padding: 6px 11px; color: #fff; border-radius: 999px; font-size: .72rem; font-weight: 800; }\r\n.badge-deal[_ngcontent-%COMP%] { left: 12px; background: rgba(18, 54, 41, .88); }\r\n.badge-vip[_ngcontent-%COMP%] { right: 12px; background: linear-gradient(135deg, #cfa64b, #8a6a22); }\r\n\r\n.listing-body[_ngcontent-%COMP%] { display: flex; flex-direction: column; flex: 1; padding: 16px 18px 18px; }\r\n.listing-location[_ngcontent-%COMP%] { margin: 0; color: var(--%NS%muted); font-size: .8rem; }\r\n.listing-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { margin: 6px 0 10px; font-size: 1.08rem; line-height: 1.3; }\r\n.listing-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { text-decoration: none; }\r\n.listing-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover { color: var(--%NS%green-dark); text-decoration: underline; }\r\n.specs[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 0; padding: 0; list-style: none; color: #4a6256; font-size: .84rem; }\r\n.listing-footer[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: auto; padding-top: 16px; }\r\n.listing-body[_ngcontent-%COMP%]   .specs[_ngcontent-%COMP%]    + .listing-footer[_ngcontent-%COMP%] { margin-top: 16px; border-top: 1px solid #edf2ee; }\r\n.price[_ngcontent-%COMP%] { color: var(--%NS%green-dark); font-size: 1.2rem; letter-spacing: -.01em; }\r\n.price[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { font-size: .72rem; }\r\n\r\n.call-btn[_ngcontent-%COMP%] {\r\n  display: inline-flex; align-items: center; gap: 7px; padding: 9px 14px;\r\n  color: #fff; background: var(--%NS%green); border-radius: 10px; font-size: .84rem; font-weight: 800; text-decoration: none;\r\n  transition: background .15s;\r\n}\r\n.call-btn[_ngcontent-%COMP%]:hover { background: var(--%NS%green-dark); }\r\n.call-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { width: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; }\r\n.call-btn-light[_ngcontent-%COMP%] { color: var(--%NS%forest); background: #fff; }\r\n.call-btn-light[_ngcontent-%COMP%]:hover { background: #e9f4e9; }\r\n.no-phone[_ngcontent-%COMP%] { color: var(--%NS%muted); font-size: .78rem; }\r\n\r\n.listing-state[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1; display: grid; justify-items: center; gap: 8px; padding: 48px 24px;\r\n  text-align: center; background: var(--%NS%soft); border: 1px dashed #bcd3c0; border-radius: 14px;\r\n}\r\n.listing-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; color: var(--%NS%muted); }\r\n.listing-state[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { padding: 10px 18px; color: #fff; background: var(--%NS%green); border: 0; border-radius: 9px; font: inherit; font-weight: 800; cursor: pointer; }\r\n\r\n.skeleton[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { display: block; height: 14px; margin-bottom: 12px; border-radius: 6px; }\r\n.skeleton[_ngcontent-%COMP%]   .listing-image[_ngcontent-%COMP%], .skeleton[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\r\n  background: linear-gradient(90deg, #edf3ee 25%, #f7faf7 50%, #edf3ee 75%);\r\n  background-size: 200% 100%; animation: _ngcontent-%COMP%_shimmer 1.4s linear infinite;\r\n}\r\n.skeleton[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2) { width: 70%; }\r\n.skeleton[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3) { width: 45%; }\r\n@keyframes _ngcontent-%COMP%_shimmer { to { background-position: -200% 0; } }\r\n\r\n\r\n.how[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin-bottom: 28px; }\r\n.steps[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin: 0; padding: 0; list-style: none; counter-reset: step; border-top: 2px solid var(--%NS%ink); }\r\n.steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] { position: relative; padding: 22px 28px 0 0; counter-increment: step; }\r\n.steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before { content: counter(step); display: block; margin-bottom: 10px; color: var(--%NS%green); font-size: 1.9rem; font-weight: 800; line-height: 1; }\r\n.steps[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 1.05rem; }\r\n.steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 6px 0 0; color: var(--%NS%muted); line-height: 1.55; max-width: 34ch; }\r\n\r\n\r\n.cta[_ngcontent-%COMP%] { margin-top: 80px; background: var(--%NS%forest); color: #fff; }\r\n.cta-shell[_ngcontent-%COMP%] { width: min(100% - 2rem, 76rem); margin-inline: auto; padding: 52px 0; display: flex; align-items: center; justify-content: space-between; gap: 24px; }\r\n.cta[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 0; font-size: clamp(1.5rem, 2.6vw, 2.1rem); letter-spacing: -.03em; }\r\n.cta[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 8px 0 0; color: #bfd3c6; max-width: 52ch; line-height: 1.55; }\r\n.cta-link[_ngcontent-%COMP%] { flex: none; padding: 14px 26px; color: var(--%NS%forest); background: #c7dd73; border-radius: 12px; font-weight: 800; text-decoration: none; white-space: nowrap; }\r\n.cta-link[_ngcontent-%COMP%]:hover { background: #d6e98a; }\r\n\r\n\r\n@media (max-width: 1000px) {\r\n  .hero-shell.has-showcase[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .showcase[_ngcontent-%COMP%] { min-height: 320px; }\r\n  .trust-strip[_ngcontent-%COMP%] { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n  .category-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, 1fr); }\r\n  .city-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .market-shell[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .market-stats[_ngcontent-%COMP%] { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n  .listing-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, 1fr); }\r\n}\r\n@media (max-width: 700px) {\r\n  .hero-shell[_ngcontent-%COMP%] { padding: 40px 0 36px; }\r\n  .search-fields[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .search-button[_ngcontent-%COMP%] { width: 100%; }\r\n  .trust-strip[_ngcontent-%COMP%] { grid-template-columns: 1fr; width: calc(100% - 1.25rem); margin-top: 12px; }\r\n  .trust-strip[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { min-height: 76px; }\r\n  .deal-tabs[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { flex: 1; min-width: 0; }\r\n  .listing-grid[_ngcontent-%COMP%], .category-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .city-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .city-section[_ngcontent-%COMP%] { padding-top: 48px; }\r\n  .market-panel[_ngcontent-%COMP%] { width: calc(100% - 1.25rem); margin-top: 56px; }\r\n  .market-stats[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .steps[_ngcontent-%COMP%] { grid-template-columns: 1fr; border-top: 0; }\r\n  .steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] { padding: 18px 0; border-top: 2px solid var(--%NS%ink); }\r\n  .section[_ngcontent-%COMP%] { padding-top: 56px; }\r\n  .cta-shell[_ngcontent-%COMP%] { flex-direction: column; align-items: flex-start; }\r\n  .cta-link[_ngcontent-%COMP%] { width: 100%; text-align: center; }\r\n}\r\n\r\n.vip-section[_ngcontent-%COMP%]   .section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 6px 0 0; color: var(--%NS%muted); font-size: .86rem; }\r\n.vip-section[_ngcontent-%COMP%]   .listing-card[_ngcontent-%COMP%] { border-color: #e5d7ac; box-shadow: 0 8px 24px rgba(138, 106, 34, .08); }\r\n@media (prefers-reduced-motion: reduce) {\r\n  *[_ngcontent-%COMP%] { animation: none !important; transition: none !important; }\r\n}\r\n.deal-type-select[_ngcontent-%COMP%] {\r\n  display:flex;\r\n  align-items:center;\r\n  gap:8px;\r\n  min-width:0;\r\n  padding:7px 12px;\r\n  border:1px solid #dfe8df;\r\n  border-radius:10px;\r\n  color:#5d7163;\r\n  font-size:.78rem;\r\n  font-weight:700;\r\n}\r\n.deal-type-select[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\r\n  max-width:180px;\r\n  min-height:36px;\r\n  padding:5px 1.8rem 5px 8px;\r\n  border:0;\r\n  background-color:transparent;\r\n  color:#19372b;\r\n  font:inherit;\r\n}\r\n\r\n@media (max-width:380px) {\r\n  .hero-shell[_ngcontent-%COMP%], .section[_ngcontent-%COMP%], .cta-shell[_ngcontent-%COMP%] { width:calc(100% - 1rem); }\r\n  .hero-shell[_ngcontent-%COMP%] { padding:30px 0 28px; }\r\n  .hero-main[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size:clamp(1.9rem,9vw,2.4rem); overflow-wrap:anywhere; }\r\n  .trust-strip[_ngcontent-%COMP%] { width: calc(100% - 1rem); }\r\n  .city-card[_ngcontent-%COMP%] { grid-template-columns:38px minmax(0,1fr) 16px; gap:8px; padding:12px; }\r\n  .city-index[_ngcontent-%COMP%] { width:38px; height:38px; }\r\n  .market-panel[_ngcontent-%COMP%] { width: calc(100% - 1rem); }\r\n  .market-shell[_ngcontent-%COMP%] { padding:22px 16px; }\r\n  .market-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size:1.75rem; overflow-wrap:anywhere; }\r\n  .market-link[_ngcontent-%COMP%] { width:100%; justify-content:center; }\r\n  .section-heading[_ngcontent-%COMP%] { align-items:flex-start; flex-wrap:wrap; gap:10px; }\r\n  .section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { min-width:0; overflow-wrap:anywhere; }\r\n  .view-all[_ngcontent-%COMP%] { max-width:100%; overflow-wrap:anywhere; }\r\n  .category-card[_ngcontent-%COMP%] { min-width:0; gap:10px; padding:12px; }\r\n  .category-text[_ngcontent-%COMP%] { min-width:0; overflow-wrap:anywhere; }\r\n  .listing-footer[_ngcontent-%COMP%] { align-items:flex-start; flex-wrap:wrap; }\r\n  .price[_ngcontent-%COMP%] { min-width:0; overflow-wrap:anywhere; }\r\n  .call-btn[_ngcontent-%COMP%] { justify-content:center; }\r\n  .showcase-info[_ngcontent-%COMP%] { padding:16px; }\r\n  .showcase-row[_ngcontent-%COMP%] { align-items:flex-start; flex-direction:column; }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Home, [{
        type: Component,
        args: [{ selector: 'app-home', imports: [FormsModule, RouterLink, DecimalPipe, CustomSelectComponent], template: "<div class=\"home-page\">\n  <!-- \u2550\u2550\u2550 Hero \u2550\u2550\u2550 -->\n  <section class=\"hero\" aria-labelledby=\"home-title\">\n    <div class=\"hero-shell\" [class.has-showcase]=\"showcase()\">\n      <div class=\"hero-main\">\n        <span class=\"hero-eyebrow\">{{ i18n.t('home.heroEyebrow') }}</span>\n        <h1 id=\"home-title\">{{ i18n.t('home.title') }}</h1>\n        <p class=\"hero-lead\">{{ i18n.t('home.subtitle') }}</p>\n\n        <form class=\"search-panel\" (submit)=\"$event.preventDefault(); submitSearch()\">\n          <label class=\"deal-type-select\">\n            <span>{{ i18n.t('home.dealType') }}</span>\n            <app-custom-select\n              name=\"deal\"\n              [options]=\"dealOptions()\"\n              [value]=\"dealType()\"\n              [ariaLabel]=\"i18n.t('home.dealType')\"\n              (valueChange)=\"dealType.set($any($event))\"\n            />\n          </label>\n\n          <div class=\"search-fields\">\n            <label class=\"search-field\">\n              <span>{{ i18n.t('home.location') }}</span>\n              <span class=\"field-control\">\n                <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/></svg>\n                <input type=\"search\" name=\"location\" autocomplete=\"off\"\n                       [ngModel]=\"searchLocation()\" (ngModelChange)=\"searchLocation.set($event)\"\n                       [placeholder]=\"i18n.t('home.locationPlaceholder')\" />\n              </span>\n            </label>\n\n            <label class=\"search-field\">\n              <span>{{ i18n.t('home.property') }}</span>\n              <span class=\"field-control\">\n                <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m3 11 9-7 9 7v9H3v-9Z\"/><path d=\"M9 20v-6h6v6\"/></svg>\n                <app-custom-select\n                  name=\"property\"\n                  [options]=\"propertyOptions()\"\n                  [value]=\"propertyType()\"\n                  [ariaLabel]=\"i18n.t('home.property')\"\n                  (valueChange)=\"propertyType.set($any($event))\"\n                />\n              </span>\n            </label>\n\n            <button class=\"search-button\" type=\"submit\">\n              <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"m16 16 5 5\"/></svg>\n              {{ i18n.t('home.search') }}\n            </button>\n          </div>\n        </form>\n\n        @if (summary(); as s) {\n          <dl class=\"hero-stats\">\n            <div><dt>{{ i18n.t('home.stats.listings') }}</dt><dd>{{ s.activeListings | number }}</dd></div>\n            <div><dt>{{ i18n.t('home.stats.cities') }}</dt><dd>{{ s.cityCount | number }}</dd></div>\n            <div><dt>{{ i18n.t('home.stats.agents') }}</dt><dd>{{ s.activeAgents | number }}</dd></div>\n          </dl>\n        }\n      </div>\n\n      <!-- \u10EA\u10DD\u10EA\u10EE\u10D0\u10DA\u10D8 \u10D2\u10D0\u10DC\u10EA\u10EE\u10D0\u10D3\u10D4\u10D1\u10D0 \u2014 hero-\u10E1 \u10DB\u10D0\u10E0\u10EF\u10D5\u10D4\u10DC\u10D0 \u10DB\u10EE\u10D0\u10E0\u10D4 -->\n      @if (showcase(); as hero) {\n        <article class=\"showcase\">\n          <img [src]=\"image(hero)\" [alt]=\"hero.title\" />\n          <div class=\"showcase-info\">\n            <span class=\"showcase-where\">{{ hero.city }}{{ hero.district ? ', ' + hero.district : '' }}</span>\n            <h2>{{ hero.title }}</h2>\n            <div class=\"showcase-row\">\n              <strong>{{ hero.price | number:'1.0-0' }} {{ hero.currency }}</strong>\n              @if (phoneHref(hero.contactPhone); as tel) {\n                <a class=\"call-btn call-btn-light\" [href]=\"tel\">{{ i18n.t('home.call') }}</a>\n              }\n            </div>\n          </div>\n        </article>\n      }\n    </div>\n  </section>\n\n  <section class=\"trust-strip\" aria-label=\"{{ i18n.t('home.trust.title') }}\">\n    <article>\n      <span class=\"trust-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 12 4 4 10-10\"/></svg></span>\n      <div><strong>{{ i18n.t('home.trust.verified') }}</strong><p>{{ i18n.t('home.trust.verifiedText') }}</p></div>\n    </article>\n    <article>\n      <span class=\"trust-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m3 11 9-7 9 7v9H3v-9Z\"/><path d=\"M9 20v-6h6v6\"/></svg></span>\n      <div><strong>{{ i18n.t('home.trust.direct') }}</strong><p>{{ i18n.t('home.trust.directText') }}</p></div>\n    </article>\n    <article>\n      <span class=\"trust-icon\" aria-hidden=\"true\">\u25CE</span>\n      <div><strong>{{ i18n.t('home.trust.support') }}</strong><p>{{ i18n.t('home.trust.supportText') }}</p></div>\n    </article>\n  </section>\n\n  @if (!loading() && homeVipListings().length) {\n    <section class=\"section vip-section\" aria-labelledby=\"vip-title\">\n      <div class=\"section-heading\">\n        <div><h2 id=\"vip-title\">{{ i18n.t('home.vipTitle') }}</h2><p>{{ i18n.t('home.vipSubtitle') }}</p></div>\n      </div>\n      <div class=\"listing-grid\">\n        @for (listing of homeVipListings(); track listing.id) {\n          <article class=\"listing-card\" [attr.data-vip-level]=\"listing.promotionLevel\" [attr.data-vip-placement]=\"listing.promotionPlacement\">\n            <a class=\"listing-image\" [routerLink]=\"['/products', listing.id]\" [attr.aria-label]=\"listing.title\">\n              <img [src]=\"image(listing)\" [alt]=\"listing.title\" loading=\"lazy\" />\n              <span class=\"badge badge-deal\">{{ dealLabel(listing.dealType) }}</span>\n              <span class=\"badge badge-vip\">VIP</span>\n            </a>\n            <div class=\"listing-body\">\n              <p class=\"listing-location\">{{ listing.city }}{{ listing.district ? ', ' + listing.district : '' }}</p>\n              <h3><a [routerLink]=\"['/products', listing.id]\">{{ listing.title }}</a></h3>\n              <ul class=\"specs\">\n                @if (listing.areaM2) { <li>{{ listing.areaM2 }} \u10DB\u00B2</li> }\n                @if (listing.rooms) { <li>{{ listing.rooms }} {{ i18n.t('home.rooms') }}</li> }\n                @if (listing.floor) { <li>{{ listing.floor }}{{ listing.totalFloors ? '/' + listing.totalFloors : '' }} {{ i18n.t('home.floor') }}</li> }\n              </ul>\n              <div class=\"listing-footer\">\n                <strong class=\"price\">{{ listing.price | number:'1.0-0' }} <small>{{ listing.currency }}</small></strong>\n                @if (phoneHref(listing.contactPhone); as tel) {\n                  <a class=\"call-btn\" [href]=\"tel\" [attr.aria-label]=\"i18n.t('home.call') + ': ' + listing.contactPhone\">\n                    <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z\"/></svg>\n                    {{ listing.contactPhone }}\n                  </a>\n                } @else { <span class=\"no-phone\">{{ i18n.t('home.noPhone') }}</span> }\n              </div>\n            </div>\n          </article>\n        }\n      </div>\n    </section>\n  }\n\n  <!-- \u2550\u2550\u2550 \u10D9\u10D0\u10E2\u10D4\u10D2\u10DD\u10E0\u10D8\u10D4\u10D1\u10D8 \u2550\u2550\u2550 -->\n  <section class=\"section\" aria-labelledby=\"categories-title\">\n    <div class=\"section-heading\">\n      <h2 id=\"categories-title\">{{ i18n.t('home.categoriesTitle') }}</h2>\n    </div>\n    <div class=\"category-grid\">\n      @for (category of categories(); track category.key) {\n        <button class=\"category-card\" type=\"button\" (click)=\"openCategory(category.key)\">\n          <span class=\"category-icon\">\n            @switch (category.key) {\n              @case ('Apartment') { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M7 28V7h18v21M12 12h3M20 12h1M12 17h3M20 17h1M12 22h3M20 22h1M4 28h24\"/></svg> }\n              @case ('House') { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"m4 15 12-10 12 10v13H4V15Z\"/><path d=\"M12 28v-9h8v9\"/></svg> }\n              @case ('Cottage') { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"m4 16 12-11 12 11M7 14v14h18V14M13 28v-9h6v9\"/></svg> }\n              @case ('Commercial') { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M5 28V10h22v18M10 14h4M18 14h4M10 20h4M18 20h4M13 28v-4h6v4\"/></svg> }\n              @case ('Office') { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M7 28V5h18v23M11 10h3M18 10h3M11 16h3M18 16h3M11 22h3M18 22h3\"/></svg> }\n              @case ('Warehouse') { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M4 13 16 5l12 8v15H4V13Z\"/><path d=\"M9 17h14v11H9z\"/></svg> }\n              @case ('Hotel') { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M7 28V5h18v23M11 10h3M18 10h3M11 16h3M18 16h3M13 28v-6h6v6\"/></svg> }\n              @case ('Garage') { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"m4 13 12-8 12 8v15H4V13Z\"/><path d=\"M9 17h14v11H9zM12 20h8\"/></svg> }\n              @default { <svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M6 26 12 8l5 12 4-8 5 14H6Z\"/><path d=\"M5 26h22\"/></svg> }\n            }\n          </span>\n          <span class=\"category-text\">\n            <strong>{{ categoryName(category.key) }}</strong>\n            <small>{{ category.count | number }} {{ i18n.t('home.listings') }}</small>\n          </span>\n        </button>\n      }\n    </div>\n  </section>\n\n  @if (topCities().length) {\n    <section class=\"section city-section\" aria-labelledby=\"cities-title\">\n      <div class=\"section-heading\">\n        <div>\n          <span class=\"section-kicker\">{{ i18n.t('home.citiesKicker') }}</span>\n          <h2 id=\"cities-title\">{{ i18n.t('home.citiesTitle') }}</h2>\n        </div>\n        <button class=\"view-all text-button\" type=\"button\" (click)=\"submitSearch()\">{{ i18n.t('home.viewAll') }}</button>\n      </div>\n      <div class=\"city-grid\">\n        @for (city of topCities(); track city.city; let index = $index) {\n          <button\n            class=\"city-card\"\n            type=\"button\"\n            [attr.data-index]=\"index + 1\"\n            (click)=\"openCity(city.city)\"\n          >\n            <span class=\"city-index\">0{{ index + 1 }}</span>\n            <span class=\"city-copy\">\n              <strong>{{ city.city }}</strong>\n              <small>{{ city.count | number }} {{ i18n.t('home.listings') }}</small>\n            </span>\n            <svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M4 10h11m-4-4 4 4-4 4\" /></svg>\n          </button>\n        }\n      </div>\n    </section>\n  }\n\n  <!-- \u2550\u2550\u2550 \u10E0\u10E9\u10D4\u10E3\u10DA\u10D8 \u10D2\u10D0\u10DC\u10EA\u10EE\u10D0\u10D3\u10D4\u10D1\u10D4\u10D1\u10D8 \u2550\u2550\u2550 -->\n  @if (loading() || failed() || featuredListings().length) {\n    <section id=\"featured\" class=\"section featured\" aria-labelledby=\"featured-title\">\n      <div class=\"section-heading\">\n        <h2 id=\"featured-title\">{{ i18n.t('home.featuredTitle') }}</h2>\n        <a class=\"view-all\" routerLink=\"/products\">{{ i18n.t('home.viewAll') }}</a>\n      </div>\n\n      <div class=\"listing-grid\" [attr.aria-busy]=\"loading()\">\n      @if (loading()) {\n        @for (n of skeletons; track n) {\n          <div class=\"listing-card skeleton\" aria-hidden=\"true\">\n            <div class=\"listing-image\"></div>\n            <div class=\"listing-body\"><i></i><i></i><i></i></div>\n          </div>\n        }\n      } @else if (failed()) {\n        <div class=\"listing-state\" role=\"alert\">\n          <strong>{{ i18n.t('home.loadError') }}</strong>\n          <button type=\"button\" (click)=\"loadListings()\">{{ i18n.t('home.retry') }}</button>\n        </div>\n      } @else {\n        @for (listing of featuredListings(); track listing.id) {\n          <article class=\"listing-card\">\n            <a class=\"listing-image\" [routerLink]=\"['/products', listing.id]\" [attr.aria-label]=\"listing.title\">\n              <img [src]=\"image(listing)\" [alt]=\"listing.title\" loading=\"lazy\" />\n              <span class=\"badge badge-deal\">{{ dealLabel(listing.dealType) }}</span>\n            </a>\n\n            <div class=\"listing-body\">\n              <p class=\"listing-location\">{{ listing.city }}{{ listing.district ? ', ' + listing.district : '' }}</p>\n              <h3><a [routerLink]=\"['/products', listing.id]\">{{ listing.title }}</a></h3>\n\n              <ul class=\"specs\">\n                @if (listing.areaM2) { <li>{{ listing.areaM2 }} \u10DB\u00B2</li> }\n                @if (listing.rooms) { <li>{{ listing.rooms }} {{ i18n.t('home.rooms') }}</li> }\n                @if (listing.floor) { <li>{{ listing.floor }}{{ listing.totalFloors ? '/' + listing.totalFloors : '' }} {{ i18n.t('home.floor') }}</li> }\n              </ul>\n\n              <div class=\"listing-footer\">\n                <strong class=\"price\">{{ listing.price | number:'1.0-0' }} <small>{{ listing.currency }}</small></strong>\n                @if (phoneHref(listing.contactPhone); as tel) {\n                  <a class=\"call-btn\" [href]=\"tel\" [attr.aria-label]=\"i18n.t('home.call') + ': ' + listing.contactPhone\">\n                    <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z\"/></svg>\n                    {{ listing.contactPhone }}\n                  </a>\n                } @else {\n                  <span class=\"no-phone\">{{ i18n.t('home.noPhone') }}</span>\n                }\n              </div>\n            </div>\n          </article>\n        } @empty {\n          <div class=\"listing-state\">\n            <strong>{{ i18n.t('home.noListings') }}</strong>\n            <p>{{ i18n.t('home.noListingsText') }}</p>\n          </div>\n        }\n      }\n      </div>\n    </section>\n  }\n\n  @if (summary(); as market) {\n    <section class=\"market-panel\" aria-labelledby=\"market-title\">\n      <div class=\"market-shell\">\n        <div class=\"market-copy\">\n          <span class=\"section-kicker\">{{ i18n.t('home.marketKicker') }}</span>\n          <h2 id=\"market-title\">{{ i18n.t('home.marketTitle') }}</h2>\n          <p>{{ i18n.t('home.marketText') }}</p>\n          <a routerLink=\"/products\" class=\"market-link\">\n            {{ i18n.t('home.marketAction') }}\n            <svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M4 10h11m-4-4 4 4-4 4\" /></svg>\n          </a>\n        </div>\n        <div class=\"market-stats\">\n          <article>\n            <strong>{{ market.activeListings | number }}</strong>\n            <span>{{ i18n.t('home.stats.listings') }}</span>\n          </article>\n          <article>\n            <strong>{{ market.cityCount | number }}</strong>\n            <span>{{ i18n.t('home.stats.cities') }}</span>\n          </article>\n          <article>\n            <strong>{{ market.activeAgents | number }}</strong>\n            <span>{{ i18n.t('home.stats.agents') }}</span>\n          </article>\n        </div>\n      </div>\n    </section>\n  }\n\n  <!-- \u2550\u2550\u2550 \u10E0\u10DD\u10D2\u10DD\u10E0 \u10DB\u10E3\u10E8\u10D0\u10DD\u10D1\u10E1 (\u10E0\u10D4\u10D0\u10DA\u10E3\u10E0\u10D8 \u10D7\u10D0\u10DC\u10DB\u10D8\u10DB\u10D3\u10D4\u10D5\u10E0\u10DD\u10D1\u10D0) \u2550\u2550\u2550 -->\n  <section class=\"section how\" aria-labelledby=\"how-title\">\n    <h2 id=\"how-title\">{{ i18n.t('home.how.title') }}</h2>\n    <ol class=\"steps\">\n      <li><strong>{{ i18n.t('home.how.1.title') }}</strong><p>{{ i18n.t('home.how.1.text') }}</p></li>\n      <li><strong>{{ i18n.t('home.how.2.title') }}</strong><p>{{ i18n.t('home.how.2.text') }}</p></li>\n      <li><strong>{{ i18n.t('home.how.3.title') }}</strong><p>{{ i18n.t('home.how.3.text') }}</p></li>\n    </ol>\n  </section>\n\n  <!-- \u2550\u2550\u2550 CTA \u2550\u2550\u2550 -->\n  <section class=\"cta\">\n    <div class=\"cta-shell\">\n      @if (canManageListings()) {\n        <h2>{{ i18n.t('home.ctaTitle') }}</h2>\n        <a class=\"cta-link\" [routerLink]=\"currentRole() === 'agent' ? '/agent' : '/admin'\">{{ i18n.t('home.panel') }}</a>\n      } @else {\n        <div>\n          <h2>{{ i18n.t('home.agent.title') }}</h2>\n          <p>{{ i18n.t('home.agent.text') }}</p>\n        </div>\n        <a class=\"cta-link\" [href]=\"supportPhoneHref\">{{ supportPhone }}</a>\n      }\n    </div>\n  </section>\n</div>", styles: [":host {\r\n  --green: #2f7e43;\r\n  --green-dark: #1d5a34;\r\n  --forest: #123629;\r\n  --ink: #17362a;\r\n  --muted: #62786b;\r\n  --line: #dce9df;\r\n  --soft: #f3f8f3;\r\n  --gold: #b38b2c;\r\n  display: block;\r\n  color: var(--ink);\r\n  background: #fff;\r\n}\r\n\r\n.home-page { overflow-x: clip; }\r\n\r\na { color: inherit; }\r\n:focus-visible { outline: 3px solid #86c995; outline-offset: 2px; }\r\n\r\n/* \u2550\u2550\u2550 Hero \u2550\u2550\u2550 */\r\n.hero {\r\n  background:\r\n    radial-gradient(circle at 90% 0%, rgba(169, 216, 124, .28), transparent 26rem),\r\n    linear-gradient(160deg, #eef6ec, #f9fcf8 60%);\r\n  border-bottom: 1px solid var(--line);\r\n}\r\n.hero-shell {\r\n  width: min(100% - 2rem, 76rem);\r\n  margin-inline: auto;\r\n  padding: 64px 0 56px;\r\n  display: grid;\r\n  gap: 40px;\r\n  align-items: center;\r\n}\r\n.hero-shell.has-showcase { grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); }\r\n\r\n.hero-main h1 {\r\n  margin: 0 0 14px;\r\n  max-width: 14ch;\r\n  font-size: clamp(2.5rem, 5.2vw, 4.6rem);\r\n  line-height: 1.02;\r\n  letter-spacing: -.045em;\r\n}\r\n.hero-eyebrow,\r\n.section-kicker {\r\n  display: inline-block;\r\n  margin-bottom: 10px;\r\n  color: var(--green);\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  letter-spacing: .14em;\r\n  text-transform: uppercase;\r\n}\r\n.hero-lead { margin: 0 0 28px; max-width: 52ch; color: var(--muted); font-size: clamp(1rem, 1.6vw, 1.15rem); line-height: 1.6; }\r\n\r\n.search-panel {\r\n  background: #fff;\r\n  border: 1px solid #cfe0d2;\r\n  border-radius: 16px;\r\n  box-shadow: 0 16px 44px rgba(29, 90, 52, .12);\r\n}\r\n.deal-tabs { display: flex; gap: 4px; padding: 8px 8px 0; border-bottom: 1px solid #edf2ee; }\r\n.deal-tabs label {\r\n  position: relative; min-width: 110px; padding: 11px 18px; text-align: center;\r\n  color: var(--muted); border-radius: 9px 9px 0 0; font-size: .9rem; font-weight: 700; cursor: pointer;\r\n}\r\n.deal-tabs label.active { color: var(--green-dark); background: #e9f4e9; box-shadow: inset 0 -3px 0 var(--green); }\r\n.deal-tabs input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }\r\n.deal-tabs label:focus-within { outline: 3px solid #86c995; outline-offset: -3px; }\r\n\r\n.search-fields { display: grid; grid-template-columns: 1.3fr 1fr auto; gap: 10px; padding: 12px; align-items: end; }\r\n.search-field { display: grid; gap: 5px; color: var(--muted); font-size: .76rem; font-weight: 700; }\r\n.search-field > span:first-child { padding-left: 4px; }\r\n.field-control { display: flex; align-items: center; min-height: 56px; padding: 0 14px; background: #f8faf8; border: 1px solid #e0eae2; border-radius: 12px; }\r\n.field-control:focus-within { border-color: var(--green); background: #fff; }\r\n.field-control svg { width: 20px; height: 20px; margin-right: 9px; flex: none; fill: none; stroke: var(--green); stroke-width: 1.7; }\r\n.field-control app-custom-select { flex: 1 1 auto; min-width: 0; }\r\n.field-control app-custom-select .custom-select-trigger {\r\n  min-height: 52px;\r\n  padding: 0;\r\n  background: transparent;\r\n  border: 0;\r\n  border-radius: 0;\r\n  box-shadow: none;\r\n}\r\n.field-control app-custom-select .custom-select-menu {\r\n  min-width: min(16rem, calc(100vw - 2rem));\r\n  left: -44px;\r\n  right: auto;\r\n}\r\n.field-control input, .field-control select { width: 100%; height: 52px; color: var(--ink); background: transparent; border: 0; outline: 0; font: inherit; font-size: .94rem; font-weight: 600; }\r\n.field-control select { appearance: none; cursor: pointer; }\r\n.search-button {\r\n  display: inline-flex; align-items: center; justify-content: center; gap: 9px;\r\n  min-width: 150px; height: 56px; color: #fff; background: var(--green);\r\n  border: 0; border-radius: 12px; font: inherit; font-weight: 800; cursor: pointer;\r\n  transition: background .15s;\r\n}\r\n.search-button:hover { background: var(--green-dark); }\r\n.search-button svg { width: 19px; fill: none; stroke: currentColor; stroke-width: 2; }\r\n\r\n.hero-stats { display: flex; flex-wrap: wrap; gap: 12px 36px; margin: 26px 0 0; }\r\n.hero-stats div { display: flex; flex-direction: column-reverse; }\r\n.hero-stats dt { color: var(--muted); font-size: .8rem; }\r\n.hero-stats dd { margin: 0; color: var(--green-dark); font-size: 1.55rem; font-weight: 800; letter-spacing: -.02em; }\r\n\r\n.trust-strip {\r\n  width: min(100% - 2rem, 76rem);\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 12px;\r\n  margin: -18px auto 0;\r\n  padding: 0;\r\n  position: relative;\r\n  z-index: 2;\r\n}\r\n.trust-strip article {\r\n  display: flex;\r\n  min-width: 0;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 16px;\r\n  background: rgb(255 255 255 / 96%);\r\n  border: 1px solid var(--line);\r\n  border-radius: 14px;\r\n  box-shadow: 0 12px 28px rgba(29, 90, 52, .09);\r\n}\r\n.trust-icon {\r\n  display: grid;\r\n  width: 42px;\r\n  height: 42px;\r\n  flex: 0 0 42px;\r\n  place-items: center;\r\n  color: var(--green-dark);\r\n  background: #e6f3e5;\r\n  border-radius: 12px;\r\n  font-size: 1.05rem;\r\n  font-weight: 900;\r\n}\r\n.trust-strip strong,\r\n.trust-strip p { display: block; min-width: 0; }\r\n.trust-strip strong { color: var(--ink); font-size: .86rem; }\r\n.trust-strip p { margin: 3px 0 0; color: var(--muted); font-size: .72rem; line-height: 1.45; }\r\n\r\n/* hero-\u10E1 \u10EA\u10DD\u10EA\u10EE\u10D0\u10DA\u10D8 \u10D2\u10D0\u10DC\u10EA\u10EE\u10D0\u10D3\u10D4\u10D1\u10D0 \u2014 \u10D2\u10D5\u10D4\u10E0\u10D3\u10D8\u10E1 \u10D4\u10E0\u10D7\u10D0\u10D3\u10D4\u10E0\u10D7\u10D8 \"\u10EB\u10DA\u10D8\u10D4\u10E0\u10D8\" \u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8 */\r\n.showcase { position: relative; min-height: 440px; overflow: hidden; border-radius: 22px; background: var(--forest); box-shadow: 0 26px 60px rgba(18, 54, 41, .28); }\r\n.showcase img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\r\n.showcase::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(10, 32, 22, .92), transparent 58%); }\r\n.showcase-info { position: absolute; inset: auto 0 0; z-index: 1; padding: 24px; color: #fff; }\r\n.showcase-where { font-size: .82rem; color: #cfe5d4; }\r\n.showcase-info h2 { margin: 4px 0 14px; font-size: 1.45rem; line-height: 1.2; }\r\n.showcase-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }\r\n.showcase-row strong { font-size: 1.5rem; letter-spacing: -.02em; }\r\n\r\n/* \u2550\u2550\u2550 Layout \u2550\u2550\u2550 */\r\n.section { width: min(100% - 2rem, 76rem); margin-inline: auto; padding: 72px 0 0; }\r\n.section-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 24px; }\r\n.section h2 { margin: 0; font-size: clamp(1.6rem, 2.6vw, 2.2rem); line-height: 1.15; letter-spacing: -.03em; }\r\n.view-all { color: var(--green-dark); font-weight: 800; font-size: .9rem; text-decoration: none; border-bottom: 2px solid #b9d9bf; }\r\n.view-all:hover { border-color: var(--green); }\r\n\r\n/* \u2550\u2550\u2550 \u10D9\u10D0\u10E2\u10D4\u10D2\u10DD\u10E0\u10D8\u10D4\u10D1\u10D8 \u2550\u2550\u2550 */\r\n.category-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }\r\n.category-card {\r\n  display: flex; align-items: center; gap: 14px; padding: 16px; text-align: left;\r\n  color: var(--ink); background: var(--soft); border: 1px solid var(--line); border-radius: 12px;\r\n  font: inherit; cursor: pointer; transition: border-color .15s, background .15s;\r\n}\r\n.category-card:hover { background: #fff; border-color: #9fc7a6; }\r\n.category-icon { display: grid; place-items: center; width: 52px; height: 52px; flex: none; color: var(--green); background: #e3f1e4; border-radius: 10px; }\r\n.category-icon svg { width: 28px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }\r\n.category-text strong, .category-text small { display: block; }\r\n.category-text strong { font-size: .98rem; }\r\n.category-text small { margin-top: 3px; color: var(--muted); font-size: .78rem; }\r\n\r\n.city-section {\r\n  padding-top: 62px;\r\n}\r\n.city-section .section-heading {\r\n  align-items: end;\r\n}\r\n.city-section .section-heading div {\r\n  min-width: 0;\r\n}\r\n.text-button {\r\n  padding: 0;\r\n  background: transparent;\r\n  border: 0;\r\n  cursor: pointer;\r\n}\r\n.city-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 12px;\r\n}\r\n.city-card {\r\n  display: grid;\r\n  grid-template-columns: 44px minmax(0, 1fr) 18px;\r\n  align-items: center;\r\n  gap: 12px;\r\n  min-height: 96px;\r\n  padding: 16px;\r\n  color: var(--ink);\r\n  background:\r\n    linear-gradient(135deg, rgb(232 243 231 / 75%), rgb(255 255 255 / 95%)),\r\n    #fff;\r\n  border: 1px solid var(--line);\r\n  border-radius: 14px;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;\r\n}\r\n.city-card:hover {\r\n  transform: translateY(-3px);\r\n  border-color: #a6cba8;\r\n  box-shadow: 0 14px 28px rgba(29, 90, 52, .10);\r\n}\r\n.city-index {\r\n  display: grid;\r\n  width: 44px;\r\n  height: 44px;\r\n  place-items: center;\r\n  color: var(--green-dark);\r\n  background: #fff;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 50%;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n}\r\n.city-copy { min-width: 0; }\r\n.city-copy strong,\r\n.city-copy small { display: block; overflow-wrap: anywhere; }\r\n.city-copy strong { font-size: .98rem; }\r\n.city-copy small { margin-top: 4px; color: var(--muted); font-size: .76rem; }\r\n.city-card > svg {\r\n  width: 18px;\r\n  height: 18px;\r\n  fill: none;\r\n  stroke: var(--green);\r\n  stroke-width: 1.8;\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n}\r\n\r\n.market-panel {\r\n  width: min(100% - 2rem, 76rem);\r\n  margin: 72px auto 0;\r\n  overflow: hidden;\r\n  color: #fff;\r\n  background:\r\n    radial-gradient(circle at 88% 18%, rgb(169 216 124 / 18%), transparent 18rem),\r\n    linear-gradient(135deg, #17382a, #0e2a20);\r\n  border-radius: 20px;\r\n  box-shadow: 0 24px 48px rgba(18, 54, 41, .16);\r\n}\r\n.market-shell {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.3fr) minmax(280px, .7fr);\r\n  align-items: center;\r\n  gap: 32px;\r\n  min-height: 280px;\r\n  padding: clamp(24px, 5vw, 48px);\r\n}\r\n.market-copy { min-width: 0; }\r\n.market-copy .section-kicker { color: #b9dd96; }\r\n.market-copy h2 {\r\n  max-width: 18ch;\r\n  margin: 0 0 12px;\r\n  font-size: clamp(1.8rem, 4vw, 3.1rem);\r\n  line-height: 1.08;\r\n  letter-spacing: -.04em;\r\n}\r\n.market-copy p {\r\n  max-width: 58ch;\r\n  margin: 0;\r\n  color: #c1d2c7;\r\n  line-height: 1.65;\r\n}\r\n.market-link {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-height: 44px;\r\n  margin-top: 22px;\r\n  padding: 10px 16px;\r\n  color: #17362a;\r\n  background: #c7dd73;\r\n  border-radius: 10px;\r\n  font-size: .84rem;\r\n  font-weight: 900;\r\n  text-decoration: none;\r\n}\r\n.market-link svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\r\n.market-stats {\r\n  display: grid;\r\n  grid-template-columns: 1fr;\r\n  gap: 8px;\r\n}\r\n.market-stats article {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  min-height: 64px;\r\n  padding: 12px 16px;\r\n  background: rgb(255 255 255 / 7%);\r\n  border: 1px solid rgb(255 255 255 / 11%);\r\n  border-radius: 12px;\r\n}\r\n.market-stats strong { font-size: 1.55rem; }\r\n.market-stats span { color: #c1d2c7; font-size: .75rem; text-align: right; }\r\n\r\n/* \u2550\u2550\u2550 \u10D2\u10D0\u10DC\u10EA\u10EE\u10D0\u10D3\u10D4\u10D1\u10D4\u10D1\u10D8 \u2550\u2550\u2550 */\r\n.listing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }\r\n.listing-card { display: flex; flex-direction: column; overflow: hidden; background: #fff; border: 1px solid var(--line); border-radius: 14px; }\r\n.listing-image { position: relative; display: block; height: 220px; overflow: hidden; background: #e9f0ea; }\r\n.listing-image img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .35s ease; }\r\n.listing-card:hover .listing-image img { transform: scale(1.04); }\r\n.badge { position: absolute; top: 12px; padding: 6px 11px; color: #fff; border-radius: 999px; font-size: .72rem; font-weight: 800; }\r\n.badge-deal { left: 12px; background: rgba(18, 54, 41, .88); }\r\n.badge-vip { right: 12px; background: linear-gradient(135deg, #cfa64b, #8a6a22); }\r\n\r\n.listing-body { display: flex; flex-direction: column; flex: 1; padding: 16px 18px 18px; }\r\n.listing-location { margin: 0; color: var(--muted); font-size: .8rem; }\r\n.listing-body h3 { margin: 6px 0 10px; font-size: 1.08rem; line-height: 1.3; }\r\n.listing-body h3 a { text-decoration: none; }\r\n.listing-body h3 a:hover { color: var(--green-dark); text-decoration: underline; }\r\n.specs { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 0; padding: 0; list-style: none; color: #4a6256; font-size: .84rem; }\r\n.listing-footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: auto; padding-top: 16px; }\r\n.listing-body .specs + .listing-footer { margin-top: 16px; border-top: 1px solid #edf2ee; }\r\n.price { color: var(--green-dark); font-size: 1.2rem; letter-spacing: -.01em; }\r\n.price small { font-size: .72rem; }\r\n\r\n.call-btn {\r\n  display: inline-flex; align-items: center; gap: 7px; padding: 9px 14px;\r\n  color: #fff; background: var(--green); border-radius: 10px; font-size: .84rem; font-weight: 800; text-decoration: none;\r\n  transition: background .15s;\r\n}\r\n.call-btn:hover { background: var(--green-dark); }\r\n.call-btn svg { width: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; }\r\n.call-btn-light { color: var(--forest); background: #fff; }\r\n.call-btn-light:hover { background: #e9f4e9; }\r\n.no-phone { color: var(--muted); font-size: .78rem; }\r\n\r\n.listing-state {\r\n  grid-column: 1 / -1; display: grid; justify-items: center; gap: 8px; padding: 48px 24px;\r\n  text-align: center; background: var(--soft); border: 1px dashed #bcd3c0; border-radius: 14px;\r\n}\r\n.listing-state p { margin: 0; color: var(--muted); }\r\n.listing-state button { padding: 10px 18px; color: #fff; background: var(--green); border: 0; border-radius: 9px; font: inherit; font-weight: 800; cursor: pointer; }\r\n\r\n.skeleton i { display: block; height: 14px; margin-bottom: 12px; border-radius: 6px; }\r\n.skeleton .listing-image, .skeleton i {\r\n  background: linear-gradient(90deg, #edf3ee 25%, #f7faf7 50%, #edf3ee 75%);\r\n  background-size: 200% 100%; animation: shimmer 1.4s linear infinite;\r\n}\r\n.skeleton i:nth-child(2) { width: 70%; }\r\n.skeleton i:nth-child(3) { width: 45%; }\r\n@keyframes shimmer { to { background-position: -200% 0; } }\r\n\r\n/* \u2550\u2550\u2550 \u10E0\u10DD\u10D2\u10DD\u10E0 \u10DB\u10E3\u10E8\u10D0\u10DD\u10D1\u10E1 \u2550\u2550\u2550 */\r\n.how h2 { margin-bottom: 28px; }\r\n.steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin: 0; padding: 0; list-style: none; counter-reset: step; border-top: 2px solid var(--ink); }\r\n.steps li { position: relative; padding: 22px 28px 0 0; counter-increment: step; }\r\n.steps li::before { content: counter(step); display: block; margin-bottom: 10px; color: var(--green); font-size: 1.9rem; font-weight: 800; line-height: 1; }\r\n.steps strong { font-size: 1.05rem; }\r\n.steps p { margin: 6px 0 0; color: var(--muted); line-height: 1.55; max-width: 34ch; }\r\n\r\n/* \u2550\u2550\u2550 CTA \u2550\u2550\u2550 */\r\n.cta { margin-top: 80px; background: var(--forest); color: #fff; }\r\n.cta-shell { width: min(100% - 2rem, 76rem); margin-inline: auto; padding: 52px 0; display: flex; align-items: center; justify-content: space-between; gap: 24px; }\r\n.cta h2 { margin: 0; font-size: clamp(1.5rem, 2.6vw, 2.1rem); letter-spacing: -.03em; }\r\n.cta p { margin: 8px 0 0; color: #bfd3c6; max-width: 52ch; line-height: 1.55; }\r\n.cta-link { flex: none; padding: 14px 26px; color: var(--forest); background: #c7dd73; border-radius: 12px; font-weight: 800; text-decoration: none; white-space: nowrap; }\r\n.cta-link:hover { background: #d6e98a; }\r\n\r\n/* \u2550\u2550\u2550 Responsive \u2550\u2550\u2550 */\r\n@media (max-width: 1000px) {\r\n  .hero-shell.has-showcase { grid-template-columns: 1fr; }\r\n  .showcase { min-height: 320px; }\r\n  .trust-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n  .category-grid { grid-template-columns: repeat(2, 1fr); }\r\n  .city-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .market-shell { grid-template-columns: 1fr; }\r\n  .market-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n  .listing-grid { grid-template-columns: repeat(2, 1fr); }\r\n}\r\n@media (max-width: 700px) {\r\n  .hero-shell { padding: 40px 0 36px; }\r\n  .search-fields { grid-template-columns: 1fr; }\r\n  .search-button { width: 100%; }\r\n  .trust-strip { grid-template-columns: 1fr; width: calc(100% - 1.25rem); margin-top: 12px; }\r\n  .trust-strip article { min-height: 76px; }\r\n  .deal-tabs label { flex: 1; min-width: 0; }\r\n  .listing-grid, .category-grid { grid-template-columns: 1fr; }\r\n  .city-grid { grid-template-columns: 1fr; }\r\n  .city-section { padding-top: 48px; }\r\n  .market-panel { width: calc(100% - 1.25rem); margin-top: 56px; }\r\n  .market-stats { grid-template-columns: 1fr; }\r\n  .steps { grid-template-columns: 1fr; border-top: 0; }\r\n  .steps li { padding: 18px 0; border-top: 2px solid var(--ink); }\r\n  .section { padding-top: 56px; }\r\n  .cta-shell { flex-direction: column; align-items: flex-start; }\r\n  .cta-link { width: 100%; text-align: center; }\r\n}\r\n\r\n.vip-section .section-heading p { margin: 6px 0 0; color: var(--muted); font-size: .86rem; }\r\n.vip-section .listing-card { border-color: #e5d7ac; box-shadow: 0 8px 24px rgba(138, 106, 34, .08); }\r\n@media (prefers-reduced-motion: reduce) {\r\n  * { animation: none !important; transition: none !important; }\r\n}\r\n.deal-type-select {\r\n  display:flex;\r\n  align-items:center;\r\n  gap:8px;\r\n  min-width:0;\r\n  padding:7px 12px;\r\n  border:1px solid #dfe8df;\r\n  border-radius:10px;\r\n  color:#5d7163;\r\n  font-size:.78rem;\r\n  font-weight:700;\r\n}\r\n.deal-type-select select {\r\n  max-width:180px;\r\n  min-height:36px;\r\n  padding:5px 1.8rem 5px 8px;\r\n  border:0;\r\n  background-color:transparent;\r\n  color:#19372b;\r\n  font:inherit;\r\n}\r\n\r\n@media (max-width:380px) {\r\n  .hero-shell,.section,.cta-shell { width:calc(100% - 1rem); }\r\n  .hero-shell { padding:30px 0 28px; }\r\n  .hero-main h1 { font-size:clamp(1.9rem,9vw,2.4rem); overflow-wrap:anywhere; }\r\n  .trust-strip { width: calc(100% - 1rem); }\r\n  .city-card { grid-template-columns:38px minmax(0,1fr) 16px; gap:8px; padding:12px; }\r\n  .city-index { width:38px; height:38px; }\r\n  .market-panel { width: calc(100% - 1rem); }\r\n  .market-shell { padding:22px 16px; }\r\n  .market-copy h2 { font-size:1.75rem; overflow-wrap:anywhere; }\r\n  .market-link { width:100%; justify-content:center; }\r\n  .section-heading { align-items:flex-start; flex-wrap:wrap; gap:10px; }\r\n  .section-heading h2 { min-width:0; overflow-wrap:anywhere; }\r\n  .view-all { max-width:100%; overflow-wrap:anywhere; }\r\n  .category-card { min-width:0; gap:10px; padding:12px; }\r\n  .category-text { min-width:0; overflow-wrap:anywhere; }\r\n  .listing-footer { align-items:flex-start; flex-wrap:wrap; }\r\n  .price { min-width:0; overflow-wrap:anywhere; }\r\n  .call-btn { justify-content:center; }\r\n  .showcase-info { padding:16px; }\r\n  .showcase-row { align-items:flex-start; flex-direction:column; }\r\n}"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Home, { className: "Home", filePath: "src/app/components/home/home.ts", lineNumber: 25 }); })();
