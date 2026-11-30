import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../enviroments/environment.development';
import * as i0 from "@angular/core";
export class SupportMessagesService {
    http = inject(HttpClient);
    api = `${environment.apiUrl}/support/conversations`;
    list(page = 1, pageSize = 20) {
        const params = new HttpParams().set('page', page).set('pageSize', pageSize);
        return this.http.get(this.api, { params });
    }
    conversation(id) {
        return this.http.get(`${this.api}/${encodeURIComponent(id)}`);
    }
    create(subject, message) {
        return this.http.post(this.api, { subject, message });
    }
    reply(id, message) {
        return this.http.post(`${this.api}/${encodeURIComponent(id)}/messages`, { message });
    }
    static ɵfac = function SupportMessagesService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SupportMessagesService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: SupportMessagesService, factory: SupportMessagesService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SupportMessagesService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
