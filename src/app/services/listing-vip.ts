import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../enviroments/environment.development';
import {
  ListingOrderProvider,
  ListingVipOrder,
  ListingVipPackage,
  WalletBalance,
  WalletProvider,
  WalletTopUp
} from '../models/listing-vip';

@Injectable({ providedIn: 'root' })
export class ListingVipService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  packages(): Observable<ListingVipPackage[]> {
    return this.http.get<ListingVipPackage[]>(`${this.api}/listing-vip/packages`);
  }

  wallet(): Observable<WalletBalance> {
    return this.http.get<WalletBalance>(`${this.api}/wallet`);
  }

  createTopUp(amount: number, provider: WalletProvider, idempotencyKey: string): Observable<WalletTopUp> {
    const decimalAmount = Math.round(amount * 100) / 100;
    return this.http.post<WalletTopUp>(`${this.api}/wallet/top-ups`, {
      amount: decimalAmount.toFixed(2),
      provider,
      idempotencyKey
    });
  }

  createListingOrder(
    listingId: string,
    packageId: string,
    provider: ListingOrderProvider,
    idempotencyKey: string
  ): Observable<ListingVipOrder> {
    return this.http.post<ListingVipOrder>(`${this.api}/agent/listings/${encodeURIComponent(listingId)}/orders`, {
      packageId,
      provider,
      idempotencyKey
    });
  }
}
