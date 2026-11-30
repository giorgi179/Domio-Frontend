import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, REQUEST } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../enviroments/environment.development';
import { ListingQuery, PublicListingDetails, PublicListingPage, PublicSummary } from '../models/public';


/**
 * საჯარო კატალოგი — არ საჭიროებს ავტორიზაციას.
 * /api/admin/* აქ აღარ გამოიყენება (ის მხოლოდ Admin/Agent-ისთვისაა).
 */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  private readonly request = inject(REQUEST, { optional: true });
  private readonly api = this.request && environment.apiUrl.startsWith('/')
    ? new URL(environment.apiUrl, this.request.url).toString().replace(/\/$/, '')
    : environment.apiUrl;

  listings(query: ListingQuery = {}): Observable<PublicListingPage> {
    let params = new HttpParams()
      .set('page', query.page ?? 1)
      .set('pageSize', query.pageSize ?? 12);
    if (query.dealType) params = params.set('dealType', query.dealType);
    if (query.propertyType) params = params.set('propertyType', query.propertyType);
    if (query.city?.trim()) params = params.set('city', query.city.trim());
    if (query.search?.trim()) params = params.set('search', query.search.trim());
    return this.http.get<PublicListingPage>(`${this.api}/products`, { params });
  }

  listing(id: string): Observable<PublicListingDetails> {
    return this.http.get<PublicListingDetails>(`${this.api}/products/${id}`);
  }

  summary(): Observable<PublicSummary> {
    return this.http.get<PublicSummary>(`${this.api}/products/summary`);
  }
}