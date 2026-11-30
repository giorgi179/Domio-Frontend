import { DOCUMENT } from '@angular/common';
import { InjectionToken, Injectable, REQUEST, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export interface PageSeo {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'product';
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&h=630&q=85';

export const PUBLIC_SITE_URL = new InjectionToken<string | null>('PUBLIC_SITE_URL', {
  providedIn: 'root',
  factory: () => null
});

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly request = inject(REQUEST, { optional: true });
  private readonly publicSiteUrl = inject(PUBLIC_SITE_URL);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly router = inject(Router);

  constructor() {
    this.router.events?.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(() => this.applyCurrentRoute());
  }

  update(page: PageSeo): void {
    const description = page.description.replace(/\s+/g, ' ').trim().slice(0, 300);
    const image = this.absoluteUrl(page.image || DEFAULT_IMAGE);
    const imageAlt = page.imageAlt || 'Domio — უძრავი ქონება საქართველოში';
    const canonical = this.canonicalUrl();
    const locale = this.document.documentElement.lang || 'ka';
    const ogLocale = locale === 'en' ? 'en_US' : locale === 'ru' ? 'ru_RU' : 'ka_GE';

    this.title.setTitle(page.title);
    this.document.documentElement.lang = locale;
    this.updateMeta('name', 'description', description);
    this.updateMeta('name', 'robots', page.noIndex ? 'noindex, nofollow' : 'index, follow');
    this.updateMeta('property', 'og:type', page.type || 'website');
    this.updateMeta('property', 'og:site_name', 'Domio');
    this.updateMeta('property', 'og:locale', ogLocale);
    this.updateMeta('property', 'og:title', page.title);
    this.updateMeta('property', 'og:description', description);
    this.updateMeta('property', 'og:url', canonical);
    this.updateMeta('property', 'og:image', image);
    this.updateMeta('property', 'og:image:alt', imageAlt);
    this.updateMeta('name', 'twitter:card', 'summary_large_image');
    this.updateMeta('name', 'twitter:title', page.title);
    this.updateMeta('name', 'twitter:description', description);
    this.updateMeta('name', 'twitter:image', image);
    this.updateCanonical(canonical);
    this.updateStructuredData(page.structuredData);
  }

  canonicalUrl(): string {
    const path = (this.router.url || this.document.location?.pathname || '/').split(/[?#]/, 1)[0] || '/';
    return this.absoluteUrl(path);
  }

  absoluteUrl(value: string): string {
    try {
      const absolute = new URL(value);
      if (absolute.protocol === 'http:' || absolute.protocol === 'https:') return absolute.toString();
    } catch {
      const origin = this.origin();
      if (origin) {
        try {
          return new URL(value, origin).toString();
        } catch {
          return value;
        }
      }
    }
    return value;
  }

  private applyCurrentRoute(): void {
    let route: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;
    while (route?.firstChild) route = route.firstChild;
    const title = route?.title;
    const config = route?.data['seo'] as {
      description?: string;
      noIndex?: boolean;
      structuredData?: Record<string, unknown>;
    } | undefined;
    if (!title || !config) return;
    this.update({
      title,
      description: config.description || title,
      noIndex: config.noIndex,
      structuredData: config.structuredData || (route.routeConfig?.path === 'home'
        ? {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Domio',
          url: this.absoluteUrl('/'),
          publisher: {
            '@type': 'Organization',
            name: 'Domio',
            logo: this.absoluteUrl('/images/domio-mark.png')
          }
        }
        : undefined)
    });
  }

  private updateMeta(attribute: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attribute]: key, content }, `${attribute}="${key}"`);
  }

  private updateCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = url;
  }

  private updateStructuredData(data?: Record<string, unknown>): void {
    const id = 'domio-structured-data';
    let script = this.document.getElementById(id) as HTMLScriptElement | null;
    if (!data) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }

  private origin(): string | null {
    try {
      if (this.publicSiteUrl) return new URL(this.publicSiteUrl).origin;
      if (this.request?.url) return new URL(this.request.url).origin;
      const location = this.document.location?.href;
      if (location) return new URL(location).origin;
      return new URL(this.document.baseURI).origin;
    } catch {
      return null;
    }
  }
}
