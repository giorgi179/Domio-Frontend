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

  it('passes inactive and verification filters as explicit query values', () => {
    service.users('', '', 1, 20, false, false, true).subscribe();
    const request = http.expectOne(request =>
      request.url === `${environment.apiUrl}/admin/users` &&
      request.params.get('isActive') === 'false' &&
      request.params.get('isVerified') === 'true'
    );

    expect(request.request.method).toBe('GET');
    expect(request.request.params.has('vipOnly')).toBe(false);
    request.flush({ items: [], page: 1, pageSize: 20, totalCount: 0 });
  });

  it('deletes a user through the Admin user endpoint', () => {
    service.deleteUser('user-id').subscribe();

    const request = http.expectOne(`${environment.apiUrl}/admin/users/user-id`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null, { status: 204, statusText: 'No Content' });
  });

  it('uses the supported admin category CRUD routes', () => {
    service.categories().subscribe(categories => expect(categories).toEqual([]));
    const categoriesRequest = http.expectOne(`${environment.apiUrl}/admin/categories`);
    expect(categoriesRequest.request.method).toBe('GET');
    categoriesRequest.flush([]);

    service.createCategory('Houses').subscribe();
    http.expectOne(`${environment.apiUrl}/admin/categories`).flush('category-id');

    service.updateCategory('category-id', 'Homes').subscribe();
    http.expectOne(`${environment.apiUrl}/admin/categories/category-id`)
      .flush(null, { status: 204, statusText: 'No Content' });

    service.deleteCategory('category-id').subscribe();
    http.expectOne(`${environment.apiUrl}/admin/categories/category-id`)
      .flush(null, { status: 204, statusText: 'No Content' });
  });

  it('uploads listing images in the Swagger multipart Images field', () => {
    const image = new File(['image'], 'house.jpg', { type: 'image/jpeg' });
    service.uploadProductImages('listing-id', [image]).subscribe();

    const request = http.expectOne(`${environment.apiUrl}/admin/products/listing-id/images`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toBeInstanceOf(FormData);
    expect((request.request.body as FormData).getAll('Images')).toEqual([image]);
    expect((request.request.body as FormData).getAll('images')).toEqual([]);
    request.flush([{ id: 'image-id', url: '/images/house.jpg', sortOrder: 0, isMain: true }]);
  });

  it('changes the main image and deletes a listing image through their API routes', () => {
    service.setProductMainImage('listing-id', 'image-id').subscribe();
    const mainImageRequest = http.expectOne(`${environment.apiUrl}/admin/products/listing-id/images/image-id/main`);
    expect(mainImageRequest.request.method).toBe('PATCH');
    expect(mainImageRequest.request.body).toEqual({});
    mainImageRequest.flush(null, { status: 204, statusText: 'No Content' });

    service.deleteProductImage('listing-id', 'image-id').subscribe();
    const deleteRequest = http.expectOne(`${environment.apiUrl}/admin/products/listing-id/images/image-id`);
    expect(deleteRequest.request.method).toBe('DELETE');
    deleteRequest.flush(null, { status: 204, statusText: 'No Content' });
  });

  it('creates listings with only the AdminProductDto properties', () => {
    const payload = {
      title: 'House in Vake',
      description: 'Renovated house',
      dealType: 'Sale',
      propertyType: 'House',
      condition: 'OldBuild',
      status: 'Pending',
      price: 250000,
      currency: 'GEL',
      pledgeAmount: null,
      deposit: null,
      areaM2: 140,
      landAreaM2: 300,
      rooms: 4,
      bedrooms: 3,
      bathrooms: 2,
      floor: 1,
      totalFloors: 2,
      yearBuilt: 2015,
      city: 'Tbilisi',
      district: 'Vake',
      address: 'Example street',
      categoryId: 'category-id'
    };
    service.createProduct(payload).subscribe(id => expect(id).toBe('listing-id'));

    const request = http.expectOne(`${environment.apiUrl}/admin/products`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(payload);
    request.flush('listing-id');
  });

  it('reloads a listing and its persisted images from the Admin product endpoint', () => {
    const listing = {
      title: 'House in Vake',
      description: null,
      dealType: 'Sale',
      propertyType: 'House',
      condition: null,
      status: 'Pending',
      price: 250000,
      currency: 'GEL',
      pledgeAmount: null,
      deposit: null,
      areaM2: 140,
      rooms: 4,
      bedrooms: 3,
      bathrooms: 2,
      floor: 1,
      totalFloors: 2,
      city: 'Tbilisi',
      district: 'Vake',
      address: 'Example street',
      isPromoted: false,
      promotedUntil: null,
      expiresAt: null,
      categoryId: 'category-id',
      ownerId: null,
      images: [{ id: 'image-id', url: 'https://images.example/house.jpg', sortOrder: 0, isMain: true }]
    };
    service.product('listing-id').subscribe(details => expect(details.images).toEqual(listing.images));

    const request = http.expectOne(`${environment.apiUrl}/admin/products/listing-id`);
    expect(request.request.method).toBe('GET');
    request.flush(listing);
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
