export type ListingStatus = 'Draft' | 'Pending' | 'Active' | 'Reserved' | 'Sold' | 'Rented' | 'Expired' | 'Rejected' | 'Archived';
export type VipLevel = 'Basic' | 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface AdminDashboard {
  totalUsers: number;
  activeUsers: number;
  unverifiedUsers: number;
  totalProducts: number;
  pendingProducts: number;
  activeProducts: number;
  totalCategories: number;
  totalOrders: number;
  pendingOrders: number;
  paidOrders: number;
  paidOrderTotal: number;
}

export interface AdminUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: string;
  isActive: boolean;
  isVerified: boolean;
  isDeleted?: boolean;
  vipLevel: VipLevel | string;
  vipExpiresAt: string | null;
  createdAt: string;
}

export interface AdminUserProfileInput {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
}

export interface AdminStaffInput extends AdminUserProfileInput {
  role: 'Support';
}

export interface AdminProduct {
  id: string;
  title: string | null;
  city: string | null;
  district: string | null;
  price: number;
  currency: string | null;
  dealType: string | null;
  propertyType: string | null;
  status: ListingStatus | string | null;
  categoryName: string | null;
  ownerEmail: string | null;
  mainImageUrl: string | null;
  createdAt: string;
  publishedAt: string | null;
  expiresAt: string | null;
  isPromoted?: boolean;
  promotionPackageCode?: string | null;
  promotionLevel?: number | null;
  promotionPlacement?: string | null;
  promotionExpiresAt?: string | null;
}

export interface PagedResult<T> {
  items: T[] | null;
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface AdminCategory {
  id: string;
  categoryName: string;
  productCount: number;
}

export interface AdminProductDetails {
  title: string;
  description: string | null;
  dealType: string;
  propertyType: string;
  condition: string | null;
  status: ListingStatus | string;
  price: number;
  currency: string;
  pledgeAmount: number | null;
  deposit: number | null;
  areaM2: number;
  landAreaM2?: number | null;
  rooms: number | null;
  bedrooms: number | null;
  bathrooms?: number | null;
  floor: number | null;
  totalFloors: number | null;
  yearBuilt?: number | null;
  city: string;
  district: string;
  address: string;
  isPromoted: boolean;
  promotedUntil: string | null;
  expiresAt: string | null;
  categoryId: string | null;
  ownerId: string | null;
  images: AdminProductImage[] | null;
}

export interface AdminProductCreate {
  title: string;
  description: string | null;
  dealType: string;
  propertyType: string;
  condition: string | null;
  status: ListingStatus | string;
  price: number;
  currency: string;
  pledgeAmount: number | null;
  deposit: number | null;
  areaM2: number;
  landAreaM2?: number | null;
  rooms: number | null;
  bedrooms: number | null;
  bathrooms?: number | null;
  floor: number | null;
  totalFloors: number | null;
  yearBuilt?: number | null;
  city: string;
  district: string;
  address: string;
  isPromoted: boolean;
  promotedUntil: string | null;
  expiresAt: string | null;
  categoryId: string | null;
  ownerId: string | null;
}

export interface AdminProductDto {
  title: string;
  description: string | null;
  dealType: string;
  propertyType: string;
  condition: string | null;
  status: ListingStatus | string;
  price: number;
  currency: string;
  pledgeAmount: number | null;
  deposit: number | null;
  areaM2: number;
  landAreaM2?: number | null;
  rooms: number | null;
  bedrooms: number | null;
  bathrooms?: number | null;
  floor: number | null;
  totalFloors: number | null;
  yearBuilt?: number | null;
  city: string;
  district: string;
  address: string;
  categoryId: string | null;
}

export interface AdminProductImage {
  id: string;
  url: string;
  sortOrder: number;
  isMain: boolean;
}
