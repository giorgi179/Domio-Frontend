export type WalletProvider = 'TBC' | 'BOG' | 'Other';
export type ListingOrderProvider = 'Wallet' | WalletProvider;

export interface ListingVipPackage {
  id: string;
  code: string;
  level: number;
  name: string;
  price: number;
  currency: string;
  durationDays: number;
  benefitDescription: string;
  placement: string;
  sortOrder: number;
}

export interface WalletBalance {
  balance: number;
  currency: string;
}

export interface WalletTopUp {
  id: string;
  amount: number;
  currency: string;
  provider: WalletProvider;
  status: string;
  createdAt: string;
}

export interface ListingVipOrder {
  id: string;
  listingId: string;
  packageId: string;
  packageCode: string;
  level: number;
  amount: number;
  currency: string;
  provider: ListingOrderProvider;
  status: string;
  createdAt: string;
}
