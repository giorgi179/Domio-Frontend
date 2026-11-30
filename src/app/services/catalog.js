import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../enviroments/environment.development';
import * as i0 from "@angular/core";
/**
 * საჯარო კატალოგი — არ საჭიროებს ავტორიზაციას.
 * /api/admin/* აქ აღარ გამოიყენება (ის მხოლოდ Admin/Agent-ისთვისაა).
 */
export class CatalogService {
    http = inject(HttpClient);
    api = environment.apiUrl;
    listings(query = {}) {
        let params = new HttpParams()
            .set('page', query.page ?? 1)
            .set('pageSize', query.pageSize ?? 12);
        if (query.dealType)
            params = params.set('dealType', query.dealType);
        if (query.propertyType)
            params = params.set('propertyType', query.propertyType);
        if (query.city?.trim())
            params = params.set('city', query.city.trim());
        if (query.search?.trim())
            params = params.set('search', query.search.trim());
        return this.http.get(`${this.api}/products`, { params });
    }
    listing(id) {
        return this.http.get(`${this.api}/products/${id}`);
    }
    summary() {
        return this.http.get(`${this.api}/products/summary`);
    }
    static ɵfac = function CatalogService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CatalogService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: CatalogService, factory: CatalogService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CatalogService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
