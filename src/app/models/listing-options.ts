export const LISTING_PROPERTY_TYPES = [
  'Apartment',
  'House',
  'Cottage',
  'Commercial',
  'Office',
  'Warehouse',
  'Hotel',
  'Garage',
  'Land',
  'Other'
] as const;

export const LISTING_CONDITIONS = ['NewBuild', 'OldBuild'] as const;

export const LISTING_DEAL_TYPES = [
  'Sale',
  'Rent',
  'DailyRent',
  'Pledge',
  'Installment',
  'Exchange',
  'RentToOwn',
  'Lease',
  'OffPlan',
  'RoomRent'
] as const;

export type ListingDealType = (typeof LISTING_DEAL_TYPES)[number];
