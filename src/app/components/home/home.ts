import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LocalizationService } from '../../services/localization';
import { AuthService } from '../../services/auth';
import { CatalogService } from '../../services/catalog';
import { PublicListing, PublicSummary } from '../../models/public';
import { siteContact } from '../footer/site-contact';
import { CustomSelectComponent, CustomSelectOption } from '../shared/custom-select';
import { LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES, ListingDealType } from '../../models/listing-options';

type PropertyKey = (typeof LISTING_PROPERTY_TYPES)[number];

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, DecimalPipe, CustomSelectComponent],
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  readonly i18n = inject(LocalizationService);
  private readonly auth = inject(AuthService);
  private readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly supportPhone = siteContact.phone;
  readonly supportPhoneHref = `tel:${siteContact.phone.replace(/[^\d+]/g, '')}`;

  // ძებნის ფორმა
  readonly searchLocation = signal('');
  readonly dealType = signal<ListingDealType>('Sale');
  readonly dealTypes = LISTING_DEAL_TYPES;
  readonly propertyType = signal<PropertyKey>('Apartment');
  readonly propertyTypes = LISTING_PROPERTY_TYPES;
  readonly dealOptions = computed<CustomSelectOption[]>(() =>
    this.dealTypes.map(type => ({ value: type, label: this.i18n.dealTypeName(type) }))
  );
  readonly propertyOptions = computed<CustomSelectOption[]>(() =>
    this.propertyTypes.map(type => ({ value: type, label: this.i18n.propertyTypeName(type) }))
  );

  // მონაცემები
  readonly listings = signal<PublicListing[]>([]);
  readonly summary = signal<PublicSummary | null>(null);
  readonly loading = signal(true);
  readonly failed = signal(false);
  readonly skeletons = [1, 2, 3, 4, 5, 6];

  // როლი (მხოლოდ Admin/Agent-ს უჩანს პანელის ღილაკი)
  readonly currentRole = signal('');
  readonly canManageListings = computed(() => ['admin', 'agent'].includes(this.currentRole()));

  readonly vipListings = computed(() => this.listings()
    .filter(listing => (listing.promotionLevel ?? 0) > 0 && !!listing.promotionPackageCode && this.promotionIsCurrent(listing)));
  readonly homeVipListings = computed(() => this.vipListings());
  readonly featuredListings = computed(() => this.listings().filter(listing => !this.vipListings().includes(listing)));
  readonly showcase = computed(() => this.featuredListings()[0] ?? null);

  readonly categories = computed(() => {
    const counts = this.summary()?.propertyTypes ?? [];
    return this.propertyTypes.map(key => ({
      key,
      count: counts.find(c => c.propertyType.toLowerCase() === key.toLowerCase())?.count ?? 0,
    }));
  });
  readonly topCities = computed(() =>
    [...(this.summary()?.cities ?? [])]
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  );

  constructor() {
    this.loadListings();
    this.catalog
      .summary()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: value => this.summary.set(value), error: () => this.summary.set(null) });

    if (this.auth.currentSession) {
      this.auth
        .getCurrentUser()
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: user => this.currentRole.set(user.role?.trim().toLowerCase() ?? ''),
          error: () => this.currentRole.set(''),
        });
    }
  }

  loadListings(): void {
    this.loading.set(true);
    this.failed.set(false);
    this.catalog
      .listings({ pageSize: 6 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: page => {
          this.listings.set(page.items ?? []);
          this.loading.set(false);
        },
        error: () => {
          this.failed.set(true);
          this.loading.set(false);
        },
      });
  }

  submitSearch(): void {
    this.goToCatalog(this.propertyType());
  }

  openCategory(key: PropertyKey): void {
    this.propertyType.set(key);
    this.goToCatalog(key);
  }

  openCity(city: string): void {
    void this.router.navigate(['/products'], {
      queryParams: {
        dealType: this.dealType(),
        propertyType: this.propertyType(),
        search: city,
      },
    });
  }

  private goToCatalog(property: PropertyKey): void {
    void this.router.navigate(['/products'], {
      queryParams: {
        dealType: this.dealType(),
        propertyType: property,
        search: this.searchLocation().trim() || null,
      },
    });
  }

categoryName(key: string): string {
  return this.i18n.propertyTypeName(key);
}
  dealLabel(dealType: string): string {
    return this.i18n.t(dealType?.toLowerCase() === 'rent' ? 'home.rent' : 'home.buy');
  }

  image(listing: PublicListing): string {
    return listing.mainImageUrl || FALLBACK_IMAGE;
  }

  phoneHref(phone?: string | null): string | null {
    const cleaned = (phone ?? '').replace(/[^\d+]/g, '');
    return cleaned.length >= 7 ? `tel:${cleaned}` : null;
  }

  isActiveVip(listing: PublicListing): boolean {
    return this.vipListings().includes(listing);
  }

  private promotionIsCurrent(listing: PublicListing): boolean {
    return !listing.promotionExpiresAt || new Date(listing.promotionExpiresAt).getTime() > Date.now();
  }
}