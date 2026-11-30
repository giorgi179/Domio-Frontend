import { Component, DestroyRef, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EMPTY, Subject, catchError, debounceTime, distinctUntilChanged, finalize, forkJoin, switchMap, tap, timer } from 'rxjs';
import { AdminService } from '../../services/admin';
import { LocalizationService } from '../../services/localization';
import { LISTING_CONDITIONS, LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES } from '../../models/listing-options';
import * as i0 from "@angular/core";
const _c0 = () => ["Customer", "Admin", "Agent", "Support"];
const _c1 = () => ["Draft", "Pending", "Active", "Reserved", "Sold", "Rented", "Expired", "Rejected", "Archived"];
const _c2 = a0 => ({ date: a0 });
const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.field;
function AdminPanelComponent_Conditional_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 23);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function AdminPanelComponent_Conditional_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 24);
    i0.ɵɵelement(1, "span")(2, "span")(3, "span")(4, "span");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-label", ctx_r0.i18n.t("common.loading"));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 26)(1, "article")(2, "span", 36);
    i0.ɵɵtext(3, "\u2659");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "em");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "article")(12, "span", 37);
    i0.ɵɵtext(13, "\u2302");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div")(15, "small");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "strong");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "em");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "article")(22, "span", 38);
    i0.ɵɵtext(23, "\u25F7");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "div")(25, "small");
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "strong");
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(29, "em");
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(31, "article")(32, "span", 39);
    i0.ɵɵtext(33, "\u25C6");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "div")(35, "small");
    i0.ɵɵtext(36);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "strong");
    i0.ɵɵtext(38);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(39, "em");
    i0.ɵɵtext(40);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const stats_r3 = ctx;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.totalUsers"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(stats_r3.totalUsers);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", stats_r3.activeUsers, " ", ctx_r0.i18n.t("admin.active"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.totalListings"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(stats_r3.totalProducts);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", stats_r3.activeProducts, " ", ctx_r0.i18n.t("admin.active"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.pendingListings"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(stats_r3.pendingProducts);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.reviewRequired"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.orders"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(stats_r3.totalOrders);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", stats_r3.pendingOrders, " ", ctx_r0.i18n.t("admin.pending"));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_For_13_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 42);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const user_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.vipLevelName(user_r4.vipLevel));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_For_13_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.basic"));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_For_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31)(1, "div", 40)(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "span", 41);
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(11, AdminPanelComponent_Conditional_56_Conditional_0_For_13_Conditional_11_Template, 2, 1, "span", 42)(12, AdminPanelComponent_Conditional_56_Conditional_0_For_13_Conditional_12_Template, 2, 1, "span", 43);
    i0.ɵɵelementStart(13, "span", 43);
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const user_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(user_r4.firstName.charAt(0) || "U");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", user_r4.firstName, " ", user_r4.lastName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(user_r4.email);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.roleName(user_r4.role));
    i0.ɵɵadvance();
    i0.ɵɵconditional(user_r4.vipLevel !== "Basic" ? 11 : 12);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(user_r4.isActive ? ctx_r0.i18n.t("admin.active") : ctx_r0.i18n.t("admin.inactive"));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_ForEmpty_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.noUsers"));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_For_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 34)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const category_r5 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(category_r5.categoryName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(category_r5.productCount);
} }
function AdminPanelComponent_Conditional_56_Conditional_0_ForEmpty_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.noCategories"));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_For_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "div", 44);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "span");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "span", 45);
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const product_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(product_r6.title?.charAt(0) || "D");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(product_r6.title || ctx_r0.i18n.t("catalog.untitled"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", product_r6.city, " \u00B7 ", product_r6.district);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.propertyTypeName(product_r6.propertyType));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind2(12, 8, product_r6.price, "1.0-0"), " ", product_r6.currency);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.listingStatusName(product_r6.status));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_ForEmpty_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.noActiveListings"));
} }
function AdminPanelComponent_Conditional_56_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, AdminPanelComponent_Conditional_56_Conditional_0_Conditional_0_Template, 41, 15, "section", 26);
    i0.ɵɵelementStart(1, "section", 27)(2, "article", 28)(3, "div", 29)(4, "div")(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h2");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 3);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_0_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectSection("users")); });
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 30);
    i0.ɵɵrepeaterCreate(12, AdminPanelComponent_Conditional_56_Conditional_0_For_13_Template, 15, 7, "div", 31, _forTrack0, false, AdminPanelComponent_Conditional_56_Conditional_0_ForEmpty_14_Template, 2, 1, "p", 32);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "article", 33)(16, "div", 29)(17, "div")(18, "span");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "h2");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "button", 3);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_0_Template_button_click_22_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectSection("categories")); });
    i0.ɵɵtext(23);
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(24, AdminPanelComponent_Conditional_56_Conditional_0_For_25_Template, 5, 2, "div", 34, _forTrack0, false, AdminPanelComponent_Conditional_56_Conditional_0_ForEmpty_26_Template, 2, 1, "p", 32);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(27, "section", 25)(28, "div", 29)(29, "div")(30, "span");
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "h2");
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "button", 3);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_0_Template_button_click_34_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectSection("listings")); });
    i0.ɵɵtext(35);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(36, "div", 35);
    i0.ɵɵrepeaterCreate(37, AdminPanelComponent_Conditional_56_Conditional_0_For_38_Template, 15, 11, "article", null, _forTrack0, false, AdminPanelComponent_Conditional_56_Conditional_0_ForEmpty_39_Template, 2, 1, "p", 32);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional((tmp_2_0 = ctx_r0.dashboard()) ? 0 : -1, tmp_2_0);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.people"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.recentUsers"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.viewAll"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.users());
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.catalog"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.categories"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.viewAll"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.categories().slice(0, 5));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.marketplace"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.activeListings"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.viewAll"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.products());
} }
function AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 66);
    i0.ɵɵlistener("submit", function AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template_form_submit_0_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); ctx_r0.createUser(); return i0.ɵɵresetView($event.preventDefault()); });
    i0.ɵɵelementStart(1, "label");
    i0.ɵɵtext(2);
    i0.ɵɵelementStart(3, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template_select_change_3_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setUserCreateKind($event.target.value)); });
    i0.ɵɵelementStart(4, "option", 67);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "option", 68);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "option", 69);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "option", 70);
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(12, "label");
    i0.ɵɵtext(13);
    i0.ɵɵelementStart(14, "input", 71);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template_input_input_14_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.updateUserCreateField("email", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "label");
    i0.ɵɵtext(16);
    i0.ɵɵelementStart(17, "input", 72);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template_input_input_17_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.updateUserCreateField("firstName", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "label");
    i0.ɵɵtext(19);
    i0.ɵɵelementStart(20, "input", 72);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template_input_input_20_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.updateUserCreateField("lastName", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "label");
    i0.ɵɵtext(22);
    i0.ɵɵelementStart(23, "input", 73);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template_input_input_23_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.updateUserCreateField("phone", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "label");
    i0.ɵɵtext(25);
    i0.ɵɵelementStart(26, "input", 74);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template_input_input_26_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.updateUserCreateField("password", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "small");
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(29, "button", 75);
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.accountType"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.userCreateKind());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.adminRole"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.agentRole"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.supportRole"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.staffSupport"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.email"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.userCreateForm().email);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.firstName"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.userCreateForm().firstName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.lastName"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.userCreateForm().lastName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.phone"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.userCreateForm().phone);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.password"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.userCreateForm().password);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.passwordRule"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.savingUser());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.savingUser() ? ctx_r0.i18n.t("admin.creating") : ctx_r0.i18n.t("admin.createAccount"));
} }
function AdminPanelComponent_Conditional_56_Conditional_1_For_53_For_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const level_r11 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("value", level_r11);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.vipLevelName(level_r11));
} }
function AdminPanelComponent_Conditional_56_Conditional_1_For_53_For_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const role_r12 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("value", role_r12);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.roleName(role_r12));
} }
function AdminPanelComponent_Conditional_56_Conditional_1_For_53_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 63)(1, "div", 40)(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "span", 41);
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "label", 76);
    i0.ɵɵtext(12);
    i0.ɵɵelementStart(13, "select", 77);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_1_For_53_Template_select_change_13_listener($event) { const user_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setVip(user_r10, $event.target.value, $event.target)); });
    i0.ɵɵrepeaterCreate(14, AdminPanelComponent_Conditional_56_Conditional_1_For_53_For_15_Template, 2, 2, "option", 78, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "label", 76);
    i0.ɵɵtext(17);
    i0.ɵɵelementStart(18, "select", 77);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_1_For_53_Template_select_change_18_listener($event) { const user_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setUserRole(user_r10, $event.target.value, $event.target)); });
    i0.ɵɵrepeaterCreate(19, AdminPanelComponent_Conditional_56_Conditional_1_For_53_For_20_Template, 2, 2, "option", 78, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "button", 79);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_1_For_53_Template_button_click_21_listener() { const user_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setUserVerified(user_r10)); });
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "button", 79);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_1_For_53_Template_button_click_23_listener() { const user_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.toggleUser(user_r10)); });
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const user_r10 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(user_r10.firstName.charAt(0) || "U");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", user_r10.firstName, " ", user_r10.lastName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", user_r10.email, " \u00B7 ", user_r10.phone || ctx_r0.i18n.t("admin.noPhone"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.roleName(user_r10.role));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.vipLevel"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", user_r10.vipLevel)("disabled", ctx_r0.savingUserId() === user_r10.id);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.vipLevels);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.role"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", user_r10.role)("disabled", ctx_r0.savingUserId() === user_r10.id);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(i0.ɵɵpureFunction0(20, _c0));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("off", !user_r10.isVerified);
    i0.ɵɵproperty("disabled", ctx_r0.savingUserId() === user_r10.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(user_r10.isVerified ? ctx_r0.i18n.t("admin.verified") : ctx_r0.i18n.t("admin.unverified"));
    i0.ɵɵadvance();
    i0.ɵɵclassProp("off", !user_r10.isActive);
    i0.ɵɵproperty("disabled", ctx_r0.savingUserId() === user_r10.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.savingUserId() === user_r10.id ? ctx_r0.i18n.t("common.loading") : user_r10.isActive ? ctx_r0.i18n.t("admin.active") : ctx_r0.i18n.t("admin.inactive"), " ");
} }
function AdminPanelComponent_Conditional_56_Conditional_1_ForEmpty_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.noMatchingUsers"));
} }
function AdminPanelComponent_Conditional_56_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 25)(1, "div", 29)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 3);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_1_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.toggleCreateUser()); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(9, AdminPanelComponent_Conditional_56_Conditional_1_Conditional_9_Template, 31, 19, "form", 46);
    i0.ɵɵelementStart(10, "div", 47)(11, "label");
    i0.ɵɵtext(12);
    i0.ɵɵelementStart(13, "input", 48);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_1_Template_input_input_13_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.onSearch($event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "label");
    i0.ɵɵtext(15);
    i0.ɵɵelementStart(16, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_1_Template_select_change_16_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.onRoleChange($event.target.value)); });
    i0.ɵɵelementStart(17, "option", 50);
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "option", 51);
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "option", 52);
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "option", 53);
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "option", 54);
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(27, "label");
    i0.ɵɵtext(28);
    i0.ɵɵelementStart(29, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_1_Template_select_change_29_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.onActiveChange($event.target.value)); });
    i0.ɵɵelementStart(30, "option", 55);
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "option", 56);
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "option", 57);
    i0.ɵɵtext(35);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(36, "label");
    i0.ɵɵtext(37);
    i0.ɵɵelementStart(38, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_1_Template_select_change_38_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.onVerifiedChange($event.target.value)); });
    i0.ɵɵelementStart(39, "option", 55);
    i0.ɵɵtext(40);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "option", 58);
    i0.ɵɵtext(42);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "option", 59);
    i0.ɵɵtext(44);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(45, "div", 60)(46, "label");
    i0.ɵɵtext(47);
    i0.ɵɵelementStart(48, "input", 61);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_1_Template_input_input_48_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.vipExpiryDays.set(+$event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(49, "p", 62);
    i0.ɵɵtext(50);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(51, "div", 30);
    i0.ɵɵrepeaterCreate(52, AdminPanelComponent_Conditional_56_Conditional_1_For_53_Template, 25, 21, "div", 63, _forTrack0, false, AdminPanelComponent_Conditional_56_Conditional_1_ForEmpty_54_Template, 2, 1, "p", 32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "div", 64)(56, "span");
    i0.ɵɵtext(57);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(58, "div")(59, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_1_Template_button_click_59_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.changePage(-1)); });
    i0.ɵɵtext(60);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_1_Template_button_click_61_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.changePage(1)); });
    i0.ɵɵtext(62);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.controlCenter"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.userManagement"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.creatingUser() ? ctx_r0.i18n.t("admin.closeForm") : ctx_r0.i18n.t("admin.createUser"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.creatingUser() ? 9 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.searchUsers"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.search())("placeholder", ctx_r0.i18n.t("admin.searchIdentity"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.roleFilter"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.roleFilter());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.allRoles"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.roleName("Customer"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.roleName("Admin"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.roleName("Agent"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.roleName("Support"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.accountStatus"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.activeFilter());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.allAccounts"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.active"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.inactive"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.verification"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.verifiedFilter());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.allVerification"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.verified"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.unverified"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.vipDuration"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.vipExpiryDays());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.vipDurationNote"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.users());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.pageLabel());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.page() <= 1 || ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.previous"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.page() * ctx_r0.pageSize >= ctx_r0.totalCount() || ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.next"));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 82);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.loading"));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_1_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const validation_r16 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", validation_r16.field, ":");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", validation_r16.messages.join(" "));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 84);
    i0.ɵɵrepeaterCreate(1, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_1_For_2_Template, 4, 2, "p", null, _forTrack1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productValidationFields());
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r17 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r17);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const type_r18 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("value", type_r18);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.dealTypeName(type_r18));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r19 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r19);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const type_r20 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("value", type_r20);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.propertyTypeName(type_r20));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r21 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r21);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const condition_r22 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("value", condition_r22);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.conditionName(condition_r22));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const status_r23 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("value", status_r23);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.listingStatusName(status_r23));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r24 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r24);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_56_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r25 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r25);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_63_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r26 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r26);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_80_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r27 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r27);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_97_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r28 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r28);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_100_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1, "*");
    i0.ɵɵelementEnd();
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_101_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_104_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r29 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r29);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_112_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r30 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r30);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_117_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r31 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r31);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_122_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r32 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r32);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_129_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const category_r33 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("value", category_r33.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.propertyTypeName(category_r33.categoryName));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_131_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r34 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r34);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r36 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article");
    i0.ɵɵelement(1, "img", 113);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_For_5_Template_button_click_4_listener() { const image_r37 = i0.ɵɵrestoreView(_r36).$implicit; const ctx_r0 = i0.ɵɵnextContext(6); return i0.ɵɵresetView(ctx_r0.setMainImage(image_r37)); });
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 3);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_For_5_Template_button_click_6_listener() { const image_r37 = i0.ɵɵrestoreView(_r36).$implicit; const ctx_r0 = i0.ɵɵnextContext(6); return i0.ɵɵresetView(ctx_r0.deleteImage(image_r37)); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const image_r37 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", image_r37.url)("alt", image_r37.isMain ? ctx_r0.i18n.t("admin.mainImage") : ctx_r0.i18n.t("admin.image"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(image_r37.isMain ? ctx_r0.i18n.t("admin.mainImage") : ctx_r0.i18n.t("admin.image"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", image_r37.isMain);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.setMain"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.remove"));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_ForEmpty_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.noImages"));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_Template(rf, ctx) { if (rf & 1) {
    const _r35 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 109)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 110);
    i0.ɵɵrepeaterCreate(4, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_For_5_Template, 8, 6, "article", null, _forTrack0, false, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_ForEmpty_6_Template, 2, 1, "p", 32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 111)(8, "input", 112);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_Template_input_change_8_listener($event) { i0.ɵɵrestoreView(_r35); const ctx_r0 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r0.selectImageFiles($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r35); const ctx_r0 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r0.uploadImages()); });
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r0.i18n.t("admin.listingImages"), " (", ctx_r0.productImages().length, "/6)");
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.productImages());
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r0.productSaving() || ctx_r0.imageFiles().length === 0);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r0.i18n.t("admin.uploadImages"), " ", ctx_r0.imageFiles().length || "");
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 83);
    i0.ɵɵlistener("submit", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_form_submit_0_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.onProductSubmit($event)); });
    i0.ɵɵconditionalCreate(1, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_1_Template, 3, 0, "div", 84);
    i0.ɵɵelementStart(2, "label", 85);
    i0.ɵɵtext(3);
    i0.ɵɵelementStart(4, "input", 86);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_4_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("title", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(5, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_6_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "label", 85);
    i0.ɵɵtext(8);
    i0.ɵɵelementStart(9, "textarea", 88);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_textarea_input_9_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("description", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "label");
    i0.ɵɵtext(11);
    i0.ɵɵelementStart(12, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_select_change_12_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("dealType", $event.target.value)); });
    i0.ɵɵrepeaterCreate(13, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_14_Template, 2, 2, "option", 78, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(15, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_16_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "label");
    i0.ɵɵtext(18);
    i0.ɵɵelementStart(19, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_select_change_19_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("propertyType", $event.target.value)); });
    i0.ɵɵrepeaterCreate(20, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_21_Template, 2, 2, "option", 78, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(22, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_23_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "label");
    i0.ɵɵtext(25);
    i0.ɵɵelementStart(26, "small");
    i0.ɵɵtext(27);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_select_change_28_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("condition", $event.target.value)); });
    i0.ɵɵelementStart(29, "option", 50);
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(31, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_32_Template, 2, 2, "option", 78, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(33, "label");
    i0.ɵɵtext(34);
    i0.ɵɵelementStart(35, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_select_change_35_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("status", $event.target.value)); });
    i0.ɵɵrepeaterCreate(36, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_37_Template, 2, 2, "option", 78, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(38, "label");
    i0.ɵɵtext(39);
    i0.ɵɵelementStart(40, "input", 89);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_40_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("price", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(41, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_42_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "label");
    i0.ɵɵtext(44);
    i0.ɵɵelementStart(45, "select", 49);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_select_change_45_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("currency", $event.target.value)); });
    i0.ɵɵelementStart(46, "option", 90);
    i0.ɵɵtext(47, "GEL");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "option", 91);
    i0.ɵɵtext(49, "USD");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(50, "option", 92);
    i0.ɵɵtext(51, "EUR");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(52, "label");
    i0.ɵɵtext(53);
    i0.ɵɵelementStart(54, "input", 93);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_54_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("areaM2", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(55, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_56_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "label");
    i0.ɵɵtext(58);
    i0.ɵɵelementStart(59, "small");
    i0.ɵɵtext(60);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "input", 94);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_61_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("landAreaM2", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(62, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_63_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(64, "label");
    i0.ɵɵtext(65);
    i0.ɵɵelementStart(66, "small");
    i0.ɵɵtext(67);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "input", 95);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_68_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("rooms", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(69, "label");
    i0.ɵɵtext(70);
    i0.ɵɵelementStart(71, "small");
    i0.ɵɵtext(72);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "input", 95);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_73_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("bedrooms", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(74, "label");
    i0.ɵɵtext(75);
    i0.ɵɵelementStart(76, "small");
    i0.ɵɵtext(77);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(78, "input", 95);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_78_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("bathrooms", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(79, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_80_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(81, "label");
    i0.ɵɵtext(82);
    i0.ɵɵelementStart(83, "small");
    i0.ɵɵtext(84);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(85, "input", 96);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_85_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("floor", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(86, "label");
    i0.ɵɵtext(87);
    i0.ɵɵelementStart(88, "small");
    i0.ɵɵtext(89);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(90, "input", 97);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_90_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("totalFloors", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(91, "label");
    i0.ɵɵtext(92);
    i0.ɵɵelementStart(93, "small");
    i0.ɵɵtext(94);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(95, "input", 98);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_95_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("yearBuilt", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(96, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_97_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(98, "label");
    i0.ɵɵtext(99);
    i0.ɵɵconditionalCreate(100, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_100_Template, 2, 0, "strong")(101, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_101_Template, 2, 1, "small");
    i0.ɵɵelementStart(102, "input", 99);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_102_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("pledgeAmount", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(103, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_104_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(105, "label");
    i0.ɵɵtext(106);
    i0.ɵɵelementStart(107, "input", 100);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_107_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductNumber("deposit", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(108, "label");
    i0.ɵɵtext(109);
    i0.ɵɵelementStart(110, "input", 101);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_110_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("city", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(111, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_112_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(113, "label");
    i0.ɵɵtext(114);
    i0.ɵɵelementStart(115, "input", 101);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_115_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("district", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(116, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_117_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(118, "label", 85);
    i0.ɵɵtext(119);
    i0.ɵɵelementStart(120, "input", 102);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_120_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("address", $event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(121, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_122_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(123, "label");
    i0.ɵɵtext(124);
    i0.ɵɵelementStart(125, "select", 103);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_select_change_125_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("categoryId", $event.target.value)); });
    i0.ɵɵelementStart(126, "option", 50);
    i0.ɵɵtext(127);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(128, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_129_Template, 2, 2, "option", 78, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(130, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_For_131_Template, 2, 1, "small", 87, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(132, "label");
    i0.ɵɵtext(133);
    i0.ɵɵelementStart(134, "input", 104);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_134_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("ownerId", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(135, "label");
    i0.ɵɵtext(136);
    i0.ɵɵelementStart(137, "input", 105);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_137_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("expiresAtInput", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(138, "label", 106)(139, "input", 107);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_change_139_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.setPromoted($event.target.checked)); });
    i0.ɵɵelementEnd();
    i0.ɵɵtext(140);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(141, "label");
    i0.ɵɵtext(142);
    i0.ɵɵelementStart(143, "input", 108);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template_input_input_143_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.updateProductField("promotedUntilInput", $event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(144, "button", 75);
    i0.ɵɵtext(145);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(146, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Conditional_146_Template, 11, 6, "div", 109);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.productValidationFields().length ? 1 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.title"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().title);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("Title"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.description"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().description || "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.dealType"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().dealType);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.dealTypes);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("DealType"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.propertyType"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().propertyType);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.propertyTypes);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("PropertyType"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.condition"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().condition || "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.notSpecified"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.conditions);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.status"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().status);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(i0.ɵɵpureFunction0(71, _c1));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.price"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().price);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("Price"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.currency"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().currency);
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.area"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().areaM2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("AreaM2"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.landArea"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().landAreaM2 ?? "");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("LandAreaM2"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.rooms"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().rooms ?? "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.bedrooms"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().bedrooms ?? "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.bathrooms"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().bathrooms ?? "");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("Bathrooms"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.floor"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().floor ?? "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.totalFloors"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().totalFloors ?? "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.yearBuilt"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("max", ctx_r0.currentYearPlusFive)("value", ctx_r0.productForm().yearBuilt ?? "");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("YearBuilt"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.pledge"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.productForm().dealType === "Pledge" ? 100 : 101);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("required", ctx_r0.productForm().dealType === "Pledge")("value", ctx_r0.productForm().pledgeAmount ?? "");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("PledgeAmount"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.deposit"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().deposit ?? "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.city"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().city);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("City"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.district"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().district);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("District"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.address"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().address);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("Address"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.category"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().categoryId || "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.selectCategory"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.categories());
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.productFieldMessages("CategoryId"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.ownerId"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().ownerId || "")("placeholder", ctx_r0.i18n.t("admin.optionalAccountId"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.expiresAt"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.productForm().expiresAtInput);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("checked", ctx_r0.productForm().isPromoted);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.i18n.t("admin.promoted"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.promotionEnds"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", !ctx_r0.productForm().isPromoted)("value", ctx_r0.productForm().promotedUntilInput);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.productSaving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.productSaving() ? ctx_r0.i18n.t("admin.creating") : ctx_r0.i18n.t("admin.saveListing"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.productEditingId() ? 146 : -1);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 80)(1, "div", 29)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r14); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.closeProductEditor()); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(9, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_9_Template, 2, 1, "p", 82)(10, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Conditional_10_Template, 147, 72);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵattribute("aria-label", ctx_r0.i18n.t("admin.listingManagement"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t(ctx_r0.productEditingId() ? "admin.editListing" : "admin.newListing"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t(ctx_r0.productEditingId() ? "admin.listingDetails" : "admin.createListing"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.productSaving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.close"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.productEditorLoading() ? 9 : 10);
} }
function AdminPanelComponent_Conditional_56_Conditional_2_For_16_For_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const status_r40 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("value", status_r40);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.listingStatusName(status_r40));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_For_16_Template(rf, ctx) { if (rf & 1) {
    const _r38 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article")(1, "div", 44);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "span");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "label", 76);
    i0.ɵɵtext(14);
    i0.ɵɵelementStart(15, "select", 77);
    i0.ɵɵlistener("change", function AdminPanelComponent_Conditional_56_Conditional_2_For_16_Template_select_change_15_listener($event) { const product_r39 = i0.ɵɵrestoreView(_r38).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setProductStatus(product_r39, $event.target.value, $event.target)); });
    i0.ɵɵrepeaterCreate(16, AdminPanelComponent_Conditional_56_Conditional_2_For_16_For_17_Template, 2, 2, "option", 78, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_2_For_16_Template_button_click_18_listener() { const product_r39 = i0.ɵɵrestoreView(_r38).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.editProduct(product_r39)); });
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const product_r39 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(product_r39.title?.charAt(0) || "D");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(product_r39.title || ctx_r0.i18n.t("catalog.untitled"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3("", product_r39.city, " \u00B7 ", product_r39.district, " \u00B7 ", product_r39.ownerEmail || ctx_r0.i18n.t("admin.ownerNotListed"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.propertyTypeName(product_r39.propertyType));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind2(12, 13, product_r39.price, "1.0-0"), " ", product_r39.currency);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.status"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", product_r39.status || "Draft")("disabled", ctx_r0.savingProductId() === product_r39.id);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(i0.ɵɵpureFunction0(16, _c1));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.productSaving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.edit"));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_ForEmpty_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.noMatchingListings"));
} }
function AdminPanelComponent_Conditional_56_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 25)(1, "div", 29)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 3);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_2_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r13); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openNewProduct()); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(9, AdminPanelComponent_Conditional_56_Conditional_2_Conditional_9_Template, 11, 6, "section", 80);
    i0.ɵɵelementStart(10, "div", 47)(11, "label");
    i0.ɵɵtext(12);
    i0.ɵɵelementStart(13, "input", 48);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_2_Template_input_input_13_listener($event) { i0.ɵɵrestoreView(_r13); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.onSearch($event.target.value)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(14, "div", 81);
    i0.ɵɵrepeaterCreate(15, AdminPanelComponent_Conditional_56_Conditional_2_For_16_Template, 20, 17, "article", null, _forTrack0, false, AdminPanelComponent_Conditional_56_Conditional_2_ForEmpty_17_Template, 2, 1, "p", 32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div", 64)(19, "span");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div")(22, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_2_Template_button_click_22_listener() { i0.ɵɵrestoreView(_r13); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.changePage(-1)); });
    i0.ɵɵtext(23);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_2_Template_button_click_24_listener() { i0.ɵɵrestoreView(_r13); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.changePage(1)); });
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.marketplace"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.listingManagement"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.addListing"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.showProductEditor() ? 9 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.searchListings"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.search())("placeholder", ctx_r0.i18n.t("admin.searchListingHint"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.products());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.pageLabel());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.page() <= 1 || ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.previous"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.page() * ctx_r0.pageSize >= ctx_r0.totalCount() || ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.next"));
} }
function AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r42 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "input", 117);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_1_Template_input_input_0_listener($event) { i0.ɵɵrestoreView(_r42); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.editedCategoryName.set($event.target.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_1_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r42); const category_r43 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.saveCategory(category_r43)); });
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_1_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r42); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.editingCategoryId.set(null)); });
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const category_r43 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("value", ctx_r0.editedCategoryName());
    i0.ɵɵattribute("aria-label", ctx_r0.i18n.t("admin.categoryName"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", category_r43.productCount, " ", ctx_r0.i18n.t("admin.listingsCount"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.savingCategory() || ctx_r0.editedCategoryName().trim().length < 2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.save"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.savingCategory());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.cancel"));
} }
function AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r44 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_2_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r44); const category_r43 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.beginEditCategory(category_r43)); });
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_2_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r44); const category_r43 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deleteCategory(category_r43)); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const category_r43 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(category_r43.categoryName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(category_r43.productCount);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.savingCategory());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.rename"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.savingCategory() || category_r43.productCount > 0);
    i0.ɵɵattribute("title", category_r43.productCount > 0 ? ctx_r0.i18n.t("admin.categoryInUse") : null);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.delete"));
} }
function AdminPanelComponent_Conditional_56_Conditional_3_For_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 116);
    i0.ɵɵconditionalCreate(1, AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_1_Template, 7, 8)(2, AdminPanelComponent_Conditional_56_Conditional_3_For_18_Conditional_2_Template, 8, 7);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const category_r43 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.editingCategoryId() === category_r43.id ? 1 : 2);
} }
function AdminPanelComponent_Conditional_56_Conditional_3_ForEmpty_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t(ctx_r0.categories().length ? "admin.noMatchingCategories" : "admin.noCategories"));
} }
function AdminPanelComponent_Conditional_56_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r41 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 25)(1, "div", 29)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "div", 114)(8, "label");
    i0.ɵɵtext(9);
    i0.ɵɵelementStart(10, "input", 115);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_3_Template_input_input_10_listener($event) { i0.ɵɵrestoreView(_r41); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.newCategoryName.set($event.target.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_3_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r41); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.createCategory()); });
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div", 47)(14, "label");
    i0.ɵɵtext(15);
    i0.ɵɵelementStart(16, "input", 48);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_3_Template_input_input_16_listener($event) { i0.ɵɵrestoreView(_r41); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.onCategorySearch($event.target.value)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵrepeaterCreate(17, AdminPanelComponent_Conditional_56_Conditional_3_For_18_Template, 3, 1, "div", 116, _forTrack0, false, AdminPanelComponent_Conditional_56_Conditional_3_ForEmpty_19_Template, 2, 1, "p", 32);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.catalog"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.propertyCategories"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.newCategory"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.newCategoryName())("placeholder", ctx_r0.i18n.t("admin.categoryName"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.savingCategory() || ctx_r0.newCategoryName().trim().length < 2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.savingCategory() ? ctx_r0.i18n.t("common.loading") : ctx_r0.i18n.t("admin.addCategory"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.categorySearch"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.categorySearch())("placeholder", ctx_r0.i18n.t("admin.categoryName"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.visibleCategories());
} }
function AdminPanelComponent_Conditional_56_Conditional_4_For_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 63)(1, "div", 40)(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "span", 41);
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "span", 42);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "span", 43);
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "date");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const user_r46 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(user_r46.firstName.charAt(0) || "U");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", user_r46.firstName, " ", user_r46.lastName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(user_r46.email);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.roleName(user_r46.role));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.vipLevelName(user_r46.vipLevel));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.format("admin.vipExpires", i0.ɵɵpureFunction1(10, _c2, user_r46.vipExpiresAt ? i0.ɵɵpipeBind2(15, 7, user_r46.vipExpiresAt, "mediumDate") || "\u2014" : "\u2014")));
} }
function AdminPanelComponent_Conditional_56_Conditional_4_ForEmpty_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.noVip"));
} }
function AdminPanelComponent_Conditional_56_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r45 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 25)(1, "div", 29)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 3);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_4_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r45); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectSection("users")); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 47)(10, "label");
    i0.ɵɵtext(11);
    i0.ɵɵelementStart(12, "input", 48);
    i0.ɵɵlistener("input", function AdminPanelComponent_Conditional_56_Conditional_4_Template_input_input_12_listener($event) { i0.ɵɵrestoreView(_r45); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.onSearch($event.target.value)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(13, "div", 30);
    i0.ɵɵrepeaterCreate(14, AdminPanelComponent_Conditional_56_Conditional_4_For_15_Template, 16, 12, "div", 63, _forTrack0, false, AdminPanelComponent_Conditional_56_Conditional_4_ForEmpty_16_Template, 2, 1, "p", 32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 64)(18, "span");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "div")(21, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_4_Template_button_click_21_listener() { i0.ɵɵrestoreView(_r45); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.changePage(-1)); });
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "button", 65);
    i0.ɵɵlistener("click", function AdminPanelComponent_Conditional_56_Conditional_4_Template_button_click_23_listener() { i0.ɵɵrestoreView(_r45); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.changePage(1)); });
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.memberships"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.vipDirectory"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.manageUsers"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.searchVip"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.search())("placeholder", ctx_r0.i18n.t("admin.searchIdentity"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.users());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.pageLabel());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.page() <= 1 || ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.previous"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.page() * ctx_r0.pageSize >= ctx_r0.totalCount() || ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.next"));
} }
function AdminPanelComponent_Conditional_56_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, AdminPanelComponent_Conditional_56_Conditional_0_Template, 40, 13);
    i0.ɵɵconditionalCreate(1, AdminPanelComponent_Conditional_56_Conditional_1_Template, 63, 33, "section", 25);
    i0.ɵɵconditionalCreate(2, AdminPanelComponent_Conditional_56_Conditional_2_Template, 26, 13, "section", 25);
    i0.ɵɵconditionalCreate(3, AdminPanelComponent_Conditional_56_Conditional_3_Template, 20, 11, "section", 25);
    i0.ɵɵconditionalCreate(4, AdminPanelComponent_Conditional_56_Conditional_4_Template, 25, 12, "section", 25);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional(ctx_r0.section() === "overview" ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.section() === "users" ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.section() === "listings" ? 2 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.section() === "categories" ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.section() === "vip" ? 4 : -1);
} }
const PAGE_SIZE = 20;
const DEFAULT_PRODUCT = {
    title: '',
    description: null,
    dealType: 'Sale',
    propertyType: 'Apartment',
    condition: null,
    status: 'Pending',
    price: 0,
    currency: 'GEL',
    pledgeAmount: null,
    deposit: null,
    areaM2: 0,
    landAreaM2: null,
    rooms: null,
    bedrooms: null,
    bathrooms: null,
    floor: null,
    totalFloors: null,
    yearBuilt: null,
    city: '',
    district: '',
    address: '',
    isPromoted: false,
    promotedUntil: null,
    expiresAt: null,
    categoryId: null,
    ownerId: null
};
export class AdminPanelComponent {
    admin = inject(AdminService);
    destroyRef = inject(DestroyRef);
    pageRequests = new Subject();
    searchQueries = new Subject();
    categorySearchInput = new Subject();
    i18n = inject(LocalizationService);
    section = signal('overview', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "section" }] : /* istanbul ignore next */ []));
    dashboard = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dashboard" }] : /* istanbul ignore next */ []));
    users = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "users" }] : /* istanbul ignore next */ []));
    products = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "products" }] : /* istanbul ignore next */ []));
    categories = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "categories" }] : /* istanbul ignore next */ []));
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    savingUserId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "savingUserId" }] : /* istanbul ignore next */ []));
    savingProductId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "savingProductId" }] : /* istanbul ignore next */ []));
    savingCategory = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "savingCategory" }] : /* istanbul ignore next */ []));
    savingUser = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "savingUser" }] : /* istanbul ignore next */ []));
    creatingUser = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "creatingUser" }] : /* istanbul ignore next */ []));
    userCreateKind = signal('agent', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "userCreateKind" }] : /* istanbul ignore next */ []));
    userCreateForm = signal({
        email: '', firstName: '', lastName: '', phone: '', password: ''
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "userCreateForm" }] : /* istanbul ignore next */ []));
    showProductEditor = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showProductEditor" }] : /* istanbul ignore next */ []));
    productEditorLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productEditorLoading" }] : /* istanbul ignore next */ []));
    productSaving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productSaving" }] : /* istanbul ignore next */ []));
    productEditingId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productEditingId" }] : /* istanbul ignore next */ []));
    productImages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productImages" }] : /* istanbul ignore next */ []));
    productForm = signal({
        ...DEFAULT_PRODUCT,
        promotedUntilInput: '',
        expiresAtInput: ''
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productForm" }] : /* istanbul ignore next */ []));
    imageFiles = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imageFiles" }] : /* istanbul ignore next */ []));
    vipExpiryDays = signal(30, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "vipExpiryDays" }] : /* istanbul ignore next */ []));
    newCategoryName = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "newCategoryName" }] : /* istanbul ignore next */ []));
    editingCategoryId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingCategoryId" }] : /* istanbul ignore next */ []));
    editedCategoryName = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editedCategoryName" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    productFieldErrors = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productFieldErrors" }] : /* istanbul ignore next */ []));
    search = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "search" }] : /* istanbul ignore next */ []));
    categorySearch = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "categorySearch" }] : /* istanbul ignore next */ []));
    roleFilter = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "roleFilter" }] : /* istanbul ignore next */ []));
    activeFilter = signal('all', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeFilter" }] : /* istanbul ignore next */ []));
    verifiedFilter = signal('all', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "verifiedFilter" }] : /* istanbul ignore next */ []));
    page = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    totalCount = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totalCount" }] : /* istanbul ignore next */ []));
    pageSize = PAGE_SIZE;
    vipLevels = ['Basic', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
    propertyTypes = LISTING_PROPERTY_TYPES;
    dealTypes = LISTING_DEAL_TYPES;
    conditions = LISTING_CONDITIONS;
    currentYearPlusFive = new Date().getUTCFullYear() + 5;
    constructor() {
        this.pageRequests.pipe(switchMap(request => {
            if (request.kind === 'cancel')
                return EMPTY;
            this.loading.set(true);
            this.error.set('');
            const request$ = request.kind === 'users'
                ? this.admin.users(this.search().trim(), this.roleFilter(), request.page, PAGE_SIZE, this.section() === 'vip', this.activeFilter() === 'all' ? undefined : this.activeFilter() === 'active', this.verifiedFilter() === 'all' ? undefined : this.verifiedFilter() === 'verified').pipe(tap(result => this.setUserPage(result, request.page)))
                : this.admin.products('', this.search().trim(), request.page, PAGE_SIZE, true)
                    .pipe(tap(result => this.setProductPage(result, request.page)));
            return request$.pipe(catchError(() => {
                this.error.set(this.i18n.t(request.kind === 'users' ? 'admin.errors.users' : 'admin.errors.listings'));
                return EMPTY;
            }), finalize(() => this.loading.set(false)));
        }), takeUntilDestroyed(this.destroyRef)).subscribe();
        this.searchQueries.pipe(distinctUntilChanged((a, b) => a.section === b.section &&
            a.search === b.search &&
            a.role === b.role &&
            a.active === b.active &&
            a.verified === b.verified), switchMap(query => timer(300).pipe(tap(() => {
            if (query.section !== this.section())
                return;
            this.page.set(1);
            if (query.section === 'users' || query.section === 'vip')
                this.loadUsers(1);
            else if (query.section === 'listings')
                this.loadProducts(1);
        }))), takeUntilDestroyed(this.destroyRef)).subscribe();
        this.categorySearchInput.pipe(debounceTime(200), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef)).subscribe(value => this.categorySearch.set(value));
    }
    ngOnInit() {
        this.loadOverview();
    }
    selectSection(section) {
        this.pageRequests.next({ kind: 'cancel' });
        this.section.set(section);
        this.error.set('');
        this.page.set(1);
        switch (section) {
            case 'users':
            case 'vip':
                this.loadUsers();
                break;
            case 'listings':
                this.loadProducts();
                break;
            case 'categories':
                this.loadCategories();
                break;
            case 'overview':
                this.loadOverview();
                break;
        }
    }
    loadOverview() {
        this.loading.set(true);
        this.error.set('');
        forkJoin({
            dashboard: this.admin.dashboard(),
            users: this.admin.users('', '', 1, 8),
            products: this.admin.products('Active', '', 1, 6),
            categories: this.admin.categories()
        }).pipe(finalize(() => this.loading.set(false))).subscribe({
            next: result => {
                this.dashboard.set(result.dashboard);
                this.users.set(result.users.items ?? []);
                this.products.set(result.products.items ?? []);
                this.categories.set(result.categories);
            },
            error: () => this.error.set(this.i18n.t('admin.errors.dashboard'))
        });
    }
    loadUsers(page = this.page()) {
        this.pageRequests.next({ kind: 'users', page });
    }
    loadProducts(page = this.page()) {
        this.pageRequests.next({ kind: 'products', page });
    }
    loadCategories() {
        this.loading.set(true);
        this.error.set('');
        this.admin.categories()
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: result => this.categories.set(result),
            error: () => this.error.set(this.i18n.t('admin.errors.categories'))
        });
    }
    onSearch(value) {
        this.search.set(value);
        this.page.set(1);
        this.pageRequests.next({ kind: 'cancel' });
        this.queueSearch();
    }
    onRoleChange(value) {
        this.roleFilter.set(value);
        this.page.set(1);
        this.pageRequests.next({ kind: 'cancel' });
        this.queueSearch();
    }
    onActiveChange(value) {
        this.activeFilter.set(value);
        this.page.set(1);
        this.pageRequests.next({ kind: 'cancel' });
        this.queueSearch();
    }
    onVerifiedChange(value) {
        this.verifiedFilter.set(value);
        this.page.set(1);
        this.pageRequests.next({ kind: 'cancel' });
        this.queueSearch();
    }
    onCategorySearch(value) {
        this.categorySearchInput.next(value);
    }
    visibleCategories() {
        const query = this.categorySearch().trim().toLocaleLowerCase();
        return query
            ? this.categories().filter(category => category.categoryName.toLocaleLowerCase().includes(query))
            : this.categories();
    }
    changePage(direction) {
        const next = this.page() + direction;
        if (next < 1 || next > Math.ceil(this.totalCount() / PAGE_SIZE))
            return;
        if (this.section() === 'listings')
            this.loadProducts(next);
        else
            this.loadUsers(next);
    }
    toggleUser(user) {
        const active = !user.isActive;
        const consequence = this.i18n.format(active ? 'admin.confirm.reactivateUser' : 'admin.confirm.deactivateUser', { email: user.email });
        if (!window.confirm(consequence))
            return;
        this.savingUserId.set(user.id);
        this.error.set('');
        this.admin.setUserActive(user.id, active)
            .pipe(finalize(() => this.savingUserId.set(null)))
            .subscribe({
            next: () => this.users.update(items => items.map(item => item.id === user.id ? { ...item, isActive: active } : item)),
            error: () => this.error.set(this.i18n.format('admin.errors.userUpdate', { email: user.email }))
        });
    }
    setUserRole(user, role, select) {
        if (!['Customer', 'Admin', 'Agent', 'Support'].includes(role) || role === user.role) {
            if (select)
                select.value = user.role;
            return;
        }
        if (!window.confirm(this.i18n.format('admin.confirm.changeRole', {
            email: user.email,
            from: this.i18n.roleName(user.role),
            to: this.i18n.roleName(role)
        }))) {
            if (select)
                select.value = user.role;
            return;
        }
        this.savingUserId.set(user.id);
        this.error.set('');
        this.admin.setUserRole(user.id, role)
            .pipe(finalize(() => this.savingUserId.set(null)))
            .subscribe({
            next: () => this.users.update(items => items.map(item => item.id === user.id ? { ...item, role } : item)),
            error: () => {
                if (select)
                    select.value = user.role;
                this.error.set(this.i18n.format('admin.errors.roleUpdate', { email: user.email }));
            }
        });
    }
    setUserVerified(user) {
        const isVerified = !user.isVerified;
        if (!window.confirm(this.i18n.format(isVerified ? 'admin.confirm.verify' : 'admin.confirm.unverify', { email: user.email })))
            return;
        this.savingUserId.set(user.id);
        this.error.set('');
        this.admin.setUserVerified(user.id, isVerified)
            .pipe(finalize(() => this.savingUserId.set(null)))
            .subscribe({
            next: () => this.users.update(items => items.map(item => item.id === user.id ? { ...item, isVerified } : item)),
            error: () => this.error.set(this.i18n.format('admin.errors.verifyUpdate', { email: user.email }))
        });
    }
    setVip(user, value, select) {
        if (!this.vipLevels.includes(value)) {
            if (select)
                select.value = user.vipLevel;
            return;
        }
        const vipLevel = value;
        const days = this.vipExpiryDays();
        if (vipLevel !== 'Basic' && (!Number.isInteger(days) || days < 1 || days > 3650)) {
            this.error.set(this.i18n.t('admin.errors.vipDays'));
            if (select)
                select.value = user.vipLevel;
            return;
        }
        if (!window.confirm(vipLevel === 'Basic'
            ? this.i18n.format('admin.confirm.removeVip', { email: user.email })
            : this.i18n.format('admin.confirm.assignVip', { email: user.email, level: this.i18n.vipLevelName(vipLevel), days }))) {
            if (select)
                select.value = user.vipLevel;
            return;
        }
        const vipExpiresAt = vipLevel === 'Basic' ? null : new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
        this.savingUserId.set(user.id);
        this.error.set('');
        this.admin.setUserVip(user.id, vipLevel, vipExpiresAt)
            .pipe(finalize(() => this.savingUserId.set(null)))
            .subscribe({
            next: () => this.users.update(items => items.map(item => item.id === user.id ? { ...item, vipLevel, vipExpiresAt } : item)),
            error: () => {
                if (select)
                    select.value = user.vipLevel;
                this.error.set(this.i18n.format('admin.errors.vipUpdate', { email: user.email }));
            }
        });
    }
    setProductStatus(product, value, select) {
        const status = value;
        if (status === product.status)
            return;
        const title = product.title ?? this.i18n.t('catalog.property');
        const prompt = status === 'Archived'
            ? this.i18n.format('admin.confirm.archiveListing', { title })
            : product.status === 'Archived' && status === 'Active'
                ? this.i18n.format('admin.confirm.reactivateListing', { title })
                : this.i18n.format('admin.confirm.changeListingStatus', { title, status: this.i18n.listingStatusName(status) });
        if (!window.confirm(prompt)) {
            if (select)
                select.value = product.status ?? 'Draft';
            return;
        }
        this.error.set('');
        this.savingProductId.set(product.id);
        this.admin.setProductStatus(product.id, status ?? value)
            .pipe(finalize(() => this.savingProductId.set(null)))
            .subscribe({
            next: () => this.products.update(items => items.map(item => item.id === product.id ? { ...item, status } : item)),
            error: () => {
                if (select)
                    select.value = product.status ?? 'Draft';
                this.error.set(this.i18n.format('admin.errors.listingUpdate', { title: product.title ?? product.id }));
            }
        });
    }
    toggleCreateUser() {
        this.creatingUser.update(value => !value);
        this.error.set('');
    }
    setUserCreateKind(value) {
        if (['admin', 'staff', 'agent', 'support'].includes(value))
            this.userCreateKind.set(value);
    }
    updateUserCreateField(field, value) {
        this.userCreateForm.update(form => ({ ...form, [field]: value }));
    }
    createUser() {
        if (this.savingUser())
            return;
        const dto = this.userCreateForm();
        const kind = this.userCreateKind();
        this.savingUser.set(true);
        this.error.set('');
        const request = kind === 'admin'
            ? this.admin.createAdminUser(dto)
            : kind === 'staff'
                ? this.admin.createStaffUser({ ...dto, role: 'Support' })
                : kind === 'agent'
                    ? this.admin.createAgentUser(dto)
                    : this.admin.createSupportUser(dto);
        request.pipe(finalize(() => this.savingUser.set(false))).subscribe({
            next: () => {
                this.userCreateForm.set({ email: '', firstName: '', lastName: '', phone: '', password: '' });
                this.creatingUser.set(false);
                this.loadUsers(1);
            },
            error: () => this.error.set(this.i18n.t('admin.errors.createUser'))
        });
    }
    openNewProduct() {
        this.productEditingId.set(null);
        this.productImages.set([]);
        this.imageFiles.set([]);
        this.productForm.set({ ...DEFAULT_PRODUCT, promotedUntilInput: '', expiresAtInput: '' });
        this.showProductEditor.set(true);
        this.productEditorLoading.set(false);
        this.error.set('');
        this.productFieldErrors.set({});
    }
    editProduct(product) {
        this.productEditingId.set(product.id);
        this.showProductEditor.set(true);
        this.productEditorLoading.set(true);
        this.productImages.set([]);
        this.imageFiles.set([]);
        this.error.set('');
        this.productFieldErrors.set({});
        this.admin.product(product.id).pipe(finalize(() => this.productEditorLoading.set(false))).subscribe({
            next: details => {
                this.productForm.set(this.toEditorForm(details));
                this.productImages.set(details.images ?? []);
            },
            error: () => {
                this.error.set(this.i18n.format('admin.errors.loadListingDetail', { title: product.title ?? product.id }));
                this.showProductEditor.set(false);
            }
        });
    }
    closeProductEditor() {
        if (this.productSaving())
            return;
        this.showProductEditor.set(false);
        this.imageFiles.set([]);
    }
    updateProductField(field, value) {
        this.clearProductFieldError(field);
        this.productForm.update(form => {
            switch (field) {
                case 'title': return { ...form, title: value };
                case 'description': return { ...form, description: value || null };
                case 'dealType': return { ...form, dealType: value };
                case 'propertyType': return { ...form, propertyType: value };
                case 'condition': return { ...form, condition: value || null };
                case 'status': return { ...form, status: value };
                case 'currency': return { ...form, currency: value };
                case 'city': return { ...form, city: value };
                case 'district': return { ...form, district: value };
                case 'address': return { ...form, address: value };
                case 'categoryId': return { ...form, categoryId: value || null };
                case 'ownerId': return { ...form, ownerId: value || null };
                case 'promotedUntilInput': return { ...form, promotedUntilInput: value };
                case 'expiresAtInput': return { ...form, expiresAtInput: value };
                default: return form;
            }
        });
    }
    updateProductNumber(field, value) {
        this.clearProductFieldError(field);
        const numberValue = value === '' ? null : Number(value);
        this.productForm.update(form => {
            switch (field) {
                case 'price': return { ...form, price: numberValue ?? 0 };
                case 'areaM2': return { ...form, areaM2: numberValue ?? 0 };
                case 'landAreaM2': return { ...form, landAreaM2: numberValue };
                case 'pledgeAmount': return { ...form, pledgeAmount: numberValue };
                case 'deposit': return { ...form, deposit: numberValue };
                case 'rooms': return { ...form, rooms: numberValue };
                case 'bedrooms': return { ...form, bedrooms: numberValue };
                case 'bathrooms': return { ...form, bathrooms: numberValue };
                case 'floor': return { ...form, floor: numberValue };
                case 'totalFloors': return { ...form, totalFloors: numberValue };
                case 'yearBuilt': return { ...form, yearBuilt: numberValue };
                default: return form;
            }
        });
    }
    setPromoted(value) {
        if (value && !window.confirm(this.i18n.t('admin.confirm.promote')))
            return;
        this.productForm.update(form => ({
            ...form,
            isPromoted: value,
            ...(value ? {} : { promotedUntil: null, promotedUntilInput: '' })
        }));
    }
    onProductSubmit(event) {
        event.preventDefault();
        this.saveProduct();
    }
    saveProduct() {
        if (this.productSaving())
            return;
        const form = this.productForm();
        if (form.dealType === 'Pledge' && (!form.pledgeAmount || form.pledgeAmount <= 0)) {
            const message = this.i18n.t('admin.errors.pledgeRequired');
            this.productFieldErrors.set({ PledgeAmount: [message] });
            this.error.set(message);
            return;
        }
        const dto = {
            ...form,
            promotedUntil: form.promotedUntilInput ? new Date(form.promotedUntilInput).toISOString() : null,
            expiresAt: form.expiresAtInput ? new Date(form.expiresAtInput).toISOString() : null
        };
        if (dto.isPromoted && (!dto.promotedUntil || new Date(dto.promotedUntil) <= new Date())) {
            this.error.set(this.i18n.t('admin.errors.promotionDate'));
            return;
        }
        if (!window.confirm(this.i18n.format(this.productEditingId() ? 'admin.confirm.saveListing' : 'admin.confirm.createListing', { title: dto.title })))
            return;
        this.productSaving.set(true);
        this.error.set('');
        this.productFieldErrors.set({});
        const id = this.productEditingId();
        const request = id ? this.admin.updateProduct(id, dto) : this.admin.createProduct(dto);
        request.pipe(finalize(() => this.productSaving.set(false))).subscribe({
            next: () => {
                this.showProductEditor.set(false);
                this.imageFiles.set([]);
                this.loadProducts(id ? this.page() : 1);
            },
            error: error => this.handleProductSaveError(error)
        });
    }
    productFieldMessages(field) {
        const normalize = (value) => value.replace(/[^a-z0-9]/gi, '').toLowerCase();
        const fieldKey = normalize(field);
        const entry = Object.entries(this.productFieldErrors())
            .find(([key]) => normalize(key) === fieldKey);
        return entry?.[1] ?? [];
    }
    productValidationFields() {
        return Object.entries(this.productFieldErrors()).map(([field, messages]) => ({ field, messages }));
    }
    selectImageFiles(event) {
        const input = event.target;
        const files = Array.from(input.files ?? []);
        const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
        if (files.some(file => !allowed.has(file.type) || file.size > 8 * 1024 * 1024)) {
            this.error.set(this.i18n.t('admin.errors.imageType'));
            input.value = '';
            return;
        }
        if (files.length + this.productImages().length > 6) {
            this.error.set(this.i18n.t('admin.errors.imageLimit'));
            input.value = '';
            return;
        }
        if (files.length < 1 || files.length > 6) {
            this.error.set(this.i18n.t('admin.errors.imageCount'));
            input.value = '';
            return;
        }
        this.error.set('');
        this.imageFiles.set(files);
    }
    uploadImages() {
        const id = this.productEditingId();
        const files = this.imageFiles();
        if (!id || !files.length)
            return;
        this.productSaving.set(true);
        this.error.set('');
        this.admin.uploadProductImages(id, files).pipe(finalize(() => this.productSaving.set(false))).subscribe({
            next: images => {
                this.productImages.update(current => [...current, ...images]);
                this.imageFiles.set([]);
            },
            error: () => this.error.set(this.i18n.t('admin.errors.imageUpload'))
        });
    }
    setMainImage(image) {
        const id = this.productEditingId();
        if (!id || image.isMain)
            return;
        this.admin.setProductMainImage(id, image.id).subscribe({
            next: () => this.productImages.update(images => images.map(item => ({ ...item, isMain: item.id === image.id }))),
            error: () => this.error.set(this.i18n.t('admin.errors.mainImage'))
        });
    }
    deleteImage(image) {
        const id = this.productEditingId();
        if (!id || !window.confirm(this.i18n.t('admin.confirm.deleteImage')))
            return;
        this.admin.deleteProductImage(id, image.id).subscribe({
            next: () => this.admin.product(id).subscribe({
                next: details => this.productImages.set(details.images ?? []),
                error: () => this.error.set(this.i18n.t('admin.errors.imageList'))
            }),
            error: () => this.error.set(this.i18n.t('admin.errors.imageDelete'))
        });
    }
    toEditorForm(details) {
        return {
            ...details,
            promotedUntilInput: this.toLocalDateTime(details.promotedUntil),
            expiresAtInput: this.toLocalDateTime(details.expiresAt)
        };
    }
    clearProductFieldError(field) {
        const normalize = (value) => value.replace(/[^a-z0-9]/gi, '').toLowerCase();
        const fieldKey = normalize(field);
        this.productFieldErrors.update(errors => {
            const key = Object.keys(errors).find(candidate => normalize(candidate) === fieldKey);
            if (!key)
                return errors;
            const { [key]: _removed, ...remaining } = errors;
            return remaining;
        });
    }
    handleProductSaveError(error) {
        if (error instanceof HttpErrorResponse && typeof error.error === 'object' && error.error !== null) {
            const body = error.error;
            if (typeof body.errors === 'object' && body.errors !== null) {
                const mapped = {};
                for (const [field, rawMessages] of Object.entries(body.errors)) {
                    const messages = Array.isArray(rawMessages) ? rawMessages : [rawMessages];
                    mapped[field] = messages
                        .filter((message) => typeof message === 'string' && message.trim().length > 0)
                        .map(message => this.i18n.translateServerMessage(message));
                }
                this.productFieldErrors.set(mapped);
            }
            const serverMessage = typeof body.message === 'string' ? body.message.trim() : '';
            this.error.set(serverMessage
                ? this.i18n.translateServerMessage(serverMessage)
                : this.i18n.apiError(error, 'admin.errors.saveListing'));
            return;
        }
        this.error.set(this.i18n.t('admin.errors.saveListing'));
    }
    toLocalDateTime(value) {
        if (!value)
            return '';
        const date = new Date(value);
        if (Number.isNaN(date.getTime()))
            return '';
        const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
        return local.toISOString().slice(0, 16);
    }
    createCategory() {
        const categoryName = this.newCategoryName().trim();
        if (categoryName.length < 2 || this.savingCategory())
            return;
        this.savingCategory.set(true);
        this.error.set('');
        this.admin.createCategory(categoryName)
            .pipe(finalize(() => this.savingCategory.set(false)))
            .subscribe({
            next: () => {
                this.newCategoryName.set('');
                this.loadCategories();
            },
            error: () => this.error.set(this.i18n.t('admin.errors.categoryCreate'))
        });
    }
    beginEditCategory(category) {
        this.editingCategoryId.set(category.id);
        this.editedCategoryName.set(category.categoryName);
    }
    saveCategory(category) {
        const categoryName = this.editedCategoryName().trim();
        if (categoryName.length < 2 || this.savingCategory())
            return;
        this.savingCategory.set(true);
        this.error.set('');
        this.admin.updateCategory(category.id, categoryName)
            .pipe(finalize(() => this.savingCategory.set(false)))
            .subscribe({
            next: () => {
                this.editingCategoryId.set(null);
                this.loadCategories();
            },
            error: () => this.error.set(this.i18n.format('admin.errors.categoryUpdate', { name: category.categoryName }))
        });
    }
    deleteCategory(category) {
        if (category.productCount > 0) {
            this.error.set(this.i18n.format('admin.errors.categoryHasListings', { name: category.categoryName }));
            return;
        }
        if (!window.confirm(this.i18n.format('admin.confirm.deleteCategory', { name: category.categoryName })))
            return;
        this.savingCategory.set(true);
        this.error.set('');
        this.admin.deleteCategory(category.id)
            .pipe(finalize(() => this.savingCategory.set(false)))
            .subscribe({
            next: () => this.loadCategories(),
            error: () => this.error.set(this.i18n.format('admin.errors.categoryDelete', { name: category.categoryName }))
        });
    }
    pageLabel() {
        const start = this.totalCount() ? (this.page() - 1) * PAGE_SIZE + 1 : 0;
        const end = Math.min(this.page() * PAGE_SIZE, this.totalCount());
        return this.i18n.format('common.rangeOf', { start, end, total: this.totalCount() });
    }
    sectionName(section) {
        switch (section) {
            case 'overview': return this.i18n.t('admin.overview');
            case 'users': return this.i18n.t('admin.users');
            case 'listings': return this.i18n.t('admin.listings');
            case 'categories': return this.i18n.t('admin.categories');
            case 'vip': return this.i18n.t('admin.vipMembers');
        }
    }
    setUserPage(result, page) {
        this.users.set(result.items ?? []);
        this.totalCount.set(result.totalCount);
        this.page.set(page);
    }
    setProductPage(result, page) {
        this.products.set(result.items ?? []);
        this.totalCount.set(result.totalCount);
        this.page.set(page);
    }
    queueSearch() {
        this.searchQueries.next({
            section: this.section(),
            search: this.search(),
            role: this.roleFilter(),
            active: this.activeFilter(),
            verified: this.verifiedFilter()
        });
    }
    static ɵfac = function AdminPanelComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AdminPanelComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AdminPanelComponent, selectors: [["app-admin-panel"]], decls: 57, vars: 22, consts: [[1, "panel-layout"], [1, "sidebar"], ["routerLink", "/auth/home", 1, "panel-brand"], ["type", "button", 3, "click"], ["aria-hidden", "true", 1, "panel-nav-icon"], ["viewBox", "0 0 24 24"], ["d", "m3 11 9-7 9 7v9H3v-9Z"], ["d", "M9 20v-6h6v6"], ["cx", "9", "cy", "8", "r", "3"], ["cx", "17", "cy", "9", "r", "2"], ["d", "M3 21v-2a6 6 0 0 1 12 0v2M15 14a5 5 0 0 1 6 5v2"], ["x", "3", "y", "3", "width", "7", "height", "7", "rx", "1"], ["x", "14", "y", "3", "width", "7", "height", "7", "rx", "1"], ["x", "3", "y", "14", "width", "7", "height", "7", "rx", "1"], ["x", "14", "y", "14", "width", "7", "height", "7", "rx", "1"], ["d", "m12 3 9 9-9 9-9-9Z"], ["d", "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"], ["routerLink", "/support"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "2"], ["d", "m4 7 8 6 8-6"], [1, "panel-main"], [1, "panel-header"], ["routerLink", "/auth/account", 1, "account-chip"], ["role", "alert", 1, "panel-error"], ["role", "status", 1, "skeleton-grid"], [1, "data-card"], [1, "metric-grid"], [1, "workspace-grid"], [1, "data-card", "users-card"], [1, "card-heading"], [1, "table"], [1, "table-row"], [1, "empty"], [1, "data-card", "categories-card"], [1, "category-row"], [1, "listing-table"], [1, "metric-icon", "users"], [1, "metric-icon", "listings"], [1, "metric-icon", "pending"], [1, "metric-icon", "orders"], [1, "identity"], [1, "role"], [1, "vip"], [1, "plain"], [1, "listing-thumb"], [1, "status", "active"], [1, "admin-form"], [1, "panel-filters"], ["type", "search", 3, "input", "value", "placeholder"], [3, "change", "value"], ["value", ""], ["value", "Customer"], ["value", "Admin"], ["value", "Agent"], ["value", "Support"], ["value", "all"], ["value", "active"], ["value", "inactive"], ["value", "verified"], ["value", "unverified"], [1, "panel-filters", "vip-duration"], ["type", "number", "min", "1", "max", "3650", 3, "input", "value"], [1, "panel-note"], [1, "table-row", "admin-user-row"], [1, "pagination"], ["type", "button", 3, "click", "disabled"], [1, "admin-form", 3, "submit"], ["value", "admin"], ["value", "agent"], ["value", "support"], ["value", "staff"], ["type", "email", "required", "", "maxlength", "256", 3, "input", "value"], ["type", "text", "required", "", "maxlength", "100", 3, "input", "value"], ["type", "tel", "required", "", "maxlength", "20", 3, "input", "value"], ["type", "password", "required", "", "minlength", "12", "maxlength", "128", "pattern", "(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{12,128}", 3, "input", "value"], ["type", "submit", 3, "disabled"], [1, "inline-field"], [3, "change", "value", "disabled"], [3, "value"], ["type", "button", 1, "status", 3, "click", "disabled"], [1, "product-editor"], [1, "listing-table", "admin-listings"], ["role", "status", 1, "empty"], [1, "admin-form", "product-form", 3, "submit"], ["role", "alert", 1, "field-validation-summary", "wide"], [1, "wide"], ["required", "", "minlength", "5", "maxlength", "200", 3, "input", "value"], [1, "field-error"], ["maxlength", "4000", "rows", "3", 3, "input", "value"], ["type", "number", "min", "0.01", "max", "1000000000", "step", "any", "required", "", 3, "input", "value"], ["value", "GEL"], ["value", "USD"], ["value", "EUR"], ["type", "number", "min", "0.01", "max", "1000000", "step", "any", "required", "", 3, "input", "value"], ["type", "number", "min", "0.01", "max", "99999999.99", "step", "any", 3, "input", "value"], ["type", "number", "min", "0", "max", "100", 3, "input", "value"], ["type", "number", "min", "0", "max", "300", 3, "input", "value"], ["type", "number", "min", "1", "max", "300", 3, "input", "value"], ["type", "number", "min", "1800", 3, "input", "max", "value"], ["type", "number", "min", "0.01", "max", "1000000000", "step", "any", 3, "input", "required", "value"], ["type", "number", "min", "0", "max", "1000000000", "step", "any", 3, "input", "value"], ["required", "", "maxlength", "100", 3, "input", "value"], ["required", "", "maxlength", "300", 3, "input", "value"], ["required", "", 3, "change", "value"], [3, "input", "value", "placeholder"], ["type", "datetime-local", 3, "input", "value"], [1, "check-field"], ["type", "checkbox", 3, "change", "checked"], ["type", "datetime-local", 3, "input", "disabled", "value"], [1, "image-manager"], [1, "image-list"], [1, "image-upload"], ["type", "file", "accept", "image/jpeg,image/png,image/webp", "multiple", "", 3, "change"], [3, "src", "alt"], [1, "panel-filters", "category-create"], ["type", "text", "minlength", "2", "maxlength", "100", 3, "input", "value", "placeholder"], [1, "category-row", "category-admin-row"], ["type", "text", "minlength", "2", "maxlength", "100", 3, "input", "value"]], template: function AdminPanelComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "aside", 1)(2, "a", 2)(3, "span");
            i0.ɵɵtext(4, "D");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "strong");
            i0.ɵɵtext(6, "Domio");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "nav")(8, "button", 3);
            i0.ɵɵlistener("click", function AdminPanelComponent_Template_button_click_8_listener() { return ctx.selectSection("overview"); });
            i0.ɵɵelementStart(9, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(10, "svg", 5);
            i0.ɵɵelement(11, "path", 6)(12, "path", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(14, "button", 3);
            i0.ɵɵlistener("click", function AdminPanelComponent_Template_button_click_14_listener() { return ctx.selectSection("users"); });
            i0.ɵɵelementStart(15, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(16, "svg", 5);
            i0.ɵɵelement(17, "circle", 8)(18, "circle", 9)(19, "path", 10);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(21, "button", 3);
            i0.ɵɵlistener("click", function AdminPanelComponent_Template_button_click_21_listener() { return ctx.selectSection("listings"); });
            i0.ɵɵelementStart(22, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(23, "svg", 5);
            i0.ɵɵelement(24, "rect", 11)(25, "rect", 12)(26, "rect", 13)(27, "rect", 14);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(28);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(29, "button", 3);
            i0.ɵɵlistener("click", function AdminPanelComponent_Template_button_click_29_listener() { return ctx.selectSection("categories"); });
            i0.ɵɵelementStart(30, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(31, "svg", 5);
            i0.ɵɵelement(32, "path", 15);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(33);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(34, "button", 3);
            i0.ɵɵlistener("click", function AdminPanelComponent_Template_button_click_34_listener() { return ctx.selectSection("vip"); });
            i0.ɵɵelementStart(35, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(36, "svg", 5);
            i0.ɵɵelement(37, "path", 16);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(38);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(39, "a", 17)(40, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(41, "svg", 5);
            i0.ɵɵelement(42, "rect", 18)(43, "path", 19);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(44);
            i0.ɵɵelementEnd()()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(45, "main", 20)(46, "header", 21)(47, "div")(48, "span");
            i0.ɵɵtext(49);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "h1");
            i0.ɵɵtext(51);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(52, "a", 22);
            i0.ɵɵtext(53, "A");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(54, AdminPanelComponent_Conditional_54_Template, 2, 1, "p", 23);
            i0.ɵɵconditionalCreate(55, AdminPanelComponent_Conditional_55_Template, 5, 1, "div", 24)(56, AdminPanelComponent_Conditional_56_Template, 5, 5);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵattribute("aria-label", ctx.i18n.t("admin.nav"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("active", ctx.section() === "overview");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.i18n.t("admin.overview"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("active", ctx.section() === "users");
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.i18n.t("admin.users"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("active", ctx.section() === "listings");
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.i18n.t("admin.listings"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("active", ctx.section() === "categories");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("admin.categories"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("active", ctx.section() === "vip");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("admin.vipMembers"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.i18n.t("admin.supportInbox"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.i18n.t("admin.controlCenter"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.sectionName(ctx.section()));
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-label", ctx.i18n.t("admin.account"));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.error() ? 54 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() ? 55 : 56);
        } }, dependencies: [RouterLink, DatePipe, DecimalPipe], styles: ["[_nghost-%COMP%] { display:block; min-height:calc(100dvh - 4.5rem); background:#f3f6f3; }\r\n.panel-layout[_ngcontent-%COMP%] { min-height:calc(100dvh - 4.5rem); display:grid; grid-template-columns:230px 1fr; }\r\n.sidebar[_ngcontent-%COMP%] { padding:26px 18px; color:#dce8df; background:linear-gradient(160deg,#17382a,#10271e); border-right:1px solid rgba(255,255,255,.07); }\r\n.panel-brand[_ngcontent-%COMP%] { display:flex;align-items:center;gap:10px;height:48px;margin:0 8px 34px;color:#fff;text-decoration:none; }\r\n.panel-brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { width:38px;height:38px;display:grid;place-items:center;color:#17382a;background:#b9dd96;border-radius:11px;font-weight:900;box-shadow:0 8px 18px rgba(0,0,0,.15); }\r\n.panel-brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size:1.05rem; }\r\n.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] { display:grid;gap:7px; }\r\n.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height:44px;display:flex;align-items:center;gap:11px;padding:0 12px;color:#aec2b4;background:transparent;border:0;border-radius:9px;text-decoration:none;text-align:left;font:inherit;font-size:.82rem;font-weight:700;cursor:pointer; }\r\n.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { width:22px;text-align:center;font-size:1rem; }\r\n.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] { color:#fff;background:rgba(185,221,150,.13);box-shadow:inset 3px 0 #b9dd96; }\r\n.panel-main[_ngcontent-%COMP%] { min-width:0;padding:24px clamp(18px,3vw,42px) 50px; }\r\n.panel-header[_ngcontent-%COMP%] { min-height:78px;display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:22px;border-bottom:1px solid #dde7df; }\r\n.panel-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .card-heading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color:#718476;font-size:.65rem;font-weight:900;letter-spacing:.14em; }\r\n.panel-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin:5px 0 0;color:#17362a;font-size:clamp(1.35rem,2.5vw,2rem);letter-spacing:-.03em; }\r\n.account-chip[_ngcontent-%COMP%] { width:42px;height:42px;display:grid;place-items:center;color:#fff;background:#34794a;border-radius:50%;font-weight:900;text-decoration:none;box-shadow:0 8px 18px rgba(47,126,67,.18); }\r\n.metric-grid[_ngcontent-%COMP%] { display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px; }\r\n.metric-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { min-height:112px;display:grid;grid-template-columns:46px 1fr;align-content:center;align-items:center;gap:12px;padding:16px;background:#fff;border:1px solid #dde7df;border-radius:13px;box-shadow:0 8px 22px rgba(40,78,51,.05); }\r\n.metric-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] { grid-column:2;color:#87988d;font-size:.68rem;font-style:normal; }\r\n.metric-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .metric-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display:block; }\r\n.metric-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color:#74877b;font-size:.72rem; }\r\n.metric-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { margin-top:2px;font-size:1.55rem; }\r\n.metric-icon[_ngcontent-%COMP%] { width:46px;height:46px;display:grid;place-items:center;border-radius:11px;font-size:1.05rem; }\r\n.metric-icon.users[_ngcontent-%COMP%] { color:#2d7045;background:#e8f3e7; }.metric-icon.listings[_ngcontent-%COMP%] { color:#846a25;background:#f4edda; }.metric-icon.pending[_ngcontent-%COMP%] { color:#a05a32;background:#faece3; }.metric-icon.orders[_ngcontent-%COMP%] { color:#4c6fa5;background:#eaf0f7; }\r\n.workspace-grid[_ngcontent-%COMP%] { display:grid;grid-template-columns:minmax(0,1.7fr) minmax(220px,.65fr);gap:16px;margin-bottom:16px; }\r\n.data-card[_ngcontent-%COMP%] { margin-bottom:16px;padding:20px;background:#fff;border:1px solid #dde7df;border-radius:13px;box-shadow:0 8px 22px rgba(40,78,51,.05); }\r\n.card-heading[_ngcontent-%COMP%] { min-height:50px;display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px; }\r\n.card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin:4px 0 0;font-size:1.02rem; }\r\n.card-heading[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height:34px;padding:0 12px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.table[_ngcontent-%COMP%] { display:grid; }\r\n.table-row[_ngcontent-%COMP%] { min-height:68px;display:grid;grid-template-columns:minmax(180px,1.5fr) 90px 80px 76px;align-items:center;gap:10px;border-top:1px solid #edf1ed; }\r\n.identity[_ngcontent-%COMP%] { display:flex;align-items:center;gap:10px;min-width:0; }\r\n.identity[_ngcontent-%COMP%] > span[_ngcontent-%COMP%] { width:36px;height:36px;display:grid;place-items:center;flex:0 0 auto;color:#fff;background:linear-gradient(135deg,#5b9d68,#34794a);border-radius:50%;font-size:.78rem;font-weight:900; }\r\n.identity[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .identity[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display:block; }\r\n.identity[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size:.78rem; }.identity[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { max-width:180px;overflow:hidden;color:#7b8d82;font-size:.66rem;text-overflow:ellipsis; }\r\n.role[_ngcontent-%COMP%], .plain[_ngcontent-%COMP%], .vip[_ngcontent-%COMP%] { width:max-content;padding:5px 8px;border-radius:999px;font-size:.65rem;font-weight:800; }\r\n.role[_ngcontent-%COMP%] { color:#66796d;background:#edf1ee; }.plain[_ngcontent-%COMP%] { color:#7b8d82;background:#f3f5f3; }.vip[_ngcontent-%COMP%] { color:#81631d;background:#f4e9c9; }\r\n.status[_ngcontent-%COMP%] { min-height:30px;color:#34794a;background:#edf6ec;border:0;border-radius:999px;font-size:.65rem;font-weight:800; }.status.off[_ngcontent-%COMP%] { color:#9a5a49;background:#f8ece8; }.status.active[_ngcontent-%COMP%] { width:max-content;padding:7px 10px; }\r\n.category-row[_ngcontent-%COMP%] { min-height:48px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid #edf1ed;font-size:.78rem; }.category-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { width:28px;height:28px;display:grid;place-items:center;color:#34794a;background:#edf5ec;border-radius:50%;font-size:.68rem; }\r\n.listing-table[_ngcontent-%COMP%] { display:grid; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { min-height:72px;display:grid;grid-template-columns:44px minmax(160px,1.5fr) 100px 120px 70px;align-items:center;gap:10px;border-top:1px solid #edf1ed; }\r\n.listing-thumb[_ngcontent-%COMP%] { width:40px;height:40px;display:grid;place-items:center;color:#34794a;background:#edf5ec;border-radius:8px;font-weight:900; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2)   strong[_ngcontent-%COMP%], .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2)   small[_ngcontent-%COMP%] { display:block; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2)   strong[_ngcontent-%COMP%] { font-size:.78rem; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2)   small[_ngcontent-%COMP%] { color:#7b8d82;font-size:.66rem; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > span[_ngcontent-%COMP%] { color:#718077;font-size:.72rem; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%] { font-size:.76rem; }\r\n.empty[_ngcontent-%COMP%] { margin:20px 0;color:#7b8d82;text-align:center;font-size:.78rem; }\r\n.panel-error[_ngcontent-%COMP%] { margin:0 0 16px;padding:12px 14px;color:#8f3329;background:#fff0ed;border:1px solid #f1d2cb;border-radius:9px;font-size:.78rem; }\r\n.panel-note[_ngcontent-%COMP%] { color:#718176;font-size:.8rem;line-height:1.55; }\r\n.panel-link[_ngcontent-%COMP%] { display:inline-flex;min-height:40px;align-items:center;padding:0 14px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;text-decoration:none;font-size:.75rem;font-weight:800; }\r\n.panel-filters[_ngcontent-%COMP%] { display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;margin:0 0 14px; }\r\n.panel-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .inline-field[_ngcontent-%COMP%] { display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800; }\r\n.panel-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:first-child { flex:1 1 240px; }\r\n.panel-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .panel-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .inline-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .category-admin-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { min-height:38px;padding:7px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem; }\r\n.category-create[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .category-admin-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .archive-button[_ngcontent-%COMP%] { min-height:36px;padding:0 11px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.7rem;font-weight:800;cursor:pointer; }\r\n.category-create[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, .category-admin-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, .archive-button[_ngcontent-%COMP%]:disabled { opacity:.5;cursor:not-allowed; }\r\n.category-admin-row[_ngcontent-%COMP%] { gap:8px; }\r\n.category-admin-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:last-child, .archive-button[_ngcontent-%COMP%] { color:#9a4c40;background:#fff0ed;border-color:#f1d2cb; }\r\n.category-admin-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { flex:1; }\r\n.admin-user-row[_ngcontent-%COMP%] { grid-template-columns:minmax(180px,1.5fr) minmax(70px,.6fr) minmax(100px,.8fr) minmax(100px,.8fr) 90px 90px; }\r\n.admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { grid-template-columns:44px minmax(180px,1.5fr) 90px 110px minmax(110px,.8fr) 54px; }\r\n.admin-form[_ngcontent-%COMP%] { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:12px;margin:12px 0 18px;padding:16px;background:#f8faf8;border:1px solid #e5ece6;border-radius:10px; }\r\n.admin-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800; }\r\n.admin-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .admin-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .admin-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] { width:100%;min-height:38px;padding:7px 10px;color:#17362a;background:#fff;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem; }\r\n.admin-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] { resize:vertical; }\r\n.admin-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color:#718176;font-size:.62rem;font-weight:500;line-height:1.4; }\r\n.admin-form[_ngcontent-%COMP%]   .field-error[_ngcontent-%COMP%], .field-validation-summary[_ngcontent-%COMP%] { grid-column:1/-1;color:#a33c36;font-size:.72rem;font-weight:600; }\r\n.field-validation-summary[_ngcontent-%COMP%] { border:1px solid #efc7c4;border-radius:8px;padding:8px 12px;background:#fff7f6; }\r\n.field-validation-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin:3px 0; }\r\n.agent-form-grid[_ngcontent-%COMP%]   .field-error[_ngcontent-%COMP%] { color:#a33c36;font-size:.7rem; }\r\n.admin-form[_ngcontent-%COMP%] > button[_ngcontent-%COMP%] { min-height:38px;padding:0 12px;color:#fff;background:#34794a;border:0;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.admin-form[_ngcontent-%COMP%] > button[_ngcontent-%COMP%]:disabled { opacity:.5;cursor:not-allowed; }\r\n.admin-form[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%] { grid-column:span 2; }\r\n.vip-duration[_ngcontent-%COMP%] { align-items:center; }\r\n.vip-duration[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { flex:0 0 150px!important; }\r\n.vip-duration[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { width:100%; }\r\n.vip-duration[_ngcontent-%COMP%]   .panel-note[_ngcontent-%COMP%] { margin:0; }\r\n.product-editor[_ngcontent-%COMP%] { margin:0 0 18px;padding:16px;background:#f8faf8;border:1px solid #e5ece6;border-radius:10px; }\r\n.product-editor[_ngcontent-%COMP%]   .card-heading[_ngcontent-%COMP%] { margin-bottom:12px; }\r\n.product-form[_ngcontent-%COMP%]   .check-field[_ngcontent-%COMP%] { display:flex;align-items:center;gap:8px;min-height:38px; }\r\n.product-form[_ngcontent-%COMP%]   .check-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { width:auto;min-height:0; }\r\n.product-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height:38px;padding:0 12px;color:#fff;background:#34794a;border:0;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.image-manager[_ngcontent-%COMP%] { margin-top:18px;padding-top:14px;border-top:1px solid #dde7df; }\r\n.image-manager[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { margin:0 0 12px;font-size:.86rem; }\r\n.image-list[_ngcontent-%COMP%] { display:flex;flex-wrap:wrap;gap:10px; }\r\n.image-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { display:grid;grid-template-columns:64px 1fr;align-items:center;gap:6px;max-width:230px;padding:8px;border:1px solid #dde7df;border-radius:9px; }\r\n.image-list[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { grid-row:span 3;width:64px;height:58px;object-fit:cover;border-radius:6px; }\r\n.image-list[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size:.66rem;color:#718176; }\r\n.image-list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .image-upload[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height:28px;padding:0 8px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:6px;font-size:.64rem;font-weight:800; }\r\n.image-list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:last-child { color:#9a4c40;background:#fff0ed;border-color:#f1d2cb; }\r\n.image-upload[_ngcontent-%COMP%] { display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:12px; }\r\n.image-upload[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { max-width:100%;font-size:.72rem; }\r\n.image-upload[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled { opacity:.5; }\r\n.pagination[_ngcontent-%COMP%] { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;color:#718176;font-size:.72rem; }\r\n.pagination[_ngcontent-%COMP%] > div[_ngcontent-%COMP%] { display:flex;gap:8px; }\r\n.profile-value[_ngcontent-%COMP%] { width:auto!important;height:auto!important;padding:0!important;color:#17362a!important;background:none!important;border-radius:0!important;font-size:.78rem!important; }\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] { background:linear-gradient(160deg,#17382a,#10271e); }.support-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] { background:linear-gradient(160deg,#46342d,#261b17); }.agent-theme[_ngcontent-%COMP%]   .account-chip[_ngcontent-%COMP%] { background:#34794a; }.support-theme[_ngcontent-%COMP%]   .account-chip[_ngcontent-%COMP%] { background:#9b6b50; }\r\n.panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child{display:flex;align-items:center;gap:10px}\r\n.add-property[_ngcontent-%COMP%], .save-property[_ngcontent-%COMP%]{min-height:42px;padding:0 14px;color:#fff;background:#557da3;border:0;border-radius:8px;font-size:.75rem;font-weight:900}\r\n.agent-success[_ngcontent-%COMP%]{margin:-10px 0 14px;padding:12px;color:#34794a;background:#edf6ec;border:1px solid #dbe8dc;border-radius:9px;font-size:.78rem;font-weight:800}\r\n.agent-form-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.agent-form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;gap:5px}.agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%]{grid-column:span 2}.agent-form-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#718176;font-size:.68rem;font-weight:800}.agent-form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .agent-form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], .agent-form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;min-height:42px;padding:8px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.78rem}.agent-form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{resize:vertical}.save-property[_ngcontent-%COMP%]{margin-top:14px;background:#34794a}\r\n.agent-form-grid[_ngcontent-%COMP%]   input[aria-invalid='true'][_ngcontent-%COMP%], .agent-form-grid[_ngcontent-%COMP%]   select[aria-invalid='true'][_ngcontent-%COMP%], .agent-form-grid[_ngcontent-%COMP%]   textarea[aria-invalid='true'][_ngcontent-%COMP%]{border-color:#b3402f;background:#fff8f6;box-shadow:0 0 0 1px rgba(179,64,47,.12)}\r\n.agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:44px minmax(140px,1.3fr) 90px 100px minmax(90px,.7fr) 88px 88px}\r\n.vip-manage-button[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:36px;padding:0 10px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.68rem;font-weight:800;cursor:pointer}\r\n.vip-manage-button[_ngcontent-%COMP%]:disabled, .topup-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}\r\n.vip-wallet-card[_ngcontent-%COMP%]   .wallet-balance[_ngcontent-%COMP%]{margin:0 0 8px;color:#17362a;font-size:1.2rem}\r\n.topup-form[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;margin-top:12px}\r\n.topup-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .vip-listing-select[_ngcontent-%COMP%], .vip-provider-select[_ngcontent-%COMP%]{display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800}\r\n.topup-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .vip-listing-select[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .vip-provider-select[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{min-height:38px;padding:7px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem}\r\n.vip-listing-select[_ngcontent-%COMP%], .vip-provider-select[_ngcontent-%COMP%]{max-width:420px;margin:12px 0}\r\n.vip-package-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:14px}\r\n.vip-package[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:15px;border:1px solid #dde7df;border-radius:11px;background:#fbfcfb}\r\n.vip-package-heading[_ngcontent-%COMP%]{width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px}\r\n.vip-package[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .vip-package[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}\r\n.vip-package[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:.92rem}.vip-package-heading[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#34794a;font-size:.83rem}\r\n.vip-package[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{min-height:48px;color:#718176;font-size:.75rem;line-height:1.45}\r\n.vip-package[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]{display:grid;gap:6px;width:100%;margin:0;font-size:.7rem}\r\n.vip-package[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:8px}.vip-package[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{color:#718176}.vip-package[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;text-align:right}\r\n.vip-package[_ngcontent-%COMP%]   .basic-gate[_ngcontent-%COMP%]{color:#8a6a22;font-size:.69rem;font-weight:800}\r\n.vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-top:auto}.vip-disclaimer[_ngcontent-%COMP%]{padding:10px 12px;color:#77500d;background:#fff8e6;border:1px solid #f0dfb1;border-radius:8px}\r\n@media(max-width:720px){.agent-form-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%]{grid-column:auto}.panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child{margin-left:auto}}\r\n@media (max-width:1050px) { .metric-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}.workspace-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:44px minmax(160px,1.5fr) 90px 110px}.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .status[_ngcontent-%COMP%]{display:none} }\r\n@media (max-width:720px) { .panel-layout[_ngcontent-%COMP%]{grid-template-columns:72px 1fr}.sidebar[_ngcontent-%COMP%]{padding:18px 8px}.panel-brand[_ngcontent-%COMP%]{margin-inline:8px}.panel-brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not(.active), .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:not(.active){font-size:0}.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{justify-content:center;padding:0}.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:1.1rem}.metric-grid[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.panel-main[_ngcontent-%COMP%]{padding:18px 12px 40px}.table-row[_ngcontent-%COMP%]{grid-template-columns:minmax(150px,1fr) 70px 68px}.table-row[_ngcontent-%COMP%] > .role[_ngcontent-%COMP%]{display:none}.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:44px 1fr 90px}.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > span[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .inline-field[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > button[_ngcontent-%COMP%], .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .inline-field[_ngcontent-%COMP%], .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .vip-manage-button[_ngcontent-%COMP%], .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .archive-button[_ngcontent-%COMP%]{display:none}.admin-form[_ngcontent-%COMP%]{grid-template-columns:1fr}.admin-form[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{grid-column:auto}.product-editor[_ngcontent-%COMP%]{padding:12px}.admin-user-row[_ngcontent-%COMP%]{min-width:760px}.table[_ngcontent-%COMP%]{overflow-x:auto}.admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:44px minmax(130px,1fr) 90px 54px}.pagination[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column}.category-admin-row[_ngcontent-%COMP%]{flex-wrap:wrap}.category-admin-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{min-width:120px} }\r\n\r\n@media (max-width:720px) {\r\n  .panel-layout[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .sidebar[_ngcontent-%COMP%] { display:grid; grid-template-columns:minmax(0,1fr); gap:10px; padding:12px; }\r\n  .panel-brand[_ngcontent-%COMP%] { height:auto; min-width:0; margin:0; }\r\n  .panel-brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size:.95rem; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] { display:flex; flex-wrap:wrap; gap:5px; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex:1 1 30%; min-width:0; justify-content:center; padding:8px 6px; font-size:.72rem; line-height:1.25; text-align:center; white-space:normal; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not(.active), .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:not(.active) { font-size:.72rem; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { width:auto; flex:none; font-size:1rem; }\r\n  .panel-main[_ngcontent-%COMP%] { min-width:0; padding:16px 12px 36px; }\r\n  .panel-header[_ngcontent-%COMP%] { flex-wrap:wrap; gap:10px; padding-bottom:12px; }\r\n  .panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:first-child { min-width:0; }\r\n  .panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child { flex-wrap:wrap; margin-left:auto; }\r\n  .card-heading[_ngcontent-%COMP%] { flex-wrap:wrap; gap:8px; }\r\n  .card-heading[_ngcontent-%COMP%] > div[_ngcontent-%COMP%] { min-width:0; }\r\n  .card-heading[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { max-width:100%; min-height:40px; white-space:normal; }\r\n  .panel-error[_ngcontent-%COMP%], .agent-success[_ngcontent-%COMP%] { overflow-wrap:anywhere; }\r\n  .panel-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { flex:1 1 100%; min-width:0; }\r\n  .panel-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .panel-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { width:100%; min-width:0; max-width:100%; }\r\n  .metric-grid[_ngcontent-%COMP%] { grid-template-columns:repeat(2,minmax(0,1fr)); }\r\n  .table-row[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr) 64px 60px; gap:6px; }\r\n  .table-row[_ngcontent-%COMP%] > .role[_ngcontent-%COMP%] { display:none; }\r\n  .admin-user-row[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); min-width:0; gap:8px; padding:12px 0; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .identity[_ngcontent-%COMP%] { grid-column:1; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .identity[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { max-width:none; overflow-wrap:anywhere; }\r\n  .admin-user-row[_ngcontent-%COMP%] > .role[_ngcontent-%COMP%] { display:block; grid-column:1; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .vip[_ngcontent-%COMP%], .admin-user-row[_ngcontent-%COMP%]   .plain[_ngcontent-%COMP%] { max-width:100%; overflow-wrap:anywhere; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .inline-field[_ngcontent-%COMP%] { grid-column:1; min-width:0; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .inline-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { width:100%; min-width:0; }\r\n  .admin-user-row[_ngcontent-%COMP%]   button.status[_ngcontent-%COMP%] { width:100%; min-height:40px; padding:8px; white-space:normal; }\r\n  .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { grid-template-columns:40px minmax(0,1fr); gap:8px; padding:10px 0; }\r\n  .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2) { grid-column:2; min-width:0; overflow-wrap:anywhere; }\r\n  .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > span[_ngcontent-%COMP%], .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%] { display:block; grid-column:1/-1; min-width:0; overflow-wrap:anywhere; }\r\n  .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .inline-field[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .inline-field[_ngcontent-%COMP%] { display:grid; grid-column:1/-1; min-width:0; }\r\n  .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .vip-manage-button[_ngcontent-%COMP%], .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .archive-button[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > button[_ngcontent-%COMP%] { display:inline-flex; grid-column:1/-1; width:100%; min-height:40px; justify-content:center; }\r\n  .agent-form-grid[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%] { grid-column:auto; }\r\n  .admin-form[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .admin-form[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%] { grid-column:auto; }\r\n  .product-editor[_ngcontent-%COMP%], .data-card[_ngcontent-%COMP%] { min-width:0; }\r\n  .table[_ngcontent-%COMP%] { max-width:100%; overflow-x:visible; }\r\n  .category-admin-row[_ngcontent-%COMP%] { flex-wrap:wrap; }\r\n  .category-admin-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { min-width:0; }\r\n  .pagination[_ngcontent-%COMP%] { align-items:flex-start; flex-direction:column; }\r\n  .vip-listing-select[_ngcontent-%COMP%], .vip-provider-select[_ngcontent-%COMP%] { width:100%; max-width:none; }\r\n  .topup-form[_ngcontent-%COMP%] { display:grid; grid-template-columns:minmax(0,1fr); }\r\n  .topup-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width:100%; min-width:0; }\r\n  .vip-package-grid[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .vip-package-heading[_ngcontent-%COMP%] { flex-wrap:wrap; overflow-wrap:anywhere; }\r\n  .vip-package[_ngcontent-%COMP%] > p[_ngcontent-%COMP%] { min-height:0; overflow-wrap:anywhere; }\r\n}\r\n\r\n@media (max-width:420px) {\r\n  .sidebar[_ngcontent-%COMP%] { padding:10px; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex:1 1 calc(50% - 5px); }\r\n  .panel-main[_ngcontent-%COMP%] { padding:12px 8px 30px; }\r\n  .panel-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size:1.25rem; overflow-wrap:anywhere; }\r\n  .panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child { width:100%; justify-content:flex-start; margin-left:0; }\r\n  .add-property[_ngcontent-%COMP%] { min-width:0; max-width:100%; }\r\n  .data-card[_ngcontent-%COMP%] { padding:14px 12px; }\r\n  .metric-grid[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .metric-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { min-height:90px; }\r\n  .admin-form[_ngcontent-%COMP%], .product-editor[_ngcontent-%COMP%] { padding:12px; }\r\n  .pagination[_ngcontent-%COMP%] > div[_ngcontent-%COMP%] { width:100%; }\r\n  .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex:1 1 0; min-width:0; padding-inline:8px; }\r\n  .vip-package[_ngcontent-%COMP%] { min-width:0; }\r\n}\r\n\r\n.agent-theme[_ngcontent-%COMP%] {\r\n  --%NS%agent-green: #2f7e43;\r\n  --%NS%agent-green-dark: #1e5a31;\r\n  --%NS%agent-line: #dde8df;\r\n  --%NS%agent-soft: #f4f8f4;\r\n  background: #f4f7f4;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] {\r\n  position: sticky;\r\n  top: 0;\r\n  align-self: start;\r\n  height: calc(100dvh - 4.5rem);\r\n  min-height: 650px;\r\n  padding: 28px 16px;\r\n  background:\r\n    radial-gradient(circle at 100% 100%, rgb(169 216 124 / 10%), transparent 12rem),\r\n    linear-gradient(155deg, #17382a 0%, #10271e 100%);\r\n  border-right: 1px solid rgb(255 255 255 / 7%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-brand[_ngcontent-%COMP%] {\r\n  margin: 0 4px 30px;\r\n  min-height: 52px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  width: 42px;\r\n  height: 42px;\r\n  color: #17382a;\r\n  background: linear-gradient(145deg, #c5e69f, #95c96f);\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 20px rgb(0 0 0 / 18%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  min-height: 48px;\r\n  border: 1px solid transparent;\r\n  border-radius: 11px;\r\n  transition: color 150ms ease, background 150ms ease, border-color 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\r\n  color: #fff;\r\n  background: rgb(185 221 150 / 10%);\r\n  border-color: rgb(185 221 150 / 10%);\r\n  transform: translateX(2px);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\r\n  color: #fff;\r\n  background: rgb(185 221 150 / 16%);\r\n  border-color: rgb(185 221 150 / 12%);\r\n  box-shadow: inset 3px 0 #b9dd96;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-main[_ngcontent-%COMP%] {\r\n  max-width: 1280px;\r\n  width: 100%;\r\n  margin-inline: auto;\r\n  padding: 28px clamp(18px, 3vw, 44px) 64px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%] {\r\n  min-height: 86px;\r\n  align-items: center;\r\n  margin-bottom: 20px;\r\n  padding: 14px 18px;\r\n  background: rgb(255 255 255 / 72%);\r\n  border: 1px solid var(--%NS%agent-line);\r\n  border-radius: 15px;\r\n  box-shadow: 0 8px 24px rgb(40 78 51 / 5%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: clamp(1.35rem, 2.4vw, 2rem); }\r\n.agent-theme[_ngcontent-%COMP%]   .add-property[_ngcontent-%COMP%] {\r\n  min-height: 46px;\r\n  padding-inline: 16px;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border: 1px solid rgb(255 255 255 / 16%);\r\n  border-radius: 10px;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 16%);\r\n  transition: transform 150ms ease, box-shadow 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .add-property[_ngcontent-%COMP%]:hover {\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 11px 22px rgb(47 126 67 / 22%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .account-chip[_ngcontent-%COMP%] {\r\n  width: 46px;\r\n  height: 46px;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border: 3px solid #edf6ed;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .data-card[_ngcontent-%COMP%] {\r\n  padding: clamp(16px, 3vw, 24px);\r\n  border-color: var(--%NS%agent-line);\r\n  border-radius: 16px;\r\n  box-shadow: 0 12px 30px rgb(40 78 51 / 7%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .card-heading[_ngcontent-%COMP%] {\r\n  align-items: center;\r\n  min-height: 58px;\r\n  margin-bottom: 16px;\r\n  padding-bottom: 12px;\r\n  border-bottom: 1px solid #edf2ee;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.15rem; }\r\n.agent-theme[_ngcontent-%COMP%]   .card-heading[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .media-manage-button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-manage-button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .archive-button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  min-height: 40px;\r\n  border-radius: 9px;\r\n  transition: background 150ms ease, border-color 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form[_ngcontent-%COMP%] {\r\n  background:\r\n    linear-gradient(180deg, rgb(248 252 248 / 82%), #fff),\r\n    #fff;\r\n  border-top: 3px solid #83bb75;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media[_ngcontent-%COMP%] {\r\n  margin-top: 16px;\r\n  padding: 16px;\r\n  background: #fff;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 13px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media-heading[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 10px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 32px;\r\n  height: 32px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: #34794a;\r\n  border-radius: 50%;\r\n  font-size: .78rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media-heading[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  min-width: 0;\r\n  gap: 2px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media-heading[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  color: #718176;\r\n  line-height: 1.4;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  margin-top: 14px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-actions[_ngcontent-%COMP%]   .image-clear[_ngcontent-%COMP%] {\r\n  min-height: 46px;\r\n  padding-inline: 16px;\r\n  color: #718176;\r\n  background: #fff;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 10px;\r\n  font: inherit;\r\n  font-size: .78rem;\r\n  font-weight: 800;\r\n  cursor: pointer;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 14px;\r\n  padding: 16px;\r\n  background: #fff;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 13px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  gap: 7px;\r\n  padding: 10px;\r\n  background: #fbfdfb;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 11px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%] { grid-column: span 2; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n  letter-spacing: .01em;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\r\n  min-height: 46px;\r\n  padding: 9px 11px;\r\n  background-color: #f8faf8;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 9px;\r\n  box-shadow: inset 0 1px 2px rgb(18 54 41 / 2%);\r\n  transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus, \r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\r\n  background: #fff;\r\n  border-color: #3c8b49;\r\n  box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  outline: 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .save-property[_ngcontent-%COMP%] {\r\n  min-height: 46px;\r\n  padding-inline: 18px;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border-radius: 10px;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 13%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-step[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-manager[_ngcontent-%COMP%] {\r\n  border-top: 3px solid #9bc98a;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  min-height: 170px;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 7px;\r\n  margin: 14px 0;\r\n  padding: 20px;\r\n  color: #52675a;\r\n  background:\r\n    linear-gradient(135deg, rgb(235 247 234 / 82%), rgb(255 255 255 / 92%)),\r\n    #fff;\r\n  border: 1.5px dashed #a6cba8;\r\n  border-radius: 14px;\r\n  text-align: center;\r\n  cursor: pointer;\r\n  transition: border-color 150ms ease, background 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%]:hover {\r\n  background: #f5faf4;\r\n  border-color: #3c8b49;\r\n  transform: translateY(-1px);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  width: 1px;\r\n  height: 1px;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .image-drop-icon[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 48px;\r\n  height: 48px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border-radius: 50%;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 16%);\r\n  font-size: 1.35rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #17362a; font-size: .92rem; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #718176; font-size: .72rem; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-summary[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n  color: #718176;\r\n  font-size: .78rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  min-width: 58px;\r\n  padding: 7px 9px;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border-radius: 999px;\r\n  font-weight: 900;\r\n  text-align: center;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-grid[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-preview-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 10px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  background: #fff;\r\n  border: 1px solid #dde7df;\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 20px rgb(40 78 51 / 6%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card.is-main[_ngcontent-%COMP%] {\r\n  border: 2px solid #83b96f;\r\n  box-shadow: 0 10px 24px rgb(47 126 67 / 12%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  height: 150px;\r\n  display: block;\r\n  object-fit: cover;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-main-badge[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  top: 8px;\r\n  left: 8px;\r\n  padding: 5px 8px;\r\n  color: #17362a;\r\n  background: #c7dd73;\r\n  border-radius: 999px;\r\n  font-size: .64rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]   .agent-image-actions[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 6px;\r\n  padding: 8px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  min-height: 38px;\r\n  padding: 7px 8px;\r\n  color: #34794a;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 8px;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled { opacity: .5; cursor: not-allowed; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]   .image-delete[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .image-clear[_ngcontent-%COMP%] {\r\n  color: #99483d;\r\n  background: #fff1ee;\r\n  border-color: #f0d1cb;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-empty[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  min-height: 150px;\r\n  display: grid;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 8px;\r\n  color: #718176;\r\n  background: #f8faf8;\r\n  border: 1px dashed #cfddd2;\r\n  border-radius: 12px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-empty[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1.5rem; color: #34794a; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-preview-grid[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  height: 130px;\r\n  object-fit: cover;\r\n  border: 1px solid #dde7df;\r\n  border-radius: 10px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-upload-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 8px;\r\n  margin-top: 12px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-upload-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-width: 160px; }\r\n.agent-theme[_ngcontent-%COMP%]   .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\r\n  margin: 8px 0;\r\n  padding: 10px;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 12px;\r\n  background: #fff;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .listing-thumb[_ngcontent-%COMP%] {\r\n  width: 48px;\r\n  height: 48px;\r\n  border-radius: 10px;\r\n  background: linear-gradient(145deg, #edf6ec, #dfeee1);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .media-manage-button[_ngcontent-%COMP%] {\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .metric-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\r\n  border-radius: 15px;\r\n  box-shadow: 0 10px 24px rgb(40 78 51 / 6%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-state[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  min-height: 260px;\r\n  display: grid;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 8px;\r\n  padding: 28px 18px;\r\n  text-align: center;\r\n  background:\r\n    radial-gradient(circle at 50% 0, rgb(169 216 124 / 14%), transparent 10rem),\r\n    linear-gradient(145deg, #fbfdfb, #f4f8f4);\r\n  border: 1px dashed #c7dac9;\r\n  border-radius: 14px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-icon[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 62px;\r\n  height: 62px;\r\n  place-items: center;\r\n  color: #34794a;\r\n  background: #e7f3e7;\r\n  border: 1px solid #d1e3d2;\r\n  border-radius: 18px;\r\n  box-shadow: 0 10px 24px rgb(47 126 67 / 10%);\r\n  font-size: 1.45rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-state[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  margin-top: 6px;\r\n  color: #17362a;\r\n  font-size: 1.02rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  max-width: 36rem;\r\n  margin: 0;\r\n  color: #718176;\r\n  font-size: .82rem;\r\n  line-height: 1.55;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-state[_ngcontent-%COMP%]   .save-property[_ngcontent-%COMP%] {\r\n  margin-top: 10px;\r\n}\r\n\r\n.agent-theme[_ngcontent-%COMP%]   .vip-wallet-card[_ngcontent-%COMP%] {\r\n  overflow: hidden;\r\n  background:\r\n    radial-gradient(circle at 92% 18%, rgb(169 216 124 / 14%), transparent 18rem),\r\n    linear-gradient(145deg, #fff, #f7faf7);\r\n  border-top: 3px solid #7aae66;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-wallet-layout[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: minmax(220px, .55fr) minmax(320px, 1fr);\r\n  align-items: stretch;\r\n  gap: 14px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  align-content: center;\r\n  min-width: 0;\r\n  min-height: 180px;\r\n  padding: 22px;\r\n  color: #fff;\r\n  background:\r\n    radial-gradient(circle at 90% 15%, rgb(169 216 124 / 24%), transparent 8rem),\r\n    linear-gradient(145deg, #17382a, #225a36);\r\n  border: 1px solid rgb(255 255 255 / 10%);\r\n  border-radius: 14px;\r\n  box-shadow: 0 14px 30px rgb(23 54 42 / 14%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  color: #b9dd96;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  letter-spacing: .12em;\r\n  text-transform: uppercase;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] {\r\n  margin: 8px 0;\r\n  font-size: clamp(2rem, 5vw, 3.2rem);\r\n  line-height: 1;\r\n  letter-spacing: -.04em;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  font-size: .72rem;\r\n  letter-spacing: 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%]    > small[_ngcontent-%COMP%] {\r\n  max-width: 28rem;\r\n  color: #bed0c4;\r\n  font-size: .72rem;\r\n  line-height: 1.5;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: minmax(180px, 1fr) minmax(160px, .8fr);\r\n  align-items: end;\r\n  gap: 12px;\r\n  margin: 0;\r\n  padding: 20px;\r\n  background:\r\n    linear-gradient(145deg, rgb(255 255 255 / 96%), rgb(248 251 248 / 96%)),\r\n    #fff;\r\n  border: 1px solid #e4ece5;\r\n  border-radius: 16px;\r\n  box-shadow: 0 10px 26px rgb(40 78 51 / 5%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-amount-field[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .topup-provider-field[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  display: grid;\r\n  gap: 7px;\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-input-shell[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 42px minmax(0, 1fr);\r\n  align-items: center;\r\n  min-height: 58px;\r\n  background: #fff;\r\n  border: 1px solid #cfe0d2;\r\n  border-radius: 11px;\r\n  overflow: hidden;\r\n  transition: border-color 150ms ease, box-shadow 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-input-shell[_ngcontent-%COMP%]:focus-within {\r\n  border-color: #34794a;\r\n  box-shadow: 0 0 0 4px rgb(52 121 74 / 10%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-input-shell[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  height: 100%;\r\n  place-items: center;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border-right: 1px solid #dce9dc;\r\n  font-size: 1.05rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-input-shell[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  width: 100%;\r\n  height: 56px;\r\n  padding: 0 13px;\r\n  color: #17362a;\r\n  background: #fff;\r\n  border: 0;\r\n  border-radius: 0;\r\n  font: inherit;\r\n  font-size: 1.18rem;\r\n  font-weight: 800;\r\n  outline: 0;\r\n  box-shadow: none;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-provider-field[_ngcontent-%COMP%]   app-custom-select[_ngcontent-%COMP%] {\r\n  display: block;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-provider-field[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%] {\r\n  min-height: 58px;\r\n  border-color: #cfe0d2;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  font-size: .86rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  min-height: 46px;\r\n  padding: 9px 11px;\r\n  color: #17362a;\r\n  background: #fbfdfb;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 9px;\r\n  font: inherit;\r\n  font-size: .82rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\r\n  border-color: #3c8b49;\r\n  box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  outline: 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: 4px;\r\n  padding-top: 12px;\r\n  border-top: 1px solid #edf2ee;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  min-width: 82px;\r\n  min-height: 40px;\r\n  padding: 8px 12px;\r\n  color: #276d3b;\r\n  background: #f7faf7;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 999px;\r\n  font: inherit;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, \r\n.agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%]   button.is-active[_ngcontent-%COMP%] {\r\n  color: #fff;\r\n  background: #34794a;\r\n  border-color: #34794a;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-inline-error[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 9px;\r\n  margin: 2px 0 0;\r\n  padding: 12px 14px;\r\n  color: #873d34;\r\n  background: #fff5f2;\r\n  border: 1px solid #f0d1ca;\r\n  border-left: 3px solid #b65a4b;\r\n  border-radius: 10px;\r\n  font-size: .78rem;\r\n  font-weight: 700;\r\n  line-height: 1.45;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-inline-error[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 20px;\r\n  height: 20px;\r\n  flex: 0 0 20px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: #b65a4b;\r\n  border-radius: 50%;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 9px;\r\n  min-height: 52px;\r\n  margin-top: 2px;\r\n  padding: 11px 18px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #34794a, #1f6037);\r\n  border: 1px solid #1f6037;\r\n  border-radius: 11px;\r\n  box-shadow: 0 10px 22px rgb(47 126 67 / 16%);\r\n  font: inherit;\r\n  font-size: .82rem;\r\n  font-weight: 900;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  transition: background 150ms ease, box-shadow 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%]:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #3e8952, #276d3b);\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 13px 26px rgb(47 126 67 / 20%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\r\n  width: 18px;\r\n  height: 18px;\r\n  fill: none;\r\n  stroke: currentColor;\r\n  stroke-width: 1.8;\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%]:disabled {\r\n  color: #d8e2da;\r\n  background: #96a99d;\r\n  border-color: #96a99d;\r\n  box-shadow: none;\r\n  cursor: not-allowed;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-disclaimer[_ngcontent-%COMP%] {\r\n  color: #665020;\r\n  background: #fff8e8;\r\n  border: 1px solid #eedcaf;\r\n  border-radius: 10px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-selection-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 12px;\r\n  margin: 14px 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-listing-select[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-provider-select[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  max-width: none;\r\n  margin: 0;\r\n  padding: 12px;\r\n  background: #fbfdfb;\r\n  border: 1px solid #e4ece5;\r\n  border-radius: 12px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package-grid[_ngcontent-%COMP%] {\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 14px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  min-width: 0;\r\n  min-height: 250px;\r\n  padding: 18px;\r\n  background:\r\n    linear-gradient(145deg, #fff, #fbfdfb),\r\n    #fff;\r\n  border: 1px solid #dfe9e1;\r\n  border-top: 3px solid #91b77e;\r\n  border-radius: 14px;\r\n  box-shadow: 0 10px 24px rgb(40 78 51 / 6%);\r\n  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]:hover {\r\n  transform: translateY(-3px);\r\n  border-color: #b7ceb7;\r\n  box-shadow: 0 16px 32px rgb(40 78 51 / 10%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[data-level='1'][_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[data-level='2'][_ngcontent-%COMP%] {\r\n  border-top-color: #b38b2c;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[data-level='3'][_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[data-level='4'][_ngcontent-%COMP%] {\r\n  border-top-color: #17382a;\r\n  background:\r\n    radial-gradient(circle at 100% 0, rgb(169 216 124 / 10%), transparent 9rem),\r\n    linear-gradient(145deg, #fff, #f7faf7);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package-heading[_ngcontent-%COMP%] {\r\n  align-items: flex-start;\r\n  margin-bottom: 8px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  color: #17362a;\r\n  font-size: 1.05rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package-heading[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  min-width: max-content;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 999px;\r\n  padding: 5px 8px;\r\n  font-size: .72rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\r\n  min-height: 58px;\r\n  color: #64756b;\r\n  line-height: 1.5;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%] {\r\n  padding: 10px 0;\r\n  border-top: 1px solid #edf2ee;\r\n  border-bottom: 1px solid #edf2ee;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\r\n  max-width: 60%;\r\n  overflow-wrap: anywhere;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   .save-property[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  min-height: 44px;\r\n  margin-top: 14px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border: 1px solid #225a36;\r\n  border-radius: 9px;\r\n  box-shadow: 0 7px 16px rgb(47 126 67 / 12%);\r\n  font-size: .76rem;\r\n  font-weight: 900;\r\n  opacity: 1;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #3e8952, #276d3b);\r\n  transform: translateY(-1px);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\r\n  color: #edf3ef;\r\n  background: #9aa9a0;\r\n  border-color: #9aa9a0;\r\n  box-shadow: none;\r\n  cursor: not-allowed;\r\n}\r\n\r\n@media (max-width: 720px) {\r\n  .agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    height: auto;\r\n    min-height: 0;\r\n  }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%] { grid-column: auto; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-image-grid[_ngcontent-%COMP%], \r\n   .agent-theme[_ngcontent-%COMP%]   .agent-preview-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-upload-actions[_ngcontent-%COMP%] { flex-direction: column; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-upload-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width: 100%; min-width: 0; }\r\n  .agent-theme[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%] { padding: 12px; }\r\n  .agent-theme[_ngcontent-%COMP%]   .media-manage-button[_ngcontent-%COMP%] { display: inline-flex !important; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-wallet-layout[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%] { grid-column: 1 / -1; width: 100%; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-selection-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-package-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n}\r\n@media (max-width: 420px) {\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-image-grid[_ngcontent-%COMP%], \r\n   .agent-theme[_ngcontent-%COMP%]   .agent-preview-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] { height: 190px; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-media-summary[_ngcontent-%COMP%] { align-items: flex-start; flex-direction: column; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%] { min-height: 150px; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-create-actions[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-create-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width: 100%; margin: 0; }\r\n  .agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%] { justify-content: center; }\r\n  .agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex: 1 1 72px; min-width: 72px; }\r\n  .agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%] { grid-column: auto; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-package-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%] { min-height: 0; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] { min-height: 0; }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AdminPanelComponent, [{
        type: Component,
        args: [{ selector: 'app-admin-panel', standalone: true, imports: [RouterLink, DatePipe, DecimalPipe], template: "<div class=\"panel-layout\">\r\n  <aside class=\"sidebar\">\r\n    <a class=\"panel-brand\" routerLink=\"/auth/home\"><span>D</span><strong>Domio</strong></a>\r\n    <nav [attr.aria-label]=\"i18n.t('admin.nav')\">\r\n      <button type=\"button\" [class.active]=\"section() === 'overview'\" (click)=\"selectSection('overview')\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m3 11 9-7 9 7v9H3v-9Z\"/><path d=\"M9 20v-6h6v6\"/></svg></span>{{ i18n.t('admin.overview') }}</button>\r\n      <button type=\"button\" [class.active]=\"section() === 'users'\" (click)=\"selectSection('users')\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2\"/><path d=\"M3 21v-2a6 6 0 0 1 12 0v2M15 14a5 5 0 0 1 6 5v2\"/></svg></span>{{ i18n.t('admin.users') }}</button>\r\n      <button type=\"button\" [class.active]=\"section() === 'listings'\" (click)=\"selectSection('listings')\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/></svg></span>{{ i18n.t('admin.listings') }}</button>\r\n      <button type=\"button\" [class.active]=\"section() === 'categories'\" (click)=\"selectSection('categories')\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m12 3 9 9-9 9-9-9Z\"/></svg></span>{{ i18n.t('admin.categories') }}</button>\r\n      <button type=\"button\" [class.active]=\"section() === 'vip'\" (click)=\"selectSection('vip')\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z\"/></svg></span>{{ i18n.t('admin.vipMembers') }}</button>\r\n      <a routerLink=\"/support\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/></svg></span>{{ i18n.t('admin.supportInbox') }}</a>\r\n    </nav>\r\n  </aside>\r\n  <main class=\"panel-main\">\r\n    <header class=\"panel-header\">\r\n      <div>\r\n        <span>{{ i18n.t('admin.controlCenter') }}</span>\r\n        <h1>{{ sectionName(section()) }}</h1>\r\n      </div>\r\n      <a routerLink=\"/auth/account\" class=\"account-chip\" [attr.aria-label]=\"i18n.t('admin.account')\">A</a>\r\n    </header>\r\n\r\n    @if (error()) { <p class=\"panel-error\" role=\"alert\">{{ error() }}</p> }\r\n\r\n    @if (loading()) {\r\n      <div class=\"skeleton-grid\" role=\"status\" [attr.aria-label]=\"i18n.t('common.loading')\"><span></span><span></span><span></span><span></span></div>\r\n    } @else {\r\n      @if (section() === 'overview') {\r\n        @if (dashboard(); as stats) {\r\n          <section class=\"metric-grid\">\r\n            <article><span class=\"metric-icon users\">\u2659</span><div><small>{{ i18n.t('admin.totalUsers') }}</small><strong>{{ stats.totalUsers }}</strong></div><em>{{ stats.activeUsers }} {{ i18n.t('admin.active') }}</em></article>\r\n            <article><span class=\"metric-icon listings\">\u2302</span><div><small>{{ i18n.t('admin.totalListings') }}</small><strong>{{ stats.totalProducts }}</strong></div><em>{{ stats.activeProducts }} {{ i18n.t('admin.active') }}</em></article>\r\n            <article><span class=\"metric-icon pending\">\u25F7</span><div><small>{{ i18n.t('admin.pendingListings') }}</small><strong>{{ stats.pendingProducts }}</strong></div><em>{{ i18n.t('admin.reviewRequired') }}</em></article>\r\n            <article><span class=\"metric-icon orders\">\u25C6</span><div><small>{{ i18n.t('admin.orders') }}</small><strong>{{ stats.totalOrders }}</strong></div><em>{{ stats.pendingOrders }} {{ i18n.t('admin.pending') }}</em></article>\r\n          </section>\r\n        }\r\n\r\n        <section class=\"workspace-grid\">\r\n          <article class=\"data-card users-card\">\r\n            <div class=\"card-heading\"><div><span>{{ i18n.t('admin.people') }}</span><h2>{{ i18n.t('admin.recentUsers') }}</h2></div><button type=\"button\" (click)=\"selectSection('users')\">{{ i18n.t('admin.viewAll') }}</button></div>\r\n            <div class=\"table\">\r\n              @for (user of users(); track user.id) {\r\n                <div class=\"table-row\">\r\n                  <div class=\"identity\"><span>{{ user.firstName.charAt(0) || 'U' }}</span><div><strong>{{ user.firstName }} {{ user.lastName }}</strong><small>{{ user.email }}</small></div></div>\r\n                  <span class=\"role\">{{ i18n.roleName(user.role) }}</span>\r\n                  @if (user.vipLevel !== 'Basic') { <span class=\"vip\">{{ i18n.vipLevelName(user.vipLevel) }}</span> } @else { <span class=\"plain\">{{ i18n.t('admin.basic') }}</span> }\r\n                  <span class=\"plain\">{{ user.isActive ? i18n.t('admin.active') : i18n.t('admin.inactive') }}</span>\r\n                </div>\r\n              } @empty { <p class=\"empty\">{{ i18n.t('admin.noUsers') }}</p> }\r\n            </div>\r\n          </article>\r\n\r\n          <article class=\"data-card categories-card\">\r\n            <div class=\"card-heading\"><div><span>{{ i18n.t('admin.catalog') }}</span><h2>{{ i18n.t('admin.categories') }}</h2></div><button type=\"button\" (click)=\"selectSection('categories')\">{{ i18n.t('admin.viewAll') }}</button></div>\r\n            @for (category of categories().slice(0, 5); track category.id) {\r\n              <div class=\"category-row\"><span>{{ category.categoryName }}</span><strong>{{ category.productCount }}</strong></div>\r\n            } @empty { <p class=\"empty\">{{ i18n.t('admin.noCategories') }}</p> }\r\n          </article>\r\n        </section>\r\n\r\n        <section class=\"data-card\">\r\n          <div class=\"card-heading\"><div><span>{{ i18n.t('admin.marketplace') }}</span><h2>{{ i18n.t('admin.activeListings') }}</h2></div><button type=\"button\" (click)=\"selectSection('listings')\">{{ i18n.t('admin.viewAll') }}</button></div>\r\n          <div class=\"listing-table\">\r\n            @for (product of products(); track product.id) {\r\n              <article>\r\n                <div class=\"listing-thumb\">{{ product.title?.charAt(0) || 'D' }}</div>\r\n                <div><strong>{{ product.title || i18n.t('catalog.untitled') }}</strong><small>{{ product.city }} \u00B7 {{ product.district }}</small></div>\r\n                <span>{{ i18n.propertyTypeName(product.propertyType) }}</span>\r\n                <strong>{{ product.price | number:'1.0-0' }} {{ product.currency }}</strong>\r\n                <span class=\"status active\">{{ i18n.listingStatusName(product.status) }}</span>\r\n              </article>\r\n            } @empty { <p class=\"empty\">{{ i18n.t('admin.noActiveListings') }}</p> }\r\n          </div>\r\n        </section>\r\n      }\r\n\r\n      @if (section() === 'users') {\r\n        <section class=\"data-card\">\r\n          <div class=\"card-heading\">\r\n            <div><span>{{ i18n.t('admin.controlCenter') }}</span><h2>{{ i18n.t('admin.userManagement') }}</h2></div>\r\n            <button type=\"button\" (click)=\"toggleCreateUser()\">{{ creatingUser() ? i18n.t('admin.closeForm') : i18n.t('admin.createUser') }}</button>\r\n          </div>\r\n          @if (creatingUser()) {\r\n            <form class=\"admin-form\" (submit)=\"createUser(); $event.preventDefault()\">\r\n              <label>{{ i18n.t('admin.accountType') }}\r\n                <select [value]=\"userCreateKind()\" (change)=\"setUserCreateKind($any($event.target).value)\">\r\n                  <option value=\"admin\">{{ i18n.t('admin.adminRole') }}</option><option value=\"agent\">{{ i18n.t('admin.agentRole') }}</option>\r\n                  <option value=\"support\">{{ i18n.t('admin.supportRole') }}</option><option value=\"staff\">{{ i18n.t('admin.staffSupport') }}</option>\r\n                </select>\r\n              </label>\r\n              <label>{{ i18n.t('common.email') }}<input type=\"email\" required maxlength=\"256\" [value]=\"userCreateForm().email\" (input)=\"updateUserCreateField('email', $any($event.target).value)\"></label>\r\n              <label>{{ i18n.t('admin.firstName') }}<input type=\"text\" required maxlength=\"100\" [value]=\"userCreateForm().firstName\" (input)=\"updateUserCreateField('firstName', $any($event.target).value)\"></label>\r\n              <label>{{ i18n.t('admin.lastName') }}<input type=\"text\" required maxlength=\"100\" [value]=\"userCreateForm().lastName\" (input)=\"updateUserCreateField('lastName', $any($event.target).value)\"></label>\r\n              <label>{{ i18n.t('admin.phone') }}<input type=\"tel\" required maxlength=\"20\" [value]=\"userCreateForm().phone\" (input)=\"updateUserCreateField('phone', $any($event.target).value)\"></label>\r\n              <label>{{ i18n.t('admin.password') }}<input type=\"password\" required minlength=\"12\" maxlength=\"128\" pattern=\"(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{12,128}\" [value]=\"userCreateForm().password\" (input)=\"updateUserCreateField('password', $any($event.target).value)\"><small>{{ i18n.t('admin.passwordRule') }}</small></label>\r\n              <button type=\"submit\" [disabled]=\"savingUser()\">{{ savingUser() ? i18n.t('admin.creating') : i18n.t('admin.createAccount') }}</button>\r\n            </form>\r\n          }\r\n          <div class=\"panel-filters\">\r\n            <label>{{ i18n.t('admin.searchUsers') }}<input type=\"search\" [value]=\"search()\" (input)=\"onSearch($any($event.target).value)\" [placeholder]=\"i18n.t('admin.searchIdentity')\"></label>\r\n            <label>{{ i18n.t('admin.roleFilter') }}<select [value]=\"roleFilter()\" (change)=\"onRoleChange($any($event.target).value)\"><option value=\"\">{{ i18n.t('admin.allRoles') }}</option><option value=\"Customer\">{{ i18n.roleName('Customer') }}</option><option value=\"Admin\">{{ i18n.roleName('Admin') }}</option><option value=\"Agent\">{{ i18n.roleName('Agent') }}</option><option value=\"Support\">{{ i18n.roleName('Support') }}</option></select></label>\r\n            <label>{{ i18n.t('admin.accountStatus') }}<select [value]=\"activeFilter()\" (change)=\"onActiveChange($any($event.target).value)\"><option value=\"all\">{{ i18n.t('admin.allAccounts') }}</option><option value=\"active\">{{ i18n.t('admin.active') }}</option><option value=\"inactive\">{{ i18n.t('admin.inactive') }}</option></select></label>\r\n            <label>{{ i18n.t('admin.verification') }}<select [value]=\"verifiedFilter()\" (change)=\"onVerifiedChange($any($event.target).value)\"><option value=\"all\">{{ i18n.t('admin.allVerification') }}</option><option value=\"verified\">{{ i18n.t('admin.verified') }}</option><option value=\"unverified\">{{ i18n.t('admin.unverified') }}</option></select></label>\r\n          </div>\r\n          <div class=\"panel-filters vip-duration\"><label>{{ i18n.t('admin.vipDuration') }}<input type=\"number\" min=\"1\" max=\"3650\" [value]=\"vipExpiryDays()\" (input)=\"vipExpiryDays.set(+$any($event.target).value)\"></label><p class=\"panel-note\">{{ i18n.t('admin.vipDurationNote') }}</p></div>\r\n          <div class=\"table\">\r\n            @for (user of users(); track user.id) {\r\n              <div class=\"table-row admin-user-row\">\r\n                <div class=\"identity\"><span>{{ user.firstName.charAt(0) || 'U' }}</span><div><strong>{{ user.firstName }} {{ user.lastName }}</strong><small>{{ user.email }} \u00B7 {{ user.phone || i18n.t('admin.noPhone') }}</small></div></div>\r\n                <span class=\"role\">{{ i18n.roleName(user.role) }}</span>\r\n                <label class=\"inline-field\">{{ i18n.t('admin.vipLevel') }}\r\n                  <select [value]=\"user.vipLevel\" [disabled]=\"savingUserId() === user.id\" (change)=\"setVip(user, $any($event.target).value, $any($event.target))\">\r\n                    @for (level of vipLevels; track level) { <option [value]=\"level\">{{ i18n.vipLevelName(level) }}</option> }\r\n                  </select>\r\n                </label>\r\n                <label class=\"inline-field\">{{ i18n.t('admin.role') }}\r\n                  <select [value]=\"user.role\" [disabled]=\"savingUserId() === user.id\" (change)=\"setUserRole(user, $any($event.target).value, $any($event.target))\">\r\n                    @for (role of ['Customer', 'Admin', 'Agent', 'Support']; track role) { <option [value]=\"role\">{{ i18n.roleName(role) }}</option> }\r\n                  </select>\r\n                </label>\r\n                <button class=\"status\" [class.off]=\"!user.isVerified\" [disabled]=\"savingUserId() === user.id\" type=\"button\" (click)=\"setUserVerified(user)\">{{ user.isVerified ? i18n.t('admin.verified') : i18n.t('admin.unverified') }}</button>\r\n                <button class=\"status\" [class.off]=\"!user.isActive\" [disabled]=\"savingUserId() === user.id\" type=\"button\" (click)=\"toggleUser(user)\">\r\n                  {{ savingUserId() === user.id ? i18n.t('common.loading') : user.isActive ? i18n.t('admin.active') : i18n.t('admin.inactive') }}\r\n                </button>\r\n              </div>\r\n            } @empty { <p class=\"empty\">{{ i18n.t('admin.noMatchingUsers') }}</p> }\r\n          </div>\r\n          <div class=\"pagination\"><span>{{ pageLabel() }}</span><div><button type=\"button\" [disabled]=\"page() <= 1 || loading()\" (click)=\"changePage(-1)\">{{ i18n.t('common.previous') }}</button><button type=\"button\" [disabled]=\"page() * pageSize >= totalCount() || loading()\" (click)=\"changePage(1)\">{{ i18n.t('common.next') }}</button></div></div>\r\n        </section>\r\n      }\r\n\r\n      @if (section() === 'listings') {\r\n        <section class=\"data-card\">\r\n          <div class=\"card-heading\"><div><span>{{ i18n.t('admin.marketplace') }}</span><h2>{{ i18n.t('admin.listingManagement') }}</h2></div><button type=\"button\" (click)=\"openNewProduct()\">{{ i18n.t('admin.addListing') }}</button></div>\r\n          @if (showProductEditor()) {\r\n            <section class=\"product-editor\" [attr.aria-label]=\"i18n.t('admin.listingManagement')\">\r\n              <div class=\"card-heading\"><div><span>{{ i18n.t(productEditingId() ? 'admin.editListing' : 'admin.newListing') }}</span><h2>{{ i18n.t(productEditingId() ? 'admin.listingDetails' : 'admin.createListing') }}</h2></div><button type=\"button\" [disabled]=\"productSaving()\" (click)=\"closeProductEditor()\">{{ i18n.t('common.close') }}</button></div>\r\n              @if (productEditorLoading()) { <p class=\"empty\" role=\"status\">{{ i18n.t('common.loading') }}</p> }\r\n              @else {\r\n                <form class=\"admin-form product-form\" (submit)=\"onProductSubmit($event)\">\r\n                  @if (productValidationFields().length) {\r\n                    <div class=\"field-validation-summary wide\" role=\"alert\">\r\n                      @for (validation of productValidationFields(); track validation.field) {\r\n                        <p><strong>{{ validation.field }}:</strong> {{ validation.messages.join(' ') }}</p>\r\n                      }\r\n                    </div>\r\n                  }\r\n                  <label class=\"wide\">{{ i18n.t('admin.title') }}<input required minlength=\"5\" maxlength=\"200\" [value]=\"productForm().title\" (input)=\"updateProductField('title', $any($event.target).value)\">@for (message of productFieldMessages('Title'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label class=\"wide\">{{ i18n.t('admin.description') }}<textarea maxlength=\"4000\" rows=\"3\" [value]=\"productForm().description || ''\" (input)=\"updateProductField('description', $any($event.target).value)\"></textarea></label>\r\n                  <label>{{ i18n.t('admin.dealType') }}<select [value]=\"productForm().dealType\" (change)=\"updateProductField('dealType', $any($event.target).value)\">@for (type of dealTypes; track type) { <option [value]=\"type\">{{ i18n.dealTypeName(type) }}</option> }</select>@for (message of productFieldMessages('DealType'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.propertyType') }}<select [value]=\"productForm().propertyType\" (change)=\"updateProductField('propertyType', $any($event.target).value)\">@for (type of propertyTypes; track type) { <option [value]=\"type\">{{ i18n.propertyTypeName(type) }}</option> }</select>@for (message of productFieldMessages('PropertyType'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.condition') }} <small>{{ i18n.t('common.optional') }}</small><select [value]=\"productForm().condition || ''\" (change)=\"updateProductField('condition', $any($event.target).value)\"><option value=\"\">{{ i18n.t('common.notSpecified') }}</option>@for (condition of conditions; track condition) { <option [value]=\"condition\">{{ i18n.conditionName(condition) }}</option> }</select></label>\r\n                  <label>{{ i18n.t('admin.status') }}<select [value]=\"productForm().status\" (change)=\"updateProductField('status', $any($event.target).value)\">@for (status of ['Draft', 'Pending', 'Active', 'Reserved', 'Sold', 'Rented', 'Expired', 'Rejected', 'Archived']; track status) { <option [value]=\"status\">{{ i18n.listingStatusName(status) }}</option> }</select></label>\r\n                  <label>{{ i18n.t('admin.price') }}<input type=\"number\" min=\"0.01\" max=\"1000000000\" step=\"any\" required [value]=\"productForm().price\" (input)=\"updateProductNumber('price', $any($event.target).value)\">@for (message of productFieldMessages('Price'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.currency') }}<select [value]=\"productForm().currency\" (change)=\"updateProductField('currency', $any($event.target).value)\"><option value=\"GEL\">GEL</option><option value=\"USD\">USD</option><option value=\"EUR\">EUR</option></select></label>\r\n                  <label>{{ i18n.t('admin.area') }}<input type=\"number\" min=\"0.01\" max=\"1000000\" step=\"any\" required [value]=\"productForm().areaM2\" (input)=\"updateProductNumber('areaM2', $any($event.target).value)\">@for (message of productFieldMessages('AreaM2'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.landArea') }} <small>{{ i18n.t('common.optional') }}</small><input type=\"number\" min=\"0.01\" max=\"99999999.99\" step=\"any\" [value]=\"productForm().landAreaM2 ?? ''\" (input)=\"updateProductNumber('landAreaM2', $any($event.target).value)\">@for (message of productFieldMessages('LandAreaM2'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.rooms') }} <small>{{ i18n.t('common.optional') }}</small><input type=\"number\" min=\"0\" max=\"100\" [value]=\"productForm().rooms ?? ''\" (input)=\"updateProductNumber('rooms', $any($event.target).value)\"></label>\r\n                  <label>{{ i18n.t('admin.bedrooms') }} <small>{{ i18n.t('common.optional') }}</small><input type=\"number\" min=\"0\" max=\"100\" [value]=\"productForm().bedrooms ?? ''\" (input)=\"updateProductNumber('bedrooms', $any($event.target).value)\"></label>\r\n                  <label>{{ i18n.t('admin.bathrooms') }} <small>{{ i18n.t('common.optional') }}</small><input type=\"number\" min=\"0\" max=\"100\" [value]=\"productForm().bathrooms ?? ''\" (input)=\"updateProductNumber('bathrooms', $any($event.target).value)\">@for (message of productFieldMessages('Bathrooms'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.floor') }} <small>{{ i18n.t('common.optional') }}</small><input type=\"number\" min=\"0\" max=\"300\" [value]=\"productForm().floor ?? ''\" (input)=\"updateProductNumber('floor', $any($event.target).value)\"></label>\r\n                  <label>{{ i18n.t('admin.totalFloors') }} <small>{{ i18n.t('common.optional') }}</small><input type=\"number\" min=\"1\" max=\"300\" [value]=\"productForm().totalFloors ?? ''\" (input)=\"updateProductNumber('totalFloors', $any($event.target).value)\"></label>\r\n                  <label>{{ i18n.t('admin.yearBuilt') }} <small>{{ i18n.t('common.optional') }}</small><input type=\"number\" min=\"1800\" [max]=\"currentYearPlusFive\" [value]=\"productForm().yearBuilt ?? ''\" (input)=\"updateProductNumber('yearBuilt', $any($event.target).value)\">@for (message of productFieldMessages('YearBuilt'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.pledge') }}@if (productForm().dealType === 'Pledge') { <strong>*</strong> } @else { <small>{{ i18n.t('common.optional') }}</small> }<input type=\"number\" min=\"0.01\" max=\"1000000000\" step=\"any\" [required]=\"productForm().dealType === 'Pledge'\" [value]=\"productForm().pledgeAmount ?? ''\" (input)=\"updateProductNumber('pledgeAmount', $any($event.target).value)\">@for (message of productFieldMessages('PledgeAmount'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.deposit') }}<input type=\"number\" min=\"0\" max=\"1000000000\" step=\"any\" [value]=\"productForm().deposit ?? ''\" (input)=\"updateProductNumber('deposit', $any($event.target).value)\"></label>\r\n                  <label>{{ i18n.t('admin.city') }}<input required maxlength=\"100\" [value]=\"productForm().city\" (input)=\"updateProductField('city', $any($event.target).value)\">@for (message of productFieldMessages('City'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.district') }}<input required maxlength=\"100\" [value]=\"productForm().district\" (input)=\"updateProductField('district', $any($event.target).value)\">@for (message of productFieldMessages('District'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label class=\"wide\">{{ i18n.t('admin.address') }}<input required maxlength=\"300\" [value]=\"productForm().address\" (input)=\"updateProductField('address', $any($event.target).value)\">@for (message of productFieldMessages('Address'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.category') }}<select required [value]=\"productForm().categoryId || ''\" (change)=\"updateProductField('categoryId', $any($event.target).value)\"><option value=\"\">{{ i18n.t('admin.selectCategory') }}</option>@for (category of categories(); track category.id) { <option [value]=\"category.id\">{{ i18n.propertyTypeName(category.categoryName) }}</option> }</select>@for (message of productFieldMessages('CategoryId'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n                  <label>{{ i18n.t('admin.ownerId') }}<input [value]=\"productForm().ownerId || ''\" (input)=\"updateProductField('ownerId', $any($event.target).value)\" [placeholder]=\"i18n.t('admin.optionalAccountId')\"></label>\r\n                  <label>{{ i18n.t('admin.expiresAt') }}<input type=\"datetime-local\" [value]=\"productForm().expiresAtInput\" (input)=\"updateProductField('expiresAtInput', $any($event.target).value)\"></label>\r\n                  <label class=\"check-field\"><input type=\"checkbox\" [checked]=\"productForm().isPromoted\" (change)=\"setPromoted($any($event.target).checked)\"> {{ i18n.t('admin.promoted') }}</label>\r\n                  <label>{{ i18n.t('admin.promotionEnds') }}<input type=\"datetime-local\" [disabled]=\"!productForm().isPromoted\" [value]=\"productForm().promotedUntilInput\" (input)=\"updateProductField('promotedUntilInput', $any($event.target).value)\"></label>\r\n                  <button type=\"submit\" [disabled]=\"productSaving()\">{{ productSaving() ? i18n.t('admin.creating') : i18n.t('admin.saveListing') }}</button>\r\n                </form>\r\n                @if (productEditingId()) {\r\n                  <div class=\"image-manager\">\r\n                    <h3>{{ i18n.t('admin.listingImages') }} ({{ productImages().length }}/6)</h3>\r\n                    <div class=\"image-list\">@for (image of productImages(); track image.id) {\r\n                      <article><img [src]=\"image.url\" [alt]=\"image.isMain ? i18n.t('admin.mainImage') : i18n.t('admin.image')\"><span>{{ image.isMain ? i18n.t('admin.mainImage') : i18n.t('admin.image') }}</span><button type=\"button\" [disabled]=\"image.isMain\" (click)=\"setMainImage(image)\">{{ i18n.t('admin.setMain') }}</button><button type=\"button\" (click)=\"deleteImage(image)\">{{ i18n.t('common.remove') }}</button></article>\r\n                    } @empty { <p class=\"empty\">{{ i18n.t('admin.noImages') }}</p> }</div>\r\n                    <div class=\"image-upload\"><input type=\"file\" accept=\"image/jpeg,image/png,image/webp\" multiple (change)=\"selectImageFiles($event)\"><button type=\"button\" [disabled]=\"productSaving() || imageFiles().length === 0\" (click)=\"uploadImages()\">{{ i18n.t('admin.uploadImages') }} {{ imageFiles().length || '' }}</button></div>\r\n                  </div>\r\n                }\r\n              }\r\n            </section>\r\n          }\r\n          <div class=\"panel-filters\"><label>{{ i18n.t('admin.searchListings') }}<input type=\"search\" [value]=\"search()\" (input)=\"onSearch($any($event.target).value)\" [placeholder]=\"i18n.t('admin.searchListingHint')\"></label></div>\r\n          <div class=\"listing-table admin-listings\">\r\n            @for (product of products(); track product.id) {\r\n              <article>\r\n                <div class=\"listing-thumb\">{{ product.title?.charAt(0) || 'D' }}</div>\r\n                <div><strong>{{ product.title || i18n.t('catalog.untitled') }}</strong><small>{{ product.city }} \u00B7 {{ product.district }} \u00B7 {{ product.ownerEmail || i18n.t('admin.ownerNotListed') }}</small></div>\r\n                <span>{{ i18n.propertyTypeName(product.propertyType) }}</span>\r\n                <strong>{{ product.price | number:'1.0-0' }} {{ product.currency }}</strong>\r\n                <label class=\"inline-field\">{{ i18n.t('admin.status') }}\r\n                  <select [value]=\"product.status || 'Draft'\" [disabled]=\"savingProductId() === product.id\" (change)=\"setProductStatus(product, $any($event.target).value, $any($event.target))\">\r\n                    @for (status of ['Draft', 'Pending', 'Active', 'Reserved', 'Sold', 'Rented', 'Expired', 'Rejected', 'Archived']; track status) {\r\n                      <option [value]=\"status\">{{ i18n.listingStatusName(status) }}</option>\r\n                    }\r\n                  </select>\r\n                </label>\r\n                <button type=\"button\" [disabled]=\"productSaving()\" (click)=\"editProduct(product)\">{{ i18n.t('common.edit') }}</button>\r\n              </article>\r\n            } @empty { <p class=\"empty\">{{ i18n.t('admin.noMatchingListings') }}</p> }\r\n          </div>\r\n          <div class=\"pagination\"><span>{{ pageLabel() }}</span><div><button type=\"button\" [disabled]=\"page() <= 1 || loading()\" (click)=\"changePage(-1)\">{{ i18n.t('common.previous') }}</button><button type=\"button\" [disabled]=\"page() * pageSize >= totalCount() || loading()\" (click)=\"changePage(1)\">{{ i18n.t('common.next') }}</button></div></div>\r\n        </section>\r\n      }\r\n\r\n      @if (section() === 'categories') {\r\n        <section class=\"data-card\">\r\n          <div class=\"card-heading\"><div><span>{{ i18n.t('admin.catalog') }}</span><h2>{{ i18n.t('admin.propertyCategories') }}</h2></div></div>\r\n          <div class=\"panel-filters category-create\">\r\n            <label>{{ i18n.t('admin.newCategory') }}<input type=\"text\" [value]=\"newCategoryName()\" (input)=\"newCategoryName.set($any($event.target).value)\" minlength=\"2\" maxlength=\"100\" [placeholder]=\"i18n.t('admin.categoryName')\"></label>\r\n            <button type=\"button\" [disabled]=\"savingCategory() || newCategoryName().trim().length < 2\" (click)=\"createCategory()\">{{ savingCategory() ? i18n.t('common.loading') : i18n.t('admin.addCategory') }}</button>\r\n          </div>\r\n          <div class=\"panel-filters\"><label>{{ i18n.t('admin.categorySearch') }}<input type=\"search\" [value]=\"categorySearch()\" (input)=\"onCategorySearch($any($event.target).value)\" [placeholder]=\"i18n.t('admin.categoryName')\"></label></div>\r\n          @for (category of visibleCategories(); track category.id) {\r\n            <div class=\"category-row category-admin-row\">\r\n              @if (editingCategoryId() === category.id) {\r\n                <input type=\"text\" [value]=\"editedCategoryName()\" (input)=\"editedCategoryName.set($any($event.target).value)\" minlength=\"2\" maxlength=\"100\" [attr.aria-label]=\"i18n.t('admin.categoryName')\">\r\n                <span>{{ category.productCount }} {{ i18n.t('admin.listingsCount') }}</span>\r\n                <button type=\"button\" [disabled]=\"savingCategory() || editedCategoryName().trim().length < 2\" (click)=\"saveCategory(category)\">{{ i18n.t('common.save') }}</button>\r\n                <button type=\"button\" [disabled]=\"savingCategory()\" (click)=\"editingCategoryId.set(null)\">{{ i18n.t('common.cancel') }}</button>\r\n              } @else {\r\n                <span>{{ category.categoryName }}</span>\r\n                <strong>{{ category.productCount }}</strong>\r\n                <button type=\"button\" [disabled]=\"savingCategory()\" (click)=\"beginEditCategory(category)\">{{ i18n.t('admin.rename') }}</button>\r\n                <button type=\"button\" [disabled]=\"savingCategory() || category.productCount > 0\" [attr.title]=\"category.productCount > 0 ? i18n.t('admin.categoryInUse') : null\" (click)=\"deleteCategory(category)\">{{ i18n.t('common.delete') }}</button>\r\n              }\r\n            </div>\r\n          } @empty { <p class=\"empty\">{{ i18n.t(categories().length ? 'admin.noMatchingCategories' : 'admin.noCategories') }}</p> }\r\n        </section>\r\n      }\r\n\r\n      @if (section() === 'vip') {\r\n        <section class=\"data-card\">\r\n          <div class=\"card-heading\"><div><span>{{ i18n.t('admin.memberships') }}</span><h2>{{ i18n.t('admin.vipDirectory') }}</h2></div><button type=\"button\" (click)=\"selectSection('users')\">{{ i18n.t('admin.manageUsers') }}</button></div>\r\n          <div class=\"panel-filters\"><label>{{ i18n.t('admin.searchVip') }}<input type=\"search\" [value]=\"search()\" (input)=\"onSearch($any($event.target).value)\" [placeholder]=\"i18n.t('admin.searchIdentity')\"></label></div>\r\n          <div class=\"table\">\r\n            @for (user of users(); track user.id) {\r\n              <div class=\"table-row admin-user-row\">\r\n                <div class=\"identity\"><span>{{ user.firstName.charAt(0) || 'U' }}</span><div><strong>{{ user.firstName }} {{ user.lastName }}</strong><small>{{ user.email }}</small></div></div>\r\n                <span class=\"role\">{{ i18n.roleName(user.role) }}</span>\r\n                <span class=\"vip\">{{ i18n.vipLevelName(user.vipLevel) }}</span>\r\n                <span class=\"plain\">{{ i18n.format('admin.vipExpires', { date: user.vipExpiresAt ? ((user.vipExpiresAt | date:'mediumDate') || '\u2014') : '\u2014' }) }}</span>\r\n              </div>\r\n            } @empty { <p class=\"empty\">{{ i18n.t('admin.noVip') }}</p> }\r\n          </div>\r\n          <div class=\"pagination\"><span>{{ pageLabel() }}</span><div><button type=\"button\" [disabled]=\"page() <= 1 || loading()\" (click)=\"changePage(-1)\">{{ i18n.t('common.previous') }}</button><button type=\"button\" [disabled]=\"page() * pageSize >= totalCount() || loading()\" (click)=\"changePage(1)\">{{ i18n.t('common.next') }}</button></div></div>\r\n        </section>\r\n      }\r\n    }\r\n  </main>\r\n</div>\r\n", styles: [":host { display:block; min-height:calc(100dvh - 4.5rem); background:#f3f6f3; }\r\n.panel-layout { min-height:calc(100dvh - 4.5rem); display:grid; grid-template-columns:230px 1fr; }\r\n.sidebar { padding:26px 18px; color:#dce8df; background:linear-gradient(160deg,#17382a,#10271e); border-right:1px solid rgba(255,255,255,.07); }\r\n.panel-brand { display:flex;align-items:center;gap:10px;height:48px;margin:0 8px 34px;color:#fff;text-decoration:none; }\r\n.panel-brand span { width:38px;height:38px;display:grid;place-items:center;color:#17382a;background:#b9dd96;border-radius:11px;font-weight:900;box-shadow:0 8px 18px rgba(0,0,0,.15); }\r\n.panel-brand strong { font-size:1.05rem; }\r\n.sidebar nav { display:grid;gap:7px; }\r\n.sidebar nav a,.sidebar nav button { min-height:44px;display:flex;align-items:center;gap:11px;padding:0 12px;color:#aec2b4;background:transparent;border:0;border-radius:9px;text-decoration:none;text-align:left;font:inherit;font-size:.82rem;font-weight:700;cursor:pointer; }\r\n.sidebar nav a span,.sidebar nav button span { width:22px;text-align:center;font-size:1rem; }\r\n.sidebar nav a:hover,.sidebar nav a.active,.sidebar nav button:hover,.sidebar nav button.active { color:#fff;background:rgba(185,221,150,.13);box-shadow:inset 3px 0 #b9dd96; }\r\n.panel-main { min-width:0;padding:24px clamp(18px,3vw,42px) 50px; }\r\n.panel-header { min-height:78px;display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:22px;border-bottom:1px solid #dde7df; }\r\n.panel-header span,.card-heading span { color:#718476;font-size:.65rem;font-weight:900;letter-spacing:.14em; }\r\n.panel-header h1 { margin:5px 0 0;color:#17362a;font-size:clamp(1.35rem,2.5vw,2rem);letter-spacing:-.03em; }\r\n.account-chip { width:42px;height:42px;display:grid;place-items:center;color:#fff;background:#34794a;border-radius:50%;font-weight:900;text-decoration:none;box-shadow:0 8px 18px rgba(47,126,67,.18); }\r\n.metric-grid { display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px; }\r\n.metric-grid article { min-height:112px;display:grid;grid-template-columns:46px 1fr;align-content:center;align-items:center;gap:12px;padding:16px;background:#fff;border:1px solid #dde7df;border-radius:13px;box-shadow:0 8px 22px rgba(40,78,51,.05); }\r\n.metric-grid article em { grid-column:2;color:#87988d;font-size:.68rem;font-style:normal; }\r\n.metric-grid small,.metric-grid strong { display:block; }\r\n.metric-grid small { color:#74877b;font-size:.72rem; }\r\n.metric-grid strong { margin-top:2px;font-size:1.55rem; }\r\n.metric-icon { width:46px;height:46px;display:grid;place-items:center;border-radius:11px;font-size:1.05rem; }\r\n.metric-icon.users { color:#2d7045;background:#e8f3e7; }.metric-icon.listings { color:#846a25;background:#f4edda; }.metric-icon.pending { color:#a05a32;background:#faece3; }.metric-icon.orders { color:#4c6fa5;background:#eaf0f7; }\r\n.workspace-grid { display:grid;grid-template-columns:minmax(0,1.7fr) minmax(220px,.65fr);gap:16px;margin-bottom:16px; }\r\n.data-card { margin-bottom:16px;padding:20px;background:#fff;border:1px solid #dde7df;border-radius:13px;box-shadow:0 8px 22px rgba(40,78,51,.05); }\r\n.card-heading { min-height:50px;display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px; }\r\n.card-heading h2 { margin:4px 0 0;font-size:1.02rem; }\r\n.card-heading button { min-height:34px;padding:0 12px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.table { display:grid; }\r\n.table-row { min-height:68px;display:grid;grid-template-columns:minmax(180px,1.5fr) 90px 80px 76px;align-items:center;gap:10px;border-top:1px solid #edf1ed; }\r\n.identity { display:flex;align-items:center;gap:10px;min-width:0; }\r\n.identity>span { width:36px;height:36px;display:grid;place-items:center;flex:0 0 auto;color:#fff;background:linear-gradient(135deg,#5b9d68,#34794a);border-radius:50%;font-size:.78rem;font-weight:900; }\r\n.identity strong,.identity small { display:block; }\r\n.identity strong { font-size:.78rem; }.identity small { max-width:180px;overflow:hidden;color:#7b8d82;font-size:.66rem;text-overflow:ellipsis; }\r\n.role,.plain,.vip { width:max-content;padding:5px 8px;border-radius:999px;font-size:.65rem;font-weight:800; }\r\n.role { color:#66796d;background:#edf1ee; }.plain { color:#7b8d82;background:#f3f5f3; }.vip { color:#81631d;background:#f4e9c9; }\r\n.status { min-height:30px;color:#34794a;background:#edf6ec;border:0;border-radius:999px;font-size:.65rem;font-weight:800; }.status.off { color:#9a5a49;background:#f8ece8; }.status.active { width:max-content;padding:7px 10px; }\r\n.category-row { min-height:48px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid #edf1ed;font-size:.78rem; }.category-row strong { width:28px;height:28px;display:grid;place-items:center;color:#34794a;background:#edf5ec;border-radius:50%;font-size:.68rem; }\r\n.listing-table { display:grid; }.listing-table article { min-height:72px;display:grid;grid-template-columns:44px minmax(160px,1.5fr) 100px 120px 70px;align-items:center;gap:10px;border-top:1px solid #edf1ed; }\r\n.listing-thumb { width:40px;height:40px;display:grid;place-items:center;color:#34794a;background:#edf5ec;border-radius:8px;font-weight:900; }.listing-table article>div:nth-child(2) strong,.listing-table article>div:nth-child(2) small { display:block; }.listing-table article>div:nth-child(2) strong { font-size:.78rem; }.listing-table article>div:nth-child(2) small { color:#7b8d82;font-size:.66rem; }.listing-table article>span { color:#718077;font-size:.72rem; }.listing-table article>strong { font-size:.76rem; }\r\n.empty { margin:20px 0;color:#7b8d82;text-align:center;font-size:.78rem; }\r\n.panel-error { margin:0 0 16px;padding:12px 14px;color:#8f3329;background:#fff0ed;border:1px solid #f1d2cb;border-radius:9px;font-size:.78rem; }\r\n.panel-note { color:#718176;font-size:.8rem;line-height:1.55; }\r\n.panel-link { display:inline-flex;min-height:40px;align-items:center;padding:0 14px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;text-decoration:none;font-size:.75rem;font-weight:800; }\r\n.panel-filters { display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;margin:0 0 14px; }\r\n.panel-filters label,.inline-field { display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800; }\r\n.panel-filters label:first-child { flex:1 1 240px; }\r\n.panel-filters input,.panel-filters select,.inline-field select,.category-admin-row input { min-height:38px;padding:7px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem; }\r\n.category-create button,.category-admin-row button,.pagination button,.archive-button { min-height:36px;padding:0 11px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.7rem;font-weight:800;cursor:pointer; }\r\n.category-create button:disabled,.category-admin-row button:disabled,.pagination button:disabled,.archive-button:disabled { opacity:.5;cursor:not-allowed; }\r\n.category-admin-row { gap:8px; }\r\n.category-admin-row button:last-child,.archive-button { color:#9a4c40;background:#fff0ed;border-color:#f1d2cb; }\r\n.category-admin-row input { flex:1; }\r\n.admin-user-row { grid-template-columns:minmax(180px,1.5fr) minmax(70px,.6fr) minmax(100px,.8fr) minmax(100px,.8fr) 90px 90px; }\r\n.admin-listings article { grid-template-columns:44px minmax(180px,1.5fr) 90px 110px minmax(110px,.8fr) 54px; }\r\n.admin-form { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:12px;margin:12px 0 18px;padding:16px;background:#f8faf8;border:1px solid #e5ece6;border-radius:10px; }\r\n.admin-form label { display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800; }\r\n.admin-form input,.admin-form select,.admin-form textarea { width:100%;min-height:38px;padding:7px 10px;color:#17362a;background:#fff;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem; }\r\n.admin-form textarea { resize:vertical; }\r\n.admin-form label small { color:#718176;font-size:.62rem;font-weight:500;line-height:1.4; }\r\n.admin-form .field-error,.field-validation-summary { grid-column:1/-1;color:#a33c36;font-size:.72rem;font-weight:600; }\r\n.field-validation-summary { border:1px solid #efc7c4;border-radius:8px;padding:8px 12px;background:#fff7f6; }\r\n.field-validation-summary p { margin:3px 0; }\r\n.agent-form-grid .field-error { color:#a33c36;font-size:.7rem; }\r\n.admin-form>button { min-height:38px;padding:0 12px;color:#fff;background:#34794a;border:0;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.admin-form>button:disabled { opacity:.5;cursor:not-allowed; }\r\n.admin-form .wide { grid-column:span 2; }\r\n.vip-duration { align-items:center; }\r\n.vip-duration label { flex:0 0 150px!important; }\r\n.vip-duration input { width:100%; }\r\n.vip-duration .panel-note { margin:0; }\r\n.product-editor { margin:0 0 18px;padding:16px;background:#f8faf8;border:1px solid #e5ece6;border-radius:10px; }\r\n.product-editor .card-heading { margin-bottom:12px; }\r\n.product-form .check-field { display:flex;align-items:center;gap:8px;min-height:38px; }\r\n.product-form .check-field input { width:auto;min-height:0; }\r\n.product-form button { min-height:38px;padding:0 12px;color:#fff;background:#34794a;border:0;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.image-manager { margin-top:18px;padding-top:14px;border-top:1px solid #dde7df; }\r\n.image-manager h3 { margin:0 0 12px;font-size:.86rem; }\r\n.image-list { display:flex;flex-wrap:wrap;gap:10px; }\r\n.image-list article { display:grid;grid-template-columns:64px 1fr;align-items:center;gap:6px;max-width:230px;padding:8px;border:1px solid #dde7df;border-radius:9px; }\r\n.image-list img { grid-row:span 3;width:64px;height:58px;object-fit:cover;border-radius:6px; }\r\n.image-list span { font-size:.66rem;color:#718176; }\r\n.image-list button,.image-upload button { min-height:28px;padding:0 8px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:6px;font-size:.64rem;font-weight:800; }\r\n.image-list button:last-child { color:#9a4c40;background:#fff0ed;border-color:#f1d2cb; }\r\n.image-upload { display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:12px; }\r\n.image-upload input { max-width:100%;font-size:.72rem; }\r\n.image-upload button:disabled { opacity:.5; }\r\n.pagination { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;color:#718176;font-size:.72rem; }\r\n.pagination>div { display:flex;gap:8px; }\r\n.profile-value { width:auto!important;height:auto!important;padding:0!important;color:#17362a!important;background:none!important;border-radius:0!important;font-size:.78rem!important; }\r\n.agent-theme .sidebar { background:linear-gradient(160deg,#17382a,#10271e); }.support-theme .sidebar { background:linear-gradient(160deg,#46342d,#261b17); }.agent-theme .account-chip { background:#34794a; }.support-theme .account-chip { background:#9b6b50; }\r\n.panel-header>div:last-child{display:flex;align-items:center;gap:10px}\r\n.add-property,.save-property{min-height:42px;padding:0 14px;color:#fff;background:#557da3;border:0;border-radius:8px;font-size:.75rem;font-weight:900}\r\n.agent-success{margin:-10px 0 14px;padding:12px;color:#34794a;background:#edf6ec;border:1px solid #dbe8dc;border-radius:9px;font-size:.78rem;font-weight:800}\r\n.agent-form-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.agent-form-grid label{display:grid;gap:5px}.agent-form-grid label.wide{grid-column:span 2}.agent-form-grid span{color:#718176;font-size:.68rem;font-weight:800}.agent-form-grid input,.agent-form-grid textarea,.agent-form-grid select{width:100%;min-height:42px;padding:8px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.78rem}.agent-form-grid textarea{resize:vertical}.save-property{margin-top:14px;background:#34794a}\r\n.agent-form-grid input[aria-invalid='true'],.agent-form-grid select[aria-invalid='true'],.agent-form-grid textarea[aria-invalid='true']{border-color:#b3402f;background:#fff8f6;box-shadow:0 0 0 1px rgba(179,64,47,.12)}\r\n.agent-listings article{grid-template-columns:44px minmax(140px,1.3fr) 90px 100px minmax(90px,.7fr) 88px 88px}\r\n.vip-manage-button,.topup-form button,.vip-package button{min-height:36px;padding:0 10px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.68rem;font-weight:800;cursor:pointer}\r\n.vip-manage-button:disabled,.topup-form button:disabled,.vip-package button:disabled{opacity:.5;cursor:not-allowed}\r\n.vip-wallet-card .wallet-balance{margin:0 0 8px;color:#17362a;font-size:1.2rem}\r\n.topup-form{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;margin-top:12px}\r\n.topup-form label,.vip-listing-select,.vip-provider-select{display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800}\r\n.topup-form input,.topup-form select,.vip-listing-select select,.vip-provider-select select{min-height:38px;padding:7px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem}\r\n.vip-listing-select,.vip-provider-select{max-width:420px;margin:12px 0}\r\n.vip-package-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:14px}\r\n.vip-package{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:15px;border:1px solid #dde7df;border-radius:11px;background:#fbfcfb}\r\n.vip-package-heading{width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px}\r\n.vip-package h3,.vip-package p{margin:0}\r\n.vip-package h3{font-size:.92rem}.vip-package-heading strong{color:#34794a;font-size:.83rem}\r\n.vip-package>p{min-height:48px;color:#718176;font-size:.75rem;line-height:1.45}\r\n.vip-package dl{display:grid;gap:6px;width:100%;margin:0;font-size:.7rem}\r\n.vip-package dl div{display:flex;justify-content:space-between;gap:8px}.vip-package dt{color:#718176}.vip-package dd{margin:0;text-align:right}\r\n.vip-package .basic-gate{color:#8a6a22;font-size:.69rem;font-weight:800}\r\n.vip-package button{margin-top:auto}.vip-disclaimer{padding:10px 12px;color:#77500d;background:#fff8e6;border:1px solid #f0dfb1;border-radius:8px}\r\n@media(max-width:720px){.agent-form-grid{grid-template-columns:1fr}.agent-form-grid label.wide{grid-column:auto}.panel-header>div:last-child{margin-left:auto}}\r\n@media (max-width:1050px) { .metric-grid{grid-template-columns:repeat(2,1fr)}.workspace-grid{grid-template-columns:1fr}.listing-table article{grid-template-columns:44px minmax(160px,1.5fr) 90px 110px}.listing-table article>.status{display:none} }\r\n@media (max-width:720px) { .panel-layout{grid-template-columns:72px 1fr}.sidebar{padding:18px 8px}.panel-brand{margin-inline:8px}.panel-brand strong,.sidebar nav a:not(.active),.sidebar nav button:not(.active){font-size:0}.sidebar nav a,.sidebar nav button{justify-content:center;padding:0}.sidebar nav a span,.sidebar nav button span{font-size:1.1rem}.metric-grid{grid-template-columns:1fr 1fr}.panel-main{padding:18px 12px 40px}.table-row{grid-template-columns:minmax(150px,1fr) 70px 68px}.table-row>.role{display:none}.listing-table article,.admin-listings article{grid-template-columns:44px 1fr 90px}.listing-table article>span,.admin-listings article>.inline-field,.admin-listings article>button,.agent-listings article>.inline-field,.agent-listings article>.vip-manage-button,.agent-listings article>.archive-button{display:none}.admin-form{grid-template-columns:1fr}.admin-form .wide{grid-column:auto}.product-editor{padding:12px}.admin-user-row{min-width:760px}.table{overflow-x:auto}.admin-listings article{grid-template-columns:44px minmax(130px,1fr) 90px 54px}.pagination{align-items:flex-start;flex-direction:column}.category-admin-row{flex-wrap:wrap}.category-admin-row input{min-width:120px} }\r\n\r\n@media (max-width:720px) {\r\n  .panel-layout { grid-template-columns:minmax(0,1fr); }\r\n  .sidebar { display:grid; grid-template-columns:minmax(0,1fr); gap:10px; padding:12px; }\r\n  .panel-brand { height:auto; min-width:0; margin:0; }\r\n  .panel-brand strong { font-size:.95rem; }\r\n  .sidebar nav { display:flex; flex-wrap:wrap; gap:5px; }\r\n  .sidebar nav a,.sidebar nav button { flex:1 1 30%; min-width:0; justify-content:center; padding:8px 6px; font-size:.72rem; line-height:1.25; text-align:center; white-space:normal; }\r\n  .sidebar nav a:not(.active),.sidebar nav button:not(.active) { font-size:.72rem; }\r\n  .sidebar nav a span,.sidebar nav button span { width:auto; flex:none; font-size:1rem; }\r\n  .panel-main { min-width:0; padding:16px 12px 36px; }\r\n  .panel-header { flex-wrap:wrap; gap:10px; padding-bottom:12px; }\r\n  .panel-header>div:first-child { min-width:0; }\r\n  .panel-header>div:last-child { flex-wrap:wrap; margin-left:auto; }\r\n  .card-heading { flex-wrap:wrap; gap:8px; }\r\n  .card-heading>div { min-width:0; }\r\n  .card-heading button { max-width:100%; min-height:40px; white-space:normal; }\r\n  .panel-error,.agent-success { overflow-wrap:anywhere; }\r\n  .panel-filters label { flex:1 1 100%; min-width:0; }\r\n  .panel-filters input,.panel-filters select { width:100%; min-width:0; max-width:100%; }\r\n  .metric-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }\r\n  .table-row { grid-template-columns:minmax(0,1fr) 64px 60px; gap:6px; }\r\n  .table-row>.role { display:none; }\r\n  .admin-user-row { grid-template-columns:minmax(0,1fr); min-width:0; gap:8px; padding:12px 0; }\r\n  .admin-user-row .identity { grid-column:1; }\r\n  .admin-user-row .identity small { max-width:none; overflow-wrap:anywhere; }\r\n  .admin-user-row>.role { display:block; grid-column:1; }\r\n  .admin-user-row .vip,.admin-user-row .plain { max-width:100%; overflow-wrap:anywhere; }\r\n  .admin-user-row .inline-field { grid-column:1; min-width:0; }\r\n  .admin-user-row .inline-field select { width:100%; min-width:0; }\r\n  .admin-user-row button.status { width:100%; min-height:40px; padding:8px; white-space:normal; }\r\n  .listing-table article,.admin-listings article { grid-template-columns:40px minmax(0,1fr); gap:8px; padding:10px 0; }\r\n  .listing-table article>div:nth-child(2) { grid-column:2; min-width:0; overflow-wrap:anywhere; }\r\n  .listing-table article>span,.listing-table article>strong { display:block; grid-column:1/-1; min-width:0; overflow-wrap:anywhere; }\r\n  .listing-table article>.inline-field,.admin-listings article>.inline-field { display:grid; grid-column:1/-1; min-width:0; }\r\n  .agent-listings article>.vip-manage-button,.agent-listings article>.archive-button,.admin-listings article>button { display:inline-flex; grid-column:1/-1; width:100%; min-height:40px; justify-content:center; }\r\n  .agent-form-grid { grid-template-columns:minmax(0,1fr); }\r\n  .agent-form-grid label.wide { grid-column:auto; }\r\n  .admin-form { grid-template-columns:minmax(0,1fr); }\r\n  .admin-form .wide { grid-column:auto; }\r\n  .product-editor,.data-card { min-width:0; }\r\n  .table { max-width:100%; overflow-x:visible; }\r\n  .category-admin-row { flex-wrap:wrap; }\r\n  .category-admin-row input { min-width:0; }\r\n  .pagination { align-items:flex-start; flex-direction:column; }\r\n  .vip-listing-select,.vip-provider-select { width:100%; max-width:none; }\r\n  .topup-form { display:grid; grid-template-columns:minmax(0,1fr); }\r\n  .topup-form label,.topup-form input,.topup-form select,.topup-form button { width:100%; min-width:0; }\r\n  .vip-package-grid { grid-template-columns:minmax(0,1fr); }\r\n  .vip-package-heading { flex-wrap:wrap; overflow-wrap:anywhere; }\r\n  .vip-package>p { min-height:0; overflow-wrap:anywhere; }\r\n}\r\n\r\n@media (max-width:420px) {\r\n  .sidebar { padding:10px; }\r\n  .sidebar nav a,.sidebar nav button { flex:1 1 calc(50% - 5px); }\r\n  .panel-main { padding:12px 8px 30px; }\r\n  .panel-header h1 { font-size:1.25rem; overflow-wrap:anywhere; }\r\n  .panel-header>div:last-child { width:100%; justify-content:flex-start; margin-left:0; }\r\n  .add-property { min-width:0; max-width:100%; }\r\n  .data-card { padding:14px 12px; }\r\n  .metric-grid { grid-template-columns:minmax(0,1fr); }\r\n  .metric-grid article { min-height:90px; }\r\n  .admin-form,.product-editor { padding:12px; }\r\n  .pagination>div { width:100%; }\r\n  .pagination button { flex:1 1 0; min-width:0; padding-inline:8px; }\r\n  .vip-package { min-width:0; }\r\n}\r\n\r\n.agent-theme {\r\n  --agent-green: #2f7e43;\r\n  --agent-green-dark: #1e5a31;\r\n  --agent-line: #dde8df;\r\n  --agent-soft: #f4f8f4;\r\n  background: #f4f7f4;\r\n}\r\n.agent-theme .sidebar {\r\n  position: sticky;\r\n  top: 0;\r\n  align-self: start;\r\n  height: calc(100dvh - 4.5rem);\r\n  min-height: 650px;\r\n  padding: 28px 16px;\r\n  background:\r\n    radial-gradient(circle at 100% 100%, rgb(169 216 124 / 10%), transparent 12rem),\r\n    linear-gradient(155deg, #17382a 0%, #10271e 100%);\r\n  border-right: 1px solid rgb(255 255 255 / 7%);\r\n}\r\n.agent-theme .panel-brand {\r\n  margin: 0 4px 30px;\r\n  min-height: 52px;\r\n}\r\n.agent-theme .panel-brand span {\r\n  width: 42px;\r\n  height: 42px;\r\n  color: #17382a;\r\n  background: linear-gradient(145deg, #c5e69f, #95c96f);\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 20px rgb(0 0 0 / 18%);\r\n}\r\n.agent-theme .sidebar nav button {\r\n  min-height: 48px;\r\n  border: 1px solid transparent;\r\n  border-radius: 11px;\r\n  transition: color 150ms ease, background 150ms ease, border-color 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme .sidebar nav button:hover {\r\n  color: #fff;\r\n  background: rgb(185 221 150 / 10%);\r\n  border-color: rgb(185 221 150 / 10%);\r\n  transform: translateX(2px);\r\n}\r\n.agent-theme .sidebar nav button.active {\r\n  color: #fff;\r\n  background: rgb(185 221 150 / 16%);\r\n  border-color: rgb(185 221 150 / 12%);\r\n  box-shadow: inset 3px 0 #b9dd96;\r\n}\r\n.agent-theme .panel-main {\r\n  max-width: 1280px;\r\n  width: 100%;\r\n  margin-inline: auto;\r\n  padding: 28px clamp(18px, 3vw, 44px) 64px;\r\n}\r\n.agent-theme .panel-header {\r\n  min-height: 86px;\r\n  align-items: center;\r\n  margin-bottom: 20px;\r\n  padding: 14px 18px;\r\n  background: rgb(255 255 255 / 72%);\r\n  border: 1px solid var(--agent-line);\r\n  border-radius: 15px;\r\n  box-shadow: 0 8px 24px rgb(40 78 51 / 5%);\r\n}\r\n.agent-theme .panel-header h1 { font-size: clamp(1.35rem, 2.4vw, 2rem); }\r\n.agent-theme .add-property {\r\n  min-height: 46px;\r\n  padding-inline: 16px;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border: 1px solid rgb(255 255 255 / 16%);\r\n  border-radius: 10px;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 16%);\r\n  transition: transform 150ms ease, box-shadow 150ms ease;\r\n}\r\n.agent-theme .add-property:hover {\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 11px 22px rgb(47 126 67 / 22%);\r\n}\r\n.agent-theme .account-chip {\r\n  width: 46px;\r\n  height: 46px;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border: 3px solid #edf6ed;\r\n}\r\n.agent-theme .data-card {\r\n  padding: clamp(16px, 3vw, 24px);\r\n  border-color: var(--agent-line);\r\n  border-radius: 16px;\r\n  box-shadow: 0 12px 30px rgb(40 78 51 / 7%);\r\n}\r\n.agent-theme .card-heading {\r\n  align-items: center;\r\n  min-height: 58px;\r\n  margin-bottom: 16px;\r\n  padding-bottom: 12px;\r\n  border-bottom: 1px solid #edf2ee;\r\n}\r\n.agent-theme .card-heading h2 { font-size: 1.15rem; }\r\n.agent-theme .card-heading button,\r\n.agent-theme .media-manage-button,\r\n.agent-theme .vip-manage-button,\r\n.agent-theme .archive-button,\r\n.agent-theme .pagination button {\r\n  min-height: 40px;\r\n  border-radius: 9px;\r\n  transition: background 150ms ease, border-color 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme .agent-form {\r\n  background:\r\n    linear-gradient(180deg, rgb(248 252 248 / 82%), #fff),\r\n    #fff;\r\n  border-top: 3px solid #83bb75;\r\n}\r\n.agent-theme .agent-create-media {\r\n  margin-top: 16px;\r\n  padding: 16px;\r\n  background: #fff;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 13px;\r\n}\r\n.agent-theme .agent-create-media-heading {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 10px;\r\n}\r\n.agent-theme .agent-create-media-heading > span {\r\n  display: grid;\r\n  width: 32px;\r\n  height: 32px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: #34794a;\r\n  border-radius: 50%;\r\n  font-size: .78rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .agent-create-media-heading div {\r\n  display: grid;\r\n  min-width: 0;\r\n  gap: 2px;\r\n}\r\n.agent-theme .agent-create-media-heading small {\r\n  color: #718176;\r\n  line-height: 1.4;\r\n}\r\n.agent-theme .agent-create-actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  margin-top: 14px;\r\n}\r\n.agent-theme .agent-create-actions .image-clear {\r\n  min-height: 46px;\r\n  padding-inline: 16px;\r\n  color: #718176;\r\n  background: #fff;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 10px;\r\n  font: inherit;\r\n  font-size: .78rem;\r\n  font-weight: 800;\r\n  cursor: pointer;\r\n}\r\n.agent-theme .agent-form-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 14px;\r\n  padding: 16px;\r\n  background: #fff;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 13px;\r\n}\r\n.agent-theme .agent-form-grid label {\r\n  min-width: 0;\r\n  gap: 7px;\r\n  padding: 10px;\r\n  background: #fbfdfb;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 11px;\r\n}\r\n.agent-theme .agent-form-grid label.wide { grid-column: span 2; }\r\n.agent-theme .agent-form-grid span {\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n  letter-spacing: .01em;\r\n}\r\n.agent-theme .agent-form-grid input,\r\n.agent-theme .agent-form-grid textarea,\r\n.agent-theme .agent-form-grid select {\r\n  min-height: 46px;\r\n  padding: 9px 11px;\r\n  background-color: #f8faf8;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 9px;\r\n  box-shadow: inset 0 1px 2px rgb(18 54 41 / 2%);\r\n  transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;\r\n}\r\n.agent-theme .agent-form-grid input:focus,\r\n.agent-theme .agent-form-grid textarea:focus,\r\n.agent-theme .agent-form-grid select:focus {\r\n  background: #fff;\r\n  border-color: #3c8b49;\r\n  box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  outline: 0;\r\n}\r\n.agent-theme .save-property {\r\n  min-height: 46px;\r\n  padding-inline: 18px;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border-radius: 10px;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 13%);\r\n}\r\n.agent-theme .agent-image-step,\r\n.agent-theme .agent-media-manager {\r\n  border-top: 3px solid #9bc98a;\r\n}\r\n.agent-theme .agent-image-drop {\r\n  display: grid;\r\n  min-height: 170px;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 7px;\r\n  margin: 14px 0;\r\n  padding: 20px;\r\n  color: #52675a;\r\n  background:\r\n    linear-gradient(135deg, rgb(235 247 234 / 82%), rgb(255 255 255 / 92%)),\r\n    #fff;\r\n  border: 1.5px dashed #a6cba8;\r\n  border-radius: 14px;\r\n  text-align: center;\r\n  cursor: pointer;\r\n  transition: border-color 150ms ease, background 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme .agent-image-drop:hover {\r\n  background: #f5faf4;\r\n  border-color: #3c8b49;\r\n  transform: translateY(-1px);\r\n}\r\n.agent-theme .agent-image-drop input {\r\n  position: absolute;\r\n  width: 1px;\r\n  height: 1px;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n}\r\n.agent-theme .image-drop-icon {\r\n  display: grid;\r\n  width: 48px;\r\n  height: 48px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border-radius: 50%;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 16%);\r\n  font-size: 1.35rem;\r\n}\r\n.agent-theme .agent-image-drop strong { color: #17362a; font-size: .92rem; }\r\n.agent-theme .agent-image-drop small { color: #718176; font-size: .72rem; }\r\n.agent-theme .agent-media-summary {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n  color: #718176;\r\n  font-size: .78rem;\r\n}\r\n.agent-theme .agent-media-summary span {\r\n  min-width: 58px;\r\n  padding: 7px 9px;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border-radius: 999px;\r\n  font-weight: 900;\r\n  text-align: center;\r\n}\r\n.agent-theme .agent-media-summary p { margin: 0; }\r\n.agent-theme .agent-image-grid,\r\n.agent-theme .agent-preview-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 10px;\r\n}\r\n.agent-theme .agent-image-card {\r\n  position: relative;\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  background: #fff;\r\n  border: 1px solid #dde7df;\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 20px rgb(40 78 51 / 6%);\r\n}\r\n.agent-theme .agent-image-card.is-main {\r\n  border: 2px solid #83b96f;\r\n  box-shadow: 0 10px 24px rgb(47 126 67 / 12%);\r\n}\r\n.agent-theme .agent-image-card > img {\r\n  width: 100%;\r\n  height: 150px;\r\n  display: block;\r\n  object-fit: cover;\r\n}\r\n.agent-theme .agent-main-badge {\r\n  position: absolute;\r\n  top: 8px;\r\n  left: 8px;\r\n  padding: 5px 8px;\r\n  color: #17362a;\r\n  background: #c7dd73;\r\n  border-radius: 999px;\r\n  font-size: .64rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .agent-image-card .agent-image-actions {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 6px;\r\n  padding: 8px;\r\n}\r\n.agent-theme .agent-image-card button,\r\n.agent-theme .agent-image-actions button {\r\n  min-height: 38px;\r\n  padding: 7px 8px;\r\n  color: #34794a;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 8px;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n}\r\n.agent-theme .agent-image-card button:disabled { opacity: .5; cursor: not-allowed; }\r\n.agent-theme .agent-image-card .image-delete,\r\n.agent-theme .image-clear {\r\n  color: #99483d;\r\n  background: #fff1ee;\r\n  border-color: #f0d1cb;\r\n}\r\n.agent-theme .agent-media-empty {\r\n  grid-column: 1 / -1;\r\n  min-height: 150px;\r\n  display: grid;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 8px;\r\n  color: #718176;\r\n  background: #f8faf8;\r\n  border: 1px dashed #cfddd2;\r\n  border-radius: 12px;\r\n}\r\n.agent-theme .agent-media-empty span { font-size: 1.5rem; color: #34794a; }\r\n.agent-theme .agent-preview-grid img {\r\n  width: 100%;\r\n  height: 130px;\r\n  object-fit: cover;\r\n  border: 1px solid #dde7df;\r\n  border-radius: 10px;\r\n}\r\n.agent-theme .agent-upload-actions {\r\n  display: flex;\r\n  gap: 8px;\r\n  margin-top: 12px;\r\n}\r\n.agent-theme .agent-upload-actions button { min-width: 160px; }\r\n.agent-theme .listing-table article {\r\n  margin: 8px 0;\r\n  padding: 10px;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 12px;\r\n  background: #fff;\r\n}\r\n.agent-theme .listing-thumb {\r\n  width: 48px;\r\n  height: 48px;\r\n  border-radius: 10px;\r\n  background: linear-gradient(145deg, #edf6ec, #dfeee1);\r\n}\r\n.agent-theme .media-manage-button {\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n}\r\n.agent-theme .metric-grid article {\r\n  border-radius: 15px;\r\n  box-shadow: 0 10px 24px rgb(40 78 51 / 6%);\r\n}\r\n.agent-theme .agent-empty-state {\r\n  grid-column: 1 / -1;\r\n  min-height: 260px;\r\n  display: grid;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 8px;\r\n  padding: 28px 18px;\r\n  text-align: center;\r\n  background:\r\n    radial-gradient(circle at 50% 0, rgb(169 216 124 / 14%), transparent 10rem),\r\n    linear-gradient(145deg, #fbfdfb, #f4f8f4);\r\n  border: 1px dashed #c7dac9;\r\n  border-radius: 14px;\r\n}\r\n.agent-theme .agent-empty-icon {\r\n  display: grid;\r\n  width: 62px;\r\n  height: 62px;\r\n  place-items: center;\r\n  color: #34794a;\r\n  background: #e7f3e7;\r\n  border: 1px solid #d1e3d2;\r\n  border-radius: 18px;\r\n  box-shadow: 0 10px 24px rgb(47 126 67 / 10%);\r\n  font-size: 1.45rem;\r\n}\r\n.agent-theme .agent-empty-state strong {\r\n  margin-top: 6px;\r\n  color: #17362a;\r\n  font-size: 1.02rem;\r\n}\r\n.agent-theme .agent-empty-state p {\r\n  max-width: 36rem;\r\n  margin: 0;\r\n  color: #718176;\r\n  font-size: .82rem;\r\n  line-height: 1.55;\r\n}\r\n.agent-theme .agent-empty-state .save-property {\r\n  margin-top: 10px;\r\n}\r\n\r\n.agent-theme .vip-wallet-card {\r\n  overflow: hidden;\r\n  background:\r\n    radial-gradient(circle at 92% 18%, rgb(169 216 124 / 14%), transparent 18rem),\r\n    linear-gradient(145deg, #fff, #f7faf7);\r\n  border-top: 3px solid #7aae66;\r\n}\r\n.agent-theme .vip-wallet-layout {\r\n  display: grid;\r\n  grid-template-columns: minmax(220px, .55fr) minmax(320px, 1fr);\r\n  align-items: stretch;\r\n  gap: 14px;\r\n}\r\n.agent-theme .wallet-balance-card {\r\n  display: grid;\r\n  align-content: center;\r\n  min-width: 0;\r\n  min-height: 180px;\r\n  padding: 22px;\r\n  color: #fff;\r\n  background:\r\n    radial-gradient(circle at 90% 15%, rgb(169 216 124 / 24%), transparent 8rem),\r\n    linear-gradient(145deg, #17382a, #225a36);\r\n  border: 1px solid rgb(255 255 255 / 10%);\r\n  border-radius: 14px;\r\n  box-shadow: 0 14px 30px rgb(23 54 42 / 14%);\r\n}\r\n.agent-theme .wallet-balance-card > span {\r\n  color: #b9dd96;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  letter-spacing: .12em;\r\n  text-transform: uppercase;\r\n}\r\n.agent-theme .wallet-balance-card > strong {\r\n  margin: 8px 0;\r\n  font-size: clamp(2rem, 5vw, 3.2rem);\r\n  line-height: 1;\r\n  letter-spacing: -.04em;\r\n}\r\n.agent-theme .wallet-balance-card > strong small {\r\n  font-size: .72rem;\r\n  letter-spacing: 0;\r\n}\r\n.agent-theme .wallet-balance-card > small {\r\n  max-width: 28rem;\r\n  color: #bed0c4;\r\n  font-size: .72rem;\r\n  line-height: 1.5;\r\n}\r\n.agent-theme .topup-form {\r\n  display: grid;\r\n  grid-template-columns: minmax(180px, 1fr) minmax(160px, .8fr);\r\n  align-items: end;\r\n  gap: 12px;\r\n  margin: 0;\r\n  padding: 20px;\r\n  background:\r\n    linear-gradient(145deg, rgb(255 255 255 / 96%), rgb(248 251 248 / 96%)),\r\n    #fff;\r\n  border: 1px solid #e4ece5;\r\n  border-radius: 16px;\r\n  box-shadow: 0 10px 26px rgb(40 78 51 / 5%);\r\n}\r\n.agent-theme .topup-amount-field,\r\n.agent-theme .topup-provider-field {\r\n  min-width: 0;\r\n  display: grid;\r\n  gap: 7px;\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .topup-input-shell {\r\n  display: grid;\r\n  grid-template-columns: 42px minmax(0, 1fr);\r\n  align-items: center;\r\n  min-height: 58px;\r\n  background: #fff;\r\n  border: 1px solid #cfe0d2;\r\n  border-radius: 11px;\r\n  overflow: hidden;\r\n  transition: border-color 150ms ease, box-shadow 150ms ease;\r\n}\r\n.agent-theme .topup-input-shell:focus-within {\r\n  border-color: #34794a;\r\n  box-shadow: 0 0 0 4px rgb(52 121 74 / 10%);\r\n}\r\n.agent-theme .topup-input-shell > span {\r\n  display: grid;\r\n  height: 100%;\r\n  place-items: center;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border-right: 1px solid #dce9dc;\r\n  font-size: 1.05rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .topup-input-shell input {\r\n  min-width: 0;\r\n  width: 100%;\r\n  height: 56px;\r\n  padding: 0 13px;\r\n  color: #17362a;\r\n  background: #fff;\r\n  border: 0;\r\n  border-radius: 0;\r\n  font: inherit;\r\n  font-size: 1.18rem;\r\n  font-weight: 800;\r\n  outline: 0;\r\n  box-shadow: none;\r\n}\r\n.agent-theme .topup-provider-field app-custom-select {\r\n  display: block;\r\n}\r\n.agent-theme .topup-provider-field .custom-select-trigger {\r\n  min-height: 58px;\r\n  border-color: #cfe0d2;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  font-size: .86rem;\r\n}\r\n.agent-theme .topup-form label {\r\n  min-width: 0;\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n}\r\n.agent-theme .topup-form input {\r\n  width: 100%;\r\n  min-height: 46px;\r\n  padding: 9px 11px;\r\n  color: #17362a;\r\n  background: #fbfdfb;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 9px;\r\n  font: inherit;\r\n  font-size: .82rem;\r\n}\r\n.agent-theme .topup-form input:focus {\r\n  border-color: #3c8b49;\r\n  box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  outline: 0;\r\n}\r\n.agent-theme .topup-presets {\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: 4px;\r\n  padding-top: 12px;\r\n  border-top: 1px solid #edf2ee;\r\n}\r\n.agent-theme .topup-presets button {\r\n  min-width: 82px;\r\n  min-height: 40px;\r\n  padding: 8px 12px;\r\n  color: #276d3b;\r\n  background: #f7faf7;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 999px;\r\n  font: inherit;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;\r\n}\r\n.agent-theme .topup-presets button:hover,\r\n.agent-theme .topup-presets button.is-active {\r\n  color: #fff;\r\n  background: #34794a;\r\n  border-color: #34794a;\r\n}\r\n.agent-theme .topup-inline-error {\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 9px;\r\n  margin: 2px 0 0;\r\n  padding: 12px 14px;\r\n  color: #873d34;\r\n  background: #fff5f2;\r\n  border: 1px solid #f0d1ca;\r\n  border-left: 3px solid #b65a4b;\r\n  border-radius: 10px;\r\n  font-size: .78rem;\r\n  font-weight: 700;\r\n  line-height: 1.45;\r\n}\r\n.agent-theme .topup-inline-error > span {\r\n  display: grid;\r\n  width: 20px;\r\n  height: 20px;\r\n  flex: 0 0 20px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: #b65a4b;\r\n  border-radius: 50%;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .wallet-topup-button {\r\n  grid-column: 1 / -1;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 9px;\r\n  min-height: 52px;\r\n  margin-top: 2px;\r\n  padding: 11px 18px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #34794a, #1f6037);\r\n  border: 1px solid #1f6037;\r\n  border-radius: 11px;\r\n  box-shadow: 0 10px 22px rgb(47 126 67 / 16%);\r\n  font: inherit;\r\n  font-size: .82rem;\r\n  font-weight: 900;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  transition: background 150ms ease, box-shadow 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme .wallet-topup-button:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #3e8952, #276d3b);\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 13px 26px rgb(47 126 67 / 20%);\r\n}\r\n.agent-theme .wallet-topup-button svg {\r\n  width: 18px;\r\n  height: 18px;\r\n  fill: none;\r\n  stroke: currentColor;\r\n  stroke-width: 1.8;\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n}\r\n.agent-theme .wallet-topup-button:disabled {\r\n  color: #d8e2da;\r\n  background: #96a99d;\r\n  border-color: #96a99d;\r\n  box-shadow: none;\r\n  cursor: not-allowed;\r\n}\r\n.agent-theme .vip-disclaimer {\r\n  color: #665020;\r\n  background: #fff8e8;\r\n  border: 1px solid #eedcaf;\r\n  border-radius: 10px;\r\n}\r\n.agent-theme .vip-selection-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 12px;\r\n  margin: 14px 0;\r\n}\r\n.agent-theme .vip-listing-select,\r\n.agent-theme .vip-provider-select {\r\n  min-width: 0;\r\n  max-width: none;\r\n  margin: 0;\r\n  padding: 12px;\r\n  background: #fbfdfb;\r\n  border: 1px solid #e4ece5;\r\n  border-radius: 12px;\r\n}\r\n.agent-theme .vip-package-grid {\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 14px;\r\n}\r\n.agent-theme .vip-package {\r\n  position: relative;\r\n  min-width: 0;\r\n  min-height: 250px;\r\n  padding: 18px;\r\n  background:\r\n    linear-gradient(145deg, #fff, #fbfdfb),\r\n    #fff;\r\n  border: 1px solid #dfe9e1;\r\n  border-top: 3px solid #91b77e;\r\n  border-radius: 14px;\r\n  box-shadow: 0 10px 24px rgb(40 78 51 / 6%);\r\n  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;\r\n}\r\n.agent-theme .vip-package:hover {\r\n  transform: translateY(-3px);\r\n  border-color: #b7ceb7;\r\n  box-shadow: 0 16px 32px rgb(40 78 51 / 10%);\r\n}\r\n.agent-theme .vip-package[data-level='1'],\r\n.agent-theme .vip-package[data-level='2'] {\r\n  border-top-color: #b38b2c;\r\n}\r\n.agent-theme .vip-package[data-level='3'],\r\n.agent-theme .vip-package[data-level='4'] {\r\n  border-top-color: #17382a;\r\n  background:\r\n    radial-gradient(circle at 100% 0, rgb(169 216 124 / 10%), transparent 9rem),\r\n    linear-gradient(145deg, #fff, #f7faf7);\r\n}\r\n.agent-theme .vip-package-heading {\r\n  align-items: flex-start;\r\n  margin-bottom: 8px;\r\n}\r\n.agent-theme .vip-package-heading h3 {\r\n  color: #17362a;\r\n  font-size: 1.05rem;\r\n}\r\n.agent-theme .vip-package-heading strong {\r\n  min-width: max-content;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 999px;\r\n  padding: 5px 8px;\r\n  font-size: .72rem;\r\n}\r\n.agent-theme .vip-package > p {\r\n  min-height: 58px;\r\n  color: #64756b;\r\n  line-height: 1.5;\r\n}\r\n.agent-theme .vip-package dl {\r\n  padding: 10px 0;\r\n  border-top: 1px solid #edf2ee;\r\n  border-bottom: 1px solid #edf2ee;\r\n}\r\n.agent-theme .vip-package dl div {\r\n  min-width: 0;\r\n}\r\n.agent-theme .vip-package dd {\r\n  max-width: 60%;\r\n  overflow-wrap: anywhere;\r\n}\r\n.agent-theme .vip-package .save-property,\r\n.agent-theme .vip-package button {\r\n  width: 100%;\r\n  min-height: 44px;\r\n  margin-top: 14px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border: 1px solid #225a36;\r\n  border-radius: 9px;\r\n  box-shadow: 0 7px 16px rgb(47 126 67 / 12%);\r\n  font-size: .76rem;\r\n  font-weight: 900;\r\n  opacity: 1;\r\n}\r\n.agent-theme .vip-package button:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #3e8952, #276d3b);\r\n  transform: translateY(-1px);\r\n}\r\n.agent-theme .vip-package button:disabled {\r\n  color: #edf3ef;\r\n  background: #9aa9a0;\r\n  border-color: #9aa9a0;\r\n  box-shadow: none;\r\n  cursor: not-allowed;\r\n}\r\n\r\n@media (max-width: 720px) {\r\n  .agent-theme .sidebar {\r\n    position: relative;\r\n    height: auto;\r\n    min-height: 0;\r\n  }\r\n  .agent-theme .agent-form-grid { grid-template-columns: 1fr; }\r\n  .agent-theme .agent-form-grid label.wide { grid-column: auto; }\r\n  .agent-theme .agent-image-grid,\r\n  .agent-theme .agent-preview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .agent-theme .agent-upload-actions { flex-direction: column; }\r\n  .agent-theme .agent-upload-actions button { width: 100%; min-width: 0; }\r\n  .agent-theme .panel-header { padding: 12px; }\r\n  .agent-theme .media-manage-button { display: inline-flex !important; }\r\n  .agent-theme .vip-wallet-layout { grid-template-columns: 1fr; }\r\n  .agent-theme .topup-form { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .agent-theme .wallet-topup-button { grid-column: 1 / -1; width: 100%; }\r\n  .agent-theme .vip-selection-grid { grid-template-columns: 1fr; }\r\n  .agent-theme .vip-package-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n}\r\n@media (max-width: 420px) {\r\n  .agent-theme .agent-image-grid,\r\n  .agent-theme .agent-preview-grid { grid-template-columns: 1fr; }\r\n  .agent-theme .agent-image-card > img { height: 190px; }\r\n  .agent-theme .agent-media-summary { align-items: flex-start; flex-direction: column; }\r\n  .agent-theme .agent-image-drop { min-height: 150px; }\r\n  .agent-theme .agent-create-actions { display: grid; grid-template-columns: 1fr; }\r\n  .agent-theme .agent-create-actions button { width: 100%; margin: 0; }\r\n  .agent-theme .topup-form { grid-template-columns: 1fr; }\r\n  .agent-theme .topup-presets { justify-content: center; }\r\n  .agent-theme .topup-presets button { flex: 1 1 72px; min-width: 72px; }\r\n  .agent-theme .wallet-topup-button { grid-column: auto; }\r\n  .agent-theme .vip-package-grid { grid-template-columns: 1fr; }\r\n  .agent-theme .vip-package { min-height: 0; }\r\n  .agent-theme .vip-package > p { min-height: 0; }\r\n}\r\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AdminPanelComponent, { className: "AdminPanelComponent", filePath: "src/app/components/panels/admin-panel.ts", lineNumber: 70 }); })();
