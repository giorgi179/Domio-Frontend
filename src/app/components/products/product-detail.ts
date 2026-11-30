import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { PublicListingDetails } from '../../models/public';
import { CatalogService } from '../../services/catalog';
import { LocalizationService } from '../../services/localization';
import { SeoService } from '../../services/seo';
import { siteContact } from '../footer/site-contact';

@Component({
  standalone: true,
  selector: 'app-product-detail',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss'
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CatalogService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly seo = inject(SeoService);
  readonly i18n = inject(LocalizationService);
  readonly contact = siteContact;
  readonly product = signal<PublicListingDetails | null>(null);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly galleryIndex = signal(0);
  readonly shareStatus = signal<'copied' | 'error' | null>(null);
  private touchStartX = 0;

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error.set(true);
      this.loading.set(false);
      return;
    }
    this.catalog.listing(id).subscribe({
      next: value => {
        this.product.set(value);
        this.updateSeo(value);
      },
      error: () => this.error.set(true),
      complete: () => this.loading.set(false)
    });
  }

  phoneHref(phone: string | null | undefined): string | null {
    const cleaned = (phone ?? '').replace(/[^\d+]/g, '');
    return cleaned.length >= 7 ? `tel:${cleaned}` : null;
  }

  galleryImages(item: PublicListingDetails): string[] {
    return item.images?.length
      ? item.images
      : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90'];
  }

  showGalleryImage(index: number): void {
    const item = this.product();
    if (!item) return;
    const count = this.galleryImages(item).length;
    this.galleryIndex.set((index + count) % count);
  }

  previousImage(): void {
    this.showGalleryImage(this.galleryIndex() - 1);
  }

  nextImage(): void {
    this.showGalleryImage(this.galleryIndex() + 1);
  }

  onGalleryTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0]?.clientX ?? 0;
  }

  onGalleryTouchEnd(event: TouchEvent): void {
    const endX = event.changedTouches[0]?.clientX ?? this.touchStartX;
    const distance = endX - this.touchStartX;
    if (Math.abs(distance) < 45) return;
    distance < 0 ? this.nextImage() : this.previousImage();
  }

  inquiryHref(): string {
    return `mailto:${this.contact.email}?subject=${encodeURIComponent(this.i18n.t('detail.inquirySubject'))}`;
  }

  async shareListing(item: PublicListingDetails): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.shareStatus.set(null);
    const url = this.seo.canonicalUrl();
    const title = `${item.title} | Domio`;
    const text = `${item.title} — ${item.city}`;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        this.shareStatus.set('error');
        return;
      }
    }

    try {
      if (!navigator.clipboard?.writeText) {
        this.shareStatus.set('error');
        return;
      }
      await navigator.clipboard.writeText(url);
      this.shareStatus.set('copied');
    } catch {
      this.shareStatus.set('error');
    }
  }

  private updateSeo(item: PublicListingDetails): void {
    const location = [item.address, item.district, item.city].filter(Boolean).join(', ');
    const description = [
      item.title,
      location,
      `${item.price.toLocaleString()} ${item.currency}`,
      item.description?.trim()
    ].filter(Boolean).join(' — ');
    const image = item.mainImageUrl || item.images?.[0];

    this.seo.update({
      title: `${item.title} — ${item.city} | Domio`,
      description,
      image,
      imageAlt: `${item.title} — ${item.city}`,
      type: 'product',
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: item.title,
        description,
        url: this.seo.canonicalUrl(),
        primaryImageOfPage: image ? this.seo.absoluteUrl(image) : undefined,
        mainEntity: {
          '@type': 'Residence',
          name: item.title,
          description,
          address: {
            '@type': 'PostalAddress',
            streetAddress: item.address,
            addressLocality: item.city,
            addressRegion: item.district || undefined,
            addressCountry: 'GE'
          },
          image: image ? this.seo.absoluteUrl(image) : undefined,
          offers: {
            '@type': 'Offer',
            price: item.price,
            priceCurrency: item.currency,
            availability: 'https://schema.org/InStock'
          }
        }
      }
    });
  }
}
