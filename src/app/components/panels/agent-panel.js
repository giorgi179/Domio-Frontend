import { Component, ElementRef, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { LISTING_CONDITIONS, LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES } from '../../models/listing-options';
import { AdminService } from '../../services/admin';
import { ListingVipService } from '../../services/listing-vip';
import { LocalizationService } from '../../services/localization';
import { CustomSelectComponent } from '../shared/custom-select';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _c0 = () => [1, 5, 10, 25, 50];
const _forTrack0 = ($index, $item) => $item.name;
const _forTrack1 = ($index, $item) => $item.id;
function AgentPanelComponent_Conditional_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.success());
} }
function AgentPanelComponent_Conditional_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 18);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function AgentPanelComponent_Conditional_41_Conditional_18_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "small");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const file_r4 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(file_r4.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", (file_r4.size / 1048576).toFixed(1), " MB");
} }
function AgentPanelComponent_Conditional_41_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 29);
    i0.ɵɵrepeaterCreate(1, AgentPanelComponent_Conditional_41_Conditional_18_For_2_Template, 5, 2, "article", null, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 30)(4, "button", 31);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_41_Conditional_18_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.uploadCreatedListingImages()); });
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 32);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_41_Conditional_18_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.clearListingImages()); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.imageFiles());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.imageUploading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.imageUploading() ? ctx_r0.i18n.t("agent.imageUploading") : ctx_r0.i18n.t("agent.imageUpload"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.remove"));
} }
function AgentPanelComponent_Conditional_41_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 19)(1, "div", 23)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2", 24);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 3);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_41_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.newlyCreatedListingId.set("")); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "label", 25)(10, "input", 26);
    i0.ɵɵlistener("change", function AgentPanelComponent_Conditional_41_Template_input_change_10_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectListingImages($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "span", 27);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(12, "svg", 5);
    i0.ɵɵelement(13, "path", 28);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(14, "strong");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "small");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(18, AgentPanelComponent_Conditional_41_Conditional_18_Template, 8, 3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageStep"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageStepTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.close"));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageDropTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageDropText"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.imageFiles().length ? 18 : -1);
} }
function AgentPanelComponent_Conditional_42_For_16_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 40);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.mainImage"));
} }
function AgentPanelComponent_Conditional_42_For_16_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 38);
    i0.ɵɵelement(1, "img", 39);
    i0.ɵɵconditionalCreate(2, AgentPanelComponent_Conditional_42_For_16_Conditional_2_Template, 2, 1, "span", 40);
    i0.ɵɵelementStart(3, "div", 30)(4, "button", 41);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_42_For_16_Template_button_click_4_listener() { const image_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.setManagedMainImage(image_r7)); });
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 42);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_42_For_16_Template_button_click_6_listener() { const image_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteManagedImage(image_r7)); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const image_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("is-main", image_r7.isMain);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", image_r7.url)("alt", ctx_r0.managedListingTitle());
    i0.ɵɵadvance();
    i0.ɵɵconditional(image_r7.isMain ? 2 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", image_r7.isMain);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.setMain"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.remove"));
} }
function AgentPanelComponent_Conditional_42_ForEmpty_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37)(1, "span", 43);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(2, "svg", 5);
    i0.ɵɵelement(3, "path", 28);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.noImages"));
} }
function AgentPanelComponent_Conditional_42_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 25)(1, "input", 26);
    i0.ɵɵlistener("change", function AgentPanelComponent_Conditional_42_Conditional_18_Template_input_change_1_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectManagedListingImages($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "span", 27);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(3, "svg", 5);
    i0.ɵɵelement(4, "path", 28);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageDropTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageDropText"));
} }
function AgentPanelComponent_Conditional_42_Conditional_19_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 39);
} if (rf & 2) {
    const preview_r10 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("src", preview_r10)("alt", ctx_r0.i18n.t("agent.imagePreview"));
} }
function AgentPanelComponent_Conditional_42_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 44);
    i0.ɵɵrepeaterCreate(1, AgentPanelComponent_Conditional_42_Conditional_19_For_2_Template, 1, 2, "img", 39, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 45)(4, "button", 31);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_42_Conditional_19_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.uploadManagedListingImages()); });
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 32);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_42_Conditional_19_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.clearListingImages()); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.imagePreviews());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.imageUploading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.imageUploading() ? ctx_r0.i18n.t("agent.imageUploading") : ctx_r0.i18n.t("agent.imageUpload"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.remove"));
} }
function AgentPanelComponent_Conditional_42_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 20)(1, "div", 23)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2", 33);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 3);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_42_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeListingImages()); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 34)(10, "span");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "p");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 35);
    i0.ɵɵrepeaterCreate(15, AgentPanelComponent_Conditional_42_For_16_Template, 8, 8, "article", 36, _forTrack1, false, AgentPanelComponent_Conditional_42_ForEmpty_17_Template, 6, 1, "div", 37);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(18, AgentPanelComponent_Conditional_42_Conditional_18_Template, 9, 2, "label", 25);
    i0.ɵɵconditionalCreate(19, AgentPanelComponent_Conditional_42_Conditional_19_Template, 8, 3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageStep"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.managedListingTitle());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.close"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.managedImages().length, " / 6");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageManagerText"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.managedImages());
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r0.managedImages().length < 6 ? 18 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.imagePreviews().length ? 19 : -1);
} }
function AgentPanelComponent_Conditional_43_For_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r12 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r12);
} }
function AgentPanelComponent_Conditional_43_For_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r13 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r13);
} }
function AgentPanelComponent_Conditional_43_For_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r14 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r14);
} }
function AgentPanelComponent_Conditional_43_For_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r15 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r15);
} }
function AgentPanelComponent_Conditional_43_For_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r16 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r16);
} }
function AgentPanelComponent_Conditional_43_For_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r17 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r17);
} }
function AgentPanelComponent_Conditional_43_For_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r18 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r18);
} }
function AgentPanelComponent_Conditional_43_For_57_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r19 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r19);
} }
function AgentPanelComponent_Conditional_43_For_63_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r20 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r20);
} }
function AgentPanelComponent_Conditional_43_Conditional_64_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r22 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r22);
} }
function AgentPanelComponent_Conditional_43_Conditional_64_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "input", 75);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Conditional_64_Template_input_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r21); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.updateOptionalNumber("pledgeAmount", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(4, AgentPanelComponent_Conditional_43_Conditional_64_For_5_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.pledge"), " *");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().pledgeAmount);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("PledgeAmount").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("PledgeAmount"));
} }
function AgentPanelComponent_Conditional_43_For_72_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r23 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r23);
} }
function AgentPanelComponent_Conditional_43_For_78_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r24 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r24);
} }
function AgentPanelComponent_Conditional_43_For_86_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r25 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r25);
} }
function AgentPanelComponent_Conditional_43_For_96_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 63);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const condition_r26 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("value", condition_r26);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.conditionName(condition_r26));
} }
function AgentPanelComponent_Conditional_43_For_98_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r27 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r27);
} }
function AgentPanelComponent_Conditional_43_For_106_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r28 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r28);
} }
function AgentPanelComponent_Conditional_43_For_114_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r29 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r29);
} }
function AgentPanelComponent_Conditional_43_For_122_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r30 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r30);
} }
function AgentPanelComponent_Conditional_43_For_130_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r31 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r31);
} }
function AgentPanelComponent_Conditional_43_For_138_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r32 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r32);
} }
function AgentPanelComponent_Conditional_43_For_146_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r33 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r33);
} }
function AgentPanelComponent_Conditional_43_For_154_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 63);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const category_r34 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("value", category_r34.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.propertyTypeName(category_r34.categoryName));
} }
function AgentPanelComponent_Conditional_43_For_156_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r35 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(message_r35);
} }
function AgentPanelComponent_Conditional_43_Conditional_157_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 71);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.noCategories"));
} }
function AgentPanelComponent_Conditional_43_Conditional_177_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 39);
} if (rf & 2) {
    const preview_r36 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("src", preview_r36)("alt", ctx_r0.i18n.t("agent.imagePreview"));
} }
function AgentPanelComponent_Conditional_43_Conditional_177_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 44);
    i0.ɵɵrepeaterCreate(1, AgentPanelComponent_Conditional_43_Conditional_177_For_2_Template, 1, 2, "img", 39, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.imagePreviews());
} }
function AgentPanelComponent_Conditional_43_Conditional_178_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "small");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const file_r37 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(file_r37.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", (file_r37.size / 1048576).toFixed(1), " MB");
} }
function AgentPanelComponent_Conditional_43_Conditional_178_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 29);
    i0.ɵɵrepeaterCreate(1, AgentPanelComponent_Conditional_43_Conditional_178_For_2_Template, 5, 2, "article", null, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.imageFiles());
} }
function AgentPanelComponent_Conditional_43_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 21)(1, "div", 23)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2", 46);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 3);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_43_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.toggleAdd()); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 47)(10, "label", 48)(11, "span");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "input", 49);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_13_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("title", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(14, AgentPanelComponent_Conditional_43_For_15_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "label", 48)(17, "span");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "textarea", 51);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_textarea_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("description", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(20, AgentPanelComponent_Conditional_43_For_21_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "label")(23, "span");
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "app-custom-select", 52);
    i0.ɵɵlistener("valueChange", function AgentPanelComponent_Conditional_43_Template_app_custom_select_valueChange_25_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("dealType", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(26, AgentPanelComponent_Conditional_43_For_27_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "label")(29, "span");
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "app-custom-select", 53);
    i0.ɵɵlistener("valueChange", function AgentPanelComponent_Conditional_43_Template_app_custom_select_valueChange_31_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("propertyType", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(32, AgentPanelComponent_Conditional_43_For_33_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "label")(35, "span");
    i0.ɵɵtext(36);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "input", 54);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_37_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("city", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(38, AgentPanelComponent_Conditional_43_For_39_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "label")(41, "span");
    i0.ɵɵtext(42);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "input", 55);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_43_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("district", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(44, AgentPanelComponent_Conditional_43_For_45_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "label", 48)(47, "span");
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "input", 56);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_49_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("address", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(50, AgentPanelComponent_Conditional_43_For_51_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "label")(53, "span");
    i0.ɵɵtext(54);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "input", 57);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_55_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("price", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(56, AgentPanelComponent_Conditional_43_For_57_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(58, "label")(59, "span");
    i0.ɵɵtext(60);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "app-custom-select", 52);
    i0.ɵɵlistener("valueChange", function AgentPanelComponent_Conditional_43_Template_app_custom_select_valueChange_61_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("currency", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(62, AgentPanelComponent_Conditional_43_For_63_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(64, AgentPanelComponent_Conditional_43_Conditional_64_Template, 6, 3, "label");
    i0.ɵɵelementStart(65, "label")(66, "span");
    i0.ɵɵtext(67);
    i0.ɵɵelementStart(68, "small");
    i0.ɵɵtext(69);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(70, "input", 58);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_70_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateOptionalNumber("deposit", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(71, AgentPanelComponent_Conditional_43_For_72_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "label")(74, "span");
    i0.ɵɵtext(75);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(76, "input", 59);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_76_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("areaM2", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(77, AgentPanelComponent_Conditional_43_For_78_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(79, "label")(80, "span");
    i0.ɵɵtext(81);
    i0.ɵɵelementStart(82, "small");
    i0.ɵɵtext(83);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(84, "input", 60);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_84_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateOptionalNumber("landAreaM2", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(85, AgentPanelComponent_Conditional_43_For_86_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(87, "label")(88, "span");
    i0.ɵɵtext(89);
    i0.ɵɵelementStart(90, "small");
    i0.ɵɵtext(91);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(92, "select", 61);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_select_ngModelChange_92_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("condition", $event)); });
    i0.ɵɵelementStart(93, "option", 62);
    i0.ɵɵtext(94);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(95, AgentPanelComponent_Conditional_43_For_96_Template, 2, 2, "option", 63, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(97, AgentPanelComponent_Conditional_43_For_98_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(99, "label")(100, "span");
    i0.ɵɵtext(101);
    i0.ɵɵelementStart(102, "small");
    i0.ɵɵtext(103);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(104, "input", 64);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_104_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("rooms", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(105, AgentPanelComponent_Conditional_43_For_106_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(107, "label")(108, "span");
    i0.ɵɵtext(109);
    i0.ɵɵelementStart(110, "small");
    i0.ɵɵtext(111);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(112, "input", 65);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_112_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("bedrooms", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(113, AgentPanelComponent_Conditional_43_For_114_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(115, "label")(116, "span");
    i0.ɵɵtext(117);
    i0.ɵɵelementStart(118, "small");
    i0.ɵɵtext(119);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(120, "input", 66);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_120_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateOptionalNumber("bathrooms", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(121, AgentPanelComponent_Conditional_43_For_122_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(123, "label")(124, "span");
    i0.ɵɵtext(125);
    i0.ɵɵelementStart(126, "small");
    i0.ɵɵtext(127);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(128, "input", 67);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_128_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("floor", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(129, AgentPanelComponent_Conditional_43_For_130_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(131, "label")(132, "span");
    i0.ɵɵtext(133);
    i0.ɵɵelementStart(134, "small");
    i0.ɵɵtext(135);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(136, "input", 68);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_136_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("totalFloors", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(137, AgentPanelComponent_Conditional_43_For_138_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(139, "label")(140, "span");
    i0.ɵɵtext(141);
    i0.ɵɵelementStart(142, "small");
    i0.ɵɵtext(143);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(144, "input", 69);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_input_ngModelChange_144_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateOptionalNumber("yearBuilt", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(145, AgentPanelComponent_Conditional_43_For_146_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(147, "label")(148, "span");
    i0.ɵɵtext(149);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(150, "select", 70);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function AgentPanelComponent_Conditional_43_Template_select_ngModelChange_150_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateForm("categoryId", $event)); });
    i0.ɵɵelementStart(151, "option", 62);
    i0.ɵɵtext(152);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(153, AgentPanelComponent_Conditional_43_For_154_Template, 2, 2, "option", 63, _forTrack1);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(155, AgentPanelComponent_Conditional_43_For_156_Template, 2, 1, "small", 50, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵconditionalCreate(157, AgentPanelComponent_Conditional_43_Conditional_157_Template, 2, 1, "small", 71);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(158, "p", 71);
    i0.ɵɵtext(159);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(160, "div", 72)(161, "div", 73)(162, "span");
    i0.ɵɵtext(163, "2");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(164, "div")(165, "strong");
    i0.ɵɵtext(166);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(167, "small");
    i0.ɵɵtext(168);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(169, "label", 25)(170, "input", 26);
    i0.ɵɵlistener("change", function AgentPanelComponent_Conditional_43_Template_input_change_170_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectListingImages($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(171, "span", 27);
    i0.ɵɵtext(172, "\uFF0B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(173, "strong");
    i0.ɵɵtext(174);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(175, "small");
    i0.ɵɵtext(176);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(177, AgentPanelComponent_Conditional_43_Conditional_177_Template, 3, 0, "div", 44);
    i0.ɵɵconditionalCreate(178, AgentPanelComponent_Conditional_43_Conditional_178_Template, 3, 0, "div", 29);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(179, "div", 74)(180, "button", 32);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_43_Template_button_click_180_listener() { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.toggleAdd()); });
    i0.ɵɵtext(181);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(182, "button", 31);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_43_Template_button_click_182_listener() { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.createListing()); });
    i0.ɵɵtext(183);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.newListing"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.propertyInfo"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.close"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.titleField"), " *");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().title)("placeholder", ctx_r0.i18n.t("agent.titleField"));
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Title").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Title"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.description"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().description);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Description").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Description"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.deal"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("options", ctx_r0.dealOptions())("value", ctx_r0.form().dealType)("ariaLabel", ctx_r0.i18n.t("agent.deal"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("DealType"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.propertyType"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("invalid", ctx_r0.fieldMessages("PropertyType").length ? "true" : null)("options", ctx_r0.propertyOptions())("value", ctx_r0.form().propertyType)("ariaLabel", ctx_r0.i18n.t("agent.propertyType"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("PropertyType"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.city"), " *");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().city);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("City").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("City"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.district"), " *");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().district);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("District").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("District"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.address"), " *");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().address);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Address").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Address"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.price"), " *");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().price);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Price").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Price"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.currency"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("options", ctx_r0.currencyOptions)("value", ctx_r0.form().currency)("ariaLabel", ctx_r0.i18n.t("agent.currency"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Currency"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.form().dealType === "Pledge" ? 64 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("admin.deposit"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().deposit);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Deposit").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Deposit"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.area"), " *");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().areaM2);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("AreaM2").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("AreaM2"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.landArea"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().landAreaM2);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("LandAreaM2").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("LandAreaM2"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.condition"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().condition);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Condition").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.notSpecified"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.conditions);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Condition"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.rooms"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().rooms);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Rooms").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Rooms"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.bedrooms"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().bedrooms);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Bedrooms").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Bedrooms"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.bathrooms"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().bathrooms);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Bathrooms").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Bathrooms"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.floor"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().floor);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("Floor").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("Floor"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.totalFloors"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().totalFloors);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("TotalFloors").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("TotalFloors"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.yearBuilt"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.optional"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("max", ctx_r0.currentYearPlusFive)("ngModel", ctx_r0.form().yearBuilt);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("YearBuilt").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.fieldMessages("YearBuilt"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.category"), " *");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r0.form().categoryId);
    i0.ɵɵattribute("aria-invalid", ctx_r0.fieldMessages("CategoryId").length ? "true" : null);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.selectCategory"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.categories());
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.fieldMessages("CategoryId"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!ctx_r0.categories().length ? 157 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.draftNote"));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageStepTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageDropText"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageDropTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.imageDropText"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.imagePreviews().length ? 177 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.imageFiles().length ? 178 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.close"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.saving() || !ctx_r0.categories().length);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.saving() ? ctx_r0.i18n.t("agent.publishing") : ctx_r0.i18n.t("agent.createWithPhotos"), " ");
} }
function AgentPanelComponent_Conditional_44_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.loading"));
} }
function AgentPanelComponent_Conditional_44_Conditional_23_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "div", 81);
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
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "span", 82);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const product_r40 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(product_r40.title?.charAt(0) || "D");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(product_r40.title || ctx_r0.i18n.t("catalog.untitled"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", product_r40.city, " \u00B7 ", product_r40.district);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.propertyTypeName(product_r40.propertyType));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", product_r40.price, " ", product_r40.currency);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.listingStatusName(product_r40.status));
} }
function AgentPanelComponent_Conditional_44_Conditional_23_ForEmpty_3_Template(rf, ctx) { if (rf & 1) {
    const _r39 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 80)(1, "span", 83);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(2, "svg", 5);
    i0.ɵɵelement(3, "path", 6)(4, "path", 7);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 84);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_44_Conditional_23_ForEmpty_3_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r39); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.toggleAdd()); });
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.emptyTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.empty"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("+ ", ctx_r0.i18n.t("agent.addProperty"));
} }
function AgentPanelComponent_Conditional_44_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 79);
    i0.ɵɵrepeaterCreate(1, AgentPanelComponent_Conditional_44_Conditional_23_For_2_Template, 14, 8, "article", null, _forTrack1, false, AgentPanelComponent_Conditional_44_Conditional_23_ForEmpty_3_Template, 11, 3, "div", 80);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.products().slice(0, 6));
} }
function AgentPanelComponent_Conditional_44_Template(rf, ctx) { if (rf & 1) {
    const _r38 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 76)(1, "article")(2, "span", 77);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(3, "svg", 5);
    i0.ɵɵelement(4, "path", 6)(5, "path", 7);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(6, "div")(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "em");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(13, "section", 22)(14, "div", 23)(15, "div")(16, "span");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "h2");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "button", 3);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_44_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r38); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectSection("listings")); });
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(22, AgentPanelComponent_Conditional_44_Conditional_22_Template, 2, 1, "p", 78)(23, AgentPanelComponent_Conditional_44_Conditional_23_Template, 4, 1, "div", 79);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.yourListings"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.totalCount());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.ownerScopedNote"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.ownerPortfolio"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.recentListings"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("admin.viewAll"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.loading() ? 22 : 23);
} }
function AgentPanelComponent_Conditional_45_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.loading"));
} }
function AgentPanelComponent_Conditional_45_Conditional_12_For_2_For_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 63);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const status_r45 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("value", status_r45);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.listingStatusName(status_r45));
} }
function AgentPanelComponent_Conditional_45_Conditional_12_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r43 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article")(1, "div", 81);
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
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "label", 89);
    i0.ɵɵtext(13);
    i0.ɵɵelementStart(14, "select", 90);
    i0.ɵɵlistener("change", function AgentPanelComponent_Conditional_45_Conditional_12_For_2_Template_select_change_14_listener($event) { const product_r44 = i0.ɵɵrestoreView(_r43).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.updateStatus(product_r44, $event.target.value, $event.target)); });
    i0.ɵɵrepeaterCreate(15, AgentPanelComponent_Conditional_45_Conditional_12_For_2_For_16_Template, 2, 2, "option", 63, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "button", 91);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_45_Conditional_12_For_2_Template_button_click_17_listener() { const product_r44 = i0.ɵɵrestoreView(_r43).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.openListingImages(product_r44)); });
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "button", 92);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_45_Conditional_12_For_2_Template_button_click_19_listener() { const product_r44 = i0.ɵɵrestoreView(_r43).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.manageVipFor(product_r44)); });
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "button", 93);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_45_Conditional_12_For_2_Template_button_click_21_listener() { const product_r44 = i0.ɵɵrestoreView(_r43).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.archive(product_r44)); });
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const product_r44 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(product_r44.title?.charAt(0) || "D");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(product_r44.title || ctx_r0.i18n.t("catalog.untitled"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", product_r44.city, " \u00B7 ", product_r44.district);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.propertyTypeName(product_r44.propertyType));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", product_r44.price, " ", product_r44.currency);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("common.status"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", product_r44.status || "Draft")("disabled", ctx_r0.savingProductId() === product_r44.id);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.statuses);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.managePhotos"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.manage"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.savingProductId() === product_r44.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(product_r44.status === "Archived" ? ctx_r0.i18n.t("agent.reactivate") : ctx_r0.i18n.t("agent.deactivate"));
} }
function AgentPanelComponent_Conditional_45_Conditional_12_ForEmpty_3_Template(rf, ctx) { if (rf & 1) {
    const _r42 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 80)(1, "span", 83);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(2, "svg", 5);
    i0.ɵɵelement(3, "path", 6)(4, "path", 7);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 84);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_45_Conditional_12_ForEmpty_3_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r42); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.toggleAdd()); });
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.emptyTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.empty"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("+ ", ctx_r0.i18n.t("agent.addProperty"));
} }
function AgentPanelComponent_Conditional_45_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 87);
    i0.ɵɵrepeaterCreate(1, AgentPanelComponent_Conditional_45_Conditional_12_For_2_Template, 23, 14, "article", null, _forTrack1, false, AgentPanelComponent_Conditional_45_Conditional_12_ForEmpty_3_Template, 11, 3, "div", 80);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.products());
} }
function AgentPanelComponent_Conditional_45_Template(rf, ctx) { if (rf & 1) {
    const _r41 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 22)(1, "div", 23)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "div", 85)(8, "label");
    i0.ɵɵtext(9);
    i0.ɵɵelementStart(10, "input", 86);
    i0.ɵɵlistener("input", function AgentPanelComponent_Conditional_45_Template_input_input_10_listener($event) { i0.ɵɵrestoreView(_r41); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.onSearch($event.target.value)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(11, AgentPanelComponent_Conditional_45_Conditional_11_Template, 2, 1, "p", 78)(12, AgentPanelComponent_Conditional_45_Conditional_12_Template, 4, 1, "div", 87);
    i0.ɵɵelementStart(13, "div", 88)(14, "span");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "div")(17, "button", 41);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_45_Template_button_click_17_listener() { i0.ɵɵrestoreView(_r41); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.changePage(-1)); });
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "button", 41);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_45_Template_button_click_19_listener() { i0.ɵɵrestoreView(_r41); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.changePage(1)); });
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.ownerScoped"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.yourListings"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.search"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.search())("placeholder", ctx_r0.i18n.t("agent.searchHint"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.loading() ? 11 : 12);
    i0.ɵɵadvance(4);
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
function AgentPanelComponent_Conditional_46_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.walletLoading"));
} }
function AgentPanelComponent_Conditional_46_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "number");
    i0.ɵɵelementStart(3, "small");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const wallet_r47 = ctx;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(2, 2, wallet_r47.balance, "1.2-2"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(wallet_r47.currency);
} }
function AgentPanelComponent_Conditional_46_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.walletUnavailable"));
} }
function AgentPanelComponent_Conditional_46_For_29_Template(rf, ctx) { if (rf & 1) {
    const _r48 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 3);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_46_For_29_Template_button_click_0_listener() { const preset_r49 = i0.ɵɵrestoreView(_r48).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.setTopUpAmount(preset_r49.toString())); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const preset_r49 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("is-active", ctx_r0.topUpAmount() === preset_r49);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", preset_r49, " GEL");
} }
function AgentPanelComponent_Conditional_46_Conditional_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 109)(1, "span", 43);
    i0.ɵɵtext(2, "!");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.topUpError(), " ");
} }
function AgentPanelComponent_Conditional_46_Conditional_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 78);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.packagesLoading"));
} }
function AgentPanelComponent_Conditional_46_Conditional_53_For_2_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 120);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.basicGate"));
} }
function AgentPanelComponent_Conditional_46_Conditional_53_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r50 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 117)(1, "div", 119)(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "dl")(9, "div")(10, "dt");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "dd");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div")(15, "dt");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "dd");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(19, AgentPanelComponent_Conditional_46_Conditional_53_For_2_Conditional_19_Template, 2, 1, "small", 120);
    i0.ɵɵelementStart(20, "button", 31);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_46_Conditional_53_For_2_Template_button_click_20_listener() { const packageItem_r51 = i0.ɵɵrestoreView(_r50).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.buyPackage(packageItem_r51)); });
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const packageItem_r51 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵattribute("data-level", packageItem_r51.level);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(packageItem_r51.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", packageItem_r51.price, " ", packageItem_r51.currency);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(packageItem_r51.benefitDescription);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.duration"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", packageItem_r51.durationDays, " ", ctx_r0.i18n.t("agent.vip.days"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.placement"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(packageItem_r51.placement);
    i0.ɵɵadvance();
    i0.ɵɵconditional(packageItem_r51.level === 0 ? 19 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", true);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.buy"));
} }
function AgentPanelComponent_Conditional_46_Conditional_53_ForEmpty_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 118);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.noPackages"));
} }
function AgentPanelComponent_Conditional_46_Conditional_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 116);
    i0.ɵɵrepeaterCreate(1, AgentPanelComponent_Conditional_46_Conditional_53_For_2_Template, 22, 13, "article", 117, _forTrack1, false, AgentPanelComponent_Conditional_46_Conditional_53_ForEmpty_3_Template, 2, 1, "p", 118);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.vipPackages());
} }
function AgentPanelComponent_Conditional_46_Conditional_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.actionNotice());
} }
function AgentPanelComponent_Conditional_46_Template(rf, ctx) { if (rf & 1) {
    const _r46 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 94)(1, "div", 23)(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2", 95);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "div", 96)(8, "div", 97)(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(11, AgentPanelComponent_Conditional_46_Conditional_11_Template, 2, 1, "strong")(12, AgentPanelComponent_Conditional_46_Conditional_12_Template, 5, 5, "strong")(13, AgentPanelComponent_Conditional_46_Conditional_13_Template, 2, 1, "strong");
    i0.ɵɵelementStart(14, "small");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "div", 98)(17, "div", 99)(18, "label", 100);
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "div", 101)(21, "span", 43);
    i0.ɵɵtext(22, "\u20BE");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "input", 102);
    i0.ɵɵlistener("input", function AgentPanelComponent_Conditional_46_Template_input_input_23_listener($event) { i0.ɵɵrestoreView(_r46); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.setTopUpAmount($event.target.value)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(24, "label", 103);
    i0.ɵɵtext(25);
    i0.ɵɵelementStart(26, "app-custom-select", 52);
    i0.ɵɵlistener("valueChange", function AgentPanelComponent_Conditional_46_Template_app_custom_select_valueChange_26_listener($event) { i0.ɵɵrestoreView(_r46); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.topUpProvider.set($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(27, "div", 104);
    i0.ɵɵrepeaterCreate(28, AgentPanelComponent_Conditional_46_For_29_Template, 2, 3, "button", 105, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "button", 106);
    i0.ɵɵlistener("click", function AgentPanelComponent_Conditional_46_Template_button_click_30_listener() { i0.ɵɵrestoreView(_r46); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.createTopUp()); });
    i0.ɵɵelementStart(31, "span");
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd();
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(33, "svg", 107);
    i0.ɵɵelement(34, "path", 108);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(35, AgentPanelComponent_Conditional_46_Conditional_35_Template, 4, 1, "p", 109);
    i0.ɵɵelementEnd()()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(36, "section", 110)(37, "div", 23)(38, "div")(39, "span");
    i0.ɵɵtext(40);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "h2", 111);
    i0.ɵɵtext(42);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(43, "p", 112);
    i0.ɵɵtext(44);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "div", 113)(46, "label", 114);
    i0.ɵɵtext(47);
    i0.ɵɵelementStart(48, "app-custom-select", 52);
    i0.ɵɵlistener("valueChange", function AgentPanelComponent_Conditional_46_Template_app_custom_select_valueChange_48_listener($event) { i0.ɵɵrestoreView(_r46); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectedListingId.set($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(49, "label", 115);
    i0.ɵɵtext(50);
    i0.ɵɵelementStart(51, "app-custom-select", 52);
    i0.ɵɵlistener("valueChange", function AgentPanelComponent_Conditional_46_Template_app_custom_select_valueChange_51_listener($event) { i0.ɵɵrestoreView(_r46); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.orderProvider.set($event)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(52, AgentPanelComponent_Conditional_46_Conditional_52_Template, 2, 1, "p", 78)(53, AgentPanelComponent_Conditional_46_Conditional_53_Template, 4, 1, "div", 116);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(54, AgentPanelComponent_Conditional_46_Conditional_54_Template, 2, 1, "p", 17);
} if (rf & 2) {
    let tmp_4_0;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.walletEyebrow"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.walletTitle"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.walletTitle"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.walletLoading() ? 11 : (tmp_4_0 = ctx_r0.walletBalance()) ? 12 : 13, tmp_4_0);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.walletNote"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.topUpAmount"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("value", ctx_r0.topUpAmountText());
    i0.ɵɵattribute("placeholder", ctx_r0.i18n.t("agent.vip.topUpPlaceholder"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.vip.provider"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("options", ctx_r0.topUpProviderOptions)("value", ctx_r0.topUpProvider())("ariaLabel", ctx_r0.i18n.t("agent.vip.provider"));
    i0.ɵɵadvance();
    i0.ɵɵariaProperty("aria-label", i0.ɵɵinterpolate(ctx_r0.i18n.t("agent.vip.topUpPresets")));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(i0.ɵɵpureFunction0(30, _c0));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.topUpSaving() || ctx_r0.topUpAmount() === null || (ctx_r0.topUpAmount() ?? 0) < 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.topUpSaving() ? ctx_r0.i18n.t("agent.vip.submitting") : ctx_r0.i18n.t("agent.vip.topUp"));
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r0.topUpError() ? 35 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.packagesEyebrow"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.packagesTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.i18n.t("agent.vip.externalNote"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.vip.forListing"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("options", ctx_r0.vipListingOptions())("value", ctx_r0.selectedListingId())("ariaLabel", ctx_r0.i18n.t("agent.vip.forListing"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.i18n.t("agent.vip.orderProvider"), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("options", ctx_r0.listingProviderOptions())("value", ctx_r0.orderProvider())("ariaLabel", ctx_r0.i18n.t("agent.vip.orderProvider"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.packagesLoading() ? 52 : 53);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.actionNotice() ? 54 : -1);
} }
const PAGE_SIZE = 20;
const DEFAULT_FORM = {
    title: '',
    description: '',
    dealType: 'Sale',
    propertyType: 'Apartment',
    condition: null,
    status: 'Draft',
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
    categoryId: null
};
export class AgentPanelComponent {
    admin = inject(AdminService);
    vip = inject(ListingVipService);
    host = inject((ElementRef));
    i18n = inject(LocalizationService);
    products = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "products" }] : /* istanbul ignore next */ []));
    categories = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "categories" }] : /* istanbul ignore next */ []));
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    savingProductId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "savingProductId" }] : /* istanbul ignore next */ []));
    adding = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "adding" }] : /* istanbul ignore next */ []));
    section = signal('workspace', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "section" }] : /* istanbul ignore next */ []));
    success = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "success" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    actionNotice = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "actionNotice" }] : /* istanbul ignore next */ []));
    fieldErrors = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fieldErrors" }] : /* istanbul ignore next */ []));
    search = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "search" }] : /* istanbul ignore next */ []));
    page = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageSize = PAGE_SIZE;
    propertyTypes = LISTING_PROPERTY_TYPES;
    dealTypes = LISTING_DEAL_TYPES;
    conditions = LISTING_CONDITIONS;
    currentYearPlusFive = new Date().getUTCFullYear() + 5;
    totalCount = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totalCount" }] : /* istanbul ignore next */ []));
    form = signal({ ...DEFAULT_FORM }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "form" }] : /* istanbul ignore next */ []));
    vipPackages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "vipPackages" }] : /* istanbul ignore next */ []));
    packagesLoading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "packagesLoading" }] : /* istanbul ignore next */ []));
    walletBalance = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "walletBalance" }] : /* istanbul ignore next */ []));
    walletLoading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "walletLoading" }] : /* istanbul ignore next */ []));
    selectedListingId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedListingId" }] : /* istanbul ignore next */ []));
    orderProvider = signal('Wallet', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "orderProvider" }] : /* istanbul ignore next */ []));
    topUpProvider = signal('TBC', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topUpProvider" }] : /* istanbul ignore next */ []));
    topUpAmount = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topUpAmount" }] : /* istanbul ignore next */ []));
    topUpAmountText = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topUpAmountText" }] : /* istanbul ignore next */ []));
    busyPackageId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busyPackageId" }] : /* istanbul ignore next */ []));
    topUpSaving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topUpSaving" }] : /* istanbul ignore next */ []));
    topUpError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topUpError" }] : /* istanbul ignore next */ []));
    imageFiles = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imageFiles" }] : /* istanbul ignore next */ []));
    imageUploading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imageUploading" }] : /* istanbul ignore next */ []));
    newlyCreatedListingId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "newlyCreatedListingId" }] : /* istanbul ignore next */ []));
    managedListingId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "managedListingId" }] : /* istanbul ignore next */ []));
    managedListingTitle = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "managedListingTitle" }] : /* istanbul ignore next */ []));
    managedImages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "managedImages" }] : /* istanbul ignore next */ []));
    imagePreviews = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imagePreviews" }] : /* istanbul ignore next */ []));
    orderKeys = new Map();
    topUpKeys = new Map();
    statuses = ['Draft', 'Pending', 'Active', 'Reserved', 'Sold', 'Rented', 'Archived'];
    listingOrderProviders = ['Wallet', 'TBC', 'BOG', 'Other'];
    walletProviders = ['TBC', 'BOG'];
    dealOptions = () => this.dealTypes.map(type => ({
        value: type,
        label: this.i18n.dealTypeName(type)
    }));
    propertyOptions = () => this.propertyTypes.map(type => ({
        value: type,
        label: this.i18n.propertyTypeName(type)
    }));
    conditionOptions = () => [
        { value: '', label: this.i18n.t('common.notSpecified') },
        ...this.conditions.map(type => ({ value: type, label: this.i18n.conditionName(type) }))
    ];
    currencyOptions = [
        { value: 'GEL', label: 'GEL' },
        { value: 'USD', label: 'USD' },
        { value: 'EUR', label: 'EUR' }
    ];
    categoryOptions = () => [
        { value: '', label: this.i18n.t('agent.selectCategory') },
        ...this.categories().map(category => ({
            value: category.id,
            label: this.i18n.propertyTypeName(category.categoryName)
        }))
    ];
    statusOptions = () => this.statuses.map(status => ({
        value: status,
        label: this.i18n.listingStatusName(status)
    }));
    topUpProviderOptions = this.walletProviders.map(provider => ({
        value: provider,
        label: provider === 'TBC'
            ? 'საქართველოს ბანკი · TBC'
            : 'საქართველოს ბანკი · BOG'
    }));
    listingProviderOptions = () => this.listingOrderProviders.map(provider => ({
        value: provider,
        label: provider === 'Wallet'
            ? this.i18n.t('agent.vip.walletProvider')
            : provider
    }));
    vipListingOptions = () => [
        { value: '', label: this.i18n.t('agent.vip.selectListing') },
        ...this.products().map(product => ({
            value: product.id,
            label: `${product.title || this.i18n.t('catalog.untitled')} · ${product.city}`
        }))
    ];
    ngOnInit() {
        this.loadListings();
        this.admin.categories().subscribe({
            next: values => this.categories.set(values),
            error: () => this.error.set(this.i18n.t('agent.errors.categories'))
        });
        this.loadVipData();
    }
    selectSection(section) {
        this.section.set(section);
        if (section === 'listings')
            this.loadListings();
        if (section === 'vip')
            this.loadVipData();
    }
    manageVipFor(product) {
        this.selectedListingId.set(product.id);
        this.selectSection('vip');
    }
    toggleAdd() {
        this.adding.update(value => !value);
        this.error.set('');
        this.fieldErrors.set({});
        if (!this.adding()) {
            this.imageFiles.set([]);
        }
    }
    selectListingImages(event) {
        const input = event.target;
        const files = Array.from(input.files ?? []);
        const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
        if (files.some(file => !allowed.has(file.type) || file.size > 8 * 1024 * 1024)) {
            this.error.set(this.i18n.t('admin.errors.imageType'));
            input.value = '';
            return;
        }
        if (files.length < 1 || files.length > 6) {
            this.error.set(this.i18n.t('agent.errors.imageCount'));
            input.value = '';
            return;
        }
        this.error.set('');
        this.imageFiles.set(files);
        const previews = [];
        for (const file of files) {
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result === 'string') {
                    previews.push(reader.result);
                    if (previews.length === files.length)
                        this.imagePreviews.set(previews);
                }
            };
            reader.readAsDataURL(file);
        }
    }
    clearListingImages() {
        this.imageFiles.set([]);
        this.imagePreviews.set([]);
    }
    openListingImages(product) {
        this.managedListingId.set(product.id);
        this.managedListingTitle.set(product.title || this.i18n.t('catalog.untitled'));
        this.imageFiles.set([]);
        this.imagePreviews.set([]);
        this.error.set('');
        this.admin.product(product.id).subscribe({
            next: details => this.managedImages.set(details.images ?? []),
            error: () => this.error.set(this.i18n.t('admin.errors.loadListingDetail'))
        });
    }
    closeListingImages() {
        this.managedListingId.set('');
        this.managedListingTitle.set('');
        this.managedImages.set([]);
        this.imageFiles.set([]);
        this.imagePreviews.set([]);
    }
    selectManagedListingImages(event) {
        const input = event.target;
        const files = Array.from(input.files ?? []);
        const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
        if (files.some(file => !allowed.has(file.type) || file.size > 8 * 1024 * 1024)) {
            this.error.set(this.i18n.t('admin.errors.imageType'));
            input.value = '';
            return;
        }
        if (files.length + this.managedImages().length > 6) {
            this.error.set(this.i18n.t('admin.errors.imageLimit'));
            input.value = '';
            return;
        }
        if (!files.length)
            return;
        this.error.set('');
        this.imageFiles.set(files);
        const previews = [];
        for (const file of files) {
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result === 'string') {
                    previews.push(reader.result);
                    if (previews.length === files.length)
                        this.imagePreviews.set(previews);
                }
            };
            reader.readAsDataURL(file);
        }
    }
    uploadManagedListingImages() {
        const id = this.managedListingId();
        const files = this.imageFiles();
        if (!id || !files.length || this.imageUploading())
            return;
        this.imageUploading.set(true);
        this.error.set('');
        this.admin.uploadProductImages(id, files)
            .pipe(finalize(() => this.imageUploading.set(false)))
            .subscribe({
            next: images => {
                this.managedImages.update(current => [...current, ...images]);
                this.imageFiles.set([]);
                this.imagePreviews.set([]);
                this.success.set(this.i18n.t('agent.success.imagesUploaded'));
            },
            error: () => this.error.set(this.i18n.t('admin.errors.imageUpload'))
        });
    }
    setManagedMainImage(image) {
        const id = this.managedListingId();
        if (!id || image.isMain)
            return;
        this.admin.setProductMainImage(id, image.id).subscribe({
            next: () => this.managedImages.update(images => images.map(item => ({ ...item, isMain: item.id === image.id }))),
            error: () => this.error.set(this.i18n.t('admin.errors.mainImage'))
        });
    }
    deleteManagedImage(image) {
        const id = this.managedListingId();
        if (!id || !window.confirm(this.i18n.t('admin.confirm.deleteImage')))
            return;
        this.admin.deleteProductImage(id, image.id).subscribe({
            next: () => this.managedImages.update(images => images.filter(item => item.id !== image.id)),
            error: () => this.error.set(this.i18n.t('admin.errors.imageDelete'))
        });
    }
    uploadCreatedListingImages() {
        const id = this.newlyCreatedListingId();
        const files = this.imageFiles();
        if (!id || !files.length || this.imageUploading())
            return;
        this.imageUploading.set(true);
        this.error.set('');
        this.admin.uploadProductImages(id, files)
            .pipe(finalize(() => this.imageUploading.set(false)))
            .subscribe({
            next: () => {
                this.success.set(this.i18n.t('agent.success.imagesUploaded'));
                this.imageFiles.set([]);
                this.newlyCreatedListingId.set('');
                this.loadListings(1);
            },
            error: () => this.error.set(this.i18n.t('admin.errors.imageUpload'))
        });
    }
    updateForm(key, value) {
        this.clearFieldError(String(key));
        this.error.set('');
        this.form.update(current => ({ ...current, [key]: value }));
    }
    updateOptionalNumber(key, value) {
        const parsed = value === '' ? null : Number(value);
        this.updateForm(key, parsed);
    }
    onSearch(value) {
        this.search.set(value);
        this.loadListings(1);
    }
    changePage(direction) {
        const next = this.page() + direction;
        if (next < 1 || next > Math.ceil(this.totalCount() / PAGE_SIZE))
            return;
        this.loadListings(next);
    }
    createListing() {
        const value = this.form();
        if (this.saving())
            return;
        const errors = {};
        const addError = (field, key) => {
            errors[field] = [this.i18n.t(key)];
        };
        if (value.title.trim().length < 5)
            addError('Title', 'agent.validation.title');
        if (!value.city.trim())
            addError('City', 'agent.validation.city');
        if (!value.district.trim())
            addError('District', 'agent.validation.district');
        if (!value.address.trim())
            addError('Address', 'agent.validation.address');
        if (!value.categoryId)
            addError('CategoryId', 'agent.validation.category');
        if (!Number.isFinite(value.price) || value.price <= 0)
            addError('Price', 'agent.validation.price');
        if (!Number.isFinite(value.areaM2) || value.areaM2 <= 0)
            addError('AreaM2', 'agent.validation.area');
        if (value.dealType === 'Pledge' &&
            (value.pledgeAmount === null || !Number.isFinite(value.pledgeAmount) || value.pledgeAmount <= 0)) {
            addError('PledgeAmount', 'agent.validation.pledgeAmount');
        }
        if (Object.keys(errors).length) {
            this.fieldErrors.set(errors);
            this.error.set(this.i18n.t('agent.errors.fixFields'));
            this.focusFirstInvalidField();
            return;
        }
        this.saving.set(true);
        this.error.set('');
        this.fieldErrors.set({});
        this.success.set('');
        this.admin.createProduct({
            ...value,
            isPromoted: false,
            promotedUntil: null,
            expiresAt: null,
            ownerId: null
        })
            .pipe(finalize(() => this.saving.set(false)))
            .subscribe({
            next: listingId => {
                this.selectedListingId.set(listingId);
                this.newlyCreatedListingId.set(listingId);
                const files = this.imageFiles();
                if (files.length) {
                    this.imageUploading.set(true);
                    this.admin.uploadProductImages(listingId, files)
                        .pipe(finalize(() => this.imageUploading.set(false)))
                        .subscribe({
                        next: () => {
                            this.success.set(this.i18n.t('agent.success.createdDraftWithPhotos'));
                            this.imageFiles.set([]);
                            this.imagePreviews.set([]);
                            this.newlyCreatedListingId.set('');
                        },
                        error: () => {
                            this.success.set(this.i18n.t('agent.success.createdDraft'));
                            this.error.set(this.i18n.t('admin.errors.imageUpload'));
                        }
                    });
                }
                else {
                    this.success.set(this.i18n.t('agent.success.createdDraft'));
                    this.newlyCreatedListingId.set('');
                }
                this.form.set({ ...DEFAULT_FORM });
                this.adding.set(false);
                this.section.set('listings');
                this.loadListings(1);
            },
            error: error => this.handleCreateError(error)
        });
    }
    fieldMessages(field) {
        const normalize = (value) => value.replace(/[^a-z0-9]/gi, '').toLowerCase();
        const fieldKey = normalize(field);
        const entry = Object.entries(this.fieldErrors()).find(([key]) => normalize(key) === fieldKey);
        return entry?.[1] ?? [];
    }
    updateStatus(product, status, select) {
        if (status === product.status)
            return;
        if (status === 'Active' && product.status === 'Draft' && !product.promotionPackageCode) {
            if (select)
                select.value = product.status;
            this.error.set(this.i18n.t('agent.errors.basicRequired'));
            return;
        }
        const title = product.title ?? this.i18n.t('catalog.property');
        const prompt = status === 'Archived'
            ? this.i18n.format('agent.confirm.deactivate', { title })
            : product.status === 'Archived' && status === 'Active'
                ? this.i18n.format('agent.confirm.reactivate', { title })
                : this.i18n.format('agent.confirm.status', { title, status: this.i18n.listingStatusName(status) });
        if (!window.confirm(prompt)) {
            if (select)
                select.value = product.status ?? 'Draft';
            return;
        }
        this.savingProductId.set(product.id);
        this.error.set('');
        this.admin.setProductStatus(product.id, status)
            .pipe(finalize(() => this.savingProductId.set(null)))
            .subscribe({
            next: () => this.products.update(items => items.map(item => item.id === product.id ? { ...item, status } : item)),
            error: () => {
                if (select)
                    select.value = product.status ?? 'Draft';
                this.error.set(this.i18n.format('agent.errors.listingStatus', { title: product.title ?? product.id }));
            }
        });
    }
    archive(product) {
        this.updateStatus(product, product.status === 'Archived' ? 'Active' : 'Archived');
    }
    setTopUpAmount(value) {
        this.topUpError.set('');
        this.error.set('');
        this.topUpAmountText.set(value);
        const normalized = value.trim().replace(',', '.');
        const parsed = normalized === '' ? null : Number(normalized);
        if (normalized !== '' && (!Number.isFinite(parsed) || parsed === null || parsed < 1)) {
            this.topUpError.set(this.i18n.t('agent.errors.topUpAmountMin'));
            this.topUpAmount.set(null);
            return;
        }
        this.topUpAmount.set(parsed);
    }
    buyPackage(packageItem) {
        const listingId = this.selectedListingId();
        if (!listingId || this.busyPackageId())
            return;
        const provider = this.orderProvider();
        const intent = `${listingId}:${packageItem.id}:${provider}`;
        const idempotencyKey = this.orderKeys.get(intent) ?? this.newIdempotencyKey();
        this.orderKeys.set(intent, idempotencyKey);
        this.busyPackageId.set(packageItem.id);
        this.error.set('');
        this.actionNotice.set('');
        this.vip.createListingOrder(listingId, packageItem.id, provider, idempotencyKey)
            .pipe(finalize(() => this.busyPackageId.set(null)))
            .subscribe({
            next: order => {
                this.orderKeys.delete(intent);
                this.actionNotice.set(this.i18n.format(order.status === 'Paid' ? 'agent.vip.orderPaid' : 'agent.vip.orderPending', { package: order.packageCode, status: order.status }));
                if (order.status === 'Paid')
                    this.loadWallet();
                this.loadListings();
            },
            error: error => this.error.set(error instanceof HttpErrorResponse
                ? this.i18n.apiError(error, 'agent.errors.order')
                : this.i18n.t('agent.errors.order'))
        });
    }
    createTopUp() {
        const amount = this.topUpAmount();
        this.topUpError.set('');
        if (this.topUpSaving() || amount === null || !Number.isFinite(amount) || amount < 1) {
            this.topUpError.set(this.i18n.t('agent.errors.topUpAmountMin'));
            return;
        }
        if (!['TBC', 'BOG'].includes(this.topUpProvider())) {
            this.topUpError.set(this.i18n.t('agent.errors.topUpProvider'));
            return;
        }
        const provider = this.topUpProvider();
        const intent = `${amount}:${provider}`;
        const idempotencyKey = this.topUpKeys.get(intent) ?? this.newIdempotencyKey();
        this.topUpKeys.set(intent, idempotencyKey);
        this.topUpSaving.set(true);
        this.error.set('');
        this.actionNotice.set('');
        this.vip.createTopUp(amount, provider, idempotencyKey)
            .pipe(finalize(() => this.topUpSaving.set(false)))
            .subscribe({
            next: topUp => {
                this.topUpKeys.delete(intent);
                this.actionNotice.set(this.i18n.format('agent.vip.topUpPending', {
                    amount: topUp.amount,
                    currency: topUp.currency,
                    status: topUp.status
                }));
            },
            error: error => this.error.set(error instanceof HttpErrorResponse
                ? this.mapTopUpError(error)
                : this.i18n.t('agent.errors.topUp'))
        });
    }
    mapTopUpError(error) {
        if (error.status === 401)
            return this.i18n.t('agent.errors.topUpAuth');
        if (error.status === 400)
            return this.i18n.t('agent.errors.topUpAmountMin');
        if (error.status === 0)
            return this.i18n.t('agent.errors.topUpNetwork');
        return this.i18n.t('agent.errors.topUp');
    }
    pageLabel() {
        const first = this.totalCount() ? (this.page() - 1) * PAGE_SIZE + 1 : 0;
        return this.i18n.format('common.rangeOf', {
            start: first,
            end: Math.min(this.page() * PAGE_SIZE, this.totalCount()),
            total: this.totalCount()
        });
    }
    loadListings(page = this.page()) {
        this.loading.set(true);
        this.error.set('');
        this.admin.products('', this.search().trim(), page, PAGE_SIZE, true)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: result => {
                this.products.set(result.items ?? []);
                this.totalCount.set(result.totalCount);
                this.page.set(page);
            },
            error: () => this.error.set(this.i18n.t('agent.errors.load'))
        });
    }
    loadVipData() {
        this.packagesLoading.set(true);
        this.vip.packages()
            .pipe(finalize(() => this.packagesLoading.set(false)))
            .subscribe({
            next: packages => this.vipPackages.set([...packages].sort((a, b) => a.sortOrder - b.sortOrder)),
            error: error => this.error.set(error instanceof HttpErrorResponse
                ? this.i18n.apiError(error, 'agent.errors.packages')
                : this.i18n.t('agent.errors.packages'))
        });
        this.loadWallet();
    }
    loadWallet() {
        this.walletLoading.set(true);
        this.vip.wallet()
            .pipe(finalize(() => this.walletLoading.set(false)))
            .subscribe({
            next: balance => this.walletBalance.set(balance),
            error: error => this.error.set(error instanceof HttpErrorResponse
                ? this.i18n.apiError(error, 'agent.errors.wallet')
                : this.i18n.t('agent.errors.wallet'))
        });
    }
    newIdempotencyKey() {
        return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    clearFieldError(field) {
        const normalize = (value) => value.replace(/[^a-z0-9]/gi, '').toLowerCase();
        const fieldKey = normalize(field);
        this.fieldErrors.update(errors => {
            const key = Object.keys(errors).find(candidate => normalize(candidate) === fieldKey);
            if (!key)
                return errors;
            return Object.fromEntries(Object.entries(errors).filter(([candidate]) => candidate !== key));
        });
    }
    handleCreateError(error) {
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
                this.fieldErrors.set(mapped);
                if (Object.keys(mapped).length)
                    this.focusFirstInvalidField();
            }
            const serverMessage = typeof body.message === 'string' ? body.message.trim() : '';
            this.error.set(serverMessage
                ? this.i18n.translateServerMessage(serverMessage)
                : this.i18n.apiError(error, 'agent.errors.create'));
            return;
        }
        this.error.set(this.i18n.t('agent.errors.create'));
    }
    focusFirstInvalidField() {
        setTimeout(() => {
            const field = this.host.nativeElement.querySelector('[aria-invalid="true"]');
            if (!field)
                return;
            const reduceMotion = this.host.nativeElement.ownerDocument.defaultView
                ?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
            field.scrollIntoView?.({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
            field.focus({ preventScroll: true });
        });
    }
    static ɵfac = function AgentPanelComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AgentPanelComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AgentPanelComponent, selectors: [["app-agent-panel"]], decls: 47, vars: 23, consts: [[1, "panel-layout", "agent-theme"], [1, "sidebar"], ["routerLink", "/auth/home", 1, "panel-brand"], ["type", "button", 3, "click"], ["aria-hidden", "true", 1, "panel-nav-icon"], ["viewBox", "0 0 24 24"], ["d", "m3 11 9-7 9 7v9H3v-9Z"], ["d", "M9 20v-6h6v6"], ["x", "3", "y", "3", "width", "7", "height", "7", "rx", "1"], ["x", "14", "y", "3", "width", "7", "height", "7", "rx", "1"], ["x", "3", "y", "14", "width", "7", "height", "7", "rx", "1"], ["x", "14", "y", "14", "width", "7", "height", "7", "rx", "1"], ["d", "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"], [1, "panel-main"], [1, "panel-header"], ["type", "button", 1, "add-property", 3, "click"], ["routerLink", "/auth/account", 1, "account-chip"], ["role", "status", 1, "agent-success"], ["role", "alert", 1, "panel-error"], ["aria-labelledby", "listing-image-title", 1, "data-card", "agent-image-step"], ["aria-labelledby", "managed-listing-images-title", 1, "data-card", "agent-media-manager"], ["aria-labelledby", "new-listing-title", 1, "data-card", "agent-form"], [1, "data-card"], [1, "card-heading"], ["id", "listing-image-title"], [1, "agent-image-drop"], ["type", "file", "accept", "image/jpeg,image/png,image/webp", "multiple", "", 3, "change"], ["aria-hidden", "true", 1, "image-drop-icon"], ["d", "M12 5v14M5 12h14"], [1, "agent-image-files"], [1, "agent-image-actions"], ["type", "button", 1, "save-property", 3, "click", "disabled"], ["type", "button", 1, "image-clear", 3, "click"], ["id", "managed-listing-images-title"], [1, "agent-media-summary"], [1, "agent-image-grid"], [1, "agent-image-card", 3, "is-main"], [1, "agent-media-empty"], [1, "agent-image-card"], [3, "src", "alt"], [1, "agent-main-badge"], ["type", "button", 3, "click", "disabled"], ["type", "button", 1, "image-delete", 3, "click"], ["aria-hidden", "true"], [1, "agent-preview-grid"], [1, "agent-image-actions", "agent-upload-actions"], ["id", "new-listing-title"], [1, "agent-form-grid"], [1, "wide"], ["name", "title", "required", "", "minlength", "5", 3, "ngModelChange", "ngModel", "placeholder"], [1, "field-error"], ["name", "description", "rows", "3", 3, "ngModelChange", "ngModel"], [3, "valueChange", "options", "value", "ariaLabel"], ["name", "property", 3, "valueChange", "invalid", "options", "value", "ariaLabel"], ["name", "city", "required", "", 3, "ngModelChange", "ngModel"], ["name", "district", "required", "", 3, "ngModelChange", "ngModel"], ["name", "address", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0.01", "step", "any", "name", "price", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "1000000000", "step", "any", "name", "deposit", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0.01", "step", "any", "name", "area", "required", "", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0.01", "max", "99999999.99", "step", "any", "name", "landAreaM2", 3, "ngModelChange", "ngModel"], ["name", "condition", 3, "ngModelChange", "ngModel"], [3, "ngValue"], [3, "value"], ["type", "number", "min", "0", "max", "100", "name", "rooms", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "100", "name", "bedrooms", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "100", "name", "bathrooms", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "max", "300", "name", "floor", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "1", "max", "300", "name", "totalFloors", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "1800", "name", "yearBuilt", 3, "ngModelChange", "max", "ngModel"], ["name", "category", "required", "", 3, "ngModelChange", "ngModel"], [1, "panel-note"], [1, "agent-create-media"], [1, "agent-create-media-heading"], [1, "agent-create-actions"], ["type", "number", "min", "0.01", "max", "1000000000", "step", "any", "name", "pledgeAmount", "required", "", 3, "ngModelChange", "ngModel"], [1, "metric-grid"], ["aria-hidden", "true", 1, "metric-icon", "listings"], ["role", "status", 1, "empty"], [1, "listing-table"], [1, "agent-empty-state"], [1, "listing-thumb"], [1, "status", "active"], ["aria-hidden", "true", 1, "agent-empty-icon"], ["type", "button", 1, "save-property", 3, "click"], [1, "panel-filters"], ["type", "search", 3, "input", "value", "placeholder"], [1, "listing-table", "agent-listings"], [1, "pagination"], [1, "inline-field"], [3, "change", "value", "disabled"], ["type", "button", 1, "media-manage-button", 3, "click"], ["type", "button", 1, "vip-manage-button", 3, "click"], ["type", "button", 1, "archive-button", 3, "click", "disabled"], ["aria-labelledby", "wallet-title", 1, "data-card", "vip-wallet-card"], ["id", "wallet-title"], [1, "vip-wallet-layout"], ["role", "status", 1, "wallet-balance-card"], [1, "topup-form"], [1, "topup-amount-field"], ["for", "wallet-topup-amount"], [1, "topup-input-shell"], ["id", "wallet-topup-amount", "type", "text", "inputmode", "decimal", "autocomplete", "off", 3, "input", "value"], [1, "topup-provider-field"], [1, "topup-presets", 3, "aria-label"], ["type", "button", 3, "is-active"], ["type", "button", 1, "wallet-topup-button", 3, "click", "disabled"], ["viewBox", "0 0 20 20", "aria-hidden", "true"], ["d", "M4 10h11m-4-4 4 4-4 4"], ["role", "alert", 1, "topup-inline-error"], ["aria-labelledby", "packages-title", 1, "data-card"], ["id", "packages-title"], [1, "panel-note", "vip-disclaimer"], [1, "vip-selection-grid"], [1, "vip-listing-select"], [1, "vip-provider-select"], [1, "vip-package-grid"], [1, "vip-package"], [1, "empty"], [1, "vip-package-heading"], [1, "basic-gate"]], template: function AgentPanelComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "aside", 1)(2, "a", 2)(3, "span");
            i0.ɵɵtext(4, "A");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "strong");
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "nav")(8, "button", 3);
            i0.ɵɵlistener("click", function AgentPanelComponent_Template_button_click_8_listener() { return ctx.selectSection("workspace"); });
            i0.ɵɵelementStart(9, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(10, "svg", 5);
            i0.ɵɵelement(11, "path", 6)(12, "path", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(14, "button", 3);
            i0.ɵɵlistener("click", function AgentPanelComponent_Template_button_click_14_listener() { return ctx.selectSection("listings"); });
            i0.ɵɵelementStart(15, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(16, "svg", 5);
            i0.ɵɵelement(17, "rect", 8)(18, "rect", 9)(19, "rect", 10)(20, "rect", 11);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(22, "button", 3);
            i0.ɵɵlistener("click", function AgentPanelComponent_Template_button_click_22_listener() { return ctx.selectSection("vip"); });
            i0.ɵɵelementStart(23, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(24, "svg", 5);
            i0.ɵɵelement(25, "path", 12);
            i0.ɵɵelementEnd()();
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd()()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(27, "main", 13)(28, "header", 14)(29, "div")(30, "span");
            i0.ɵɵtext(31);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "h1");
            i0.ɵɵtext(33);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(34, "div")(35, "button", 15);
            i0.ɵɵlistener("click", function AgentPanelComponent_Template_button_click_35_listener() { return ctx.toggleAdd(); });
            i0.ɵɵtext(36);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "a", 16);
            i0.ɵɵtext(38, "A");
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(39, AgentPanelComponent_Conditional_39_Template, 2, 1, "p", 17);
            i0.ɵɵconditionalCreate(40, AgentPanelComponent_Conditional_40_Template, 2, 1, "p", 18);
            i0.ɵɵconditionalCreate(41, AgentPanelComponent_Conditional_41_Template, 19, 6, "section", 19);
            i0.ɵɵconditionalCreate(42, AgentPanelComponent_Conditional_42_Template, 20, 8, "section", 20);
            i0.ɵɵconditionalCreate(43, AgentPanelComponent_Conditional_43_Template, 184, 94, "section", 21);
            i0.ɵɵconditionalCreate(44, AgentPanelComponent_Conditional_44_Template, 24, 7);
            i0.ɵɵconditionalCreate(45, AgentPanelComponent_Conditional_45_Template, 21, 11, "section", 22);
            i0.ɵɵconditionalCreate(46, AgentPanelComponent_Conditional_46_Template, 55, 31);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1("Domio ", ctx.i18n.t("account.agent"));
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-label", ctx.i18n.t("agent.nav"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("active", ctx.section() === "workspace");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.i18n.t("agent.workspace"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("active", ctx.section() === "listings");
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.i18n.t("agent.listings"));
            i0.ɵɵadvance();
            i0.ɵɵclassProp("active", ctx.section() === "vip");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("agent.vip.title"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.i18n.t("agent.title"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.section() === "workspace" ? ctx.i18n.t("agent.portfolio") : ctx.section() === "vip" ? ctx.i18n.t("agent.vip.title") : ctx.i18n.t("agent.myListings"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("+ ", ctx.i18n.t("agent.addProperty"));
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-label", ctx.i18n.t("agent.account"));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.success() ? 39 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 40 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.newlyCreatedListingId() ? 41 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.managedListingId() ? 42 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.adding() ? 43 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.section() === "workspace" ? 44 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.section() === "listings" ? 45 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.section() === "vip" ? 46 : -1);
        } }, dependencies: [RouterLink, FormsModule, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.RequiredValidator, i1.MinLengthValidator, i1.MinValidator, i1.MaxValidator, i1.NgModel, CustomSelectComponent, DecimalPipe], styles: ["[_nghost-%COMP%] { display:block; min-height:calc(100dvh - 4.5rem); background:#f3f6f3; }\r\n.panel-layout[_ngcontent-%COMP%] { min-height:calc(100dvh - 4.5rem); display:grid; grid-template-columns:230px 1fr; }\r\n.sidebar[_ngcontent-%COMP%] { padding:26px 18px; color:#dce8df; background:linear-gradient(160deg,#17382a,#10271e); border-right:1px solid rgba(255,255,255,.07); }\r\n.panel-brand[_ngcontent-%COMP%] { display:flex;align-items:center;gap:10px;height:48px;margin:0 8px 34px;color:#fff;text-decoration:none; }\r\n.panel-brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { width:38px;height:38px;display:grid;place-items:center;color:#17382a;background:#b9dd96;border-radius:11px;font-weight:900;box-shadow:0 8px 18px rgba(0,0,0,.15); }\r\n.panel-brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size:1.05rem; }\r\n.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] { display:grid;gap:7px; }\r\n.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height:44px;display:flex;align-items:center;gap:11px;padding:0 12px;color:#aec2b4;background:transparent;border:0;border-radius:9px;text-decoration:none;text-align:left;font:inherit;font-size:.82rem;font-weight:700;cursor:pointer; }\r\n.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { width:22px;text-align:center;font-size:1rem; }\r\n.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] { color:#fff;background:rgba(185,221,150,.13);box-shadow:inset 3px 0 #b9dd96; }\r\n.panel-main[_ngcontent-%COMP%] { min-width:0;padding:24px clamp(18px,3vw,42px) 50px; }\r\n.panel-header[_ngcontent-%COMP%] { min-height:78px;display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:22px;border-bottom:1px solid #dde7df; }\r\n.panel-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .card-heading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color:#718476;font-size:.65rem;font-weight:900;letter-spacing:.14em; }\r\n.panel-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin:5px 0 0;color:#17362a;font-size:clamp(1.35rem,2.5vw,2rem);letter-spacing:-.03em; }\r\n.account-chip[_ngcontent-%COMP%] { width:42px;height:42px;display:grid;place-items:center;color:#fff;background:#34794a;border-radius:50%;font-weight:900;text-decoration:none;box-shadow:0 8px 18px rgba(47,126,67,.18); }\r\n.metric-grid[_ngcontent-%COMP%] { display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px; }\r\n.metric-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { min-height:112px;display:grid;grid-template-columns:46px 1fr;align-content:center;align-items:center;gap:12px;padding:16px;background:#fff;border:1px solid #dde7df;border-radius:13px;box-shadow:0 8px 22px rgba(40,78,51,.05); }\r\n.metric-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] { grid-column:2;color:#87988d;font-size:.68rem;font-style:normal; }\r\n.metric-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .metric-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display:block; }\r\n.metric-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color:#74877b;font-size:.72rem; }\r\n.metric-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { margin-top:2px;font-size:1.55rem; }\r\n.metric-icon[_ngcontent-%COMP%] { width:46px;height:46px;display:grid;place-items:center;border-radius:11px;font-size:1.05rem; }\r\n.metric-icon.users[_ngcontent-%COMP%] { color:#2d7045;background:#e8f3e7; }.metric-icon.listings[_ngcontent-%COMP%] { color:#846a25;background:#f4edda; }.metric-icon.pending[_ngcontent-%COMP%] { color:#a05a32;background:#faece3; }.metric-icon.orders[_ngcontent-%COMP%] { color:#4c6fa5;background:#eaf0f7; }\r\n.workspace-grid[_ngcontent-%COMP%] { display:grid;grid-template-columns:minmax(0,1.7fr) minmax(220px,.65fr);gap:16px;margin-bottom:16px; }\r\n.data-card[_ngcontent-%COMP%] { margin-bottom:16px;padding:20px;background:#fff;border:1px solid #dde7df;border-radius:13px;box-shadow:0 8px 22px rgba(40,78,51,.05); }\r\n.card-heading[_ngcontent-%COMP%] { min-height:50px;display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px; }\r\n.card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin:4px 0 0;font-size:1.02rem; }\r\n.card-heading[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height:34px;padding:0 12px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.table[_ngcontent-%COMP%] { display:grid; }\r\n.table-row[_ngcontent-%COMP%] { min-height:68px;display:grid;grid-template-columns:minmax(180px,1.5fr) 90px 80px 76px;align-items:center;gap:10px;border-top:1px solid #edf1ed; }\r\n.identity[_ngcontent-%COMP%] { display:flex;align-items:center;gap:10px;min-width:0; }\r\n.identity[_ngcontent-%COMP%] > span[_ngcontent-%COMP%] { width:36px;height:36px;display:grid;place-items:center;flex:0 0 auto;color:#fff;background:linear-gradient(135deg,#5b9d68,#34794a);border-radius:50%;font-size:.78rem;font-weight:900; }\r\n.identity[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .identity[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display:block; }\r\n.identity[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size:.78rem; }.identity[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { max-width:180px;overflow:hidden;color:#7b8d82;font-size:.66rem;text-overflow:ellipsis; }\r\n.role[_ngcontent-%COMP%], .plain[_ngcontent-%COMP%], .vip[_ngcontent-%COMP%] { width:max-content;padding:5px 8px;border-radius:999px;font-size:.65rem;font-weight:800; }\r\n.role[_ngcontent-%COMP%] { color:#66796d;background:#edf1ee; }.plain[_ngcontent-%COMP%] { color:#7b8d82;background:#f3f5f3; }.vip[_ngcontent-%COMP%] { color:#81631d;background:#f4e9c9; }\r\n.status[_ngcontent-%COMP%] { min-height:30px;color:#34794a;background:#edf6ec;border:0;border-radius:999px;font-size:.65rem;font-weight:800; }.status.off[_ngcontent-%COMP%] { color:#9a5a49;background:#f8ece8; }.status.active[_ngcontent-%COMP%] { width:max-content;padding:7px 10px; }\r\n.category-row[_ngcontent-%COMP%] { min-height:48px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid #edf1ed;font-size:.78rem; }.category-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { width:28px;height:28px;display:grid;place-items:center;color:#34794a;background:#edf5ec;border-radius:50%;font-size:.68rem; }\r\n.listing-table[_ngcontent-%COMP%] { display:grid; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { min-height:72px;display:grid;grid-template-columns:44px minmax(160px,1.5fr) 100px 120px 70px;align-items:center;gap:10px;border-top:1px solid #edf1ed; }\r\n.listing-thumb[_ngcontent-%COMP%] { width:40px;height:40px;display:grid;place-items:center;color:#34794a;background:#edf5ec;border-radius:8px;font-weight:900; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2)   strong[_ngcontent-%COMP%], .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2)   small[_ngcontent-%COMP%] { display:block; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2)   strong[_ngcontent-%COMP%] { font-size:.78rem; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2)   small[_ngcontent-%COMP%] { color:#7b8d82;font-size:.66rem; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > span[_ngcontent-%COMP%] { color:#718077;font-size:.72rem; }.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%] { font-size:.76rem; }\r\n.empty[_ngcontent-%COMP%] { margin:20px 0;color:#7b8d82;text-align:center;font-size:.78rem; }\r\n.panel-error[_ngcontent-%COMP%] { margin:0 0 16px;padding:12px 14px;color:#8f3329;background:#fff0ed;border:1px solid #f1d2cb;border-radius:9px;font-size:.78rem; }\r\n.panel-note[_ngcontent-%COMP%] { color:#718176;font-size:.8rem;line-height:1.55; }\r\n.panel-link[_ngcontent-%COMP%] { display:inline-flex;min-height:40px;align-items:center;padding:0 14px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;text-decoration:none;font-size:.75rem;font-weight:800; }\r\n.panel-filters[_ngcontent-%COMP%] { display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;margin:0 0 14px; }\r\n.panel-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .inline-field[_ngcontent-%COMP%] { display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800; }\r\n.panel-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:first-child { flex:1 1 240px; }\r\n.panel-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .panel-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .inline-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .category-admin-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { min-height:38px;padding:7px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem; }\r\n.category-create[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .category-admin-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .archive-button[_ngcontent-%COMP%] { min-height:36px;padding:0 11px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.7rem;font-weight:800;cursor:pointer; }\r\n.category-create[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, .category-admin-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, .archive-button[_ngcontent-%COMP%]:disabled { opacity:.5;cursor:not-allowed; }\r\n.category-admin-row[_ngcontent-%COMP%] { gap:8px; }\r\n.category-admin-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:last-child, .archive-button[_ngcontent-%COMP%] { color:#9a4c40;background:#fff0ed;border-color:#f1d2cb; }\r\n.category-admin-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { flex:1; }\r\n.admin-user-row[_ngcontent-%COMP%] { grid-template-columns:minmax(180px,1.5fr) minmax(70px,.6fr) minmax(100px,.8fr) minmax(100px,.8fr) 90px 90px; }\r\n.admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { grid-template-columns:44px minmax(180px,1.5fr) 90px 110px minmax(110px,.8fr) 54px; }\r\n.admin-form[_ngcontent-%COMP%] { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:12px;margin:12px 0 18px;padding:16px;background:#f8faf8;border:1px solid #e5ece6;border-radius:10px; }\r\n.admin-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800; }\r\n.admin-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .admin-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .admin-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] { width:100%;min-height:38px;padding:7px 10px;color:#17362a;background:#fff;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem; }\r\n.admin-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] { resize:vertical; }\r\n.admin-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color:#718176;font-size:.62rem;font-weight:500;line-height:1.4; }\r\n.admin-form[_ngcontent-%COMP%]   .field-error[_ngcontent-%COMP%], .field-validation-summary[_ngcontent-%COMP%] { grid-column:1/-1;color:#a33c36;font-size:.72rem;font-weight:600; }\r\n.field-validation-summary[_ngcontent-%COMP%] { border:1px solid #efc7c4;border-radius:8px;padding:8px 12px;background:#fff7f6; }\r\n.field-validation-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin:3px 0; }\r\n.agent-form-grid[_ngcontent-%COMP%]   .field-error[_ngcontent-%COMP%] { color:#a33c36;font-size:.7rem; }\r\n.admin-form[_ngcontent-%COMP%] > button[_ngcontent-%COMP%] { min-height:38px;padding:0 12px;color:#fff;background:#34794a;border:0;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.admin-form[_ngcontent-%COMP%] > button[_ngcontent-%COMP%]:disabled { opacity:.5;cursor:not-allowed; }\r\n.admin-form[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%] { grid-column:span 2; }\r\n.vip-duration[_ngcontent-%COMP%] { align-items:center; }\r\n.vip-duration[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { flex:0 0 150px!important; }\r\n.vip-duration[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { width:100%; }\r\n.vip-duration[_ngcontent-%COMP%]   .panel-note[_ngcontent-%COMP%] { margin:0; }\r\n.product-editor[_ngcontent-%COMP%] { margin:0 0 18px;padding:16px;background:#f8faf8;border:1px solid #e5ece6;border-radius:10px; }\r\n.product-editor[_ngcontent-%COMP%]   .card-heading[_ngcontent-%COMP%] { margin-bottom:12px; }\r\n.product-form[_ngcontent-%COMP%]   .check-field[_ngcontent-%COMP%] { display:flex;align-items:center;gap:8px;min-height:38px; }\r\n.product-form[_ngcontent-%COMP%]   .check-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { width:auto;min-height:0; }\r\n.product-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height:38px;padding:0 12px;color:#fff;background:#34794a;border:0;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.image-manager[_ngcontent-%COMP%] { margin-top:18px;padding-top:14px;border-top:1px solid #dde7df; }\r\n.image-manager[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { margin:0 0 12px;font-size:.86rem; }\r\n.image-list[_ngcontent-%COMP%] { display:flex;flex-wrap:wrap;gap:10px; }\r\n.image-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { display:grid;grid-template-columns:64px 1fr;align-items:center;gap:6px;max-width:230px;padding:8px;border:1px solid #dde7df;border-radius:9px; }\r\n.image-list[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { grid-row:span 3;width:64px;height:58px;object-fit:cover;border-radius:6px; }\r\n.image-list[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size:.66rem;color:#718176; }\r\n.image-list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .image-upload[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height:28px;padding:0 8px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:6px;font-size:.64rem;font-weight:800; }\r\n.image-list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:last-child { color:#9a4c40;background:#fff0ed;border-color:#f1d2cb; }\r\n.image-upload[_ngcontent-%COMP%] { display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:12px; }\r\n.image-upload[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { max-width:100%;font-size:.72rem; }\r\n.image-upload[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled { opacity:.5; }\r\n.pagination[_ngcontent-%COMP%] { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;color:#718176;font-size:.72rem; }\r\n.pagination[_ngcontent-%COMP%] > div[_ngcontent-%COMP%] { display:flex;gap:8px; }\r\n.profile-value[_ngcontent-%COMP%] { width:auto!important;height:auto!important;padding:0!important;color:#17362a!important;background:none!important;border-radius:0!important;font-size:.78rem!important; }\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] { background:linear-gradient(160deg,#17382a,#10271e); }.support-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] { background:linear-gradient(160deg,#46342d,#261b17); }.agent-theme[_ngcontent-%COMP%]   .account-chip[_ngcontent-%COMP%] { background:#34794a; }.support-theme[_ngcontent-%COMP%]   .account-chip[_ngcontent-%COMP%] { background:#9b6b50; }\r\n.panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child{display:flex;align-items:center;gap:10px}\r\n.add-property[_ngcontent-%COMP%], .save-property[_ngcontent-%COMP%]{min-height:42px;padding:0 14px;color:#fff;background:#557da3;border:0;border-radius:8px;font-size:.75rem;font-weight:900}\r\n.agent-success[_ngcontent-%COMP%]{margin:-10px 0 14px;padding:12px;color:#34794a;background:#edf6ec;border:1px solid #dbe8dc;border-radius:9px;font-size:.78rem;font-weight:800}\r\n.agent-form-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.agent-form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;gap:5px}.agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%]{grid-column:span 2}.agent-form-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#718176;font-size:.68rem;font-weight:800}.agent-form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .agent-form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], .agent-form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;min-height:42px;padding:8px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.78rem}.agent-form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{resize:vertical}.save-property[_ngcontent-%COMP%]{margin-top:14px;background:#34794a}\r\n.agent-form-grid[_ngcontent-%COMP%]   input[aria-invalid='true'][_ngcontent-%COMP%], .agent-form-grid[_ngcontent-%COMP%]   select[aria-invalid='true'][_ngcontent-%COMP%], .agent-form-grid[_ngcontent-%COMP%]   textarea[aria-invalid='true'][_ngcontent-%COMP%]{border-color:#b3402f;background:#fff8f6;box-shadow:0 0 0 1px rgba(179,64,47,.12)}\r\n.agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:44px minmax(140px,1.3fr) 90px 100px minmax(90px,.7fr) 88px 88px}\r\n.vip-manage-button[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:36px;padding:0 10px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.68rem;font-weight:800;cursor:pointer}\r\n.vip-manage-button[_ngcontent-%COMP%]:disabled, .topup-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}\r\n.vip-wallet-card[_ngcontent-%COMP%]   .wallet-balance[_ngcontent-%COMP%]{margin:0 0 8px;color:#17362a;font-size:1.2rem}\r\n.topup-form[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;margin-top:12px}\r\n.topup-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .vip-listing-select[_ngcontent-%COMP%], .vip-provider-select[_ngcontent-%COMP%]{display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800}\r\n.topup-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .vip-listing-select[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .vip-provider-select[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{min-height:38px;padding:7px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem}\r\n.vip-listing-select[_ngcontent-%COMP%], .vip-provider-select[_ngcontent-%COMP%]{max-width:420px;margin:12px 0}\r\n.vip-package-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:14px}\r\n.vip-package[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:15px;border:1px solid #dde7df;border-radius:11px;background:#fbfcfb}\r\n.vip-package-heading[_ngcontent-%COMP%]{width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px}\r\n.vip-package[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .vip-package[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}\r\n.vip-package[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:.92rem}.vip-package-heading[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#34794a;font-size:.83rem}\r\n.vip-package[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{min-height:48px;color:#718176;font-size:.75rem;line-height:1.45}\r\n.vip-package[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]{display:grid;gap:6px;width:100%;margin:0;font-size:.7rem}\r\n.vip-package[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:8px}.vip-package[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{color:#718176}.vip-package[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;text-align:right}\r\n.vip-package[_ngcontent-%COMP%]   .basic-gate[_ngcontent-%COMP%]{color:#8a6a22;font-size:.69rem;font-weight:800}\r\n.vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-top:auto}.vip-disclaimer[_ngcontent-%COMP%]{padding:10px 12px;color:#77500d;background:#fff8e6;border:1px solid #f0dfb1;border-radius:8px}\r\n@media(max-width:720px){.agent-form-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%]{grid-column:auto}.panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child{margin-left:auto}}\r\n@media (max-width:1050px) { .metric-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}.workspace-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:44px minmax(160px,1.5fr) 90px 110px}.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .status[_ngcontent-%COMP%]{display:none} }\r\n@media (max-width:720px) { .panel-layout[_ngcontent-%COMP%]{grid-template-columns:72px 1fr}.sidebar[_ngcontent-%COMP%]{padding:18px 8px}.panel-brand[_ngcontent-%COMP%]{margin-inline:8px}.panel-brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not(.active), .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:not(.active){font-size:0}.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{justify-content:center;padding:0}.sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:1.1rem}.metric-grid[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.panel-main[_ngcontent-%COMP%]{padding:18px 12px 40px}.table-row[_ngcontent-%COMP%]{grid-template-columns:minmax(150px,1fr) 70px 68px}.table-row[_ngcontent-%COMP%] > .role[_ngcontent-%COMP%]{display:none}.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:44px 1fr 90px}.listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > span[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .inline-field[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > button[_ngcontent-%COMP%], .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .inline-field[_ngcontent-%COMP%], .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .vip-manage-button[_ngcontent-%COMP%], .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .archive-button[_ngcontent-%COMP%]{display:none}.admin-form[_ngcontent-%COMP%]{grid-template-columns:1fr}.admin-form[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{grid-column:auto}.product-editor[_ngcontent-%COMP%]{padding:12px}.admin-user-row[_ngcontent-%COMP%]{min-width:760px}.table[_ngcontent-%COMP%]{overflow-x:auto}.admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:44px minmax(130px,1fr) 90px 54px}.pagination[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column}.category-admin-row[_ngcontent-%COMP%]{flex-wrap:wrap}.category-admin-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{min-width:120px} }\r\n\r\n@media (max-width:720px) {\r\n  .panel-layout[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .sidebar[_ngcontent-%COMP%] { display:grid; grid-template-columns:minmax(0,1fr); gap:10px; padding:12px; }\r\n  .panel-brand[_ngcontent-%COMP%] { height:auto; min-width:0; margin:0; }\r\n  .panel-brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size:.95rem; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] { display:flex; flex-wrap:wrap; gap:5px; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex:1 1 30%; min-width:0; justify-content:center; padding:8px 6px; font-size:.72rem; line-height:1.25; text-align:center; white-space:normal; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not(.active), .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:not(.active) { font-size:.72rem; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { width:auto; flex:none; font-size:1rem; }\r\n  .panel-main[_ngcontent-%COMP%] { min-width:0; padding:16px 12px 36px; }\r\n  .panel-header[_ngcontent-%COMP%] { flex-wrap:wrap; gap:10px; padding-bottom:12px; }\r\n  .panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:first-child { min-width:0; }\r\n  .panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child { flex-wrap:wrap; margin-left:auto; }\r\n  .card-heading[_ngcontent-%COMP%] { flex-wrap:wrap; gap:8px; }\r\n  .card-heading[_ngcontent-%COMP%] > div[_ngcontent-%COMP%] { min-width:0; }\r\n  .card-heading[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { max-width:100%; min-height:40px; white-space:normal; }\r\n  .panel-error[_ngcontent-%COMP%], .agent-success[_ngcontent-%COMP%] { overflow-wrap:anywhere; }\r\n  .panel-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { flex:1 1 100%; min-width:0; }\r\n  .panel-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .panel-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { width:100%; min-width:0; max-width:100%; }\r\n  .metric-grid[_ngcontent-%COMP%] { grid-template-columns:repeat(2,minmax(0,1fr)); }\r\n  .table-row[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr) 64px 60px; gap:6px; }\r\n  .table-row[_ngcontent-%COMP%] > .role[_ngcontent-%COMP%] { display:none; }\r\n  .admin-user-row[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); min-width:0; gap:8px; padding:12px 0; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .identity[_ngcontent-%COMP%] { grid-column:1; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .identity[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { max-width:none; overflow-wrap:anywhere; }\r\n  .admin-user-row[_ngcontent-%COMP%] > .role[_ngcontent-%COMP%] { display:block; grid-column:1; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .vip[_ngcontent-%COMP%], .admin-user-row[_ngcontent-%COMP%]   .plain[_ngcontent-%COMP%] { max-width:100%; overflow-wrap:anywhere; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .inline-field[_ngcontent-%COMP%] { grid-column:1; min-width:0; }\r\n  .admin-user-row[_ngcontent-%COMP%]   .inline-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { width:100%; min-width:0; }\r\n  .admin-user-row[_ngcontent-%COMP%]   button.status[_ngcontent-%COMP%] { width:100%; min-height:40px; padding:8px; white-space:normal; }\r\n  .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { grid-template-columns:40px minmax(0,1fr); gap:8px; padding:10px 0; }\r\n  .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2) { grid-column:2; min-width:0; overflow-wrap:anywhere; }\r\n  .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > span[_ngcontent-%COMP%], .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%] { display:block; grid-column:1/-1; min-width:0; overflow-wrap:anywhere; }\r\n  .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .inline-field[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .inline-field[_ngcontent-%COMP%] { display:grid; grid-column:1/-1; min-width:0; }\r\n  .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .vip-manage-button[_ngcontent-%COMP%], .agent-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > .archive-button[_ngcontent-%COMP%], .admin-listings[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > button[_ngcontent-%COMP%] { display:inline-flex; grid-column:1/-1; width:100%; min-height:40px; justify-content:center; }\r\n  .agent-form-grid[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%] { grid-column:auto; }\r\n  .admin-form[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .admin-form[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%] { grid-column:auto; }\r\n  .product-editor[_ngcontent-%COMP%], .data-card[_ngcontent-%COMP%] { min-width:0; }\r\n  .table[_ngcontent-%COMP%] { max-width:100%; overflow-x:visible; }\r\n  .category-admin-row[_ngcontent-%COMP%] { flex-wrap:wrap; }\r\n  .category-admin-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { min-width:0; }\r\n  .pagination[_ngcontent-%COMP%] { align-items:flex-start; flex-direction:column; }\r\n  .vip-listing-select[_ngcontent-%COMP%], .vip-provider-select[_ngcontent-%COMP%] { width:100%; max-width:none; }\r\n  .topup-form[_ngcontent-%COMP%] { display:grid; grid-template-columns:minmax(0,1fr); }\r\n  .topup-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .topup-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width:100%; min-width:0; }\r\n  .vip-package-grid[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .vip-package-heading[_ngcontent-%COMP%] { flex-wrap:wrap; overflow-wrap:anywhere; }\r\n  .vip-package[_ngcontent-%COMP%] > p[_ngcontent-%COMP%] { min-height:0; overflow-wrap:anywhere; }\r\n}\r\n\r\n@media (max-width:420px) {\r\n  .sidebar[_ngcontent-%COMP%] { padding:10px; }\r\n  .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex:1 1 calc(50% - 5px); }\r\n  .panel-main[_ngcontent-%COMP%] { padding:12px 8px 30px; }\r\n  .panel-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size:1.25rem; overflow-wrap:anywhere; }\r\n  .panel-header[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child { width:100%; justify-content:flex-start; margin-left:0; }\r\n  .add-property[_ngcontent-%COMP%] { min-width:0; max-width:100%; }\r\n  .data-card[_ngcontent-%COMP%] { padding:14px 12px; }\r\n  .metric-grid[_ngcontent-%COMP%] { grid-template-columns:minmax(0,1fr); }\r\n  .metric-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { min-height:90px; }\r\n  .admin-form[_ngcontent-%COMP%], .product-editor[_ngcontent-%COMP%] { padding:12px; }\r\n  .pagination[_ngcontent-%COMP%] > div[_ngcontent-%COMP%] { width:100%; }\r\n  .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex:1 1 0; min-width:0; padding-inline:8px; }\r\n  .vip-package[_ngcontent-%COMP%] { min-width:0; }\r\n}\r\n\r\n.agent-theme[_ngcontent-%COMP%] {\r\n  --%NS%agent-green: #2f7e43;\r\n  --%NS%agent-green-dark: #1e5a31;\r\n  --%NS%agent-line: #dde8df;\r\n  --%NS%agent-soft: #f4f8f4;\r\n  background: #f4f7f4;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] {\r\n  position: sticky;\r\n  top: 0;\r\n  align-self: start;\r\n  height: calc(100dvh - 4.5rem);\r\n  min-height: 650px;\r\n  padding: 28px 16px;\r\n  background:\r\n    radial-gradient(circle at 100% 100%, rgb(169 216 124 / 10%), transparent 12rem),\r\n    linear-gradient(155deg, #17382a 0%, #10271e 100%);\r\n  border-right: 1px solid rgb(255 255 255 / 7%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-brand[_ngcontent-%COMP%] {\r\n  margin: 0 4px 30px;\r\n  min-height: 52px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  width: 42px;\r\n  height: 42px;\r\n  color: #17382a;\r\n  background: linear-gradient(145deg, #c5e69f, #95c96f);\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 20px rgb(0 0 0 / 18%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  min-height: 48px;\r\n  border: 1px solid transparent;\r\n  border-radius: 11px;\r\n  transition: color 150ms ease, background 150ms ease, border-color 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\r\n  color: #fff;\r\n  background: rgb(185 221 150 / 10%);\r\n  border-color: rgb(185 221 150 / 10%);\r\n  transform: translateX(2px);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\r\n  color: #fff;\r\n  background: rgb(185 221 150 / 16%);\r\n  border-color: rgb(185 221 150 / 12%);\r\n  box-shadow: inset 3px 0 #b9dd96;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-main[_ngcontent-%COMP%] {\r\n  max-width: 1280px;\r\n  width: 100%;\r\n  margin-inline: auto;\r\n  padding: 28px clamp(18px, 3vw, 44px) 64px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%] {\r\n  min-height: 86px;\r\n  align-items: center;\r\n  margin-bottom: 20px;\r\n  padding: 14px 18px;\r\n  background: rgb(255 255 255 / 72%);\r\n  border: 1px solid var(--%NS%agent-line);\r\n  border-radius: 15px;\r\n  box-shadow: 0 8px 24px rgb(40 78 51 / 5%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: clamp(1.35rem, 2.4vw, 2rem); }\r\n.agent-theme[_ngcontent-%COMP%]   .add-property[_ngcontent-%COMP%] {\r\n  min-height: 46px;\r\n  padding-inline: 16px;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border: 1px solid rgb(255 255 255 / 16%);\r\n  border-radius: 10px;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 16%);\r\n  transition: transform 150ms ease, box-shadow 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .add-property[_ngcontent-%COMP%]:hover {\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 11px 22px rgb(47 126 67 / 22%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .account-chip[_ngcontent-%COMP%] {\r\n  width: 46px;\r\n  height: 46px;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border: 3px solid #edf6ed;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .data-card[_ngcontent-%COMP%] {\r\n  padding: clamp(16px, 3vw, 24px);\r\n  border-color: var(--%NS%agent-line);\r\n  border-radius: 16px;\r\n  box-shadow: 0 12px 30px rgb(40 78 51 / 7%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .card-heading[_ngcontent-%COMP%] {\r\n  align-items: center;\r\n  min-height: 58px;\r\n  margin-bottom: 16px;\r\n  padding-bottom: 12px;\r\n  border-bottom: 1px solid #edf2ee;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.15rem; }\r\n.agent-theme[_ngcontent-%COMP%]   .card-heading[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .media-manage-button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-manage-button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .archive-button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  min-height: 40px;\r\n  border-radius: 9px;\r\n  transition: background 150ms ease, border-color 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form[_ngcontent-%COMP%] {\r\n  background:\r\n    linear-gradient(180deg, rgb(248 252 248 / 82%), #fff),\r\n    #fff;\r\n  border-top: 3px solid #83bb75;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media[_ngcontent-%COMP%] {\r\n  margin-top: 16px;\r\n  padding: 16px;\r\n  background: #fff;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 13px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media-heading[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 10px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 32px;\r\n  height: 32px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: #34794a;\r\n  border-radius: 50%;\r\n  font-size: .78rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media-heading[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  min-width: 0;\r\n  gap: 2px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-media-heading[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  color: #718176;\r\n  line-height: 1.4;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  margin-top: 14px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-create-actions[_ngcontent-%COMP%]   .image-clear[_ngcontent-%COMP%] {\r\n  min-height: 46px;\r\n  padding-inline: 16px;\r\n  color: #718176;\r\n  background: #fff;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 10px;\r\n  font: inherit;\r\n  font-size: .78rem;\r\n  font-weight: 800;\r\n  cursor: pointer;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 14px;\r\n  padding: 16px;\r\n  background: #fff;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 13px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  gap: 7px;\r\n  padding: 10px;\r\n  background: #fbfdfb;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 11px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%] { grid-column: span 2; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n  letter-spacing: .01em;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\r\n  min-height: 46px;\r\n  padding: 9px 11px;\r\n  background-color: #f8faf8;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 9px;\r\n  box-shadow: inset 0 1px 2px rgb(18 54 41 / 2%);\r\n  transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus, \r\n.agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\r\n  background: #fff;\r\n  border-color: #3c8b49;\r\n  box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  outline: 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .save-property[_ngcontent-%COMP%] {\r\n  min-height: 46px;\r\n  padding-inline: 18px;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border-radius: 10px;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 13%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-step[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-manager[_ngcontent-%COMP%] {\r\n  border-top: 3px solid #9bc98a;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  min-height: 170px;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 7px;\r\n  margin: 14px 0;\r\n  padding: 20px;\r\n  color: #52675a;\r\n  background:\r\n    linear-gradient(135deg, rgb(235 247 234 / 82%), rgb(255 255 255 / 92%)),\r\n    #fff;\r\n  border: 1.5px dashed #a6cba8;\r\n  border-radius: 14px;\r\n  text-align: center;\r\n  cursor: pointer;\r\n  transition: border-color 150ms ease, background 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%]:hover {\r\n  background: #f5faf4;\r\n  border-color: #3c8b49;\r\n  transform: translateY(-1px);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  width: 1px;\r\n  height: 1px;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .image-drop-icon[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 48px;\r\n  height: 48px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border-radius: 50%;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 16%);\r\n  font-size: 1.35rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #17362a; font-size: .92rem; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #718176; font-size: .72rem; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-summary[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n  color: #718176;\r\n  font-size: .78rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  min-width: 58px;\r\n  padding: 7px 9px;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border-radius: 999px;\r\n  font-weight: 900;\r\n  text-align: center;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-grid[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-preview-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 10px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  background: #fff;\r\n  border: 1px solid #dde7df;\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 20px rgb(40 78 51 / 6%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card.is-main[_ngcontent-%COMP%] {\r\n  border: 2px solid #83b96f;\r\n  box-shadow: 0 10px 24px rgb(47 126 67 / 12%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  height: 150px;\r\n  display: block;\r\n  object-fit: cover;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-main-badge[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  top: 8px;\r\n  left: 8px;\r\n  padding: 5px 8px;\r\n  color: #17362a;\r\n  background: #c7dd73;\r\n  border-radius: 999px;\r\n  font-size: .64rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]   .agent-image-actions[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 6px;\r\n  padding: 8px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  min-height: 38px;\r\n  padding: 7px 8px;\r\n  color: #34794a;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 8px;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled { opacity: .5; cursor: not-allowed; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]   .image-delete[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .image-clear[_ngcontent-%COMP%] {\r\n  color: #99483d;\r\n  background: #fff1ee;\r\n  border-color: #f0d1cb;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-empty[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  min-height: 150px;\r\n  display: grid;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 8px;\r\n  color: #718176;\r\n  background: #f8faf8;\r\n  border: 1px dashed #cfddd2;\r\n  border-radius: 12px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-media-empty[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1.5rem; color: #34794a; }\r\n.agent-theme[_ngcontent-%COMP%]   .agent-preview-grid[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  height: 130px;\r\n  object-fit: cover;\r\n  border: 1px solid #dde7df;\r\n  border-radius: 10px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-upload-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 8px;\r\n  margin-top: 12px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-upload-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-width: 160px; }\r\n.agent-theme[_ngcontent-%COMP%]   .listing-table[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\r\n  margin: 8px 0;\r\n  padding: 10px;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 12px;\r\n  background: #fff;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .listing-thumb[_ngcontent-%COMP%] {\r\n  width: 48px;\r\n  height: 48px;\r\n  border-radius: 10px;\r\n  background: linear-gradient(145deg, #edf6ec, #dfeee1);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .media-manage-button[_ngcontent-%COMP%] {\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .metric-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\r\n  border-radius: 15px;\r\n  box-shadow: 0 10px 24px rgb(40 78 51 / 6%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-state[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  min-height: 260px;\r\n  display: grid;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 8px;\r\n  padding: 28px 18px;\r\n  text-align: center;\r\n  background:\r\n    radial-gradient(circle at 50% 0, rgb(169 216 124 / 14%), transparent 10rem),\r\n    linear-gradient(145deg, #fbfdfb, #f4f8f4);\r\n  border: 1px dashed #c7dac9;\r\n  border-radius: 14px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-icon[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 62px;\r\n  height: 62px;\r\n  place-items: center;\r\n  color: #34794a;\r\n  background: #e7f3e7;\r\n  border: 1px solid #d1e3d2;\r\n  border-radius: 18px;\r\n  box-shadow: 0 10px 24px rgb(47 126 67 / 10%);\r\n  font-size: 1.45rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-state[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  margin-top: 6px;\r\n  color: #17362a;\r\n  font-size: 1.02rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  max-width: 36rem;\r\n  margin: 0;\r\n  color: #718176;\r\n  font-size: .82rem;\r\n  line-height: 1.55;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .agent-empty-state[_ngcontent-%COMP%]   .save-property[_ngcontent-%COMP%] {\r\n  margin-top: 10px;\r\n}\r\n\r\n.agent-theme[_ngcontent-%COMP%]   .vip-wallet-card[_ngcontent-%COMP%] {\r\n  overflow: hidden;\r\n  background:\r\n    radial-gradient(circle at 92% 18%, rgb(169 216 124 / 14%), transparent 18rem),\r\n    linear-gradient(145deg, #fff, #f7faf7);\r\n  border-top: 3px solid #7aae66;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-wallet-layout[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: minmax(220px, .55fr) minmax(320px, 1fr);\r\n  align-items: stretch;\r\n  gap: 14px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  align-content: center;\r\n  min-width: 0;\r\n  min-height: 180px;\r\n  padding: 22px;\r\n  color: #fff;\r\n  background:\r\n    radial-gradient(circle at 90% 15%, rgb(169 216 124 / 24%), transparent 8rem),\r\n    linear-gradient(145deg, #17382a, #225a36);\r\n  border: 1px solid rgb(255 255 255 / 10%);\r\n  border-radius: 14px;\r\n  box-shadow: 0 14px 30px rgb(23 54 42 / 14%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  color: #b9dd96;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  letter-spacing: .12em;\r\n  text-transform: uppercase;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] {\r\n  margin: 8px 0;\r\n  font-size: clamp(2rem, 5vw, 3.2rem);\r\n  line-height: 1;\r\n  letter-spacing: -.04em;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  font-size: .72rem;\r\n  letter-spacing: 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-balance-card[_ngcontent-%COMP%]    > small[_ngcontent-%COMP%] {\r\n  max-width: 28rem;\r\n  color: #bed0c4;\r\n  font-size: .72rem;\r\n  line-height: 1.5;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: minmax(180px, 1fr) minmax(160px, .8fr);\r\n  align-items: end;\r\n  gap: 12px;\r\n  margin: 0;\r\n  padding: 20px;\r\n  background:\r\n    linear-gradient(145deg, rgb(255 255 255 / 96%), rgb(248 251 248 / 96%)),\r\n    #fff;\r\n  border: 1px solid #e4ece5;\r\n  border-radius: 16px;\r\n  box-shadow: 0 10px 26px rgb(40 78 51 / 5%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-amount-field[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .topup-provider-field[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  display: grid;\r\n  gap: 7px;\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-input-shell[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 42px minmax(0, 1fr);\r\n  align-items: center;\r\n  min-height: 58px;\r\n  background: #fff;\r\n  border: 1px solid #cfe0d2;\r\n  border-radius: 11px;\r\n  overflow: hidden;\r\n  transition: border-color 150ms ease, box-shadow 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-input-shell[_ngcontent-%COMP%]:focus-within {\r\n  border-color: #34794a;\r\n  box-shadow: 0 0 0 4px rgb(52 121 74 / 10%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-input-shell[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  height: 100%;\r\n  place-items: center;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border-right: 1px solid #dce9dc;\r\n  font-size: 1.05rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-input-shell[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  width: 100%;\r\n  height: 56px;\r\n  padding: 0 13px;\r\n  color: #17362a;\r\n  background: #fff;\r\n  border: 0;\r\n  border-radius: 0;\r\n  font: inherit;\r\n  font-size: 1.18rem;\r\n  font-weight: 800;\r\n  outline: 0;\r\n  box-shadow: none;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-provider-field[_ngcontent-%COMP%]   app-custom-select[_ngcontent-%COMP%] {\r\n  display: block;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-provider-field[_ngcontent-%COMP%]   .custom-select-trigger[_ngcontent-%COMP%] {\r\n  min-height: 58px;\r\n  border-color: #cfe0d2;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  font-size: .86rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  min-height: 46px;\r\n  padding: 9px 11px;\r\n  color: #17362a;\r\n  background: #fbfdfb;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 9px;\r\n  font: inherit;\r\n  font-size: .82rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\r\n  border-color: #3c8b49;\r\n  box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  outline: 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: 4px;\r\n  padding-top: 12px;\r\n  border-top: 1px solid #edf2ee;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  min-width: 82px;\r\n  min-height: 40px;\r\n  padding: 8px 12px;\r\n  color: #276d3b;\r\n  background: #f7faf7;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 999px;\r\n  font: inherit;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, \r\n.agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%]   button.is-active[_ngcontent-%COMP%] {\r\n  color: #fff;\r\n  background: #34794a;\r\n  border-color: #34794a;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-inline-error[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 9px;\r\n  margin: 2px 0 0;\r\n  padding: 12px 14px;\r\n  color: #873d34;\r\n  background: #fff5f2;\r\n  border: 1px solid #f0d1ca;\r\n  border-left: 3px solid #b65a4b;\r\n  border-radius: 10px;\r\n  font-size: .78rem;\r\n  font-weight: 700;\r\n  line-height: 1.45;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .topup-inline-error[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 20px;\r\n  height: 20px;\r\n  flex: 0 0 20px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: #b65a4b;\r\n  border-radius: 50%;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%] {\r\n  grid-column: 1 / -1;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 9px;\r\n  min-height: 52px;\r\n  margin-top: 2px;\r\n  padding: 11px 18px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #34794a, #1f6037);\r\n  border: 1px solid #1f6037;\r\n  border-radius: 11px;\r\n  box-shadow: 0 10px 22px rgb(47 126 67 / 16%);\r\n  font: inherit;\r\n  font-size: .82rem;\r\n  font-weight: 900;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  transition: background 150ms ease, box-shadow 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%]:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #3e8952, #276d3b);\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 13px 26px rgb(47 126 67 / 20%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\r\n  width: 18px;\r\n  height: 18px;\r\n  fill: none;\r\n  stroke: currentColor;\r\n  stroke-width: 1.8;\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%]:disabled {\r\n  color: #d8e2da;\r\n  background: #96a99d;\r\n  border-color: #96a99d;\r\n  box-shadow: none;\r\n  cursor: not-allowed;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-disclaimer[_ngcontent-%COMP%] {\r\n  color: #665020;\r\n  background: #fff8e8;\r\n  border: 1px solid #eedcaf;\r\n  border-radius: 10px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-selection-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 12px;\r\n  margin: 14px 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-listing-select[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-provider-select[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  max-width: none;\r\n  margin: 0;\r\n  padding: 12px;\r\n  background: #fbfdfb;\r\n  border: 1px solid #e4ece5;\r\n  border-radius: 12px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package-grid[_ngcontent-%COMP%] {\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 14px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  min-width: 0;\r\n  min-height: 250px;\r\n  padding: 18px;\r\n  background:\r\n    linear-gradient(145deg, #fff, #fbfdfb),\r\n    #fff;\r\n  border: 1px solid #dfe9e1;\r\n  border-top: 3px solid #91b77e;\r\n  border-radius: 14px;\r\n  box-shadow: 0 10px 24px rgb(40 78 51 / 6%);\r\n  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]:hover {\r\n  transform: translateY(-3px);\r\n  border-color: #b7ceb7;\r\n  box-shadow: 0 16px 32px rgb(40 78 51 / 10%);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[data-level='1'][_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[data-level='2'][_ngcontent-%COMP%] {\r\n  border-top-color: #b38b2c;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[data-level='3'][_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[data-level='4'][_ngcontent-%COMP%] {\r\n  border-top-color: #17382a;\r\n  background:\r\n    radial-gradient(circle at 100% 0, rgb(169 216 124 / 10%), transparent 9rem),\r\n    linear-gradient(145deg, #fff, #f7faf7);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package-heading[_ngcontent-%COMP%] {\r\n  align-items: flex-start;\r\n  margin-bottom: 8px;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  color: #17362a;\r\n  font-size: 1.05rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package-heading[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  min-width: max-content;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 999px;\r\n  padding: 5px 8px;\r\n  font-size: .72rem;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\r\n  min-height: 58px;\r\n  color: #64756b;\r\n  line-height: 1.5;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%] {\r\n  padding: 10px 0;\r\n  border-top: 1px solid #edf2ee;\r\n  border-bottom: 1px solid #edf2ee;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\r\n  max-width: 60%;\r\n  overflow-wrap: anywhere;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   .save-property[_ngcontent-%COMP%], \r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  min-height: 44px;\r\n  margin-top: 14px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border: 1px solid #225a36;\r\n  border-radius: 9px;\r\n  box-shadow: 0 7px 16px rgb(47 126 67 / 12%);\r\n  font-size: .76rem;\r\n  font-weight: 900;\r\n  opacity: 1;\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #3e8952, #276d3b);\r\n  transform: translateY(-1px);\r\n}\r\n.agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\r\n  color: #edf3ef;\r\n  background: #9aa9a0;\r\n  border-color: #9aa9a0;\r\n  box-shadow: none;\r\n  cursor: not-allowed;\r\n}\r\n\r\n@media (max-width: 720px) {\r\n  .agent-theme[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    height: auto;\r\n    min-height: 0;\r\n  }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-form-grid[_ngcontent-%COMP%]   label.wide[_ngcontent-%COMP%] { grid-column: auto; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-image-grid[_ngcontent-%COMP%], \r\n   .agent-theme[_ngcontent-%COMP%]   .agent-preview-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-upload-actions[_ngcontent-%COMP%] { flex-direction: column; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-upload-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width: 100%; min-width: 0; }\r\n  .agent-theme[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%] { padding: 12px; }\r\n  .agent-theme[_ngcontent-%COMP%]   .media-manage-button[_ngcontent-%COMP%] { display: inline-flex !important; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-wallet-layout[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%] { grid-column: 1 / -1; width: 100%; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-selection-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-package-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n}\r\n@media (max-width: 420px) {\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-image-grid[_ngcontent-%COMP%], \r\n   .agent-theme[_ngcontent-%COMP%]   .agent-preview-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-image-card[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] { height: 190px; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-media-summary[_ngcontent-%COMP%] { align-items: flex-start; flex-direction: column; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-image-drop[_ngcontent-%COMP%] { min-height: 150px; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-create-actions[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .agent-create-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width: 100%; margin: 0; }\r\n  .agent-theme[_ngcontent-%COMP%]   .topup-form[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%] { justify-content: center; }\r\n  .agent-theme[_ngcontent-%COMP%]   .topup-presets[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex: 1 1 72px; min-width: 72px; }\r\n  .agent-theme[_ngcontent-%COMP%]   .wallet-topup-button[_ngcontent-%COMP%] { grid-column: auto; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-package-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%] { min-height: 0; }\r\n  .agent-theme[_ngcontent-%COMP%]   .vip-package[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] { min-height: 0; }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AgentPanelComponent, [{
        type: Component,
        args: [{ standalone: true, selector: 'app-agent-panel', imports: [RouterLink, FormsModule, DecimalPipe, CustomSelectComponent], template: "<div class=\"panel-layout agent-theme\">\r\n  <aside class=\"sidebar\">\r\n    <a class=\"panel-brand\" routerLink=\"/auth/home\"><span>A</span><strong>Domio {{ i18n.t('account.agent') }}</strong></a>\r\n    <nav [attr.aria-label]=\"i18n.t('agent.nav')\">\r\n      <button type=\"button\" [class.active]=\"section() === 'workspace'\" (click)=\"selectSection('workspace')\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m3 11 9-7 9 7v9H3v-9Z\"/><path d=\"M9 20v-6h6v6\"/></svg></span>{{ i18n.t('agent.workspace') }}</button>\r\n      <button type=\"button\" [class.active]=\"section() === 'listings'\" (click)=\"selectSection('listings')\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/></svg></span>{{ i18n.t('agent.listings') }}</button>\r\n      <button type=\"button\" [class.active]=\"section() === 'vip'\" (click)=\"selectSection('vip')\"><span class=\"panel-nav-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z\"/></svg></span>{{ i18n.t('agent.vip.title') }}</button>\r\n    </nav>\r\n  </aside>\r\n  <main class=\"panel-main\">\r\n    <header class=\"panel-header\">\r\n      <div><span>{{ i18n.t('agent.title') }}</span><h1>{{ section() === 'workspace' ? i18n.t('agent.portfolio') : section() === 'vip' ? i18n.t('agent.vip.title') : i18n.t('agent.myListings') }}</h1></div>\r\n      <div><button class=\"add-property\" type=\"button\" (click)=\"toggleAdd()\">+ {{ i18n.t('agent.addProperty') }}</button><a routerLink=\"/auth/account\" class=\"account-chip\" [attr.aria-label]=\"i18n.t('agent.account')\">A</a></div>\r\n    </header>\r\n\r\n    @if (success()) { <p class=\"agent-success\" role=\"status\">{{ success() }}</p> }\r\n    @if (error()) { <p class=\"panel-error\" role=\"alert\">{{ error() }}</p> }\r\n    @if (newlyCreatedListingId()) {\r\n      <section class=\"data-card agent-image-step\" aria-labelledby=\"listing-image-title\">\r\n        <div class=\"card-heading\">\r\n          <div><span>{{ i18n.t('agent.imageStep') }}</span><h2 id=\"listing-image-title\">{{ i18n.t('agent.imageStepTitle') }}</h2></div>\r\n          <button type=\"button\" (click)=\"newlyCreatedListingId.set('')\">{{ i18n.t('common.close') }}</button>\r\n        </div>\r\n        <label class=\"agent-image-drop\">\r\n          <input type=\"file\" accept=\"image/jpeg,image/png,image/webp\" multiple (change)=\"selectListingImages($event)\" />\r\n          <span class=\"image-drop-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></svg></span>\r\n          <strong>{{ i18n.t('agent.imageDropTitle') }}</strong>\r\n          <small>{{ i18n.t('agent.imageDropText') }}</small>\r\n        </label>\r\n        @if (imageFiles().length) {\r\n          <div class=\"agent-image-files\">\r\n            @for (file of imageFiles(); track file.name) {\r\n              <article><span>{{ file.name }}</span><small>{{ (file.size / 1048576).toFixed(1) }} MB</small></article>\r\n            }\r\n          </div>\r\n          <div class=\"agent-image-actions\">\r\n            <button type=\"button\" class=\"save-property\" [disabled]=\"imageUploading()\" (click)=\"uploadCreatedListingImages()\">\r\n              {{ imageUploading() ? i18n.t('agent.imageUploading') : i18n.t('agent.imageUpload') }}\r\n            </button>\r\n            <button type=\"button\" class=\"image-clear\" (click)=\"clearListingImages()\">{{ i18n.t('common.remove') }}</button>\r\n          </div>\r\n        }\r\n      </section>\r\n    }\r\n    @if (managedListingId()) {\r\n      <section class=\"data-card agent-media-manager\" aria-labelledby=\"managed-listing-images-title\">\r\n        <div class=\"card-heading\">\r\n          <div><span>{{ i18n.t('agent.imageStep') }}</span><h2 id=\"managed-listing-images-title\">{{ managedListingTitle() }}</h2></div>\r\n          <button type=\"button\" (click)=\"closeListingImages()\">{{ i18n.t('common.close') }}</button>\r\n        </div>\r\n        <div class=\"agent-media-summary\">\r\n          <span>{{ managedImages().length }} / 6</span>\r\n          <p>{{ i18n.t('agent.imageManagerText') }}</p>\r\n        </div>\r\n        <div class=\"agent-image-grid\">\r\n          @for (image of managedImages(); track image.id) {\r\n            <article class=\"agent-image-card\" [class.is-main]=\"image.isMain\">\r\n              <img [src]=\"image.url\" [alt]=\"managedListingTitle()\" />\r\n              @if (image.isMain) { <span class=\"agent-main-badge\">{{ i18n.t('admin.mainImage') }}</span> }\r\n              <div class=\"agent-image-actions\">\r\n                <button type=\"button\" [disabled]=\"image.isMain\" (click)=\"setManagedMainImage(image)\">{{ i18n.t('admin.setMain') }}</button>\r\n                <button type=\"button\" class=\"image-delete\" (click)=\"deleteManagedImage(image)\">{{ i18n.t('common.remove') }}</button>\r\n              </div>\r\n            </article>\r\n          } @empty {\r\n            <div class=\"agent-media-empty\">\r\n              <span aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></svg></span>\r\n              <strong>{{ i18n.t('admin.noImages') }}</strong>\r\n            </div>\r\n          }\r\n        </div>\r\n        @if (managedImages().length < 6) {\r\n          <label class=\"agent-image-drop\">\r\n            <input type=\"file\" accept=\"image/jpeg,image/png,image/webp\" multiple (change)=\"selectManagedListingImages($event)\" />\r\n            <span class=\"image-drop-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></svg></span>\r\n            <strong>{{ i18n.t('agent.imageDropTitle') }}</strong>\r\n            <small>{{ i18n.t('agent.imageDropText') }}</small>\r\n          </label>\r\n        }\r\n        @if (imagePreviews().length) {\r\n          <div class=\"agent-preview-grid\">\r\n            @for (preview of imagePreviews(); track $index) {\r\n              <img [src]=\"preview\" [alt]=\"i18n.t('agent.imagePreview')\" />\r\n            }\r\n          </div>\r\n          <div class=\"agent-image-actions agent-upload-actions\">\r\n            <button type=\"button\" class=\"save-property\" [disabled]=\"imageUploading()\" (click)=\"uploadManagedListingImages()\">\r\n              {{ imageUploading() ? i18n.t('agent.imageUploading') : i18n.t('agent.imageUpload') }}\r\n            </button>\r\n            <button type=\"button\" class=\"image-clear\" (click)=\"clearListingImages()\">{{ i18n.t('common.remove') }}</button>\r\n          </div>\r\n        }\r\n      </section>\r\n    }\r\n\r\n    @if (adding()) {\r\n      <section class=\"data-card agent-form\" aria-labelledby=\"new-listing-title\">\r\n        <div class=\"card-heading\"><div><span>{{ i18n.t('agent.newListing') }}</span><h2 id=\"new-listing-title\">{{ i18n.t('agent.propertyInfo') }}</h2></div><button type=\"button\" (click)=\"toggleAdd()\">{{ i18n.t('agent.close') }}</button></div>\r\n        <div class=\"agent-form-grid\">\r\n          <label class=\"wide\"><span>{{ i18n.t('agent.titleField') }} *</span><input [ngModel]=\"form().title\" (ngModelChange)=\"updateForm('title',$event)\" name=\"title\" required minlength=\"5\" [attr.aria-invalid]=\"fieldMessages('Title').length ? 'true' : null\" [placeholder]=\"i18n.t('agent.titleField')\" />@for (message of fieldMessages('Title'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label class=\"wide\"><span>{{ i18n.t('agent.description') }}</span><textarea [ngModel]=\"form().description\" (ngModelChange)=\"updateForm('description',$event)\" name=\"description\" rows=\"3\" [attr.aria-invalid]=\"fieldMessages('Description').length ? 'true' : null\"></textarea>@for (message of fieldMessages('Description'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.deal') }}</span><app-custom-select [options]=\"dealOptions()\" [value]=\"form().dealType\" [ariaLabel]=\"i18n.t('agent.deal')\" (valueChange)=\"updateForm('dealType',$any($event))\" />@for (message of fieldMessages('DealType'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.propertyType') }}</span><app-custom-select name=\"property\" [invalid]=\"fieldMessages('PropertyType').length ? 'true' : null\" [options]=\"propertyOptions()\" [value]=\"form().propertyType\" [ariaLabel]=\"i18n.t('agent.propertyType')\" (valueChange)=\"updateForm('propertyType',$any($event))\" />@for (message of fieldMessages('PropertyType'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.city') }} *</span><input [ngModel]=\"form().city\" (ngModelChange)=\"updateForm('city',$event)\" name=\"city\" required [attr.aria-invalid]=\"fieldMessages('City').length ? 'true' : null\" />@for (message of fieldMessages('City'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.district') }} *</span><input [ngModel]=\"form().district\" (ngModelChange)=\"updateForm('district',$event)\" name=\"district\" required [attr.aria-invalid]=\"fieldMessages('District').length ? 'true' : null\" />@for (message of fieldMessages('District'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label class=\"wide\"><span>{{ i18n.t('agent.address') }} *</span><input [ngModel]=\"form().address\" (ngModelChange)=\"updateForm('address',$event)\" name=\"address\" required [attr.aria-invalid]=\"fieldMessages('Address').length ? 'true' : null\" />@for (message of fieldMessages('Address'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.price') }} *</span><input type=\"number\" min=\"0.01\" step=\"any\" [ngModel]=\"form().price\" (ngModelChange)=\"updateForm('price',$event)\" name=\"price\" required [attr.aria-invalid]=\"fieldMessages('Price').length ? 'true' : null\" />@for (message of fieldMessages('Price'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.currency') }}</span><app-custom-select [options]=\"currencyOptions\" [value]=\"form().currency\" [ariaLabel]=\"i18n.t('agent.currency')\" (valueChange)=\"updateForm('currency',$any($event))\" />@for (message of fieldMessages('Currency'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          @if (form().dealType === 'Pledge') { <label><span>{{ i18n.t('admin.pledge') }} *</span><input type=\"number\" min=\"0.01\" max=\"1000000000\" step=\"any\" [ngModel]=\"form().pledgeAmount\" (ngModelChange)=\"updateOptionalNumber('pledgeAmount',$event)\" name=\"pledgeAmount\" required [attr.aria-invalid]=\"fieldMessages('PledgeAmount').length ? 'true' : null\" />@for (message of fieldMessages('PledgeAmount'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label> }\r\n          <label><span>{{ i18n.t('admin.deposit') }} <small>{{ i18n.t('common.optional') }}</small></span><input type=\"number\" min=\"0\" max=\"1000000000\" step=\"any\" [ngModel]=\"form().deposit\" (ngModelChange)=\"updateOptionalNumber('deposit',$event)\" name=\"deposit\" [attr.aria-invalid]=\"fieldMessages('Deposit').length ? 'true' : null\" />@for (message of fieldMessages('Deposit'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.area') }} *</span><input type=\"number\" min=\"0.01\" step=\"any\" [ngModel]=\"form().areaM2\" (ngModelChange)=\"updateForm('areaM2',$event)\" name=\"area\" required [attr.aria-invalid]=\"fieldMessages('AreaM2').length ? 'true' : null\" />@for (message of fieldMessages('AreaM2'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.landArea') }} <small>{{ i18n.t('common.optional') }}</small></span><input type=\"number\" min=\"0.01\" max=\"99999999.99\" step=\"any\" [ngModel]=\"form().landAreaM2\" (ngModelChange)=\"updateOptionalNumber('landAreaM2',$event)\" name=\"landAreaM2\" [attr.aria-invalid]=\"fieldMessages('LandAreaM2').length ? 'true' : null\" />@for (message of fieldMessages('LandAreaM2'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.condition') }} <small>{{ i18n.t('common.optional') }}</small></span><select [ngModel]=\"form().condition\" (ngModelChange)=\"updateForm('condition',$event)\" name=\"condition\" [attr.aria-invalid]=\"fieldMessages('Condition').length ? 'true' : null\"><option [ngValue]=\"null\">{{ i18n.t('common.notSpecified') }}</option>@for (condition of conditions; track condition) { <option [value]=\"condition\">{{ i18n.conditionName(condition) }}</option> }</select>@for (message of fieldMessages('Condition'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.rooms') }} <small>{{ i18n.t('common.optional') }}</small></span><input type=\"number\" min=\"0\" max=\"100\" [ngModel]=\"form().rooms\" (ngModelChange)=\"updateForm('rooms',$event)\" name=\"rooms\" [attr.aria-invalid]=\"fieldMessages('Rooms').length ? 'true' : null\" />@for (message of fieldMessages('Rooms'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.bedrooms') }} <small>{{ i18n.t('common.optional') }}</small></span><input type=\"number\" min=\"0\" max=\"100\" [ngModel]=\"form().bedrooms\" (ngModelChange)=\"updateForm('bedrooms',$event)\" name=\"bedrooms\" [attr.aria-invalid]=\"fieldMessages('Bedrooms').length ? 'true' : null\" />@for (message of fieldMessages('Bedrooms'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.bathrooms') }} <small>{{ i18n.t('common.optional') }}</small></span><input type=\"number\" min=\"0\" max=\"100\" [ngModel]=\"form().bathrooms\" (ngModelChange)=\"updateOptionalNumber('bathrooms',$event)\" name=\"bathrooms\" [attr.aria-invalid]=\"fieldMessages('Bathrooms').length ? 'true' : null\" />@for (message of fieldMessages('Bathrooms'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.floor') }} <small>{{ i18n.t('common.optional') }}</small></span><input type=\"number\" min=\"0\" max=\"300\" [ngModel]=\"form().floor\" (ngModelChange)=\"updateForm('floor',$event)\" name=\"floor\" [attr.aria-invalid]=\"fieldMessages('Floor').length ? 'true' : null\" />@for (message of fieldMessages('Floor'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.totalFloors') }} <small>{{ i18n.t('common.optional') }}</small></span><input type=\"number\" min=\"1\" max=\"300\" [ngModel]=\"form().totalFloors\" (ngModelChange)=\"updateForm('totalFloors',$event)\" name=\"totalFloors\" [attr.aria-invalid]=\"fieldMessages('TotalFloors').length ? 'true' : null\" />@for (message of fieldMessages('TotalFloors'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.yearBuilt') }} <small>{{ i18n.t('common.optional') }}</small></span><input type=\"number\" min=\"1800\" [max]=\"currentYearPlusFive\" [ngModel]=\"form().yearBuilt\" (ngModelChange)=\"updateOptionalNumber('yearBuilt',$event)\" name=\"yearBuilt\" [attr.aria-invalid]=\"fieldMessages('YearBuilt').length ? 'true' : null\" />@for (message of fieldMessages('YearBuilt'); track $index) { <small class=\"field-error\">{{ message }}</small> }</label>\r\n          <label><span>{{ i18n.t('agent.category') }} *</span><select [ngModel]=\"form().categoryId\" (ngModelChange)=\"updateForm('categoryId',$event)\" name=\"category\" required [attr.aria-invalid]=\"fieldMessages('CategoryId').length ? 'true' : null\"><option [ngValue]=\"null\">{{ i18n.t('agent.selectCategory') }}</option>@for (category of categories(); track category.id) { <option [value]=\"category.id\">{{ i18n.propertyTypeName(category.categoryName) }}</option> }</select>@for (message of fieldMessages('CategoryId'); track $index) { <small class=\"field-error\">{{ message }}</small> }@if (!categories().length) { <small class=\"panel-note\">{{ i18n.t('agent.noCategories') }}</small> }</label>\r\n        </div>\r\n        <p class=\"panel-note\">{{ i18n.t('agent.draftNote') }}</p>\r\n        <div class=\"agent-create-media\">\r\n          <div class=\"agent-create-media-heading\">\r\n            <span>2</span>\r\n            <div><strong>{{ i18n.t('agent.imageStepTitle') }}</strong><small>{{ i18n.t('agent.imageDropText') }}</small></div>\r\n          </div>\r\n          <label class=\"agent-image-drop\">\r\n            <input type=\"file\" accept=\"image/jpeg,image/png,image/webp\" multiple (change)=\"selectListingImages($event)\" />\r\n            <span class=\"image-drop-icon\" aria-hidden=\"true\">\uFF0B</span>\r\n            <strong>{{ i18n.t('agent.imageDropTitle') }}</strong>\r\n            <small>{{ i18n.t('agent.imageDropText') }}</small>\r\n          </label>\r\n          @if (imagePreviews().length) {\r\n            <div class=\"agent-preview-grid\">\r\n              @for (preview of imagePreviews(); track $index) {\r\n                <img [src]=\"preview\" [alt]=\"i18n.t('agent.imagePreview')\" />\r\n              }\r\n            </div>\r\n          }\r\n          @if (imageFiles().length) {\r\n            <div class=\"agent-image-files\">\r\n              @for (file of imageFiles(); track file.name) {\r\n                <article><span>{{ file.name }}</span><small>{{ (file.size / 1048576).toFixed(1) }} MB</small></article>\r\n              }\r\n            </div>\r\n          }\r\n        </div>\r\n        <div class=\"agent-create-actions\">\r\n          <button type=\"button\" class=\"image-clear\" (click)=\"toggleAdd()\">{{ i18n.t('agent.close') }}</button>\r\n          <button class=\"save-property\" type=\"button\" [disabled]=\"saving() || !categories().length\" (click)=\"createListing()\">\r\n            {{ saving() ? i18n.t('agent.publishing') : i18n.t('agent.createWithPhotos') }}\r\n          </button>\r\n        </div>\r\n      </section>\r\n    }\r\n\r\n    @if (section() === 'workspace') {\r\n      <section class=\"metric-grid\">\r\n        <article><span class=\"metric-icon listings\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m3 11 9-7 9 7v9H3v-9Z\"/><path d=\"M9 20v-6h6v6\"/></svg></span><div><small>{{ i18n.t('agent.yourListings') }}</small><strong>{{ totalCount() }}</strong></div><em>{{ i18n.t('agent.ownerScopedNote') }}</em></article>\r\n      </section>\r\n      <section class=\"data-card\">\r\n        <div class=\"card-heading\"><div><span>{{ i18n.t('agent.ownerPortfolio') }}</span><h2>{{ i18n.t('agent.recentListings') }}</h2></div><button type=\"button\" (click)=\"selectSection('listings')\">{{ i18n.t('admin.viewAll') }}</button></div>\r\n        @if (loading()) { <p class=\"empty\" role=\"status\">{{ i18n.t('agent.loading') }}</p> }\r\n        @else {\r\n          <div class=\"listing-table\">\r\n            @for (product of products().slice(0, 6); track product.id) {\r\n              <article><div class=\"listing-thumb\">{{ product.title?.charAt(0) || 'D' }}</div><div><strong>{{ product.title || i18n.t('catalog.untitled') }}</strong><small>{{ product.city }} \u00B7 {{ product.district }}</small></div><span>{{ i18n.propertyTypeName(product.propertyType) }}</span><strong>{{ product.price }} {{ product.currency }}</strong><span class=\"status active\">{{ i18n.listingStatusName(product.status) }}</span></article>\r\n            } @empty {\r\n              <div class=\"agent-empty-state\">\r\n                <span class=\"agent-empty-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m3 11 9-7 9 7v9H3v-9Z\"/><path d=\"M9 20v-6h6v6\"/></svg></span>\r\n                <strong>{{ i18n.t('agent.emptyTitle') }}</strong>\r\n                <p>{{ i18n.t('agent.empty') }}</p>\r\n                <button type=\"button\" class=\"save-property\" (click)=\"toggleAdd()\">+ {{ i18n.t('agent.addProperty') }}</button>\r\n              </div>\r\n            }\r\n          </div>\r\n        }\r\n      </section>\r\n    }\r\n\r\n    @if (section() === 'listings') {\r\n      <section class=\"data-card\">\r\n        <div class=\"card-heading\"><div><span>{{ i18n.t('agent.ownerScoped') }}</span><h2>{{ i18n.t('agent.yourListings') }}</h2></div></div>\r\n        <div class=\"panel-filters\"><label>{{ i18n.t('agent.search') }}<input type=\"search\" [value]=\"search()\" (input)=\"onSearch($any($event.target).value)\" [placeholder]=\"i18n.t('agent.searchHint')\"></label></div>\r\n        @if (loading()) { <p class=\"empty\" role=\"status\">{{ i18n.t('agent.loading') }}</p> }\r\n        @else {\r\n          <div class=\"listing-table agent-listings\">\r\n            @for (product of products(); track product.id) {\r\n              <article>\r\n                <div class=\"listing-thumb\">{{ product.title?.charAt(0) || 'D' }}</div>\r\n                <div><strong>{{ product.title || i18n.t('catalog.untitled') }}</strong><small>{{ product.city }} \u00B7 {{ product.district }}</small></div>\r\n                <span>{{ i18n.propertyTypeName(product.propertyType) }}</span>\r\n                <strong>{{ product.price }} {{ product.currency }}</strong>\r\n                <label class=\"inline-field\">{{ i18n.t('common.status') }}<select [value]=\"product.status || 'Draft'\" [disabled]=\"savingProductId() === product.id\" (change)=\"updateStatus(product, $any($event.target).value, $any($event.target))\">@for (status of statuses; track status) { <option [value]=\"status\">{{ i18n.listingStatusName(status) }}</option> }</select></label>\r\n                <button type=\"button\" class=\"media-manage-button\" (click)=\"openListingImages(product)\">{{ i18n.t('agent.managePhotos') }}</button>\r\n                <button type=\"button\" class=\"vip-manage-button\" (click)=\"manageVipFor(product)\">{{ i18n.t('agent.vip.manage') }}</button>\r\n                <button type=\"button\" class=\"archive-button\" [disabled]=\"savingProductId() === product.id\" (click)=\"archive(product)\">{{ product.status === 'Archived' ? i18n.t('agent.reactivate') : i18n.t('agent.deactivate') }}</button>\r\n              </article>\r\n            } @empty {\r\n              <div class=\"agent-empty-state\">\r\n                <span class=\"agent-empty-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m3 11 9-7 9 7v9H3v-9Z\"/><path d=\"M9 20v-6h6v6\"/></svg></span>\r\n                <strong>{{ i18n.t('agent.emptyTitle') }}</strong>\r\n                <p>{{ i18n.t('agent.empty') }}</p>\r\n                <button type=\"button\" class=\"save-property\" (click)=\"toggleAdd()\">+ {{ i18n.t('agent.addProperty') }}</button>\r\n              </div>\r\n            }\r\n          </div>\r\n        }\r\n        <div class=\"pagination\"><span>{{ pageLabel() }}</span><div><button type=\"button\" [disabled]=\"page() <= 1 || loading()\" (click)=\"changePage(-1)\">{{ i18n.t('common.previous') }}</button><button type=\"button\" [disabled]=\"page() * pageSize >= totalCount() || loading()\" (click)=\"changePage(1)\">{{ i18n.t('common.next') }}</button></div></div>\r\n      </section>\r\n    }\r\n\r\n    @if (section() === 'vip') {\r\n      <section class=\"data-card vip-wallet-card\" aria-labelledby=\"wallet-title\">\r\n        <div class=\"card-heading\"><div><span>{{ i18n.t('agent.vip.walletEyebrow') }}</span><h2 id=\"wallet-title\">{{ i18n.t('agent.vip.walletTitle') }}</h2></div></div>\r\n        <div class=\"vip-wallet-layout\">\r\n          <div class=\"wallet-balance-card\" role=\"status\">\r\n            <span>{{ i18n.t('agent.vip.walletTitle') }}</span>\r\n            @if (walletLoading()) { <strong>{{ i18n.t('agent.vip.walletLoading') }}</strong> }\r\n            @else if (walletBalance(); as wallet) { <strong>{{ wallet.balance | number:'1.2-2' }} <small>{{ wallet.currency }}</small></strong> }\r\n            @else { <strong>{{ i18n.t('agent.vip.walletUnavailable') }}</strong> }\r\n            <small>{{ i18n.t('agent.vip.walletNote') }}</small>\r\n          </div>\r\n          <div class=\"topup-form\">\r\n            <div class=\"topup-amount-field\">\r\n              <label for=\"wallet-topup-amount\">{{ i18n.t('agent.vip.topUpAmount') }}</label>\r\n              <div class=\"topup-input-shell\">\r\n                <span aria-hidden=\"true\">\u20BE</span>\r\n                <input id=\"wallet-topup-amount\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" [value]=\"topUpAmountText()\" [attr.placeholder]=\"i18n.t('agent.vip.topUpPlaceholder')\" (input)=\"setTopUpAmount($any($event.target).value)\" />\r\n              </div>\r\n            </div>\r\n            <label class=\"topup-provider-field\">{{ i18n.t('agent.vip.provider') }}\r\n              <app-custom-select [options]=\"topUpProviderOptions\" [value]=\"topUpProvider()\" [ariaLabel]=\"i18n.t('agent.vip.provider')\" (valueChange)=\"topUpProvider.set($any($event))\" />\r\n            </label>\r\n            <div class=\"topup-presets\" aria-label=\"{{ i18n.t('agent.vip.topUpPresets') }}\">\r\n              @for (preset of [1, 5, 10, 25, 50]; track preset) {\r\n                <button type=\"button\" [class.is-active]=\"topUpAmount() === preset\" (click)=\"setTopUpAmount(preset.toString())\">{{ preset }} GEL</button>\r\n              }\r\n            </div>\r\n            <button type=\"button\" class=\"wallet-topup-button\" [disabled]=\"topUpSaving() || topUpAmount() === null || (topUpAmount() ?? 0) < 1\" (click)=\"createTopUp()\">\r\n              <span>{{ topUpSaving() ? i18n.t('agent.vip.submitting') : i18n.t('agent.vip.topUp') }}</span>\r\n              <svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M4 10h11m-4-4 4 4-4 4\" /></svg>\r\n            </button>\r\n            @if (topUpError()) {\r\n              <p class=\"topup-inline-error\" role=\"alert\">\r\n                <span aria-hidden=\"true\">!</span>{{ topUpError() }}\r\n              </p>\r\n            }\r\n          </div>\r\n        </div>\r\n      </section>\r\n\r\n      <section class=\"data-card\" aria-labelledby=\"packages-title\">\r\n        <div class=\"card-heading\"><div><span>{{ i18n.t('agent.vip.packagesEyebrow') }}</span><h2 id=\"packages-title\">{{ i18n.t('agent.vip.packagesTitle') }}</h2></div></div>\r\n        <p class=\"panel-note vip-disclaimer\">{{ i18n.t('agent.vip.externalNote') }}</p>\r\n        <div class=\"vip-selection-grid\">\r\n          <label class=\"vip-listing-select\">{{ i18n.t('agent.vip.forListing') }}\r\n            <app-custom-select [options]=\"vipListingOptions()\" [value]=\"selectedListingId()\" [ariaLabel]=\"i18n.t('agent.vip.forListing')\" (valueChange)=\"selectedListingId.set($any($event))\" />\r\n          </label>\r\n          <label class=\"vip-provider-select\">{{ i18n.t('agent.vip.orderProvider') }}\r\n            <app-custom-select [options]=\"listingProviderOptions()\" [value]=\"orderProvider()\" [ariaLabel]=\"i18n.t('agent.vip.orderProvider')\" (valueChange)=\"orderProvider.set($any($event))\" />\r\n          </label>\r\n        </div>\r\n        @if (packagesLoading()) { <p class=\"empty\" role=\"status\">{{ i18n.t('agent.vip.packagesLoading') }}</p> }\r\n        @else {\r\n          <div class=\"vip-package-grid\">\r\n            @for (packageItem of vipPackages(); track packageItem.id) {\r\n              <article class=\"vip-package\" [attr.data-level]=\"packageItem.level\">\r\n                <div class=\"vip-package-heading\"><h3>{{ packageItem.name }}</h3><strong>{{ packageItem.price }} {{ packageItem.currency }}</strong></div>\r\n                <p>{{ packageItem.benefitDescription }}</p>\r\n                <dl><div><dt>{{ i18n.t('agent.vip.duration') }}</dt><dd>{{ packageItem.durationDays }} {{ i18n.t('agent.vip.days') }}</dd></div><div><dt>{{ i18n.t('agent.vip.placement') }}</dt><dd>{{ packageItem.placement }}</dd></div></dl>\r\n                @if (packageItem.level === 0) { <small class=\"basic-gate\">{{ i18n.t('agent.vip.basicGate') }}</small> }\r\n                <button type=\"button\" class=\"save-property\" [disabled]=\"true\" (click)=\"buyPackage(packageItem)\">{{ i18n.t('agent.vip.buy') }}</button>\r\n              </article>\r\n            } @empty { <p class=\"empty\">{{ i18n.t('agent.vip.noPackages') }}</p> }\r\n          </div>\r\n        }\r\n      </section>\r\n      @if (actionNotice()) { <p class=\"agent-success\" role=\"status\">{{ actionNotice() }}</p> }\r\n    }\r\n  </main>\r\n</div>\r\n", styles: [":host { display:block; min-height:calc(100dvh - 4.5rem); background:#f3f6f3; }\r\n.panel-layout { min-height:calc(100dvh - 4.5rem); display:grid; grid-template-columns:230px 1fr; }\r\n.sidebar { padding:26px 18px; color:#dce8df; background:linear-gradient(160deg,#17382a,#10271e); border-right:1px solid rgba(255,255,255,.07); }\r\n.panel-brand { display:flex;align-items:center;gap:10px;height:48px;margin:0 8px 34px;color:#fff;text-decoration:none; }\r\n.panel-brand span { width:38px;height:38px;display:grid;place-items:center;color:#17382a;background:#b9dd96;border-radius:11px;font-weight:900;box-shadow:0 8px 18px rgba(0,0,0,.15); }\r\n.panel-brand strong { font-size:1.05rem; }\r\n.sidebar nav { display:grid;gap:7px; }\r\n.sidebar nav a,.sidebar nav button { min-height:44px;display:flex;align-items:center;gap:11px;padding:0 12px;color:#aec2b4;background:transparent;border:0;border-radius:9px;text-decoration:none;text-align:left;font:inherit;font-size:.82rem;font-weight:700;cursor:pointer; }\r\n.sidebar nav a span,.sidebar nav button span { width:22px;text-align:center;font-size:1rem; }\r\n.sidebar nav a:hover,.sidebar nav a.active,.sidebar nav button:hover,.sidebar nav button.active { color:#fff;background:rgba(185,221,150,.13);box-shadow:inset 3px 0 #b9dd96; }\r\n.panel-main { min-width:0;padding:24px clamp(18px,3vw,42px) 50px; }\r\n.panel-header { min-height:78px;display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:22px;border-bottom:1px solid #dde7df; }\r\n.panel-header span,.card-heading span { color:#718476;font-size:.65rem;font-weight:900;letter-spacing:.14em; }\r\n.panel-header h1 { margin:5px 0 0;color:#17362a;font-size:clamp(1.35rem,2.5vw,2rem);letter-spacing:-.03em; }\r\n.account-chip { width:42px;height:42px;display:grid;place-items:center;color:#fff;background:#34794a;border-radius:50%;font-weight:900;text-decoration:none;box-shadow:0 8px 18px rgba(47,126,67,.18); }\r\n.metric-grid { display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px; }\r\n.metric-grid article { min-height:112px;display:grid;grid-template-columns:46px 1fr;align-content:center;align-items:center;gap:12px;padding:16px;background:#fff;border:1px solid #dde7df;border-radius:13px;box-shadow:0 8px 22px rgba(40,78,51,.05); }\r\n.metric-grid article em { grid-column:2;color:#87988d;font-size:.68rem;font-style:normal; }\r\n.metric-grid small,.metric-grid strong { display:block; }\r\n.metric-grid small { color:#74877b;font-size:.72rem; }\r\n.metric-grid strong { margin-top:2px;font-size:1.55rem; }\r\n.metric-icon { width:46px;height:46px;display:grid;place-items:center;border-radius:11px;font-size:1.05rem; }\r\n.metric-icon.users { color:#2d7045;background:#e8f3e7; }.metric-icon.listings { color:#846a25;background:#f4edda; }.metric-icon.pending { color:#a05a32;background:#faece3; }.metric-icon.orders { color:#4c6fa5;background:#eaf0f7; }\r\n.workspace-grid { display:grid;grid-template-columns:minmax(0,1.7fr) minmax(220px,.65fr);gap:16px;margin-bottom:16px; }\r\n.data-card { margin-bottom:16px;padding:20px;background:#fff;border:1px solid #dde7df;border-radius:13px;box-shadow:0 8px 22px rgba(40,78,51,.05); }\r\n.card-heading { min-height:50px;display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px; }\r\n.card-heading h2 { margin:4px 0 0;font-size:1.02rem; }\r\n.card-heading button { min-height:34px;padding:0 12px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.table { display:grid; }\r\n.table-row { min-height:68px;display:grid;grid-template-columns:minmax(180px,1.5fr) 90px 80px 76px;align-items:center;gap:10px;border-top:1px solid #edf1ed; }\r\n.identity { display:flex;align-items:center;gap:10px;min-width:0; }\r\n.identity>span { width:36px;height:36px;display:grid;place-items:center;flex:0 0 auto;color:#fff;background:linear-gradient(135deg,#5b9d68,#34794a);border-radius:50%;font-size:.78rem;font-weight:900; }\r\n.identity strong,.identity small { display:block; }\r\n.identity strong { font-size:.78rem; }.identity small { max-width:180px;overflow:hidden;color:#7b8d82;font-size:.66rem;text-overflow:ellipsis; }\r\n.role,.plain,.vip { width:max-content;padding:5px 8px;border-radius:999px;font-size:.65rem;font-weight:800; }\r\n.role { color:#66796d;background:#edf1ee; }.plain { color:#7b8d82;background:#f3f5f3; }.vip { color:#81631d;background:#f4e9c9; }\r\n.status { min-height:30px;color:#34794a;background:#edf6ec;border:0;border-radius:999px;font-size:.65rem;font-weight:800; }.status.off { color:#9a5a49;background:#f8ece8; }.status.active { width:max-content;padding:7px 10px; }\r\n.category-row { min-height:48px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid #edf1ed;font-size:.78rem; }.category-row strong { width:28px;height:28px;display:grid;place-items:center;color:#34794a;background:#edf5ec;border-radius:50%;font-size:.68rem; }\r\n.listing-table { display:grid; }.listing-table article { min-height:72px;display:grid;grid-template-columns:44px minmax(160px,1.5fr) 100px 120px 70px;align-items:center;gap:10px;border-top:1px solid #edf1ed; }\r\n.listing-thumb { width:40px;height:40px;display:grid;place-items:center;color:#34794a;background:#edf5ec;border-radius:8px;font-weight:900; }.listing-table article>div:nth-child(2) strong,.listing-table article>div:nth-child(2) small { display:block; }.listing-table article>div:nth-child(2) strong { font-size:.78rem; }.listing-table article>div:nth-child(2) small { color:#7b8d82;font-size:.66rem; }.listing-table article>span { color:#718077;font-size:.72rem; }.listing-table article>strong { font-size:.76rem; }\r\n.empty { margin:20px 0;color:#7b8d82;text-align:center;font-size:.78rem; }\r\n.panel-error { margin:0 0 16px;padding:12px 14px;color:#8f3329;background:#fff0ed;border:1px solid #f1d2cb;border-radius:9px;font-size:.78rem; }\r\n.panel-note { color:#718176;font-size:.8rem;line-height:1.55; }\r\n.panel-link { display:inline-flex;min-height:40px;align-items:center;padding:0 14px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;text-decoration:none;font-size:.75rem;font-weight:800; }\r\n.panel-filters { display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;margin:0 0 14px; }\r\n.panel-filters label,.inline-field { display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800; }\r\n.panel-filters label:first-child { flex:1 1 240px; }\r\n.panel-filters input,.panel-filters select,.inline-field select,.category-admin-row input { min-height:38px;padding:7px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem; }\r\n.category-create button,.category-admin-row button,.pagination button,.archive-button { min-height:36px;padding:0 11px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.7rem;font-weight:800;cursor:pointer; }\r\n.category-create button:disabled,.category-admin-row button:disabled,.pagination button:disabled,.archive-button:disabled { opacity:.5;cursor:not-allowed; }\r\n.category-admin-row { gap:8px; }\r\n.category-admin-row button:last-child,.archive-button { color:#9a4c40;background:#fff0ed;border-color:#f1d2cb; }\r\n.category-admin-row input { flex:1; }\r\n.admin-user-row { grid-template-columns:minmax(180px,1.5fr) minmax(70px,.6fr) minmax(100px,.8fr) minmax(100px,.8fr) 90px 90px; }\r\n.admin-listings article { grid-template-columns:44px minmax(180px,1.5fr) 90px 110px minmax(110px,.8fr) 54px; }\r\n.admin-form { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:12px;margin:12px 0 18px;padding:16px;background:#f8faf8;border:1px solid #e5ece6;border-radius:10px; }\r\n.admin-form label { display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800; }\r\n.admin-form input,.admin-form select,.admin-form textarea { width:100%;min-height:38px;padding:7px 10px;color:#17362a;background:#fff;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem; }\r\n.admin-form textarea { resize:vertical; }\r\n.admin-form label small { color:#718176;font-size:.62rem;font-weight:500;line-height:1.4; }\r\n.admin-form .field-error,.field-validation-summary { grid-column:1/-1;color:#a33c36;font-size:.72rem;font-weight:600; }\r\n.field-validation-summary { border:1px solid #efc7c4;border-radius:8px;padding:8px 12px;background:#fff7f6; }\r\n.field-validation-summary p { margin:3px 0; }\r\n.agent-form-grid .field-error { color:#a33c36;font-size:.7rem; }\r\n.admin-form>button { min-height:38px;padding:0 12px;color:#fff;background:#34794a;border:0;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.admin-form>button:disabled { opacity:.5;cursor:not-allowed; }\r\n.admin-form .wide { grid-column:span 2; }\r\n.vip-duration { align-items:center; }\r\n.vip-duration label { flex:0 0 150px!important; }\r\n.vip-duration input { width:100%; }\r\n.vip-duration .panel-note { margin:0; }\r\n.product-editor { margin:0 0 18px;padding:16px;background:#f8faf8;border:1px solid #e5ece6;border-radius:10px; }\r\n.product-editor .card-heading { margin-bottom:12px; }\r\n.product-form .check-field { display:flex;align-items:center;gap:8px;min-height:38px; }\r\n.product-form .check-field input { width:auto;min-height:0; }\r\n.product-form button { min-height:38px;padding:0 12px;color:#fff;background:#34794a;border:0;border-radius:8px;font-size:.72rem;font-weight:800; }\r\n.image-manager { margin-top:18px;padding-top:14px;border-top:1px solid #dde7df; }\r\n.image-manager h3 { margin:0 0 12px;font-size:.86rem; }\r\n.image-list { display:flex;flex-wrap:wrap;gap:10px; }\r\n.image-list article { display:grid;grid-template-columns:64px 1fr;align-items:center;gap:6px;max-width:230px;padding:8px;border:1px solid #dde7df;border-radius:9px; }\r\n.image-list img { grid-row:span 3;width:64px;height:58px;object-fit:cover;border-radius:6px; }\r\n.image-list span { font-size:.66rem;color:#718176; }\r\n.image-list button,.image-upload button { min-height:28px;padding:0 8px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:6px;font-size:.64rem;font-weight:800; }\r\n.image-list button:last-child { color:#9a4c40;background:#fff0ed;border-color:#f1d2cb; }\r\n.image-upload { display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:12px; }\r\n.image-upload input { max-width:100%;font-size:.72rem; }\r\n.image-upload button:disabled { opacity:.5; }\r\n.pagination { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;color:#718176;font-size:.72rem; }\r\n.pagination>div { display:flex;gap:8px; }\r\n.profile-value { width:auto!important;height:auto!important;padding:0!important;color:#17362a!important;background:none!important;border-radius:0!important;font-size:.78rem!important; }\r\n.agent-theme .sidebar { background:linear-gradient(160deg,#17382a,#10271e); }.support-theme .sidebar { background:linear-gradient(160deg,#46342d,#261b17); }.agent-theme .account-chip { background:#34794a; }.support-theme .account-chip { background:#9b6b50; }\r\n.panel-header>div:last-child{display:flex;align-items:center;gap:10px}\r\n.add-property,.save-property{min-height:42px;padding:0 14px;color:#fff;background:#557da3;border:0;border-radius:8px;font-size:.75rem;font-weight:900}\r\n.agent-success{margin:-10px 0 14px;padding:12px;color:#34794a;background:#edf6ec;border:1px solid #dbe8dc;border-radius:9px;font-size:.78rem;font-weight:800}\r\n.agent-form-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.agent-form-grid label{display:grid;gap:5px}.agent-form-grid label.wide{grid-column:span 2}.agent-form-grid span{color:#718176;font-size:.68rem;font-weight:800}.agent-form-grid input,.agent-form-grid textarea,.agent-form-grid select{width:100%;min-height:42px;padding:8px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.78rem}.agent-form-grid textarea{resize:vertical}.save-property{margin-top:14px;background:#34794a}\r\n.agent-form-grid input[aria-invalid='true'],.agent-form-grid select[aria-invalid='true'],.agent-form-grid textarea[aria-invalid='true']{border-color:#b3402f;background:#fff8f6;box-shadow:0 0 0 1px rgba(179,64,47,.12)}\r\n.agent-listings article{grid-template-columns:44px minmax(140px,1.3fr) 90px 100px minmax(90px,.7fr) 88px 88px}\r\n.vip-manage-button,.topup-form button,.vip-package button{min-height:36px;padding:0 10px;color:#34794a;background:#edf5ec;border:1px solid #dce9dc;border-radius:8px;font-size:.68rem;font-weight:800;cursor:pointer}\r\n.vip-manage-button:disabled,.topup-form button:disabled,.vip-package button:disabled{opacity:.5;cursor:not-allowed}\r\n.vip-wallet-card .wallet-balance{margin:0 0 8px;color:#17362a;font-size:1.2rem}\r\n.topup-form{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;margin-top:12px}\r\n.topup-form label,.vip-listing-select,.vip-provider-select{display:grid;gap:5px;color:#718176;font-size:.68rem;font-weight:800}\r\n.topup-form input,.topup-form select,.vip-listing-select select,.vip-provider-select select{min-height:38px;padding:7px 10px;color:#17362a;background:#f8faf8;border:1px solid #dde7df;border-radius:8px;font:inherit;font-size:.75rem}\r\n.vip-listing-select,.vip-provider-select{max-width:420px;margin:12px 0}\r\n.vip-package-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:14px}\r\n.vip-package{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:15px;border:1px solid #dde7df;border-radius:11px;background:#fbfcfb}\r\n.vip-package-heading{width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px}\r\n.vip-package h3,.vip-package p{margin:0}\r\n.vip-package h3{font-size:.92rem}.vip-package-heading strong{color:#34794a;font-size:.83rem}\r\n.vip-package>p{min-height:48px;color:#718176;font-size:.75rem;line-height:1.45}\r\n.vip-package dl{display:grid;gap:6px;width:100%;margin:0;font-size:.7rem}\r\n.vip-package dl div{display:flex;justify-content:space-between;gap:8px}.vip-package dt{color:#718176}.vip-package dd{margin:0;text-align:right}\r\n.vip-package .basic-gate{color:#8a6a22;font-size:.69rem;font-weight:800}\r\n.vip-package button{margin-top:auto}.vip-disclaimer{padding:10px 12px;color:#77500d;background:#fff8e6;border:1px solid #f0dfb1;border-radius:8px}\r\n@media(max-width:720px){.agent-form-grid{grid-template-columns:1fr}.agent-form-grid label.wide{grid-column:auto}.panel-header>div:last-child{margin-left:auto}}\r\n@media (max-width:1050px) { .metric-grid{grid-template-columns:repeat(2,1fr)}.workspace-grid{grid-template-columns:1fr}.listing-table article{grid-template-columns:44px minmax(160px,1.5fr) 90px 110px}.listing-table article>.status{display:none} }\r\n@media (max-width:720px) { .panel-layout{grid-template-columns:72px 1fr}.sidebar{padding:18px 8px}.panel-brand{margin-inline:8px}.panel-brand strong,.sidebar nav a:not(.active),.sidebar nav button:not(.active){font-size:0}.sidebar nav a,.sidebar nav button{justify-content:center;padding:0}.sidebar nav a span,.sidebar nav button span{font-size:1.1rem}.metric-grid{grid-template-columns:1fr 1fr}.panel-main{padding:18px 12px 40px}.table-row{grid-template-columns:minmax(150px,1fr) 70px 68px}.table-row>.role{display:none}.listing-table article,.admin-listings article{grid-template-columns:44px 1fr 90px}.listing-table article>span,.admin-listings article>.inline-field,.admin-listings article>button,.agent-listings article>.inline-field,.agent-listings article>.vip-manage-button,.agent-listings article>.archive-button{display:none}.admin-form{grid-template-columns:1fr}.admin-form .wide{grid-column:auto}.product-editor{padding:12px}.admin-user-row{min-width:760px}.table{overflow-x:auto}.admin-listings article{grid-template-columns:44px minmax(130px,1fr) 90px 54px}.pagination{align-items:flex-start;flex-direction:column}.category-admin-row{flex-wrap:wrap}.category-admin-row input{min-width:120px} }\r\n\r\n@media (max-width:720px) {\r\n  .panel-layout { grid-template-columns:minmax(0,1fr); }\r\n  .sidebar { display:grid; grid-template-columns:minmax(0,1fr); gap:10px; padding:12px; }\r\n  .panel-brand { height:auto; min-width:0; margin:0; }\r\n  .panel-brand strong { font-size:.95rem; }\r\n  .sidebar nav { display:flex; flex-wrap:wrap; gap:5px; }\r\n  .sidebar nav a,.sidebar nav button { flex:1 1 30%; min-width:0; justify-content:center; padding:8px 6px; font-size:.72rem; line-height:1.25; text-align:center; white-space:normal; }\r\n  .sidebar nav a:not(.active),.sidebar nav button:not(.active) { font-size:.72rem; }\r\n  .sidebar nav a span,.sidebar nav button span { width:auto; flex:none; font-size:1rem; }\r\n  .panel-main { min-width:0; padding:16px 12px 36px; }\r\n  .panel-header { flex-wrap:wrap; gap:10px; padding-bottom:12px; }\r\n  .panel-header>div:first-child { min-width:0; }\r\n  .panel-header>div:last-child { flex-wrap:wrap; margin-left:auto; }\r\n  .card-heading { flex-wrap:wrap; gap:8px; }\r\n  .card-heading>div { min-width:0; }\r\n  .card-heading button { max-width:100%; min-height:40px; white-space:normal; }\r\n  .panel-error,.agent-success { overflow-wrap:anywhere; }\r\n  .panel-filters label { flex:1 1 100%; min-width:0; }\r\n  .panel-filters input,.panel-filters select { width:100%; min-width:0; max-width:100%; }\r\n  .metric-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }\r\n  .table-row { grid-template-columns:minmax(0,1fr) 64px 60px; gap:6px; }\r\n  .table-row>.role { display:none; }\r\n  .admin-user-row { grid-template-columns:minmax(0,1fr); min-width:0; gap:8px; padding:12px 0; }\r\n  .admin-user-row .identity { grid-column:1; }\r\n  .admin-user-row .identity small { max-width:none; overflow-wrap:anywhere; }\r\n  .admin-user-row>.role { display:block; grid-column:1; }\r\n  .admin-user-row .vip,.admin-user-row .plain { max-width:100%; overflow-wrap:anywhere; }\r\n  .admin-user-row .inline-field { grid-column:1; min-width:0; }\r\n  .admin-user-row .inline-field select { width:100%; min-width:0; }\r\n  .admin-user-row button.status { width:100%; min-height:40px; padding:8px; white-space:normal; }\r\n  .listing-table article,.admin-listings article { grid-template-columns:40px minmax(0,1fr); gap:8px; padding:10px 0; }\r\n  .listing-table article>div:nth-child(2) { grid-column:2; min-width:0; overflow-wrap:anywhere; }\r\n  .listing-table article>span,.listing-table article>strong { display:block; grid-column:1/-1; min-width:0; overflow-wrap:anywhere; }\r\n  .listing-table article>.inline-field,.admin-listings article>.inline-field { display:grid; grid-column:1/-1; min-width:0; }\r\n  .agent-listings article>.vip-manage-button,.agent-listings article>.archive-button,.admin-listings article>button { display:inline-flex; grid-column:1/-1; width:100%; min-height:40px; justify-content:center; }\r\n  .agent-form-grid { grid-template-columns:minmax(0,1fr); }\r\n  .agent-form-grid label.wide { grid-column:auto; }\r\n  .admin-form { grid-template-columns:minmax(0,1fr); }\r\n  .admin-form .wide { grid-column:auto; }\r\n  .product-editor,.data-card { min-width:0; }\r\n  .table { max-width:100%; overflow-x:visible; }\r\n  .category-admin-row { flex-wrap:wrap; }\r\n  .category-admin-row input { min-width:0; }\r\n  .pagination { align-items:flex-start; flex-direction:column; }\r\n  .vip-listing-select,.vip-provider-select { width:100%; max-width:none; }\r\n  .topup-form { display:grid; grid-template-columns:minmax(0,1fr); }\r\n  .topup-form label,.topup-form input,.topup-form select,.topup-form button { width:100%; min-width:0; }\r\n  .vip-package-grid { grid-template-columns:minmax(0,1fr); }\r\n  .vip-package-heading { flex-wrap:wrap; overflow-wrap:anywhere; }\r\n  .vip-package>p { min-height:0; overflow-wrap:anywhere; }\r\n}\r\n\r\n@media (max-width:420px) {\r\n  .sidebar { padding:10px; }\r\n  .sidebar nav a,.sidebar nav button { flex:1 1 calc(50% - 5px); }\r\n  .panel-main { padding:12px 8px 30px; }\r\n  .panel-header h1 { font-size:1.25rem; overflow-wrap:anywhere; }\r\n  .panel-header>div:last-child { width:100%; justify-content:flex-start; margin-left:0; }\r\n  .add-property { min-width:0; max-width:100%; }\r\n  .data-card { padding:14px 12px; }\r\n  .metric-grid { grid-template-columns:minmax(0,1fr); }\r\n  .metric-grid article { min-height:90px; }\r\n  .admin-form,.product-editor { padding:12px; }\r\n  .pagination>div { width:100%; }\r\n  .pagination button { flex:1 1 0; min-width:0; padding-inline:8px; }\r\n  .vip-package { min-width:0; }\r\n}\r\n\r\n.agent-theme {\r\n  --agent-green: #2f7e43;\r\n  --agent-green-dark: #1e5a31;\r\n  --agent-line: #dde8df;\r\n  --agent-soft: #f4f8f4;\r\n  background: #f4f7f4;\r\n}\r\n.agent-theme .sidebar {\r\n  position: sticky;\r\n  top: 0;\r\n  align-self: start;\r\n  height: calc(100dvh - 4.5rem);\r\n  min-height: 650px;\r\n  padding: 28px 16px;\r\n  background:\r\n    radial-gradient(circle at 100% 100%, rgb(169 216 124 / 10%), transparent 12rem),\r\n    linear-gradient(155deg, #17382a 0%, #10271e 100%);\r\n  border-right: 1px solid rgb(255 255 255 / 7%);\r\n}\r\n.agent-theme .panel-brand {\r\n  margin: 0 4px 30px;\r\n  min-height: 52px;\r\n}\r\n.agent-theme .panel-brand span {\r\n  width: 42px;\r\n  height: 42px;\r\n  color: #17382a;\r\n  background: linear-gradient(145deg, #c5e69f, #95c96f);\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 20px rgb(0 0 0 / 18%);\r\n}\r\n.agent-theme .sidebar nav button {\r\n  min-height: 48px;\r\n  border: 1px solid transparent;\r\n  border-radius: 11px;\r\n  transition: color 150ms ease, background 150ms ease, border-color 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme .sidebar nav button:hover {\r\n  color: #fff;\r\n  background: rgb(185 221 150 / 10%);\r\n  border-color: rgb(185 221 150 / 10%);\r\n  transform: translateX(2px);\r\n}\r\n.agent-theme .sidebar nav button.active {\r\n  color: #fff;\r\n  background: rgb(185 221 150 / 16%);\r\n  border-color: rgb(185 221 150 / 12%);\r\n  box-shadow: inset 3px 0 #b9dd96;\r\n}\r\n.agent-theme .panel-main {\r\n  max-width: 1280px;\r\n  width: 100%;\r\n  margin-inline: auto;\r\n  padding: 28px clamp(18px, 3vw, 44px) 64px;\r\n}\r\n.agent-theme .panel-header {\r\n  min-height: 86px;\r\n  align-items: center;\r\n  margin-bottom: 20px;\r\n  padding: 14px 18px;\r\n  background: rgb(255 255 255 / 72%);\r\n  border: 1px solid var(--agent-line);\r\n  border-radius: 15px;\r\n  box-shadow: 0 8px 24px rgb(40 78 51 / 5%);\r\n}\r\n.agent-theme .panel-header h1 { font-size: clamp(1.35rem, 2.4vw, 2rem); }\r\n.agent-theme .add-property {\r\n  min-height: 46px;\r\n  padding-inline: 16px;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border: 1px solid rgb(255 255 255 / 16%);\r\n  border-radius: 10px;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 16%);\r\n  transition: transform 150ms ease, box-shadow 150ms ease;\r\n}\r\n.agent-theme .add-property:hover {\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 11px 22px rgb(47 126 67 / 22%);\r\n}\r\n.agent-theme .account-chip {\r\n  width: 46px;\r\n  height: 46px;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border: 3px solid #edf6ed;\r\n}\r\n.agent-theme .data-card {\r\n  padding: clamp(16px, 3vw, 24px);\r\n  border-color: var(--agent-line);\r\n  border-radius: 16px;\r\n  box-shadow: 0 12px 30px rgb(40 78 51 / 7%);\r\n}\r\n.agent-theme .card-heading {\r\n  align-items: center;\r\n  min-height: 58px;\r\n  margin-bottom: 16px;\r\n  padding-bottom: 12px;\r\n  border-bottom: 1px solid #edf2ee;\r\n}\r\n.agent-theme .card-heading h2 { font-size: 1.15rem; }\r\n.agent-theme .card-heading button,\r\n.agent-theme .media-manage-button,\r\n.agent-theme .vip-manage-button,\r\n.agent-theme .archive-button,\r\n.agent-theme .pagination button {\r\n  min-height: 40px;\r\n  border-radius: 9px;\r\n  transition: background 150ms ease, border-color 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme .agent-form {\r\n  background:\r\n    linear-gradient(180deg, rgb(248 252 248 / 82%), #fff),\r\n    #fff;\r\n  border-top: 3px solid #83bb75;\r\n}\r\n.agent-theme .agent-create-media {\r\n  margin-top: 16px;\r\n  padding: 16px;\r\n  background: #fff;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 13px;\r\n}\r\n.agent-theme .agent-create-media-heading {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 10px;\r\n}\r\n.agent-theme .agent-create-media-heading > span {\r\n  display: grid;\r\n  width: 32px;\r\n  height: 32px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: #34794a;\r\n  border-radius: 50%;\r\n  font-size: .78rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .agent-create-media-heading div {\r\n  display: grid;\r\n  min-width: 0;\r\n  gap: 2px;\r\n}\r\n.agent-theme .agent-create-media-heading small {\r\n  color: #718176;\r\n  line-height: 1.4;\r\n}\r\n.agent-theme .agent-create-actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  margin-top: 14px;\r\n}\r\n.agent-theme .agent-create-actions .image-clear {\r\n  min-height: 46px;\r\n  padding-inline: 16px;\r\n  color: #718176;\r\n  background: #fff;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 10px;\r\n  font: inherit;\r\n  font-size: .78rem;\r\n  font-weight: 800;\r\n  cursor: pointer;\r\n}\r\n.agent-theme .agent-form-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 14px;\r\n  padding: 16px;\r\n  background: #fff;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 13px;\r\n}\r\n.agent-theme .agent-form-grid label {\r\n  min-width: 0;\r\n  gap: 7px;\r\n  padding: 10px;\r\n  background: #fbfdfb;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 11px;\r\n}\r\n.agent-theme .agent-form-grid label.wide { grid-column: span 2; }\r\n.agent-theme .agent-form-grid span {\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n  letter-spacing: .01em;\r\n}\r\n.agent-theme .agent-form-grid input,\r\n.agent-theme .agent-form-grid textarea,\r\n.agent-theme .agent-form-grid select {\r\n  min-height: 46px;\r\n  padding: 9px 11px;\r\n  background-color: #f8faf8;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 9px;\r\n  box-shadow: inset 0 1px 2px rgb(18 54 41 / 2%);\r\n  transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;\r\n}\r\n.agent-theme .agent-form-grid input:focus,\r\n.agent-theme .agent-form-grid textarea:focus,\r\n.agent-theme .agent-form-grid select:focus {\r\n  background: #fff;\r\n  border-color: #3c8b49;\r\n  box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  outline: 0;\r\n}\r\n.agent-theme .save-property {\r\n  min-height: 46px;\r\n  padding-inline: 18px;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border-radius: 10px;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 13%);\r\n}\r\n.agent-theme .agent-image-step,\r\n.agent-theme .agent-media-manager {\r\n  border-top: 3px solid #9bc98a;\r\n}\r\n.agent-theme .agent-image-drop {\r\n  display: grid;\r\n  min-height: 170px;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 7px;\r\n  margin: 14px 0;\r\n  padding: 20px;\r\n  color: #52675a;\r\n  background:\r\n    linear-gradient(135deg, rgb(235 247 234 / 82%), rgb(255 255 255 / 92%)),\r\n    #fff;\r\n  border: 1.5px dashed #a6cba8;\r\n  border-radius: 14px;\r\n  text-align: center;\r\n  cursor: pointer;\r\n  transition: border-color 150ms ease, background 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme .agent-image-drop:hover {\r\n  background: #f5faf4;\r\n  border-color: #3c8b49;\r\n  transform: translateY(-1px);\r\n}\r\n.agent-theme .agent-image-drop input {\r\n  position: absolute;\r\n  width: 1px;\r\n  height: 1px;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n}\r\n.agent-theme .image-drop-icon {\r\n  display: grid;\r\n  width: 48px;\r\n  height: 48px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: linear-gradient(145deg, #68ad72, #276d3b);\r\n  border-radius: 50%;\r\n  box-shadow: 0 8px 18px rgb(47 126 67 / 16%);\r\n  font-size: 1.35rem;\r\n}\r\n.agent-theme .agent-image-drop strong { color: #17362a; font-size: .92rem; }\r\n.agent-theme .agent-image-drop small { color: #718176; font-size: .72rem; }\r\n.agent-theme .agent-media-summary {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n  color: #718176;\r\n  font-size: .78rem;\r\n}\r\n.agent-theme .agent-media-summary span {\r\n  min-width: 58px;\r\n  padding: 7px 9px;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border-radius: 999px;\r\n  font-weight: 900;\r\n  text-align: center;\r\n}\r\n.agent-theme .agent-media-summary p { margin: 0; }\r\n.agent-theme .agent-image-grid,\r\n.agent-theme .agent-preview-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 10px;\r\n}\r\n.agent-theme .agent-image-card {\r\n  position: relative;\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  background: #fff;\r\n  border: 1px solid #dde7df;\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 20px rgb(40 78 51 / 6%);\r\n}\r\n.agent-theme .agent-image-card.is-main {\r\n  border: 2px solid #83b96f;\r\n  box-shadow: 0 10px 24px rgb(47 126 67 / 12%);\r\n}\r\n.agent-theme .agent-image-card > img {\r\n  width: 100%;\r\n  height: 150px;\r\n  display: block;\r\n  object-fit: cover;\r\n}\r\n.agent-theme .agent-main-badge {\r\n  position: absolute;\r\n  top: 8px;\r\n  left: 8px;\r\n  padding: 5px 8px;\r\n  color: #17362a;\r\n  background: #c7dd73;\r\n  border-radius: 999px;\r\n  font-size: .64rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .agent-image-card .agent-image-actions {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 6px;\r\n  padding: 8px;\r\n}\r\n.agent-theme .agent-image-card button,\r\n.agent-theme .agent-image-actions button {\r\n  min-height: 38px;\r\n  padding: 7px 8px;\r\n  color: #34794a;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 8px;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n}\r\n.agent-theme .agent-image-card button:disabled { opacity: .5; cursor: not-allowed; }\r\n.agent-theme .agent-image-card .image-delete,\r\n.agent-theme .image-clear {\r\n  color: #99483d;\r\n  background: #fff1ee;\r\n  border-color: #f0d1cb;\r\n}\r\n.agent-theme .agent-media-empty {\r\n  grid-column: 1 / -1;\r\n  min-height: 150px;\r\n  display: grid;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 8px;\r\n  color: #718176;\r\n  background: #f8faf8;\r\n  border: 1px dashed #cfddd2;\r\n  border-radius: 12px;\r\n}\r\n.agent-theme .agent-media-empty span { font-size: 1.5rem; color: #34794a; }\r\n.agent-theme .agent-preview-grid img {\r\n  width: 100%;\r\n  height: 130px;\r\n  object-fit: cover;\r\n  border: 1px solid #dde7df;\r\n  border-radius: 10px;\r\n}\r\n.agent-theme .agent-upload-actions {\r\n  display: flex;\r\n  gap: 8px;\r\n  margin-top: 12px;\r\n}\r\n.agent-theme .agent-upload-actions button { min-width: 160px; }\r\n.agent-theme .listing-table article {\r\n  margin: 8px 0;\r\n  padding: 10px;\r\n  border: 1px solid #edf2ee;\r\n  border-radius: 12px;\r\n  background: #fff;\r\n}\r\n.agent-theme .listing-thumb {\r\n  width: 48px;\r\n  height: 48px;\r\n  border-radius: 10px;\r\n  background: linear-gradient(145deg, #edf6ec, #dfeee1);\r\n}\r\n.agent-theme .media-manage-button {\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n}\r\n.agent-theme .metric-grid article {\r\n  border-radius: 15px;\r\n  box-shadow: 0 10px 24px rgb(40 78 51 / 6%);\r\n}\r\n.agent-theme .agent-empty-state {\r\n  grid-column: 1 / -1;\r\n  min-height: 260px;\r\n  display: grid;\r\n  place-items: center;\r\n  align-content: center;\r\n  gap: 8px;\r\n  padding: 28px 18px;\r\n  text-align: center;\r\n  background:\r\n    radial-gradient(circle at 50% 0, rgb(169 216 124 / 14%), transparent 10rem),\r\n    linear-gradient(145deg, #fbfdfb, #f4f8f4);\r\n  border: 1px dashed #c7dac9;\r\n  border-radius: 14px;\r\n}\r\n.agent-theme .agent-empty-icon {\r\n  display: grid;\r\n  width: 62px;\r\n  height: 62px;\r\n  place-items: center;\r\n  color: #34794a;\r\n  background: #e7f3e7;\r\n  border: 1px solid #d1e3d2;\r\n  border-radius: 18px;\r\n  box-shadow: 0 10px 24px rgb(47 126 67 / 10%);\r\n  font-size: 1.45rem;\r\n}\r\n.agent-theme .agent-empty-state strong {\r\n  margin-top: 6px;\r\n  color: #17362a;\r\n  font-size: 1.02rem;\r\n}\r\n.agent-theme .agent-empty-state p {\r\n  max-width: 36rem;\r\n  margin: 0;\r\n  color: #718176;\r\n  font-size: .82rem;\r\n  line-height: 1.55;\r\n}\r\n.agent-theme .agent-empty-state .save-property {\r\n  margin-top: 10px;\r\n}\r\n\r\n.agent-theme .vip-wallet-card {\r\n  overflow: hidden;\r\n  background:\r\n    radial-gradient(circle at 92% 18%, rgb(169 216 124 / 14%), transparent 18rem),\r\n    linear-gradient(145deg, #fff, #f7faf7);\r\n  border-top: 3px solid #7aae66;\r\n}\r\n.agent-theme .vip-wallet-layout {\r\n  display: grid;\r\n  grid-template-columns: minmax(220px, .55fr) minmax(320px, 1fr);\r\n  align-items: stretch;\r\n  gap: 14px;\r\n}\r\n.agent-theme .wallet-balance-card {\r\n  display: grid;\r\n  align-content: center;\r\n  min-width: 0;\r\n  min-height: 180px;\r\n  padding: 22px;\r\n  color: #fff;\r\n  background:\r\n    radial-gradient(circle at 90% 15%, rgb(169 216 124 / 24%), transparent 8rem),\r\n    linear-gradient(145deg, #17382a, #225a36);\r\n  border: 1px solid rgb(255 255 255 / 10%);\r\n  border-radius: 14px;\r\n  box-shadow: 0 14px 30px rgb(23 54 42 / 14%);\r\n}\r\n.agent-theme .wallet-balance-card > span {\r\n  color: #b9dd96;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n  letter-spacing: .12em;\r\n  text-transform: uppercase;\r\n}\r\n.agent-theme .wallet-balance-card > strong {\r\n  margin: 8px 0;\r\n  font-size: clamp(2rem, 5vw, 3.2rem);\r\n  line-height: 1;\r\n  letter-spacing: -.04em;\r\n}\r\n.agent-theme .wallet-balance-card > strong small {\r\n  font-size: .72rem;\r\n  letter-spacing: 0;\r\n}\r\n.agent-theme .wallet-balance-card > small {\r\n  max-width: 28rem;\r\n  color: #bed0c4;\r\n  font-size: .72rem;\r\n  line-height: 1.5;\r\n}\r\n.agent-theme .topup-form {\r\n  display: grid;\r\n  grid-template-columns: minmax(180px, 1fr) minmax(160px, .8fr);\r\n  align-items: end;\r\n  gap: 12px;\r\n  margin: 0;\r\n  padding: 20px;\r\n  background:\r\n    linear-gradient(145deg, rgb(255 255 255 / 96%), rgb(248 251 248 / 96%)),\r\n    #fff;\r\n  border: 1px solid #e4ece5;\r\n  border-radius: 16px;\r\n  box-shadow: 0 10px 26px rgb(40 78 51 / 5%);\r\n}\r\n.agent-theme .topup-amount-field,\r\n.agent-theme .topup-provider-field {\r\n  min-width: 0;\r\n  display: grid;\r\n  gap: 7px;\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .topup-input-shell {\r\n  display: grid;\r\n  grid-template-columns: 42px minmax(0, 1fr);\r\n  align-items: center;\r\n  min-height: 58px;\r\n  background: #fff;\r\n  border: 1px solid #cfe0d2;\r\n  border-radius: 11px;\r\n  overflow: hidden;\r\n  transition: border-color 150ms ease, box-shadow 150ms ease;\r\n}\r\n.agent-theme .topup-input-shell:focus-within {\r\n  border-color: #34794a;\r\n  box-shadow: 0 0 0 4px rgb(52 121 74 / 10%);\r\n}\r\n.agent-theme .topup-input-shell > span {\r\n  display: grid;\r\n  height: 100%;\r\n  place-items: center;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border-right: 1px solid #dce9dc;\r\n  font-size: 1.05rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .topup-input-shell input {\r\n  min-width: 0;\r\n  width: 100%;\r\n  height: 56px;\r\n  padding: 0 13px;\r\n  color: #17362a;\r\n  background: #fff;\r\n  border: 0;\r\n  border-radius: 0;\r\n  font: inherit;\r\n  font-size: 1.18rem;\r\n  font-weight: 800;\r\n  outline: 0;\r\n  box-shadow: none;\r\n}\r\n.agent-theme .topup-provider-field app-custom-select {\r\n  display: block;\r\n}\r\n.agent-theme .topup-provider-field .custom-select-trigger {\r\n  min-height: 58px;\r\n  border-color: #cfe0d2;\r\n  border-radius: 11px;\r\n  background: #fff;\r\n  font-size: .86rem;\r\n}\r\n.agent-theme .topup-form label {\r\n  min-width: 0;\r\n  color: #52675a;\r\n  font-size: .72rem;\r\n}\r\n.agent-theme .topup-form input {\r\n  width: 100%;\r\n  min-height: 46px;\r\n  padding: 9px 11px;\r\n  color: #17362a;\r\n  background: #fbfdfb;\r\n  border: 1px solid #dce7de;\r\n  border-radius: 9px;\r\n  font: inherit;\r\n  font-size: .82rem;\r\n}\r\n.agent-theme .topup-form input:focus {\r\n  border-color: #3c8b49;\r\n  box-shadow: 0 0 0 3px rgb(60 139 73 / 10%);\r\n  outline: 0;\r\n}\r\n.agent-theme .topup-presets {\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: 4px;\r\n  padding-top: 12px;\r\n  border-top: 1px solid #edf2ee;\r\n}\r\n.agent-theme .topup-presets button {\r\n  min-width: 82px;\r\n  min-height: 40px;\r\n  padding: 8px 12px;\r\n  color: #276d3b;\r\n  background: #f7faf7;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 999px;\r\n  font: inherit;\r\n  font-size: .72rem;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n  transition: background 150ms ease, border-color 150ms ease, color 150ms ease;\r\n}\r\n.agent-theme .topup-presets button:hover,\r\n.agent-theme .topup-presets button.is-active {\r\n  color: #fff;\r\n  background: #34794a;\r\n  border-color: #34794a;\r\n}\r\n.agent-theme .topup-inline-error {\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 9px;\r\n  margin: 2px 0 0;\r\n  padding: 12px 14px;\r\n  color: #873d34;\r\n  background: #fff5f2;\r\n  border: 1px solid #f0d1ca;\r\n  border-left: 3px solid #b65a4b;\r\n  border-radius: 10px;\r\n  font-size: .78rem;\r\n  font-weight: 700;\r\n  line-height: 1.45;\r\n}\r\n.agent-theme .topup-inline-error > span {\r\n  display: grid;\r\n  width: 20px;\r\n  height: 20px;\r\n  flex: 0 0 20px;\r\n  place-items: center;\r\n  color: #fff;\r\n  background: #b65a4b;\r\n  border-radius: 50%;\r\n  font-size: .68rem;\r\n  font-weight: 900;\r\n}\r\n.agent-theme .wallet-topup-button {\r\n  grid-column: 1 / -1;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 9px;\r\n  min-height: 52px;\r\n  margin-top: 2px;\r\n  padding: 11px 18px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #34794a, #1f6037);\r\n  border: 1px solid #1f6037;\r\n  border-radius: 11px;\r\n  box-shadow: 0 10px 22px rgb(47 126 67 / 16%);\r\n  font: inherit;\r\n  font-size: .82rem;\r\n  font-weight: 900;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  transition: background 150ms ease, box-shadow 150ms ease, transform 150ms ease;\r\n}\r\n.agent-theme .wallet-topup-button:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #3e8952, #276d3b);\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 13px 26px rgb(47 126 67 / 20%);\r\n}\r\n.agent-theme .wallet-topup-button svg {\r\n  width: 18px;\r\n  height: 18px;\r\n  fill: none;\r\n  stroke: currentColor;\r\n  stroke-width: 1.8;\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n}\r\n.agent-theme .wallet-topup-button:disabled {\r\n  color: #d8e2da;\r\n  background: #96a99d;\r\n  border-color: #96a99d;\r\n  box-shadow: none;\r\n  cursor: not-allowed;\r\n}\r\n.agent-theme .vip-disclaimer {\r\n  color: #665020;\r\n  background: #fff8e8;\r\n  border: 1px solid #eedcaf;\r\n  border-radius: 10px;\r\n}\r\n.agent-theme .vip-selection-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 12px;\r\n  margin: 14px 0;\r\n}\r\n.agent-theme .vip-listing-select,\r\n.agent-theme .vip-provider-select {\r\n  min-width: 0;\r\n  max-width: none;\r\n  margin: 0;\r\n  padding: 12px;\r\n  background: #fbfdfb;\r\n  border: 1px solid #e4ece5;\r\n  border-radius: 12px;\r\n}\r\n.agent-theme .vip-package-grid {\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 14px;\r\n}\r\n.agent-theme .vip-package {\r\n  position: relative;\r\n  min-width: 0;\r\n  min-height: 250px;\r\n  padding: 18px;\r\n  background:\r\n    linear-gradient(145deg, #fff, #fbfdfb),\r\n    #fff;\r\n  border: 1px solid #dfe9e1;\r\n  border-top: 3px solid #91b77e;\r\n  border-radius: 14px;\r\n  box-shadow: 0 10px 24px rgb(40 78 51 / 6%);\r\n  transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;\r\n}\r\n.agent-theme .vip-package:hover {\r\n  transform: translateY(-3px);\r\n  border-color: #b7ceb7;\r\n  box-shadow: 0 16px 32px rgb(40 78 51 / 10%);\r\n}\r\n.agent-theme .vip-package[data-level='1'],\r\n.agent-theme .vip-package[data-level='2'] {\r\n  border-top-color: #b38b2c;\r\n}\r\n.agent-theme .vip-package[data-level='3'],\r\n.agent-theme .vip-package[data-level='4'] {\r\n  border-top-color: #17382a;\r\n  background:\r\n    radial-gradient(circle at 100% 0, rgb(169 216 124 / 10%), transparent 9rem),\r\n    linear-gradient(145deg, #fff, #f7faf7);\r\n}\r\n.agent-theme .vip-package-heading {\r\n  align-items: flex-start;\r\n  margin-bottom: 8px;\r\n}\r\n.agent-theme .vip-package-heading h3 {\r\n  color: #17362a;\r\n  font-size: 1.05rem;\r\n}\r\n.agent-theme .vip-package-heading strong {\r\n  min-width: max-content;\r\n  color: #276d3b;\r\n  background: #edf5ec;\r\n  border: 1px solid #dce9dc;\r\n  border-radius: 999px;\r\n  padding: 5px 8px;\r\n  font-size: .72rem;\r\n}\r\n.agent-theme .vip-package > p {\r\n  min-height: 58px;\r\n  color: #64756b;\r\n  line-height: 1.5;\r\n}\r\n.agent-theme .vip-package dl {\r\n  padding: 10px 0;\r\n  border-top: 1px solid #edf2ee;\r\n  border-bottom: 1px solid #edf2ee;\r\n}\r\n.agent-theme .vip-package dl div {\r\n  min-width: 0;\r\n}\r\n.agent-theme .vip-package dd {\r\n  max-width: 60%;\r\n  overflow-wrap: anywhere;\r\n}\r\n.agent-theme .vip-package .save-property,\r\n.agent-theme .vip-package button {\r\n  width: 100%;\r\n  min-height: 44px;\r\n  margin-top: 14px;\r\n  color: #fff;\r\n  background: linear-gradient(135deg, #34794a, #225a36);\r\n  border: 1px solid #225a36;\r\n  border-radius: 9px;\r\n  box-shadow: 0 7px 16px rgb(47 126 67 / 12%);\r\n  font-size: .76rem;\r\n  font-weight: 900;\r\n  opacity: 1;\r\n}\r\n.agent-theme .vip-package button:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #3e8952, #276d3b);\r\n  transform: translateY(-1px);\r\n}\r\n.agent-theme .vip-package button:disabled {\r\n  color: #edf3ef;\r\n  background: #9aa9a0;\r\n  border-color: #9aa9a0;\r\n  box-shadow: none;\r\n  cursor: not-allowed;\r\n}\r\n\r\n@media (max-width: 720px) {\r\n  .agent-theme .sidebar {\r\n    position: relative;\r\n    height: auto;\r\n    min-height: 0;\r\n  }\r\n  .agent-theme .agent-form-grid { grid-template-columns: 1fr; }\r\n  .agent-theme .agent-form-grid label.wide { grid-column: auto; }\r\n  .agent-theme .agent-image-grid,\r\n  .agent-theme .agent-preview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .agent-theme .agent-upload-actions { flex-direction: column; }\r\n  .agent-theme .agent-upload-actions button { width: 100%; min-width: 0; }\r\n  .agent-theme .panel-header { padding: 12px; }\r\n  .agent-theme .media-manage-button { display: inline-flex !important; }\r\n  .agent-theme .vip-wallet-layout { grid-template-columns: 1fr; }\r\n  .agent-theme .topup-form { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .agent-theme .wallet-topup-button { grid-column: 1 / -1; width: 100%; }\r\n  .agent-theme .vip-selection-grid { grid-template-columns: 1fr; }\r\n  .agent-theme .vip-package-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n}\r\n@media (max-width: 420px) {\r\n  .agent-theme .agent-image-grid,\r\n  .agent-theme .agent-preview-grid { grid-template-columns: 1fr; }\r\n  .agent-theme .agent-image-card > img { height: 190px; }\r\n  .agent-theme .agent-media-summary { align-items: flex-start; flex-direction: column; }\r\n  .agent-theme .agent-image-drop { min-height: 150px; }\r\n  .agent-theme .agent-create-actions { display: grid; grid-template-columns: 1fr; }\r\n  .agent-theme .agent-create-actions button { width: 100%; margin: 0; }\r\n  .agent-theme .topup-form { grid-template-columns: 1fr; }\r\n  .agent-theme .topup-presets { justify-content: center; }\r\n  .agent-theme .topup-presets button { flex: 1 1 72px; min-width: 72px; }\r\n  .agent-theme .wallet-topup-button { grid-column: auto; }\r\n  .agent-theme .vip-package-grid { grid-template-columns: 1fr; }\r\n  .agent-theme .vip-package { min-height: 0; }\r\n  .agent-theme .vip-package > p { min-height: 0; }\r\n}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AgentPanelComponent, { className: "AgentPanelComponent", filePath: "src/app/components/panels/agent-panel.ts", lineNumber: 72 }); })();
