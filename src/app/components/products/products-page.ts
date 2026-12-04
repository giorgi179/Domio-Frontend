import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PublicListing } from '../../models/public';
import { CatalogService } from '../../services/catalog';
import { SeoService } from '../../services/seo';
import { LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES, ListingDealType } from '../../models/listing-options';
import { LocalizationService } from '../../services/localization';
import { CustomSelectComponent } from '../shared/custom-select';

@Component({
  standalone: true,
  selector: 'app-products-page',
  imports: [FormsModule, RouterLink, DecimalPipe, CustomSelectComponent],
  templateUrl: './products-page.html',
  styleUrl: './products-page.scss'
})
export class ProductsPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly catalog = inject(CatalogService);
  private readonly seo = inject(SeoService);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(LocalizationService);

  readonly products = signal<PublicListing[]>([]);
  readonly loading = signal(true);
  readonly failed = signal(false);
  readonly totalCount = signal(0);
  readonly search = signal('');
  readonly city = signal('');
  readonly dealType = signal<ListingDealType | ''>('');
  readonly dealTypes = LISTING_DEAL_TYPES;
  readonly propertyType = signal('');
  readonly propertyTypes = LISTING_PROPERTY_TYPES;
  readonly dealFilterOptions = () => [
    { value: '', label: this.i18n.t('catalog.allDeals') },
    ...this.dealTypes.map(type => ({
      value: type,
      label: this.i18n.dealTypeName(type)
    }))
  ];
  readonly propertyFilterOptions = () => [
    { value: '', label: this.i18n.t('catalog.allTypes') },
    ...this.propertyTypes.map(type => ({
      value: type,
      label: this.i18n.propertyTypeName(type)
    }))
  ];
  readonly page = signal(1);
  readonly pageSize = 20;
  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.totalCount() / this.pageSize)));

  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      this.search.set(params.get('search') ?? '');
      this.city.set(params.get('city') ?? '');
      const dealType = params.get('dealType');
      this.dealType.set(LISTING_DEAL_TYPES.find(type => type === dealType) ?? '');
      this.propertyType.set(params.get('propertyType') ?? '');
      const requestedPage = Number(params.get('page') ?? 1);
      this.page.set(Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1);
      this.load();
    });
  }

  applyFilters(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        search: this.search() || null,
        city: this.city() || null,
        dealType: this.dealType() || null,
        propertyType: this.propertyType() || null,
        page: 1
      },
      replaceUrl: true
    });
  }

  clearFilters(): void {
    void this.router.navigate(['/products'], { replaceUrl: true });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount() || page === this.page()) return;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  retry(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.failed.set(false);
    this.catalog.listings({
      search: this.search(),
      city: this.city(),
      dealType: this.dealType() || undefined,
      propertyType: this.propertyType(),
      page: this.page(),
      pageSize: this.pageSize
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: value => {
        this.products.set(value.items);
        this.totalCount.set(value.totalCount);
        this.updateSeo(value.items);
        this.loading.set(false);
      },
      error: () => {
        this.failed.set(true);
        this.products.set([]);
        this.totalCount.set(0);
        this.loading.set(false);
      }
    });
  }

  private updateSeo(items: PublicListing[]): void {
    const location = this.city().trim() || this.search().trim();
    const title = location
      ? `${location}-ში უძრავი ქონება | Domio`
      : 'უძრავი ქონების განცხადებები საქართველოში | Domio';
    const description = location
      ? `დაათვალიერეთ ${location}-ში გასაყიდი და გასაქირავებელი ბინები, სახლები და სხვა უძრავი ქონება Domio-ზე.`
      : 'დაათვალიერეთ გასაყიდი და გასაქირავებელი ბინები, სახლები და კომერციული ფართები საქართველოს მასშტაბით.';
    const filtered = Boolean(location || this.dealType() || this.propertyType() || this.page() > 1);

    this.seo.update({
      title,
      description,
      noIndex: filtered,
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: this.seo.canonicalUrl(),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((item, index) => {
            const url = this.seo.absoluteUrl(`/products/${encodeURIComponent(item.id)}`);
            return {
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Residence',
                name: item.title,
                url,
                image: item.mainImageUrl ? this.seo.absoluteUrl(item.mainImageUrl) : undefined
              }
            };
          })
        }
      }
    });
  }
}
