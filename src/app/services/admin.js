import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../enviroments/environment.development';
import * as i0 from "@angular/core";
export class AdminService {
    http = inject(HttpClient);
    api = environment.apiUrl;
    dashboard() {
        return this.http.get(`${this.api}/admin/dashboard`);
    }
    users(search = '', role = '', page = 1, pageSize = 20, vipOnly = false, isActive, isVerified) {
        let params = new HttpParams().set('page', page).set('pageSize', pageSize);
        if (search)
            params = params.set('search', search);
        if (role)
            params = params.set('role', role);
        if (vipOnly)
            params = params.set('vipOnly', true);
        if (isActive !== undefined)
            params = params.set('isActive', isActive);
        if (isVerified !== undefined)
            params = params.set('isVerified', isVerified);
        return this.http.get(`${this.api}/admin/users`, { params });
    }
    createAdminUser(dto) {
        return this.http.post(`${this.api}/admin/users/admin`, dto);
    }
    createStaffUser(dto) {
        return this.http.post(`${this.api}/admin/users/staff`, dto);
    }
    createAgentUser(dto) {
        return this.http.post(`${this.api}/admin/users/agent`, dto);
    }
    createSupportUser(dto) {
        return this.http.post(`${this.api}/admin/users/support`, dto);
    }
    setUserActive(id, isActive) {
        return this.http.patch(`${this.api}/admin/users/${id}/active`, { isActive });
    }
    setUserRole(id, role) {
        return this.http.patch(`${this.api}/admin/users/${id}/role`, { role });
    }
    setUserVerified(id, isVerified) {
        return this.http.patch(`${this.api}/admin/users/${id}/verification`, { isVerified });
    }
    setUserVip(id, vipLevel, vipExpiresAt) {
        return this.http.put(`${this.api}/admin/users/${id}/vip`, { vipLevel, vipExpiresAt });
    }
    products(status = 'Active', search = '', page = 1, pageSize = 20, includeArchived = false) {
        let params = new HttpParams().set('page', page).set('pageSize', pageSize).set('includeArchived', includeArchived);
        if (status)
            params = params.set('status', status);
        if (search)
            params = params.set('search', search);
        return this.http.get(`${this.api}/admin/products`, { params });
    }
    setProductStatus(id, status) {
        return this.http.patch(`${this.api}/admin/products/${id}/status`, { status });
    }
    categories() {
        return this.http.get(`${this.api}/admin/categories`);
    }
    createCategory(categoryName) {
        return this.http.post(`${this.api}/admin/categories`, { categoryName });
    }
    updateCategory(id, categoryName) {
        return this.http.put(`${this.api}/admin/categories/${id}`, { categoryName });
    }
    deleteCategory(id) {
        return this.http.delete(`${this.api}/admin/categories/${id}`);
    }
    product(id) {
        return this.http.get(`${this.api}/admin/products/${id}`);
    }
    createProduct(dto) {
        return this.http.post(`${this.api}/admin/products`, dto);
    }
    updateProduct(id, dto) {
        return this.http.put(`${this.api}/admin/products/${id}`, dto);
    }
    uploadProductImages(id, images) {
        const formData = new FormData();
        images.forEach(image => formData.append('images', image));
        return this.http.post(`${this.api}/admin/products/${id}/images`, formData);
    }
    setProductMainImage(id, imageId) {
        return this.http.patch(`${this.api}/admin/products/${id}/images/${imageId}/main`, {});
    }
    deleteProductImage(id, imageId) {
        return this.http.delete(`${this.api}/admin/products/${id}/images/${imageId}`);
    }
    static ɵfac = function AdminService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AdminService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AdminService, factory: AdminService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AdminService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
