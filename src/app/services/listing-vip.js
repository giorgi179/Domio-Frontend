import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../enviroments/environment.development';
import * as i0 from "@angular/core";
export class ListingVipService {
    http = inject(HttpClient);
    api = environment.apiUrl;
    packages() {
        return this.http.get(`${this.api}/listing-vip/packages`);
    }
    wallet() {
        return this.http.get(`${this.api}/wallet`);
    }
    createTopUp(amount, provider, idempotencyKey) {
        const decimalAmount = Math.round(amount * 100) / 100;
        return this.http.post(`${this.api}/wallet/top-ups`, {
            amount: decimalAmount.toFixed(2),
            provider,
            idempotencyKey
        });
    }
    createListingOrder(listingId, packageId, provider, idempotencyKey) {
        return this.http.post(`${this.api}/agent/listings/${encodeURIComponent(listingId)}/orders`, {
            packageId,
            provider,
            idempotencyKey
        });
    }
    static ɵfac = function ListingVipService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ListingVipService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ListingVipService, factory: ListingVipService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ListingVipService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
