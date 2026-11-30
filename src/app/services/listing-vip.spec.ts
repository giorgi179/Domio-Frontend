import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../enviroments/environment.development';
import { ListingVipService } from './listing-vip';

describe('ListingVipService', () => {
  let service: ListingVipService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(ListingVipService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads DB-backed packages and wallet balance', () => {
    service.packages().subscribe();
    const packages = http.expectOne(`${environment.apiUrl}/listing-vip/packages`);
    expect(packages.request.method).toBe('GET');
    packages.flush([]);

    service.wallet().subscribe();
    const wallet = http.expectOne(`${environment.apiUrl}/wallet`);
    expect(wallet.request.method).toBe('GET');
    wallet.flush({ balance: 0, currency: 'GEL' });
  });

  it('sends required providers and idempotency keys for top-ups and listing orders', () => {
    service.createTopUp(25, 'TBC', 'topup-key').subscribe();
    const topUp = http.expectOne(`${environment.apiUrl}/wallet/top-ups`);
    expect(topUp.request.method).toBe('POST');
    expect(topUp.request.body).toEqual({ amount: '25.00', provider: 'TBC', idempotencyKey: 'topup-key' });
    topUp.flush({ id: 'topup-id', amount: 25, currency: 'GEL', provider: 'TBC', status: 'Pending', createdAt: '' });

    service.createListingOrder('listing/id', 'package-id', 'Wallet', 'order-key').subscribe();
    const order = http.expectOne(`${environment.apiUrl}/agent/listings/listing%2Fid/orders`);
    expect(order.request.method).toBe('POST');
    expect(order.request.body).toEqual({ packageId: 'package-id', provider: 'Wallet', idempotencyKey: 'order-key' });
    order.flush({
      id: 'order-id', listingId: 'listing/id', packageId: 'package-id', packageCode: 'BASIC',
      level: 0, amount: 0.2, currency: 'GEL', provider: 'Wallet', status: 'Paid', createdAt: ''
    });
  });
});
