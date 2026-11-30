import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../enviroments/environment.development';
import { AdminService } from './admin';

describe('AdminService', () => {
  let service: AdminService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(AdminService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('requests active VIP members using the server-side paged filter', () => {
    service.users('nino', 'Customer', 2, 20, true).subscribe();
    const request = http.expectOne(request =>
      request.url === `${environment.apiUrl}/admin/users` &&
      request.params.get('page') === '2' &&
      request.params.get('pageSize') === '20' &&
      request.params.get('search') === 'nino' &&
      request.params.get('role') === 'Customer' &&
      request.params.get('vipOnly') === 'true'
    );

    expect(request.request.method).toBe('GET');
    request.flush({ items: [], page: 2, pageSize: 20, totalCount: 0 });
  });

  it('uses the supported admin category CRUD routes', () => {
    service.createCategory('Houses').subscribe();
    http.expectOne(`${environment.apiUrl}/admin/categories`).flush('category-id');

    service.updateCategory('category-id', 'Homes').subscribe();
    http.expectOne(`${environment.apiUrl}/admin/categories/category-id`)
      .flush(null, { status: 204, statusText: 'No Content' });

    service.deleteCategory('category-id').subscribe();
    http.expectOne(`${environment.apiUrl}/admin/categories/category-id`)
      .flush(null, { status: 204, statusText: 'No Content' });
  });

  it('loads archived listings and changes their status without deleting the product', () => {
    service.products('', 'villa', 2, 20, true).subscribe();
    const request = http.expectOne(request =>
      request.url === `${environment.apiUrl}/admin/products` &&
      request.params.get('includeArchived') === 'true' &&
      request.params.get('page') === '2' &&
      request.params.get('search') === 'villa'
    );
    expect(request.request.method).toBe('GET');
    request.flush({ items: [], page: 2, pageSize: 20, totalCount: 0 });

    service.setProductStatus('listing-id', 'Archived').subscribe();
    const statusRequest = http.expectOne(`${environment.apiUrl}/admin/products/listing-id/status`);
    expect(statusRequest.request.method).toBe('PATCH');
    expect(statusRequest.request.body).toEqual({ status: 'Archived' });
    statusRequest.flush(null, { status: 204, statusText: 'No Content' });
  });
});
