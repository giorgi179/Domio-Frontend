// models/public.ts — საჯარო (ავტორიზაციის გარეშე) კატალოგის მოდელები

export interface PublicListing {
  id: string;
  title: string;
  city: string;
  district?: string | null;
  price: number;
  currency: string;
  dealType: 'Sale' | 'Rent' | string;
  propertyType: string;
  areaM2?: number | null;
  landAreaM2?: number | null;
  rooms?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  floor?: number | null;
  totalFloors?: number | null;
  yearBuilt?: number | null;
  categoryName?: string | null;
  mainImageUrl?: string | null;
  ownerName: string;
  contactPhone?: string | null;
  isPromoted: boolean;
  publishedAt?: string | null;
  promotionPackageCode?: string | null;
  promotionLevel?: number | null;
  promotionPlacement?: string | null;
  promotionExpiresAt?: string | null;
}

export interface PublicListingDetails extends PublicListing {
  description?: string | null;
  condition?: string | null;
  pledgeAmount?: number | null;
  deposit?: number | null;
  address: string;
  images: string[];
}

export interface PublicListingPage {
  items: PublicListing[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface PublicSummary {
  activeListings: number;
  cityCount: number;
  activeAgents: number;
  cities: { city: string; count: number }[];
  propertyTypes: { propertyType: string; count: number }[];
}

export interface ListingQuery {
  dealType?: (typeof LISTING_DEAL_TYPES)[number];
  propertyType?: string;
  city?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}
import { LISTING_DEAL_TYPES } from './listing-options';
