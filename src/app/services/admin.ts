import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../enviroments/environment.development';
import { AdminCategory, AdminDashboard, AdminProduct, AdminProductCreate, AdminProductDetails, AdminProductDto, AdminStaffInput, AdminUser, AdminUserProfileInput, PagedResult, VipLevel } from '../models/admin';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  dashboard(): Observable<AdminDashboard> {
    return this.http.get<AdminDashboard>(`${this.api}/admin/dashboard`);
  }

  users(
    search = '',
    role = '',
    page = 1,
    pageSize = 20,
    vipOnly = false,
    isActive?: boolean,
    isVerified?: boolean
  ): Observable<PagedResult<AdminUser>> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if (search) params = params.set('search', search);
    if (role) params = params.set('role', role);
    if (vipOnly) params = params.set('vipOnly', true);
    if (isActive !== undefined) params = params.set('isActive', isActive);
    if (isVerified !== undefined) params = params.set('isVerified', isVerified);
    return this.http.get<PagedResult<AdminUser>>(`${this.api}/admin/users`, { params });
  }

  createAdminUser(dto: AdminUserProfileInput): Observable<AdminUser> {
    return this.http.post<AdminUser>(`${this.api}/admin/users/admin`, dto);
  }

  createStaffUser(dto: AdminStaffInput): Observable<AdminUser> {
    return this.http.post<AdminUser>(`${this.api}/admin/users/staff`, dto);
  }

  createAgentUser(dto: AdminUserProfileInput): Observable<AdminUser> {
    return this.http.post<AdminUser>(`${this.api}/admin/users/agent`, dto);
  }

  createSupportUser(dto: AdminUserProfileInput): Observable<AdminUser> {
    return this.http.post<AdminUser>(`${this.api}/admin/users/support`, dto);
  }

  deleteUser(id: string): Observable<unknown> {
    return this.http.delete(`${this.api}/admin/users/${id}`);
  }

  setUserActive(id: string, isActive: boolean): Observable<unknown> {
    return this.http.patch(`${this.api}/admin/users/${id}/active`, { isActive });
  }

  setUserRole(id: string, role: string): Observable<unknown> {
    return this.http.patch(`${this.api}/admin/users/${id}/role`, { role });
  }

  setUserVerified(id: string, isVerified: boolean): Observable<unknown> {
    return this.http.patch(`${this.api}/admin/users/${id}/verification`, { isVerified });
  }

  setUserVip(id: string, vipLevel: VipLevel, vipExpiresAt: string | null): Observable<unknown> {
    return this.http.put(`${this.api}/admin/users/${id}/vip`, { vipLevel, vipExpiresAt });
  }

  products(status = 'Active', search = '', page = 1, pageSize = 20, includeArchived = false): Observable<PagedResult<AdminProduct>> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize).set('includeArchived', includeArchived);
    if (status) params = params.set('status', status);
    if (search) params = params.set('search', search);
    return this.http.get<PagedResult<AdminProduct>>(`${this.api}/admin/products`, { params });
  }

  setProductStatus(id: string, status: string): Observable<unknown> {
    return this.http.patch(`${this.api}/admin/products/${id}/status`, { status });
  }

  categories(): Observable<AdminCategory[]> {
    return this.http.get<AdminCategory[]>(`${this.api}/admin/categories`);
  }

  createCategory(categoryName: string): Observable<unknown> {
    return this.http.post(`${this.api}/admin/categories`, { categoryName });
  }

  updateCategory(id: string, categoryName: string): Observable<unknown> {
    return this.http.put(`${this.api}/admin/categories/${id}`, { categoryName });
  }

  deleteCategory(id: string): Observable<unknown> {
    return this.http.delete(`${this.api}/admin/categories/${id}`);
  }

  product(id: string): Observable<AdminProductDetails> {
    return this.http.get<AdminProductDetails>(`${this.api}/admin/products/${id}`);
  }

  createProduct(dto: AdminProductDto | AdminProductCreate): Observable<string> {
    return this.http.post<string>(`${this.api}/admin/products`, dto);
  }

  updateProduct(id: string, dto: AdminProductCreate): Observable<unknown> {
    return this.http.put(`${this.api}/admin/products/${id}`, dto);
  }

  uploadProductImages(id: string, images: File[]): Observable<Array<{ id: string; url: string; sortOrder: number; isMain: boolean }>> {
    const formData = new FormData();
    images.forEach(image => formData.append('Images', image));
    return this.http.post<Array<{ id: string; url: string; sortOrder: number; isMain: boolean }>>(
      `${this.api}/admin/products/${id}/images`,
      formData
    );
  }

  setProductMainImage(id: string, imageId: string): Observable<unknown> {
    return this.http.patch(`${this.api}/admin/products/${id}/images/${imageId}/main`, {});
  }

  deleteProductImage(id: string, imageId: string): Observable<unknown> {
    return this.http.delete(`${this.api}/admin/products/${id}/images/${imageId}`);
  }
}
