import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CatalogService } from '../../services/catalog';
import { LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES } from '../../models/listing-options';
import { LocalizationService } from '../../services/localization';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _c0 = a0 => ["/products", a0];
const _c1 = (a0, a1) => ({ page: a0, total: a1 });
const _forTrack0 = ($index, $item) => $item.id;
function ProductsPageComponent_For_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const type_r1 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("value", type_r1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.dealTypeName(type_r1));
} }
function ProductsPageComponent_For_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const type_r3 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("value", type_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.propertyTypeName(type_r3));
} }
function ProductsPageComponent_Conditional_59_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 21);
    i0.ɵɵelement(1, "div", 23)(2, "div", 23)(3, "div", 23);
    i0.ɵɵelementEnd();
} }
function ProductsPageComponent_Conditional_60_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 22)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 18);
    i0.ɵɵlistener("click", function ProductsPageComponent_Conditional_60_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.retry()); });
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("catalog.errorTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("catalog.errorText"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("catalog.retry"));
} }
function ProductsPageComponent_Conditional_61_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 18);
    i0.ɵɵlistener("click", function ProductsPageComponent_Conditional_61_Conditional_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(2); ctx_r1.search.set(""); return i0.ɵɵresetView(ctx_r1.applyFilters()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r1.i18n.t("catalog.searchChip"), ": ", ctx_r1.search(), " \u00D7");
} }
function ProductsPageComponent_Conditional_61_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 18);
    i0.ɵɵlistener("click", function ProductsPageComponent_Conditional_61_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(2); ctx_r1.city.set(""); return i0.ɵɵresetView(ctx_r1.applyFilters()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r1.i18n.t("catalog.cityChip"), ": ", ctx_r1.city(), " \u00D7");
} }
function ProductsPageComponent_Conditional_61_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 18);
    i0.ɵɵlistener("click", function ProductsPageComponent_Conditional_61_Conditional_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(2); ctx_r1.dealType.set(""); return i0.ɵɵresetView(ctx_r1.applyFilters()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.i18n.dealTypeName(ctx_r1.dealType()), " \u00D7");
} }
function ProductsPageComponent_Conditional_61_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 18);
    i0.ɵɵlistener("click", function ProductsPageComponent_Conditional_61_Conditional_4_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); ctx_r1.propertyType.set(""); return i0.ɵɵresetView(ctx_r1.applyFilters()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.i18n.propertyTypeName(ctx_r1.propertyType()), " \u00D7");
} }
function ProductsPageComponent_Conditional_61_For_7_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("catalog.vip"));
} }
function ProductsPageComponent_Conditional_61_For_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 26)(1, "div", 29);
    i0.ɵɵelement(2, "img", 30);
    i0.ɵɵelementStart(3, "span", 31);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(5, ProductsPageComponent_Conditional_61_For_7_Conditional_5_Template, 2, 1, "span", 32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 33)(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "h2");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div")(14, "strong");
    i0.ɵɵtext(15);
    i0.ɵɵpipe(16, "number");
    i0.ɵɵelementStart(17, "small");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "span", 34);
    i0.ɵɵtext(20, "\u2192");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const product_r10 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(15, _c0, product_r10.id));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("src", product_r10.mainImageUrl || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85")("alt", product_r10.title || ctx_r1.i18n.t("catalog.property"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.dealTypeName(product_r10.dealType));
    i0.ɵɵadvance();
    i0.ɵɵconditional(product_r10.isPromoted ? 5 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", product_r10.city, "", product_r10.district ? " \u00B7 " + product_r10.district : "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(product_r10.title || ctx_r1.i18n.t("catalog.untitled"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r1.i18n.propertyTypeName(product_r10.propertyType), " \u00B7 ", product_r10.categoryName || ctx_r1.i18n.t("catalog.realEstate"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(16, 12, product_r10.price, "1.0-0"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(product_r10.currency);
} }
function ProductsPageComponent_Conditional_61_ForEmpty_8_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 27)(1, "span");
    i0.ɵɵtext(2, "\u2302");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 18);
    i0.ɵɵlistener("click", function ProductsPageComponent_Conditional_61_ForEmpty_8_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.clearFilters()); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("catalog.emptyTitle"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("catalog.emptyText"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("catalog.clearFilters"));
} }
function ProductsPageComponent_Conditional_61_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "nav", 28)(1, "button", 35);
    i0.ɵɵlistener("click", function ProductsPageComponent_Conditional_61_Conditional_9_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.goToPage(ctx_r1.page() - 1)); });
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 35);
    i0.ɵɵlistener("click", function ProductsPageComponent_Conditional_61_Conditional_9_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.goToPage(ctx_r1.page() + 1)); });
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵattribute("aria-label", ctx_r1.i18n.t("catalog.pages"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.page() <= 1 || ctx_r1.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("common.previous"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.i18n.format("common.pageOf", i0.ɵɵpureFunction2(6, _c1, ctx_r1.page(), ctx_r1.pageCount())));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.page() >= ctx_r1.pageCount() || ctx_r1.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.i18n.t("common.next"));
} }
function ProductsPageComponent_Conditional_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 24);
    i0.ɵɵconditionalCreate(1, ProductsPageComponent_Conditional_61_Conditional_1_Template, 2, 2, "button", 25);
    i0.ɵɵconditionalCreate(2, ProductsPageComponent_Conditional_61_Conditional_2_Template, 2, 2, "button", 25);
    i0.ɵɵconditionalCreate(3, ProductsPageComponent_Conditional_61_Conditional_3_Template, 2, 1, "button", 25);
    i0.ɵɵconditionalCreate(4, ProductsPageComponent_Conditional_61_Conditional_4_Template, 2, 1, "button", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 21);
    i0.ɵɵrepeaterCreate(6, ProductsPageComponent_Conditional_61_For_7_Template, 21, 17, "a", 26, _forTrack0, false, ProductsPageComponent_Conditional_61_ForEmpty_8_Template, 9, 3, "div", 27);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(9, ProductsPageComponent_Conditional_61_Conditional_9_Template, 7, 9, "nav", 28);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.search() ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.city() ? 2 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.dealType() ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.propertyType() ? 4 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.products());
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.pageCount() > 1 ? 9 : -1);
} }
export class ProductsPageComponent {
    route = inject(ActivatedRoute);
    router = inject(Router);
    catalog = inject(CatalogService);
    destroyRef = inject(DestroyRef);
    i18n = inject(LocalizationService);
    products = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "products" }] : /* istanbul ignore next */ []));
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    failed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "failed" }] : /* istanbul ignore next */ []));
    totalCount = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totalCount" }] : /* istanbul ignore next */ []));
    search = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "search" }] : /* istanbul ignore next */ []));
    city = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "city" }] : /* istanbul ignore next */ []));
    dealType = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dealType" }] : /* istanbul ignore next */ []));
    dealTypes = LISTING_DEAL_TYPES;
    propertyType = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "propertyType" }] : /* istanbul ignore next */ []));
    propertyTypes = LISTING_PROPERTY_TYPES;
    page = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageSize = 20;
    pageCount = computed(() => Math.max(1, Math.ceil(this.totalCount() / this.pageSize)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
            this.search.set(params.get('search') ?? '');
            this.city.set(params.get('city') ?? '');
            const dealType = params.get('dealType');
            this.dealType.set(LISTING_DEAL_TYPES.find(type => type === dealType) ?? '');
            this.propertyType.set(params.get('propertyType') ?? '');
            const requestedPage = Number(params.get('page') ?? 1);
            this.page.set(Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1);
            this.load();
        });
    }
    applyFilters() {
        void this.router.navigate([], {
            relativeTo: this.route,
            queryParams: {
                search: this.search() || null,
                city: this.city() || null,
                dealType: this.dealType() || null,
                propertyType: this.propertyType() || null,
                page: 1
            },
            replaceUrl: true
        });
    }
    clearFilters() {
        void this.router.navigate(['/products'], { replaceUrl: true });
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount() || page === this.page())
            return;
        void this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { page },
            queryParamsHandling: 'merge',
            replaceUrl: true
        });
    }
    retry() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.failed.set(false);
        this.catalog.listings({
            search: this.search(),
            city: this.city(),
            dealType: this.dealType() || undefined,
            propertyType: this.propertyType(),
            page: this.page(),
            pageSize: this.pageSize
        }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: value => {
                this.products.set(value.items);
                this.totalCount.set(value.totalCount);
                this.loading.set(false);
            },
            error: () => {
                this.failed.set(true);
                this.products.set([]);
                this.totalCount.set(0);
                this.loading.set(false);
            }
        });
    }
    static ɵfac = function ProductsPageComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ProductsPageComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ProductsPageComponent, selectors: [["app-products-page"]], decls: 62, vars: 22, consts: [[1, "catalog-page"], [1, "catalog-hero"], [1, "catalog-shell"], ["routerLink", "/auth/home", 1, "breadcrumb"], [1, "hero-row"], [1, "kicker"], [1, "result-count"], [1, "filter-bar", 3, "submit"], ["type", "search", "name", "search", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "text", "name", "city", 3, "ngModelChange", "ngModel", "placeholder"], ["name", "dealType", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], ["name", "propertyType", 3, "ngModelChange", "ngModel"], ["type", "submit"], [1, "catalog-content"], [1, "filter-side"], [1, "filter-heading"], ["type", "button", 3, "click"], [1, "filter-note"], [1, "product-area"], [1, "product-grid"], ["role", "alert", 1, "catalog-empty"], [1, "skeleton-card"], [1, "active-filter-row"], ["type", "button"], [1, "product-card", 3, "routerLink"], [1, "catalog-empty"], [1, "catalog-pagination"], [1, "product-image"], [3, "src", "alt"], [1, "deal"], [1, "vip-label"], [1, "product-body"], [1, "arrow"], ["type", "button", 3, "click", "disabled"]], template: function ProductsPageComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "section", 1)(2, "div", 2)(3, "a", 3);
            i0.ɵɵtext(4, "Domio ");
            i0.ɵɵelementStart(5, "span");
            i0.ɵɵtext(6, "/");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "div", 4)(9, "div")(10, "span", 5);
            i0.ɵɵtext(11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "h1");
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "div", 6)(15, "strong");
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "span");
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(19, "form", 7);
            i0.ɵɵlistener("submit", function ProductsPageComponent_Template_form_submit_19_listener($event) { $event.preventDefault(); return ctx.applyFilters(); });
            i0.ɵɵelementStart(20, "label")(21, "span");
            i0.ɵɵtext(22);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "input", 8);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function ProductsPageComponent_Template_input_ngModelChange_23_listener($event) { return ctx.search.set($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "label")(25, "span");
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "input", 9);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function ProductsPageComponent_Template_input_ngModelChange_27_listener($event) { return ctx.city.set($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(28, "label")(29, "span");
            i0.ɵɵtext(30);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(31, "select", 10);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function ProductsPageComponent_Template_select_ngModelChange_31_listener($event) { return ctx.dealType.set($event); });
            i0.ɵɵelementStart(32, "option", 11);
            i0.ɵɵtext(33);
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(34, ProductsPageComponent_For_35_Template, 2, 2, "option", 12, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(36, "label")(37, "span");
            i0.ɵɵtext(38);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "select", 13);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function ProductsPageComponent_Template_select_ngModelChange_39_listener($event) { return ctx.propertyType.set($event); });
            i0.ɵɵelementStart(40, "option", 11);
            i0.ɵɵtext(41);
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(42, ProductsPageComponent_For_43_Template, 2, 2, "option", 12, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(44, "button", 14);
            i0.ɵɵtext(45);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(46, "section", 15)(47, "aside", 16)(48, "div", 17)(49, "span");
            i0.ɵɵtext(50);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "button", 18);
            i0.ɵɵlistener("click", function ProductsPageComponent_Template_button_click_51_listener() { return ctx.clearFilters(); });
            i0.ɵɵtext(52);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(53, "div", 19)(54, "span");
            i0.ɵɵtext(55, "VIP");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "p");
            i0.ɵɵtext(57);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(58, "main", 20);
            i0.ɵɵconditionalCreate(59, ProductsPageComponent_Conditional_59_Template, 4, 0, "div", 21)(60, ProductsPageComponent_Conditional_60_Template, 7, 3, "div", 22)(61, ProductsPageComponent_Conditional_61_Template, 10, 6);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate1(" ", ctx.i18n.t("catalog.breadcrumb"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.marketplace"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.title"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.totalCount());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.found"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.search"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngModel", ctx.search())("placeholder", ctx.i18n.t("catalog.searchPlaceholder"));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.city"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngModel", ctx.city())("placeholder", ctx.i18n.t("catalog.cityPlaceholder"));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.deal"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngModel", ctx.dealType());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.allDeals"));
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.dealTypes);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.type"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngModel", ctx.propertyType());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.allTypes"));
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.propertyTypes);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.apply"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.filters"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.reset"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.i18n.t("catalog.vipNote"));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.loading() ? 59 : ctx.failed() ? 60 : 61);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.NgModel, i1.NgForm, RouterLink, DecimalPipe], styles: ["[_nghost-%COMP%]{--%NS%ink:#17362a;--%NS%muted:#718176;--%NS%green:#2f7e43;--%NS%line:#dbe7dd;display:block;color:var(--%NS%ink);background:#f7faf7;}\r\n.catalog-hero[_ngcontent-%COMP%]{background:linear-gradient(135deg,#edf6eb,#fbfdfb 72%,#e6f1e2);border-bottom:1px solid var(--%NS%line);}\r\n.catalog-shell[_ngcontent-%COMP%]{width:min(100% - 2rem,76rem);margin:auto;padding:38px 0 28px;}\r\n.breadcrumb[_ngcontent-%COMP%]{color:#718176;font-size:.76rem;text-decoration:none}.breadcrumb[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin:0 7px;color:#a5b1a8}\r\n.hero-row[_ngcontent-%COMP%]{display:flex;align-items:end;justify-content:space-between;margin:18px 0 26px}.kicker[_ngcontent-%COMP%]{color:var(--%NS%green);font-size:.68rem;font-weight:900;letter-spacing:.13em}.hero-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:7px 0 0;font-size:clamp(2rem,4vw,3.3rem);letter-spacing:-.05em}\r\n.result-count[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;color:var(--%NS%muted)}.result-count[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--%NS%ink);font-size:1.7rem}.result-count[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{max-width:55px;font-size:.66rem;line-height:1.2}\r\n.filter-bar[_ngcontent-%COMP%]{display:grid;grid-template-columns:1.3fr 1fr .8fr .8fr auto;gap:8px;padding:10px;background:#fff;border:1px solid var(--%NS%line);border-radius:14px;box-shadow:0 12px 35px rgba(43,91,56,.09)}\r\n.filter-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;gap:3px;padding:4px 8px;border-right:1px solid #edf1ed}.filter-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#839187;font-size:.64rem;font-weight:800}.filter-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .filter-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;height:38px;color:var(--%NS%ink);background:transparent;border:0;outline:0;font-size:.82rem;font-weight:700}.filter-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-width:128px;color:#fff;background:var(--%NS%green);border:0;border-radius:9px;font-weight:800}\r\n.catalog-content[_ngcontent-%COMP%]{width:min(100% - 2rem,76rem);display:grid;grid-template-columns:210px 1fr;gap:24px;margin:auto;padding:34px 0 70px}\r\n.filter-side[_ngcontent-%COMP%]{height:max-content;padding:18px;background:#fff;border:1px solid var(--%NS%line);border-radius:13px}.filter-heading[_ngcontent-%COMP%]{display:flex;justify-content:space-between;margin-bottom:16px;font-size:.86rem;font-weight:900}.filter-heading[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{color:var(--%NS%green);background:none;border:0;font-size:.68rem;font-weight:800}\r\n.side-field[_ngcontent-%COMP%]{display:grid;gap:6px;margin:12px 0}.side-field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.68rem;font-weight:800}.side-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{height:42px;padding:0 10px;color:var(--%NS%ink);background:#f8faf8;border:1px solid #e3ebe4;border-radius:8px;font-size:.76rem}\r\n.filter-note[_ngcontent-%COMP%]{margin-top:18px;padding:13px;background:#f1f7ef;border-radius:9px}.filter-note[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--%NS%green);font-size:.68rem;font-weight:900}.filter-note[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:5px 0 0;color:var(--%NS%muted);font-size:.68rem;line-height:1.5}\r\n.active-filter-row[_ngcontent-%COMP%]{min-height:30px;display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.active-filter-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:7px 9px;color:#447157;background:#edf5ec;border:1px solid #dfe9df;border-radius:999px;font-size:.68rem;font-weight:800}\r\n.product-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.product-card[_ngcontent-%COMP%]{overflow:hidden;color:var(--%NS%ink);background:#fff;border:1px solid var(--%NS%line);border-radius:14px;text-decoration:none;transition:.18s ease}.product-card[_ngcontent-%COMP%]:hover{transform:translateY(-4px);box-shadow:0 16px 34px rgba(43,91,56,.11)}\r\n.product-image[_ngcontent-%COMP%]{position:relative;height:210px}.product-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}.deal[_ngcontent-%COMP%], .verified[_ngcontent-%COMP%]{position:absolute;top:10px;padding:6px 9px;border-radius:999px;font-size:.64rem;font-weight:900}.deal[_ngcontent-%COMP%]{left:10px;color:#fff;background:rgba(23,54,42,.86)}.verified[_ngcontent-%COMP%]{right:10px;color:#17362a;background:#c9e49f}\r\n.vip-label[_ngcontent-%COMP%]{position:absolute;left:10px;bottom:10px;padding:6px 9px;color:#fff;background:linear-gradient(135deg,#c5a04a,#86651f);border-radius:999px;font-size:.64rem;font-weight:900}\r\n.product-body[_ngcontent-%COMP%]{padding:15px}.product-body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.68rem}.product-body[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:6px 0 4px;font-size:1rem}.product-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--%NS%muted);font-size:.72rem}.product-body[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding-top:12px;border-top:1px solid #edf1ed}.product-body[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--%NS%green);font-size:.95rem}.product-body[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:inherit}.arrow[_ngcontent-%COMP%]{width:32px;height:32px;display:grid;place-items:center;color:var(--%NS%green);background:#edf5ec;border-radius:50%}\r\n.catalog-empty[_ngcontent-%COMP%]{grid-column:1/-1;min-height:360px;display:grid;place-items:center;align-content:center;text-align:center}.catalog-empty[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{width:58px;height:58px;display:grid;place-items:center;color:var(--%NS%green);background:#edf5ec;border-radius:50%;font-size:1.4rem}.catalog-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:12px 0 5px}.catalog-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--%NS%muted);font-size:.78rem}.catalog-empty[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-top:16px;min-height:42px;padding:0 16px;color:#fff;background:var(--%NS%green);border:0;border-radius:8px;font-weight:800}\r\n.skeleton-card[_ngcontent-%COMP%]{height:330px;background:linear-gradient(90deg,#edf1ed,#f7faf7,#edf1ed);border-radius:14px;animation:_ngcontent-%COMP%_skeleton 1.2s infinite}@keyframes _ngcontent-%COMP%_skeleton{50%{opacity:.55}}\r\n.catalog-pagination[_ngcontent-%COMP%]{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:16px;margin-top:24px;color:var(--%NS%muted);font-size:.78rem}\r\n.catalog-pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:40px;padding:0 14px;color:var(--%NS%green);background:#fff;border:1px solid var(--%NS%line);border-radius:8px;font-weight:800}\r\n.catalog-pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}\r\n@media(max-width:900px){.filter-bar[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}.filter-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{border-right:0}.filter-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:46px}.catalog-content[_ngcontent-%COMP%]{grid-template-columns:180px 1fr}.product-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}\r\n@media(max-width:650px){.catalog-shell[_ngcontent-%COMP%], .catalog-content[_ngcontent-%COMP%]{width:min(100% - 1.25rem,76rem)}.hero-row[_ngcontent-%COMP%]{align-items:flex-start}.result-count[_ngcontent-%COMP%]{display:none}.filter-bar[_ngcontent-%COMP%]{grid-template-columns:1fr}.catalog-content[_ngcontent-%COMP%]{grid-template-columns:1fr}.filter-side[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr}.filter-heading[_ngcontent-%COMP%], .filter-note[_ngcontent-%COMP%]{grid-column:1/-1}.product-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.product-image[_ngcontent-%COMP%]{height:230px}}\r\n\r\n@media(max-width:380px){\r\n  .catalog-shell[_ngcontent-%COMP%], .catalog-content[_ngcontent-%COMP%]{width:calc(100% - 1rem)}\r\n  .hero-row[_ngcontent-%COMP%]{flex-wrap:wrap;gap:10px}\r\n  .hero-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:clamp(1.75rem,8vw,2.2rem);overflow-wrap:anywhere}\r\n  .filter-bar[_ngcontent-%COMP%]{min-width:0;padding:8px}\r\n  .filter-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{min-width:0;padding-inline:4px}\r\n  .filter-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .filter-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{min-width:0;font-size:.78rem}\r\n  .filter-side[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}\r\n  .side-field[_ngcontent-%COMP%], .side-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{min-width:0;width:100%}\r\n  .product-grid[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}\r\n  .product-body[_ngcontent-%COMP%], .product-body[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{min-width:0;overflow-wrap:anywhere}\r\n  .catalog-pagination[_ngcontent-%COMP%]{flex-wrap:wrap;gap:8px}\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProductsPageComponent, [{
        type: Component,
        args: [{ standalone: true, selector: 'app-products-page', imports: [FormsModule, RouterLink, DecimalPipe], template: "<div class=\"catalog-page\">\r\n  <section class=\"catalog-hero\">\r\n    <div class=\"catalog-shell\">\r\n      <a class=\"breadcrumb\" routerLink=\"/auth/home\">Domio <span>/</span> {{ i18n.t('catalog.breadcrumb') }}</a>\r\n      <div class=\"hero-row\">\r\n        <div><span class=\"kicker\">{{ i18n.t('catalog.marketplace') }}</span><h1>{{ i18n.t('catalog.title') }}</h1></div>\r\n        <div class=\"result-count\"><strong>{{ totalCount() }}</strong><span>{{ i18n.t('catalog.found') }}</span></div>\r\n      </div>\r\n\r\n      <form class=\"filter-bar\" (submit)=\"$event.preventDefault(); applyFilters()\">\r\n        <label><span>{{ i18n.t('catalog.search') }}</span><input type=\"search\" name=\"search\" [ngModel]=\"search()\" (ngModelChange)=\"search.set($event)\" [placeholder]=\"i18n.t('catalog.searchPlaceholder')\" /></label>\r\n        <label><span>{{ i18n.t('catalog.city') }}</span><input type=\"text\" name=\"city\" [ngModel]=\"city()\" (ngModelChange)=\"city.set($event)\" [placeholder]=\"i18n.t('catalog.cityPlaceholder')\" /></label>\r\n        <label><span>{{ i18n.t('catalog.deal') }}</span><select name=\"dealType\" [ngModel]=\"dealType()\" (ngModelChange)=\"dealType.set($event)\"><option value=\"\">{{ i18n.t('catalog.allDeals') }}</option>@for (type of dealTypes; track type) { <option [value]=\"type\">{{ i18n.dealTypeName(type) }}</option> }</select></label>\r\n        <label><span>{{ i18n.t('catalog.type') }}</span><select name=\"propertyType\" [ngModel]=\"propertyType()\" (ngModelChange)=\"propertyType.set($event)\"><option value=\"\">{{ i18n.t('catalog.allTypes') }}</option>@for (type of propertyTypes; track type) { <option [value]=\"type\">{{ i18n.propertyTypeName(type) }}</option> }</select></label>\r\n        <button type=\"submit\">{{ i18n.t('catalog.apply') }}</button>\r\n      </form>\r\n    </div>\r\n  </section>\r\n\r\n  <section class=\"catalog-content\">\r\n    <aside class=\"filter-side\">\r\n      <div class=\"filter-heading\"><span>{{ i18n.t('catalog.filters') }}</span><button type=\"button\" (click)=\"clearFilters()\">{{ i18n.t('catalog.reset') }}</button></div>\r\n      <div class=\"filter-note\"><span>VIP</span><p>{{ i18n.t('catalog.vipNote') }}</p></div>\r\n    </aside>\r\n\r\n    <main class=\"product-area\">\r\n      @if (loading()) {\r\n        <div class=\"product-grid\"><div class=\"skeleton-card\"></div><div class=\"skeleton-card\"></div><div class=\"skeleton-card\"></div></div>\r\n      } @else if (failed()) {\r\n        <div class=\"catalog-empty\" role=\"alert\"><h2>{{ i18n.t('catalog.errorTitle') }}</h2><p>{{ i18n.t('catalog.errorText') }}</p><button type=\"button\" (click)=\"retry()\">{{ i18n.t('catalog.retry') }}</button></div>\r\n      } @else {\r\n        <div class=\"active-filter-row\">\r\n          @if (search()) { <button type=\"button\" (click)=\"search.set(''); applyFilters()\">{{ i18n.t('catalog.searchChip') }}: {{ search() }} \u00D7</button> }\r\n          @if (city()) { <button type=\"button\" (click)=\"city.set(''); applyFilters()\">{{ i18n.t('catalog.cityChip') }}: {{ city() }} \u00D7</button> }\r\n          @if (dealType()) { <button type=\"button\" (click)=\"dealType.set(''); applyFilters()\">{{ i18n.dealTypeName(dealType()) }} \u00D7</button> }\r\n          @if (propertyType()) { <button type=\"button\" (click)=\"propertyType.set(''); applyFilters()\">{{ i18n.propertyTypeName(propertyType()) }} \u00D7</button> }\r\n        </div>\r\n        <div class=\"product-grid\">\r\n          @for (product of products(); track product.id) {\r\n            <a class=\"product-card\" [routerLink]=\"['/products', product.id]\">\r\n              <div class=\"product-image\">\r\n                <img [src]=\"product.mainImageUrl || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85'\" [alt]=\"product.title || i18n.t('catalog.property')\" />\r\n                <span class=\"deal\">{{ i18n.dealTypeName(product.dealType) }}</span>\r\n                @if (product.isPromoted) { <span class=\"vip-label\">{{ i18n.t('catalog.vip') }}</span> }\r\n              </div>\r\n              <div class=\"product-body\">\r\n                <small>{{ product.city }}{{ product.district ? ' \u00B7 ' + product.district : '' }}</small>\r\n                <h2>{{ product.title || i18n.t('catalog.untitled') }}</h2>\r\n                <p>{{ i18n.propertyTypeName(product.propertyType) }} \u00B7 {{ product.categoryName || i18n.t('catalog.realEstate') }}</p>\r\n                <div><strong>{{ product.price | number:'1.0-0' }} <small>{{ product.currency }}</small></strong><span class=\"arrow\">\u2192</span></div>\r\n              </div>\r\n            </a>\r\n          } @empty {\r\n            <div class=\"catalog-empty\"><span>\u2302</span><h2>{{ i18n.t('catalog.emptyTitle') }}</h2><p>{{ i18n.t('catalog.emptyText') }}</p><button type=\"button\" (click)=\"clearFilters()\">{{ i18n.t('catalog.clearFilters') }}</button></div>\r\n          }\r\n        </div>\r\n        @if (pageCount() > 1) {\r\n          <nav class=\"catalog-pagination\" [attr.aria-label]=\"i18n.t('catalog.pages')\">\r\n            <button type=\"button\" [disabled]=\"page() <= 1 || loading()\" (click)=\"goToPage(page() - 1)\">{{ i18n.t('common.previous') }}</button>\r\n            <span>{{ i18n.format('common.pageOf', { page: page(), total: pageCount() }) }}</span>\r\n            <button type=\"button\" [disabled]=\"page() >= pageCount() || loading()\" (click)=\"goToPage(page() + 1)\">{{ i18n.t('common.next') }}</button>\r\n          </nav>\r\n        }\r\n      }\r\n    </main>\r\n  </section>\r\n</div>\r\n", styles: [":host{--ink:#17362a;--muted:#718176;--green:#2f7e43;--line:#dbe7dd;display:block;color:var(--ink);background:#f7faf7;}\r\n.catalog-hero{background:linear-gradient(135deg,#edf6eb,#fbfdfb 72%,#e6f1e2);border-bottom:1px solid var(--line);}\r\n.catalog-shell{width:min(100% - 2rem,76rem);margin:auto;padding:38px 0 28px;}\r\n.breadcrumb{color:#718176;font-size:.76rem;text-decoration:none}.breadcrumb span{margin:0 7px;color:#a5b1a8}\r\n.hero-row{display:flex;align-items:end;justify-content:space-between;margin:18px 0 26px}.kicker{color:var(--green);font-size:.68rem;font-weight:900;letter-spacing:.13em}.hero-row h1{margin:7px 0 0;font-size:clamp(2rem,4vw,3.3rem);letter-spacing:-.05em}\r\n.result-count{display:flex;align-items:center;gap:8px;color:var(--muted)}.result-count strong{color:var(--ink);font-size:1.7rem}.result-count span{max-width:55px;font-size:.66rem;line-height:1.2}\r\n.filter-bar{display:grid;grid-template-columns:1.3fr 1fr .8fr .8fr auto;gap:8px;padding:10px;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 35px rgba(43,91,56,.09)}\r\n.filter-bar label{display:grid;gap:3px;padding:4px 8px;border-right:1px solid #edf1ed}.filter-bar label span{color:#839187;font-size:.64rem;font-weight:800}.filter-bar input,.filter-bar select{width:100%;height:38px;color:var(--ink);background:transparent;border:0;outline:0;font-size:.82rem;font-weight:700}.filter-bar button{min-width:128px;color:#fff;background:var(--green);border:0;border-radius:9px;font-weight:800}\r\n.catalog-content{width:min(100% - 2rem,76rem);display:grid;grid-template-columns:210px 1fr;gap:24px;margin:auto;padding:34px 0 70px}\r\n.filter-side{height:max-content;padding:18px;background:#fff;border:1px solid var(--line);border-radius:13px}.filter-heading{display:flex;justify-content:space-between;margin-bottom:16px;font-size:.86rem;font-weight:900}.filter-heading button{color:var(--green);background:none;border:0;font-size:.68rem;font-weight:800}\r\n.side-field{display:grid;gap:6px;margin:12px 0}.side-field span{color:var(--muted);font-size:.68rem;font-weight:800}.side-field select{height:42px;padding:0 10px;color:var(--ink);background:#f8faf8;border:1px solid #e3ebe4;border-radius:8px;font-size:.76rem}\r\n.filter-note{margin-top:18px;padding:13px;background:#f1f7ef;border-radius:9px}.filter-note span{color:var(--green);font-size:.68rem;font-weight:900}.filter-note p{margin:5px 0 0;color:var(--muted);font-size:.68rem;line-height:1.5}\r\n.active-filter-row{min-height:30px;display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.active-filter-row button{padding:7px 9px;color:#447157;background:#edf5ec;border:1px solid #dfe9df;border-radius:999px;font-size:.68rem;font-weight:800}\r\n.product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.product-card{overflow:hidden;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:14px;text-decoration:none;transition:.18s ease}.product-card:hover{transform:translateY(-4px);box-shadow:0 16px 34px rgba(43,91,56,.11)}\r\n.product-image{position:relative;height:210px}.product-image img{width:100%;height:100%;object-fit:cover}.deal,.verified{position:absolute;top:10px;padding:6px 9px;border-radius:999px;font-size:.64rem;font-weight:900}.deal{left:10px;color:#fff;background:rgba(23,54,42,.86)}.verified{right:10px;color:#17362a;background:#c9e49f}\r\n.vip-label{position:absolute;left:10px;bottom:10px;padding:6px 9px;color:#fff;background:linear-gradient(135deg,#c5a04a,#86651f);border-radius:999px;font-size:.64rem;font-weight:900}\r\n.product-body{padding:15px}.product-body small{color:var(--muted);font-size:.68rem}.product-body h2{margin:6px 0 4px;font-size:1rem}.product-body p{margin:0;color:var(--muted);font-size:.72rem}.product-body>div{display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding-top:12px;border-top:1px solid #edf1ed}.product-body>div strong{color:var(--green);font-size:.95rem}.product-body>div strong small{color:inherit}.arrow{width:32px;height:32px;display:grid;place-items:center;color:var(--green);background:#edf5ec;border-radius:50%}\r\n.catalog-empty{grid-column:1/-1;min-height:360px;display:grid;place-items:center;align-content:center;text-align:center}.catalog-empty>span{width:58px;height:58px;display:grid;place-items:center;color:var(--green);background:#edf5ec;border-radius:50%;font-size:1.4rem}.catalog-empty h2{margin:12px 0 5px}.catalog-empty p{margin:0;color:var(--muted);font-size:.78rem}.catalog-empty button{margin-top:16px;min-height:42px;padding:0 16px;color:#fff;background:var(--green);border:0;border-radius:8px;font-weight:800}\r\n.skeleton-card{height:330px;background:linear-gradient(90deg,#edf1ed,#f7faf7,#edf1ed);border-radius:14px;animation:skeleton 1.2s infinite}@keyframes skeleton{50%{opacity:.55}}\r\n.catalog-pagination{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:16px;margin-top:24px;color:var(--muted);font-size:.78rem}\r\n.catalog-pagination button{min-height:40px;padding:0 14px;color:var(--green);background:#fff;border:1px solid var(--line);border-radius:8px;font-weight:800}\r\n.catalog-pagination button:disabled{opacity:.45;cursor:not-allowed}\r\n@media(max-width:900px){.filter-bar{grid-template-columns:repeat(2,1fr)}.filter-bar label{border-right:0}.filter-bar button{min-height:46px}.catalog-content{grid-template-columns:180px 1fr}.product-grid{grid-template-columns:repeat(2,1fr)}}\r\n@media(max-width:650px){.catalog-shell,.catalog-content{width:min(100% - 1.25rem,76rem)}.hero-row{align-items:flex-start}.result-count{display:none}.filter-bar{grid-template-columns:1fr}.catalog-content{grid-template-columns:1fr}.filter-side{display:grid;grid-template-columns:1fr 1fr}.filter-heading,.filter-note{grid-column:1/-1}.product-grid{grid-template-columns:1fr}.product-image{height:230px}}\r\n\r\n@media(max-width:380px){\r\n  .catalog-shell,.catalog-content{width:calc(100% - 1rem)}\r\n  .hero-row{flex-wrap:wrap;gap:10px}\r\n  .hero-row h1{font-size:clamp(1.75rem,8vw,2.2rem);overflow-wrap:anywhere}\r\n  .filter-bar{min-width:0;padding:8px}\r\n  .filter-bar label{min-width:0;padding-inline:4px}\r\n  .filter-bar input,.filter-bar select{min-width:0;font-size:.78rem}\r\n  .filter-side{grid-template-columns:minmax(0,1fr)}\r\n  .side-field,.side-field select{min-width:0;width:100%}\r\n  .product-grid{grid-template-columns:minmax(0,1fr)}\r\n  .product-body,.product-body h2{min-width:0;overflow-wrap:anywhere}\r\n  .catalog-pagination{flex-wrap:wrap;gap:8px}\r\n}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ProductsPageComponent, { className: "ProductsPageComponent", filePath: "src/app/components/products/products-page.ts", lineNumber: 18 }); })();
