import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { distinctUntilChanged } from 'rxjs';
import { AuthService } from '../../services/auth';
import { LocalizationService } from '../../services/localization';
import { SupportMessagesService } from '../../services/support-messages';
import { LoginComponent } from '../login/login';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _c0 = a0 => ({ reason: a0 });
const _c1 = (a0, a1) => ({ page: a0, total: a1 });
const _forTrack0 = ($index, $item) => $item.id;
function SupportMessengerComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 3)(1, "span", 5);
    i0.ɵɵtext(2, "\u2709");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h3", 6);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 7)(8, "button", 8);
    i0.ɵɵlistener("click", function SupportMessengerComponent_Conditional_9_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.loginModalOpen.set(true)); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "a", 9);
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.signInTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.signInText"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.i18n.t("supportChat.signIn"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.i18n.t("supportChat.register"), " ");
} }
function SupportMessengerComponent_Conditional_10_Conditional_0_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const delivery_r3 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.format("supportChat.notificationReason", i0.ɵɵpureFunction1(1, _c0, delivery_r3.reason)));
} }
function SupportMessengerComponent_Conditional_10_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 18)(1, "p");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, SupportMessengerComponent_Conditional_10_Conditional_0_Conditional_3_Template, 2, 3, "small");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const delivery_r3 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("notice-failed", !delivery_r3.sent);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t(delivery_r3.sent ? "supportChat.notificationSent" : "supportChat.notificationFailed"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(!delivery_r3.sent && delivery_r3.reason ? 3 : -1);
} }
function SupportMessengerComponent_Conditional_10_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function SupportMessengerComponent_Conditional_10_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 13)(1, "h3", 19);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "form", 20);
    i0.ɵɵlistener("ngSubmit", function SupportMessengerComponent_Conditional_10_Conditional_3_Template_form_ngSubmit_3_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.createConversation()); });
    i0.ɵɵelementStart(4, "label")(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "input", 21);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function SupportMessengerComponent_Conditional_10_Conditional_3_Template_input_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.subject.set($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "label")(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "textarea", 22);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function SupportMessengerComponent_Conditional_10_Conditional_3_Template_textarea_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.message.set($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "button", 23);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.newConversation"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.subject"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r1.subject())("placeholder", ctx_r1.i18n.t("supportChat.subjectHint"));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.message"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r1.message())("placeholder", ctx_r1.i18n.t("supportChat.messageHint"));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", !ctx_r1.canSend());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.sending() ? ctx_r1.i18n.t("supportChat.sending") : ctx_r1.i18n.t("supportChat.send"), " ");
} }
function SupportMessengerComponent_Conditional_10_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.loading"));
} }
function SupportMessengerComponent_Conditional_10_Conditional_8_For_2_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "small", 32);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conversation_r6 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.senderName(conversation_r6.ownerFirstName, conversation_r6.ownerLastName));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(conversation_r6.ownerEmail);
} }
function SupportMessengerComponent_Conditional_10_Conditional_8_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 27);
    i0.ɵɵlistener("click", function SupportMessengerComponent_Conditional_10_Conditional_8_For_2_Template_button_click_0_listener() { const conversation_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.openConversation(conversation_r6)); });
    i0.ɵɵconditionalCreate(1, SupportMessengerComponent_Conditional_10_Conditional_8_For_2_Conditional_1_Template, 4, 2);
    i0.ɵɵelementStart(2, "span", 28);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small", 29);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span", 30)(7, "span", 31);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "time");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const conversation_r6 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("selected", ctx_r1.selectedId() === conversation_r6.id);
    i0.ɵɵattribute("aria-current", ctx_r1.selectedId() === conversation_r6.id ? "true" : null);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.isStaffInbox() ? 1 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(conversation_r6.subject);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(conversation_r6.lastMessagePreview);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("answered", conversation_r6.status === "Answered");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusLabel(conversation_r6.status), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(conversation_r6.lastMessageAt));
} }
function SupportMessengerComponent_Conditional_10_Conditional_8_ForEmpty_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.noConversations"));
} }
function SupportMessengerComponent_Conditional_10_Conditional_8_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 26)(1, "button", 33);
    i0.ɵɵlistener("click", function SupportMessengerComponent_Conditional_10_Conditional_8_Conditional_4_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.changePage(-1)); });
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 33);
    i0.ɵɵlistener("click", function SupportMessengerComponent_Conditional_10_Conditional_8_Conditional_4_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.changePage(1)); });
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.page() <= 1 || ctx_r1.loadingList());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.i18n.t("common.previous"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.format("common.pageOf", i0.ɵɵpureFunction2(5, _c1, ctx_r1.page(), ctx_r1.pageCount())));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.page() >= ctx_r1.pageCount() || ctx_r1.loadingList());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.i18n.t("common.next"), " ");
} }
function SupportMessengerComponent_Conditional_10_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 24);
    i0.ɵɵrepeaterCreate(1, SupportMessengerComponent_Conditional_10_Conditional_8_For_2_Template, 11, 10, "button", 25, _forTrack0, false, SupportMessengerComponent_Conditional_10_Conditional_8_ForEmpty_3_Template, 2, 1, "p", 17);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, SupportMessengerComponent_Conditional_10_Conditional_8_Conditional_4_Template, 7, 8, "div", 26);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.conversations());
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.totalCount() > ctx_r1.pageSize ? 4 : -1);
} }
function SupportMessengerComponent_Conditional_10_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.loadingThread"));
} }
function SupportMessengerComponent_Conditional_10_Conditional_11_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conversation_r9 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r1.senderName(conversation_r9.ownerFirstName, conversation_r9.ownerLastName), " \u00B7 ", conversation_r9.ownerEmail);
} }
function SupportMessengerComponent_Conditional_10_Conditional_11_For_9_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 40);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r10 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r10.senderEmail);
} }
function SupportMessengerComponent_Conditional_10_Conditional_11_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 39)(1, "header")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "time");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(8, SupportMessengerComponent_Conditional_10_Conditional_11_For_9_Conditional_8_Template, 2, 1, "small", 40);
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r10 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("staff-message", item_r10.senderRole === "Support" || item_r10.senderRole === "Admin");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.senderName(item_r10.senderFirstName, item_r10.senderLastName));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.roleName(item_r10.senderRole));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(item_r10.createdAt));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.isStaffInbox() && item_r10.senderEmail ? 8 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r10.message);
} }
function SupportMessengerComponent_Conditional_10_Conditional_11_ForEmpty_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.noMessages"));
} }
function SupportMessengerComponent_Conditional_10_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "header", 34)(1, "div")(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, SupportMessengerComponent_Conditional_10_Conditional_11_Conditional_4_Template, 2, 2, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span", 31);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 35);
    i0.ɵɵrepeaterCreate(8, SupportMessengerComponent_Conditional_10_Conditional_11_For_9_Template, 11, 7, "article", 36, _forTrack0, false, SupportMessengerComponent_Conditional_10_Conditional_11_ForEmpty_10_Template, 2, 1, "p", 17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "form", 37);
    i0.ɵɵlistener("ngSubmit", function SupportMessengerComponent_Conditional_10_Conditional_11_Template_form_ngSubmit_11_listener() { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.sendReply()); });
    i0.ɵɵelementStart(12, "label")(13, "span");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "textarea", 38);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function SupportMessengerComponent_Conditional_10_Conditional_11_Template_textarea_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.reply.set($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "button", 23);
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const conversation_r9 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(conversation_r9.subject);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.isStaffInbox() ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("answered", conversation_r9.status === "Answered");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusLabel(conversation_r9.status), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(conversation_r9.messages);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.message"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngModel", ctx_r1.reply())("placeholder", ctx_r1.i18n.t("supportChat.messageHint"));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", !ctx_r1.canReply());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.sending() ? ctx_r1.i18n.t("supportChat.sending") : ctx_r1.i18n.t("supportChat.sendReply"), " ");
} }
function SupportMessengerComponent_Conditional_10_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("supportChat.chooseConversation"));
} }
function SupportMessengerComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, SupportMessengerComponent_Conditional_10_Conditional_0_Template, 4, 4, "div", 10);
    i0.ɵɵconditionalCreate(1, SupportMessengerComponent_Conditional_10_Conditional_1_Template, 2, 1, "p", 11);
    i0.ɵɵelementStart(2, "div", 12);
    i0.ɵɵconditionalCreate(3, SupportMessengerComponent_Conditional_10_Conditional_3_Template, 14, 9, "section", 13);
    i0.ɵɵelementStart(4, "section", 14)(5, "h3");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, SupportMessengerComponent_Conditional_10_Conditional_7_Template, 2, 1, "p", 15)(8, SupportMessengerComponent_Conditional_10_Conditional_8_Template, 5, 2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "section", 16);
    i0.ɵɵconditionalCreate(10, SupportMessengerComponent_Conditional_10_Conditional_10_Template, 2, 1, "p", 15)(11, SupportMessengerComponent_Conditional_10_Conditional_11_Template, 18, 11)(12, SupportMessengerComponent_Conditional_10_Conditional_12_Template, 2, 1, "p", 17);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    let tmp_1_0;
    let tmp_8_0;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵconditional((tmp_1_0 = ctx_r1.notification()) ? 0 : -1, tmp_1_0);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.error() ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("inbox-mode", ctx_r1.isStaffInbox());
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.isStaffInbox() ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r1.i18n.t("supportChat.conversations"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.isStaffInbox() ? ctx_r1.i18n.t("supportChat.inbox") : ctx_r1.i18n.t("supportChat.conversations"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.loadingList() ? 7 : 8);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.loadingThread() ? 10 : (tmp_8_0 = ctx_r1.selected()) ? 11 : 12, tmp_8_0);
} }
function SupportMessengerComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 4)(1, "button", 41);
    i0.ɵɵlistener("click", function SupportMessengerComponent_Conditional_11_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeLogin()); });
    i0.ɵɵtext(2, "\u00D7");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "app-login", 42);
    i0.ɵɵlistener("close", function SupportMessengerComponent_Conditional_11_Template_app_login_close_3_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeLogin()); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-label", ctx_r1.i18n.t("supportChat.signInTitle"));
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r1.i18n.t("dialog.close"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("modal", true);
} }
const PAGE_SIZE = 20;
export class SupportMessengerComponent {
    auth = inject(AuthService);
    i18n = inject(LocalizationService);
    support = inject(SupportMessagesService);
    destroyRef = inject(DestroyRef);
    isStaffInbox = computed(() => ['admin', 'support'].includes(this.auth.currentRole()?.trim().toLowerCase() ?? ''), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isStaffInbox" }] : /* istanbul ignore next */ []));
    title = computed(() => this.isStaffInbox()
        ? this.i18n.t('supportChat.inbox')
        : this.i18n.t('supportChat.title'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    conversations = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "conversations" }] : /* istanbul ignore next */ []));
    selected = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    selectedId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedId" }] : /* istanbul ignore next */ []));
    loadingList = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loadingList" }] : /* istanbul ignore next */ []));
    loadingThread = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loadingThread" }] : /* istanbul ignore next */ []));
    sending = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sending" }] : /* istanbul ignore next */ []));
    page = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageSize = PAGE_SIZE;
    totalCount = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totalCount" }] : /* istanbul ignore next */ []));
    subject = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subject" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    reply = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "reply" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    notification = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "notification" }] : /* istanbul ignore next */ []));
    loginModalOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loginModalOpen" }] : /* istanbul ignore next */ []));
    pageCount = computed(() => Math.max(1, Math.ceil(this.totalCount() / PAGE_SIZE)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    authGeneration = 0;
    constructor() {
        this.auth.hasValidSession();
        toObservable(this.auth.isAuthenticated)
            .pipe(distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
            .subscribe(authenticated => {
            if (authenticated) {
                const generation = ++this.authGeneration;
                this.loadConversations(1, generation);
            }
            else {
                this.authGeneration++;
                this.conversations.set([]);
                this.selected.set(null);
                this.selectedId.set(null);
                this.totalCount.set(0);
                this.page.set(1);
                this.loadingList.set(false);
                this.loadingThread.set(false);
                this.sending.set(false);
                this.notification.set(null);
                this.error.set('');
            }
        });
    }
    canSend() {
        return !this.sending() &&
            !!this.subject().trim() &&
            this.subject().trim().length <= 120 &&
            !!this.message().trim() &&
            this.message().trim().length <= 5000;
    }
    canReply() {
        return !this.sending() && !!this.reply().trim() && this.reply().trim().length <= 5000;
    }
    createConversation() {
        if (!this.auth.hasValidSession() || this.isStaffInbox() || !this.canSend())
            return;
        const generation = this.authGeneration;
        this.sending.set(true);
        this.error.set('');
        this.notification.set(null);
        this.support.create(this.subject().trim(), this.message().trim())
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: result => {
                if (generation !== this.authGeneration || !this.auth.hasValidSession())
                    return;
                this.sending.set(false);
                this.subject.set('');
                this.message.set('');
                this.setNotification(result);
                this.selected.set({ ...result.conversation, messages: [result.sentMessage] });
                this.selectedId.set(result.conversation.id);
                this.loadConversations(1);
            },
            error: error => {
                if (generation !== this.authGeneration)
                    return;
                this.sending.set(false);
                this.error.set(this.i18n.apiError(error, 'supportChat.errors.create'));
            }
        });
    }
    openConversation(conversation) {
        if (!this.auth.hasValidSession())
            return;
        const generation = this.authGeneration;
        this.selectedId.set(conversation.id);
        this.selected.set(null);
        this.loadingThread.set(true);
        this.error.set('');
        this.support.conversation(conversation.id)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: details => {
                if (generation !== this.authGeneration || !this.auth.hasValidSession())
                    return;
                this.selected.set(details);
                this.loadingThread.set(false);
            },
            error: error => {
                if (generation !== this.authGeneration)
                    return;
                this.loadingThread.set(false);
                this.error.set(this.i18n.apiError(error, 'supportChat.errors.thread'));
            }
        });
    }
    sendReply() {
        const conversation = this.selected();
        if (!conversation || !this.auth.hasValidSession() || !this.canReply())
            return;
        const generation = this.authGeneration;
        this.sending.set(true);
        this.error.set('');
        this.notification.set(null);
        this.support.reply(conversation.id, this.reply().trim())
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: result => {
                if (generation !== this.authGeneration || !this.auth.hasValidSession())
                    return;
                this.sending.set(false);
                this.reply.set('');
                this.selected.set({
                    ...result.conversation,
                    messages: [...conversation.messages, result.sentMessage]
                });
                this.setNotification(result);
                this.loadConversations(this.page());
            },
            error: error => {
                if (generation !== this.authGeneration)
                    return;
                this.sending.set(false);
                this.error.set(this.i18n.apiError(error, 'supportChat.errors.reply'));
            }
        });
    }
    changePage(direction) {
        const next = this.page() + direction;
        if (next < 1 || next > this.pageCount())
            return;
        this.loadConversations(next);
    }
    closeLogin() {
        this.loginModalOpen.set(false);
    }
    senderName(firstName, lastName) {
        return [firstName, lastName].filter(Boolean).join(' ') || this.i18n.t('supportChat.owner');
    }
    statusLabel(status) {
        if (status === 'Answered')
            return this.i18n.t('supportChat.statusAnswered');
        if (status === 'Open')
            return this.i18n.t('supportChat.statusOpen');
        return status;
    }
    formatDate(value) {
        if (!value)
            return '—';
        const date = new Date(value);
        if (!Number.isFinite(date.getTime()))
            return '—';
        return new Intl.DateTimeFormat(this.i18n.language(), {
            dateStyle: 'medium',
            timeStyle: 'short'
        }).format(date);
    }
    loadConversations(page, generation = this.authGeneration) {
        if (!this.auth.hasValidSession())
            return;
        this.loadingList.set(true);
        this.error.set('');
        this.support.list(page, PAGE_SIZE)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: result => {
                if (generation !== this.authGeneration || !this.auth.hasValidSession())
                    return;
                this.conversations.set(result.items ?? []);
                this.page.set(result.page);
                this.totalCount.set(result.totalCount);
                this.loadingList.set(false);
            },
            error: error => {
                if (generation !== this.authGeneration)
                    return;
                this.loadingList.set(false);
                this.error.set(this.i18n.apiError(error, 'supportChat.errors.list'));
            }
        });
    }
    setNotification(result) {
        this.notification.set({
            sent: result.notificationSent,
            reason: result.notificationError
        });
    }
    static ɵfac = function SupportMessengerComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SupportMessengerComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SupportMessengerComponent, selectors: [["app-support-messenger"]], decls: 12, vars: 5, consts: [["aria-labelledby", "support-messenger-title", 1, "support-messenger"], [1, "messenger-heading"], ["id", "support-messenger-title"], ["aria-labelledby", "messenger-signin-title", 1, "messenger-signin"], ["role", "dialog", "aria-modal", "true", 1, "messenger-login-overlay"], ["aria-hidden", "true", 1, "signin-icon"], ["id", "messenger-signin-title"], [1, "signin-actions"], ["type", "button", 1, "messenger-primary", 3, "click"], ["routerLink", "/auth/register", 1, "messenger-secondary"], ["role", "status", 1, "messenger-notice", 3, "notice-failed"], ["role", "alert", 1, "messenger-error"], [1, "messenger-grid"], ["aria-labelledby", "new-conversation-title", 1, "messenger-compose"], [1, "messenger-conversations"], ["role", "status", 1, "messenger-empty"], ["aria-live", "polite", 1, "messenger-thread"], [1, "messenger-empty"], ["role", "status", 1, "messenger-notice"], ["id", "new-conversation-title"], [3, "ngSubmit"], ["type", "text", "name", "subject", "maxlength", "120", "required", "", 3, "ngModelChange", "ngModel", "placeholder"], ["name", "message", "maxlength", "5000", "rows", "6", "required", "", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "submit", 1, "messenger-primary", 3, "disabled"], [1, "conversation-list"], ["type", "button", 1, "conversation-item", 3, "selected"], [1, "messenger-pagination"], ["type", "button", 1, "conversation-item", 3, "click"], [1, "conversation-subject"], [1, "conversation-preview"], [1, "conversation-meta"], [1, "conversation-status"], [1, "conversation-email"], ["type", "button", 3, "click", "disabled"], [1, "thread-heading"], [1, "thread-messages"], [1, "thread-message", 3, "staff-message"], [1, "thread-reply", 3, "ngSubmit"], ["name", "reply", "maxlength", "5000", "rows", "3", "required", "", 3, "ngModelChange", "ngModel", "placeholder"], [1, "thread-message"], [1, "message-email"], ["type", "button", 1, "messenger-login-close", 3, "click"], [3, "close", "modal"]], template: function SupportMessengerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "header", 1)(2, "div")(3, "span");
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h2", 2);
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(9, SupportMessengerComponent_Conditional_9_Template, 12, 4, "section", 3)(10, SupportMessengerComponent_Conditional_10_Template, 13, 9);
            i0.ɵɵconditionalCreate(11, SupportMessengerComponent_Conditional_11_Template, 4, 3, "div", 4);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("supportChat.inbox"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.title());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("supportChat.intro"));
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.auth.isAuthenticated() ? 9 : 10);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.loginModalOpen() ? 11 : -1);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MaxLengthValidator, i1.NgModel, i1.NgForm, RouterLink, LoginComponent], styles: ["[_nghost-%COMP%] {\r\n  display: block;\r\n}\r\n\r\n.support-messenger[_ngcontent-%COMP%] {\r\n  color: #23322d;\r\n}\r\n\r\n.messenger-heading[_ngcontent-%COMP%] {\r\n  margin-bottom: 1.1rem;\r\n}\r\n\r\n.messenger-heading[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\r\n  color: #54806e;\r\n  font-size: .72rem;\r\n  font-weight: 800;\r\n  letter-spacing: .12em;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.messenger-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\r\n  margin: .25rem 0;\r\n  color: #19372b;\r\n  font-size: clamp(1.35rem, 3vw, 1.8rem);\r\n}\r\n\r\n.messenger-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \r\n.messenger-signin[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  color: #687871;\r\n  line-height: 1.55;\r\n}\r\n\r\n.messenger-signin[_ngcontent-%COMP%], \r\n.messenger-compose[_ngcontent-%COMP%], \r\n.messenger-conversations[_ngcontent-%COMP%], \r\n.messenger-thread[_ngcontent-%COMP%] {\r\n  min-width: 0;\r\n  border: 1px solid #e3ebe6;\r\n  border-radius: 16px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 30px rgb(22 57 42 / 5%);\r\n}\r\n\r\n.messenger-signin[_ngcontent-%COMP%] {\r\n  max-width: 620px;\r\n  margin: 0 auto;\r\n  padding: clamp(1.25rem, 4vw, 2.25rem);\r\n  text-align: center;\r\n}\r\n\r\n.signin-icon[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 3rem;\r\n  height: 3rem;\r\n  margin: 0 auto .8rem;\r\n  place-items: center;\r\n  border-radius: 50%;\r\n  background: #eaf3ed;\r\n  color: #2f7455;\r\n  font-size: 1.4rem;\r\n}\r\n\r\n.messenger-signin[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \r\n.messenger-compose[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \r\n.messenger-conversations[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0 0 .85rem;\r\n  color: #19372b;\r\n  font-size: 1.05rem;\r\n}\r\n\r\n.signin-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: center;\r\n  gap: .7rem;\r\n  flex-wrap: wrap;\r\n  margin-top: 1.25rem;\r\n}\r\n\r\n.messenger-primary[_ngcontent-%COMP%], \r\n.messenger-secondary[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  min-height: 42px;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: 1px solid #327654;\r\n  border-radius: 9px;\r\n  padding: .65rem 1rem;\r\n  background: #327654;\r\n  color: #fff;\r\n  font: inherit;\r\n  font-weight: 700;\r\n  text-decoration: none;\r\n  cursor: pointer;\r\n  transition: background .16s ease, transform .16s ease;\r\n}\r\n\r\n.messenger-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\r\n  background: #245c40;\r\n  transform: translateY(-1px);\r\n}\r\n\r\n.messenger-primary[_ngcontent-%COMP%]:disabled {\r\n  cursor: not-allowed;\r\n  opacity: .55;\r\n}\r\n\r\n.messenger-secondary[_ngcontent-%COMP%] {\r\n  border-color: #cbd9d0;\r\n  background: #fff;\r\n  color: #2b674a;\r\n}\r\n\r\n.messenger-secondary[_ngcontent-%COMP%]:hover {\r\n  background: #f3f8f4;\r\n}\r\n\r\n.messenger-notice[_ngcontent-%COMP%], \r\n.messenger-error[_ngcontent-%COMP%] {\r\n  margin: 0 0 1rem;\r\n  border: 1px solid #b9dfc5;\r\n  border-radius: 10px;\r\n  padding: .8rem 1rem;\r\n  background: #f0faf3;\r\n  color: #245c3e;\r\n}\r\n\r\n.messenger-notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \r\n.messenger-notice[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n}\r\n\r\n.messenger-notice[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  display: block;\r\n  margin-top: .35rem;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.messenger-notice.notice-failed[_ngcontent-%COMP%], \r\n.messenger-error[_ngcontent-%COMP%] {\r\n  border-color: #efd1ac;\r\n  background: #fff8ef;\r\n  color: #81511e;\r\n}\r\n\r\n.messenger-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: minmax(230px, .75fr) minmax(280px, 1fr);\r\n  gap: 1rem;\r\n  align-items: start;\r\n}\r\n\r\n.messenger-grid.inbox-mode[_ngcontent-%COMP%] {\r\n  grid-template-columns: minmax(260px, .8fr) minmax(320px, 1.2fr);\r\n}\r\n\r\n.messenger-compose[_ngcontent-%COMP%], \r\n.messenger-conversations[_ngcontent-%COMP%], \r\n.messenger-thread[_ngcontent-%COMP%] {\r\n  padding: 1rem;\r\n}\r\n\r\n.messenger-compose[_ngcontent-%COMP%]   form[_ngcontent-%COMP%], \r\n.thread-reply[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: .8rem;\r\n}\r\n\r\n.messenger-compose[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], \r\n.thread-reply[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: .35rem;\r\n  color: #334940;\r\n  font-size: .86rem;\r\n  font-weight: 700;\r\n}\r\n\r\n.messenger-compose[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \r\n.messenger-compose[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], \r\n.thread-reply[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  border: 1px solid #d5e0d9;\r\n  border-radius: 8px;\r\n  padding: .7rem .75rem;\r\n  background: #fbfdfb;\r\n  color: #23322d;\r\n  font: inherit;\r\n  font-weight: 400;\r\n  resize: vertical;\r\n}\r\n\r\n.messenger-compose[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \r\n.messenger-compose[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus, \r\n.thread-reply[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\r\n  outline: 2px solid #75ad8e;\r\n  outline-offset: 1px;\r\n}\r\n\r\n.conversation-list[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: .55rem;\r\n}\r\n\r\n.conversation-item[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  width: 100%;\r\n  gap: .22rem;\r\n  border: 1px solid #e4ece7;\r\n  border-radius: 10px;\r\n  padding: .75rem;\r\n  background: #fff;\r\n  color: #24342d;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\r\n\r\n.conversation-item[_ngcontent-%COMP%]:hover, \r\n.conversation-item.selected[_ngcontent-%COMP%] {\r\n  border-color: #8db9a0;\r\n  background: #f4faf6;\r\n}\r\n\r\n.conversation-email[_ngcontent-%COMP%], \r\n.message-email[_ngcontent-%COMP%] {\r\n  color: #64736c;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.conversation-subject[_ngcontent-%COMP%] {\r\n  margin-top: .25rem;\r\n  font-weight: 750;\r\n}\r\n\r\n.conversation-preview[_ngcontent-%COMP%] {\r\n  overflow: hidden;\r\n  color: #75827c;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.conversation-meta[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  gap: .5rem;\r\n  margin-top: .35rem;\r\n  color: #7a8981;\r\n  font-size: .72rem;\r\n}\r\n\r\n.conversation-status[_ngcontent-%COMP%] {\r\n  border-radius: 20px;\r\n  padding: .18rem .5rem;\r\n  background: #fff0d9;\r\n  color: #80551c;\r\n  font-weight: 700;\r\n}\r\n\r\n.conversation-status.answered[_ngcontent-%COMP%] {\r\n  background: #e5f4e9;\r\n  color: #286341;\r\n}\r\n\r\n.messenger-thread[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  min-height: 300px;\r\n  gap: .75rem;\r\n}\r\n\r\n.thread-heading[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: start;\r\n  gap: .6rem;\r\n  border-bottom: 1px solid #e9efeb;\r\n  padding-bottom: .75rem;\r\n}\r\n\r\n.thread-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0 0 .25rem;\r\n  color: #19372b;\r\n}\r\n\r\n.thread-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  color: #687871;\r\n  font-size: .8rem;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.thread-messages[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  max-height: 420px;\r\n  gap: .7rem;\r\n  overflow: auto;\r\n  padding: .2rem .1rem;\r\n}\r\n\r\n.thread-message[_ngcontent-%COMP%] {\r\n  border: 1px solid #e5ece7;\r\n  border-radius: 10px;\r\n  padding: .75rem;\r\n  background: #fafcfb;\r\n}\r\n\r\n.thread-message.staff-message[_ngcontent-%COMP%] {\r\n  border-color: #cce2d2;\r\n  background: #f1f8f3;\r\n}\r\n\r\n.thread-message[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: .45rem;\r\n  flex-wrap: wrap;\r\n  color: #32483d;\r\n  font-size: .78rem;\r\n}\r\n\r\n.thread-message[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  color: #708078;\r\n}\r\n\r\n.thread-message[_ngcontent-%COMP%]   time[_ngcontent-%COMP%] {\r\n  margin-left: auto;\r\n  color: #78867f;\r\n  font-size: .72rem;\r\n}\r\n\r\n.thread-message[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: .45rem 0 0;\r\n  color: #35463e;\r\n  line-height: 1.55;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.messenger-empty[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  padding: 1rem .5rem;\r\n  color: #78867f;\r\n  text-align: center;\r\n}\r\n\r\n.messenger-pagination[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  gap: .5rem;\r\n  margin-top: .8rem;\r\n  color: #697970;\r\n  font-size: .8rem;\r\n}\r\n\r\n.messenger-pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  border: 1px solid #d5e0d9;\r\n  border-radius: 7px;\r\n  padding: .4rem .6rem;\r\n  background: #fff;\r\n  color: #315d45;\r\n  cursor: pointer;\r\n}\r\n\r\n.messenger-pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\r\n  cursor: not-allowed;\r\n  opacity: .45;\r\n}\r\n\r\n.messenger-login-overlay[_ngcontent-%COMP%] {\r\n  position: fixed;\r\n  z-index: 1200;\r\n  inset: 0;\r\n  display: grid;\r\n  place-items: center;\r\n  overflow: auto;\r\n  padding: 1rem;\r\n  background: rgb(18 32 25 / 68%);\r\n}\r\n\r\n.messenger-login-close[_ngcontent-%COMP%] {\r\n  position: fixed;\r\n  z-index: 1;\r\n  top: 1rem;\r\n  right: 1.25rem;\r\n  width: 2.5rem;\r\n  height: 2.5rem;\r\n  border: 0;\r\n  border-radius: 50%;\r\n  background: #fff;\r\n  color: #263b30;\r\n  font-size: 1.6rem;\r\n  cursor: pointer;\r\n}\r\n\r\n@media (max-width: 820px) {\r\n  .messenger-grid[_ngcontent-%COMP%], \r\n   .messenger-grid.inbox-mode[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}\r\n\r\n@media (max-width: 380px) {\r\n  .messenger-compose[_ngcontent-%COMP%], .messenger-conversations[_ngcontent-%COMP%], .messenger-thread[_ngcontent-%COMP%] { padding:.75rem; }\r\n  .messenger-signin[_ngcontent-%COMP%] { padding:1rem; }\r\n  .thread-heading[_ngcontent-%COMP%] { flex-wrap:wrap; }\r\n  .thread-message[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] { align-items:flex-start; }\r\n  .thread-message[_ngcontent-%COMP%]   time[_ngcontent-%COMP%] { margin-left:0; }\r\n  .messenger-pagination[_ngcontent-%COMP%] { flex-wrap:wrap; }\r\n  .messenger-pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-width:0; }\r\n  .signin-actions[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] { flex:1 1 100%; }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SupportMessengerComponent, [{
        type: Component,
        args: [{ selector: 'app-support-messenger', standalone: true, imports: [FormsModule, RouterLink, LoginComponent], template: "<section class=\"support-messenger\" aria-labelledby=\"support-messenger-title\">\r\n  <header class=\"messenger-heading\">\r\n    <div>\r\n      <span>{{ i18n.t('supportChat.inbox') }}</span>\r\n      <h2 id=\"support-messenger-title\">{{ title() }}</h2>\r\n      <p>{{ i18n.t('supportChat.intro') }}</p>\r\n    </div>\r\n  </header>\r\n\r\n  @if (!auth.isAuthenticated()) {\r\n    <section class=\"messenger-signin\" aria-labelledby=\"messenger-signin-title\">\r\n      <span class=\"signin-icon\" aria-hidden=\"true\">\u2709</span>\r\n      <h3 id=\"messenger-signin-title\">{{ i18n.t('supportChat.signInTitle') }}</h3>\r\n      <p>{{ i18n.t('supportChat.signInText') }}</p>\r\n      <div class=\"signin-actions\">\r\n        <button type=\"button\" class=\"messenger-primary\" (click)=\"loginModalOpen.set(true)\">\r\n          {{ i18n.t('supportChat.signIn') }}\r\n        </button>\r\n        <a routerLink=\"/auth/register\" class=\"messenger-secondary\">\r\n          {{ i18n.t('supportChat.register') }}\r\n        </a>\r\n      </div>\r\n    </section>\r\n  } @else {\r\n    @if (notification(); as delivery) {\r\n      <div class=\"messenger-notice\" [class.notice-failed]=\"!delivery.sent\" role=\"status\">\r\n        <p>{{ i18n.t(delivery.sent ? 'supportChat.notificationSent' : 'supportChat.notificationFailed') }}</p>\r\n        @if (!delivery.sent && delivery.reason) {\r\n          <small>{{ i18n.format('supportChat.notificationReason', { reason: delivery.reason }) }}</small>\r\n        }\r\n      </div>\r\n    }\r\n\r\n    @if (error()) { <p class=\"messenger-error\" role=\"alert\">{{ error() }}</p> }\r\n\r\n    <div class=\"messenger-grid\" [class.inbox-mode]=\"isStaffInbox()\">\r\n      @if (!isStaffInbox()) {\r\n        <section class=\"messenger-compose\" aria-labelledby=\"new-conversation-title\">\r\n          <h3 id=\"new-conversation-title\">{{ i18n.t('supportChat.newConversation') }}</h3>\r\n          <form (ngSubmit)=\"createConversation()\">\r\n            <label>\r\n              <span>{{ i18n.t('supportChat.subject') }}</span>\r\n              <input\r\n                type=\"text\"\r\n                name=\"subject\"\r\n                [ngModel]=\"subject()\"\r\n                (ngModelChange)=\"subject.set($event)\"\r\n                [placeholder]=\"i18n.t('supportChat.subjectHint')\"\r\n                maxlength=\"120\"\r\n                required\r\n              />\r\n            </label>\r\n            <label>\r\n              <span>{{ i18n.t('supportChat.message') }}</span>\r\n              <textarea\r\n                name=\"message\"\r\n                [ngModel]=\"message()\"\r\n                (ngModelChange)=\"message.set($event)\"\r\n                [placeholder]=\"i18n.t('supportChat.messageHint')\"\r\n                maxlength=\"5000\"\r\n                rows=\"6\"\r\n                required\r\n              ></textarea>\r\n            </label>\r\n            <button type=\"submit\" class=\"messenger-primary\" [disabled]=\"!canSend()\">\r\n              {{ sending() ? i18n.t('supportChat.sending') : i18n.t('supportChat.send') }}\r\n            </button>\r\n          </form>\r\n        </section>\r\n      }\r\n\r\n      <section class=\"messenger-conversations\" [attr.aria-label]=\"i18n.t('supportChat.conversations')\">\r\n        <h3>{{ isStaffInbox() ? i18n.t('supportChat.inbox') : i18n.t('supportChat.conversations') }}</h3>\r\n        @if (loadingList()) {\r\n          <p class=\"messenger-empty\" role=\"status\">{{ i18n.t('supportChat.loading') }}</p>\r\n        } @else {\r\n          <div class=\"conversation-list\">\r\n            @for (conversation of conversations(); track conversation.id) {\r\n              <button\r\n                type=\"button\"\r\n                class=\"conversation-item\"\r\n                [class.selected]=\"selectedId() === conversation.id\"\r\n                [attr.aria-current]=\"selectedId() === conversation.id ? 'true' : null\"\r\n                (click)=\"openConversation(conversation)\"\r\n              >\r\n                @if (isStaffInbox()) {\r\n                  <strong>{{ senderName(conversation.ownerFirstName, conversation.ownerLastName) }}</strong>\r\n                  <small class=\"conversation-email\">{{ conversation.ownerEmail }}</small>\r\n                }\r\n                <span class=\"conversation-subject\">{{ conversation.subject }}</span>\r\n                <small class=\"conversation-preview\">{{ conversation.lastMessagePreview }}</small>\r\n                <span class=\"conversation-meta\">\r\n                  <span class=\"conversation-status\" [class.answered]=\"conversation.status === 'Answered'\">\r\n                    {{ statusLabel(conversation.status) }}\r\n                  </span>\r\n                  <time>{{ formatDate(conversation.lastMessageAt) }}</time>\r\n                </span>\r\n              </button>\r\n            } @empty {\r\n              <p class=\"messenger-empty\">{{ i18n.t('supportChat.noConversations') }}</p>\r\n            }\r\n          </div>\r\n          @if (totalCount() > pageSize) {\r\n            <div class=\"messenger-pagination\">\r\n              <button type=\"button\" [disabled]=\"page() <= 1 || loadingList()\" (click)=\"changePage(-1)\">\r\n                {{ i18n.t('common.previous') }}\r\n              </button>\r\n              <span>{{ i18n.format('common.pageOf', { page: page(), total: pageCount() }) }}</span>\r\n              <button type=\"button\" [disabled]=\"page() >= pageCount() || loadingList()\" (click)=\"changePage(1)\">\r\n                {{ i18n.t('common.next') }}\r\n              </button>\r\n            </div>\r\n          }\r\n        }\r\n      </section>\r\n\r\n      <section class=\"messenger-thread\" aria-live=\"polite\">\r\n        @if (loadingThread()) {\r\n          <p class=\"messenger-empty\" role=\"status\">{{ i18n.t('supportChat.loadingThread') }}</p>\r\n        } @else if (selected(); as conversation) {\r\n          <header class=\"thread-heading\">\r\n            <div>\r\n              <h3>{{ conversation.subject }}</h3>\r\n              @if (isStaffInbox()) {\r\n                <p>{{ senderName(conversation.ownerFirstName, conversation.ownerLastName) }} \u00B7 {{ conversation.ownerEmail }}</p>\r\n              }\r\n            </div>\r\n            <span class=\"conversation-status\" [class.answered]=\"conversation.status === 'Answered'\">\r\n              {{ statusLabel(conversation.status) }}\r\n            </span>\r\n          </header>\r\n          <div class=\"thread-messages\">\r\n            @for (item of conversation.messages; track item.id) {\r\n              <article class=\"thread-message\" [class.staff-message]=\"item.senderRole === 'Support' || item.senderRole === 'Admin'\">\r\n                <header>\r\n                  <strong>{{ senderName(item.senderFirstName, item.senderLastName) }}</strong>\r\n                  <span>{{ i18n.roleName(item.senderRole) }}</span>\r\n                  <time>{{ formatDate(item.createdAt) }}</time>\r\n                </header>\r\n                @if (isStaffInbox() && item.senderEmail) { <small class=\"message-email\">{{ item.senderEmail }}</small> }\r\n                <p>{{ item.message }}</p>\r\n              </article>\r\n            } @empty {\r\n              <p class=\"messenger-empty\">{{ i18n.t('supportChat.noMessages') }}</p>\r\n            }\r\n          </div>\r\n          <form class=\"thread-reply\" (ngSubmit)=\"sendReply()\">\r\n            <label>\r\n              <span>{{ i18n.t('supportChat.message') }}</span>\r\n              <textarea\r\n                name=\"reply\"\r\n                [ngModel]=\"reply()\"\r\n                (ngModelChange)=\"reply.set($event)\"\r\n                [placeholder]=\"i18n.t('supportChat.messageHint')\"\r\n                maxlength=\"5000\"\r\n                rows=\"3\"\r\n                required\r\n              ></textarea>\r\n            </label>\r\n            <button type=\"submit\" class=\"messenger-primary\" [disabled]=\"!canReply()\">\r\n              {{ sending() ? i18n.t('supportChat.sending') : i18n.t('supportChat.sendReply') }}\r\n            </button>\r\n          </form>\r\n        } @else {\r\n          <p class=\"messenger-empty\">{{ i18n.t('supportChat.chooseConversation') }}</p>\r\n        }\r\n      </section>\r\n    </div>\r\n  }\r\n\r\n  @if (loginModalOpen()) {\r\n    <div class=\"messenger-login-overlay\" role=\"dialog\" aria-modal=\"true\" [attr.aria-label]=\"i18n.t('supportChat.signInTitle')\">\r\n      <button type=\"button\" class=\"messenger-login-close\" [attr.aria-label]=\"i18n.t('dialog.close')\" (click)=\"closeLogin()\">\u00D7</button>\r\n      <app-login [modal]=\"true\" (close)=\"closeLogin()\" />\r\n    </div>\r\n  }\r\n</section>\r\n", styles: [":host {\r\n  display: block;\r\n}\r\n\r\n.support-messenger {\r\n  color: #23322d;\r\n}\r\n\r\n.messenger-heading {\r\n  margin-bottom: 1.1rem;\r\n}\r\n\r\n.messenger-heading > div > span {\r\n  color: #54806e;\r\n  font-size: .72rem;\r\n  font-weight: 800;\r\n  letter-spacing: .12em;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.messenger-heading h2 {\r\n  margin: .25rem 0;\r\n  color: #19372b;\r\n  font-size: clamp(1.35rem, 3vw, 1.8rem);\r\n}\r\n\r\n.messenger-heading p,\r\n.messenger-signin p {\r\n  margin: 0;\r\n  color: #687871;\r\n  line-height: 1.55;\r\n}\r\n\r\n.messenger-signin,\r\n.messenger-compose,\r\n.messenger-conversations,\r\n.messenger-thread {\r\n  min-width: 0;\r\n  border: 1px solid #e3ebe6;\r\n  border-radius: 16px;\r\n  background: #fff;\r\n  box-shadow: 0 12px 30px rgb(22 57 42 / 5%);\r\n}\r\n\r\n.messenger-signin {\r\n  max-width: 620px;\r\n  margin: 0 auto;\r\n  padding: clamp(1.25rem, 4vw, 2.25rem);\r\n  text-align: center;\r\n}\r\n\r\n.signin-icon {\r\n  display: grid;\r\n  width: 3rem;\r\n  height: 3rem;\r\n  margin: 0 auto .8rem;\r\n  place-items: center;\r\n  border-radius: 50%;\r\n  background: #eaf3ed;\r\n  color: #2f7455;\r\n  font-size: 1.4rem;\r\n}\r\n\r\n.messenger-signin h3,\r\n.messenger-compose h3,\r\n.messenger-conversations h3 {\r\n  margin: 0 0 .85rem;\r\n  color: #19372b;\r\n  font-size: 1.05rem;\r\n}\r\n\r\n.signin-actions {\r\n  display: flex;\r\n  justify-content: center;\r\n  gap: .7rem;\r\n  flex-wrap: wrap;\r\n  margin-top: 1.25rem;\r\n}\r\n\r\n.messenger-primary,\r\n.messenger-secondary {\r\n  display: inline-flex;\r\n  min-height: 42px;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: 1px solid #327654;\r\n  border-radius: 9px;\r\n  padding: .65rem 1rem;\r\n  background: #327654;\r\n  color: #fff;\r\n  font: inherit;\r\n  font-weight: 700;\r\n  text-decoration: none;\r\n  cursor: pointer;\r\n  transition: background .16s ease, transform .16s ease;\r\n}\r\n\r\n.messenger-primary:hover:not(:disabled) {\r\n  background: #245c40;\r\n  transform: translateY(-1px);\r\n}\r\n\r\n.messenger-primary:disabled {\r\n  cursor: not-allowed;\r\n  opacity: .55;\r\n}\r\n\r\n.messenger-secondary {\r\n  border-color: #cbd9d0;\r\n  background: #fff;\r\n  color: #2b674a;\r\n}\r\n\r\n.messenger-secondary:hover {\r\n  background: #f3f8f4;\r\n}\r\n\r\n.messenger-notice,\r\n.messenger-error {\r\n  margin: 0 0 1rem;\r\n  border: 1px solid #b9dfc5;\r\n  border-radius: 10px;\r\n  padding: .8rem 1rem;\r\n  background: #f0faf3;\r\n  color: #245c3e;\r\n}\r\n\r\n.messenger-notice p,\r\n.messenger-notice small {\r\n  margin: 0;\r\n}\r\n\r\n.messenger-notice small {\r\n  display: block;\r\n  margin-top: .35rem;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.messenger-notice.notice-failed,\r\n.messenger-error {\r\n  border-color: #efd1ac;\r\n  background: #fff8ef;\r\n  color: #81511e;\r\n}\r\n\r\n.messenger-grid {\r\n  display: grid;\r\n  grid-template-columns: minmax(230px, .75fr) minmax(280px, 1fr);\r\n  gap: 1rem;\r\n  align-items: start;\r\n}\r\n\r\n.messenger-grid.inbox-mode {\r\n  grid-template-columns: minmax(260px, .8fr) minmax(320px, 1.2fr);\r\n}\r\n\r\n.messenger-compose,\r\n.messenger-conversations,\r\n.messenger-thread {\r\n  padding: 1rem;\r\n}\r\n\r\n.messenger-compose form,\r\n.thread-reply {\r\n  display: grid;\r\n  gap: .8rem;\r\n}\r\n\r\n.messenger-compose label,\r\n.thread-reply label {\r\n  display: grid;\r\n  gap: .35rem;\r\n  color: #334940;\r\n  font-size: .86rem;\r\n  font-weight: 700;\r\n}\r\n\r\n.messenger-compose input,\r\n.messenger-compose textarea,\r\n.thread-reply textarea {\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  border: 1px solid #d5e0d9;\r\n  border-radius: 8px;\r\n  padding: .7rem .75rem;\r\n  background: #fbfdfb;\r\n  color: #23322d;\r\n  font: inherit;\r\n  font-weight: 400;\r\n  resize: vertical;\r\n}\r\n\r\n.messenger-compose input:focus,\r\n.messenger-compose textarea:focus,\r\n.thread-reply textarea:focus {\r\n  outline: 2px solid #75ad8e;\r\n  outline-offset: 1px;\r\n}\r\n\r\n.conversation-list {\r\n  display: grid;\r\n  gap: .55rem;\r\n}\r\n\r\n.conversation-item {\r\n  display: grid;\r\n  width: 100%;\r\n  gap: .22rem;\r\n  border: 1px solid #e4ece7;\r\n  border-radius: 10px;\r\n  padding: .75rem;\r\n  background: #fff;\r\n  color: #24342d;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\r\n\r\n.conversation-item:hover,\r\n.conversation-item.selected {\r\n  border-color: #8db9a0;\r\n  background: #f4faf6;\r\n}\r\n\r\n.conversation-email,\r\n.message-email {\r\n  color: #64736c;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.conversation-subject {\r\n  margin-top: .25rem;\r\n  font-weight: 750;\r\n}\r\n\r\n.conversation-preview {\r\n  overflow: hidden;\r\n  color: #75827c;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.conversation-meta {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  gap: .5rem;\r\n  margin-top: .35rem;\r\n  color: #7a8981;\r\n  font-size: .72rem;\r\n}\r\n\r\n.conversation-status {\r\n  border-radius: 20px;\r\n  padding: .18rem .5rem;\r\n  background: #fff0d9;\r\n  color: #80551c;\r\n  font-weight: 700;\r\n}\r\n\r\n.conversation-status.answered {\r\n  background: #e5f4e9;\r\n  color: #286341;\r\n}\r\n\r\n.messenger-thread {\r\n  display: grid;\r\n  min-height: 300px;\r\n  gap: .75rem;\r\n}\r\n\r\n.thread-heading {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: start;\r\n  gap: .6rem;\r\n  border-bottom: 1px solid #e9efeb;\r\n  padding-bottom: .75rem;\r\n}\r\n\r\n.thread-heading h3 {\r\n  margin: 0 0 .25rem;\r\n  color: #19372b;\r\n}\r\n\r\n.thread-heading p {\r\n  margin: 0;\r\n  color: #687871;\r\n  font-size: .8rem;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.thread-messages {\r\n  display: grid;\r\n  max-height: 420px;\r\n  gap: .7rem;\r\n  overflow: auto;\r\n  padding: .2rem .1rem;\r\n}\r\n\r\n.thread-message {\r\n  border: 1px solid #e5ece7;\r\n  border-radius: 10px;\r\n  padding: .75rem;\r\n  background: #fafcfb;\r\n}\r\n\r\n.thread-message.staff-message {\r\n  border-color: #cce2d2;\r\n  background: #f1f8f3;\r\n}\r\n\r\n.thread-message header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: .45rem;\r\n  flex-wrap: wrap;\r\n  color: #32483d;\r\n  font-size: .78rem;\r\n}\r\n\r\n.thread-message header span {\r\n  color: #708078;\r\n}\r\n\r\n.thread-message time {\r\n  margin-left: auto;\r\n  color: #78867f;\r\n  font-size: .72rem;\r\n}\r\n\r\n.thread-message p {\r\n  margin: .45rem 0 0;\r\n  color: #35463e;\r\n  line-height: 1.55;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.messenger-empty {\r\n  margin: 0;\r\n  padding: 1rem .5rem;\r\n  color: #78867f;\r\n  text-align: center;\r\n}\r\n\r\n.messenger-pagination {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  gap: .5rem;\r\n  margin-top: .8rem;\r\n  color: #697970;\r\n  font-size: .8rem;\r\n}\r\n\r\n.messenger-pagination button {\r\n  border: 1px solid #d5e0d9;\r\n  border-radius: 7px;\r\n  padding: .4rem .6rem;\r\n  background: #fff;\r\n  color: #315d45;\r\n  cursor: pointer;\r\n}\r\n\r\n.messenger-pagination button:disabled {\r\n  cursor: not-allowed;\r\n  opacity: .45;\r\n}\r\n\r\n.messenger-login-overlay {\r\n  position: fixed;\r\n  z-index: 1200;\r\n  inset: 0;\r\n  display: grid;\r\n  place-items: center;\r\n  overflow: auto;\r\n  padding: 1rem;\r\n  background: rgb(18 32 25 / 68%);\r\n}\r\n\r\n.messenger-login-close {\r\n  position: fixed;\r\n  z-index: 1;\r\n  top: 1rem;\r\n  right: 1.25rem;\r\n  width: 2.5rem;\r\n  height: 2.5rem;\r\n  border: 0;\r\n  border-radius: 50%;\r\n  background: #fff;\r\n  color: #263b30;\r\n  font-size: 1.6rem;\r\n  cursor: pointer;\r\n}\r\n\r\n@media (max-width: 820px) {\r\n  .messenger-grid,\r\n  .messenger-grid.inbox-mode {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}\r\n\r\n@media (max-width: 380px) {\r\n  .messenger-compose,.messenger-conversations,.messenger-thread { padding:.75rem; }\r\n  .messenger-signin { padding:1rem; }\r\n  .thread-heading { flex-wrap:wrap; }\r\n  .thread-message header { align-items:flex-start; }\r\n  .thread-message time { margin-left:0; }\r\n  .messenger-pagination { flex-wrap:wrap; }\r\n  .messenger-pagination button { min-width:0; }\r\n  .signin-actions > * { flex:1 1 100%; }\r\n}\r\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SupportMessengerComponent, { className: "SupportMessengerComponent", filePath: "src/app/components/support-messenger/support-messenger.ts", lineNumber: 21 }); })();
