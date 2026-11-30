import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, DestroyRef, effect, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { environment } from '../enviroments/environment.development';
import { CookieConsentRecord, CookieConsentService } from './cookie-consent';

type ConsentValue = 'granted' | 'denied';

interface GoogleConsentState {
  analytics_storage: ConsentValue;
  ad_storage: 'denied';
  ad_user_data: 'denied';
  ad_personalization: 'denied';
}

type GoogleCommand =
  | ['consent', 'default' | 'update', GoogleConsentState]
  | ['js', Date]
  | ['config', string, {
      send_page_view: false;
      cookie_expires: number;
      allow_google_signals: false;
      allow_ad_personalization_signals: false;
    }]
  | ['event', 'page_view', {
      page_path: string;
      page_location: string;
      page_title: string;
    }]
  | ['event', 'generate_lead', { method: string }];

type GoogleTag = (...args: GoogleCommand) => void;

type MetaPixelCommand =
  | ['consent', 'grant' | 'revoke']
  | ['init', string]
  | ['set', 'autoConfig', false, string]
  | ['track', 'PageView']
  | ['track', 'Lead', { content_name: 'contact'; method: string }];

interface MetaPixel {
  (...args: MetaPixelCommand): void;
  callMethod?: (...args: MetaPixelCommand) => void;
  queue: MetaPixelCommand[];
  push?: MetaPixel;
  loaded?: boolean;
  version?: string;
}

interface TrackingWindow extends Window {
  dataLayer?: GoogleCommand[];
  gtag?: GoogleTag;
  fbq?: MetaPixel;
  _fbq?: MetaPixel;
}

type ContactMethod = 'phone' | 'email' | 'whatsapp';

@Injectable({ providedIn: 'root' })
export class ConsentTrackingService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly consent = inject(CookieConsentService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  private analyticsEnabled = false;
  private marketingEnabled = false;
  private googleInitialized = false;
  private pixelInitialized = false;
  private routerReady = false;
  private currentPath = '';
  private lastAnalyticsPath: string | null = null;
  private lastMarketingPath: string | null = null;

  private readonly handleDocumentClick = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href]');
    if (!(anchor instanceof HTMLAnchorElement)) return;

    const method = this.contactMethod(anchor.getAttribute('href'));
    if (!method) return;

    if (this.analyticsEnabled) {
      (window as TrackingWindow).gtag?.('event', 'generate_lead', { method });
    }
    if (this.marketingEnabled) {
      (window as TrackingWindow).fbq?.('track', 'Lead', {
        content_name: 'contact',
        method
      });
    }
  };

  constructor() {
    if (!this.isBrowser) return;

    effect(() => this.applyConsent(this.consent.record()));
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(event => {
        this.currentPath = this.normalizePath(event.urlAfterRedirects);
        this.routerReady = true;
        this.trackPageViews();
      });

    afterNextRender(() => {
      if (!this.router.navigated) return;
      this.currentPath = this.normalizePath(this.router.url);
      this.routerReady = true;
      this.trackPageViews();
    });

    document.addEventListener('click', this.handleDocumentClick, true);
    this.destroyRef.onDestroy(() =>
      document.removeEventListener('click', this.handleDocumentClick, true)
    );
  }

  private applyConsent(record: CookieConsentRecord | null): void {
    const analytics = record?.analytics === true;
    const marketing = record?.marketing === true;
    const analyticsWasEnabled = this.analyticsEnabled;
    const marketingWasEnabled = this.marketingEnabled;

    this.analyticsEnabled = analytics;
    this.marketingEnabled = marketing;

    if (analytics) {
      this.enableGoogleAnalytics();
    } else if (analyticsWasEnabled) {
      this.disableGoogleAnalytics();
    }

    if (marketing) {
      this.enableMetaPixel();
    } else if (marketingWasEnabled) {
      this.disableMetaPixel();
    }

    this.trackPageViews();
  }

  private enableGoogleAnalytics(): void {
    const measurementId = environment.googleAnalyticsMeasurementId;
    if (!measurementId) return;

    const target = window as TrackingWindow;
    let gtag = target.gtag;
    if (!gtag) {
      target.dataLayer = target.dataLayer ?? [];
      gtag = (...args: GoogleCommand) => target.dataLayer?.push(args);
      target.gtag = gtag;
      gtag('consent', 'default', this.googleConsent(false));
      gtag('js', new Date());
      gtag('config', measurementId, {
        send_page_view: false,
        cookie_expires: 31_536_000,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
    }

    gtag('consent', 'update', this.googleConsent(true));
    if (!this.googleInitialized) {
      this.googleInitialized = true;
      this.loadScript(
        'google-analytics',
        `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
      );
    }
  }

  private disableGoogleAnalytics(): void {
    (window as TrackingWindow).gtag?.('consent', 'update', this.googleConsent(false));
    this.clearCookies(name => name === '_ga' || name.startsWith('_ga_'));
    this.lastAnalyticsPath = null;
  }

  private enableMetaPixel(): void {
    const pixelId = environment.metaPixelId;
    if (!pixelId) return;

    const target = window as TrackingWindow;
    let pixel = target.fbq;
    if (!pixel) {
      const queuedPixel: MetaPixel = (...args: MetaPixelCommand) => {
        queuedPixel.queue.push(args);
      };
      queuedPixel.queue = [];
      queuedPixel.loaded = false;
      queuedPixel.version = '2.0';
      queuedPixel.push = queuedPixel;
      target.fbq = queuedPixel;
      target._fbq = queuedPixel;
      pixel = queuedPixel;
    }

    if (!this.pixelInitialized) {
      pixel('consent', 'revoke');
      pixel('set', 'autoConfig', false, pixelId);
      pixel('init', pixelId);
      this.pixelInitialized = true;
      this.loadScript('meta-pixel', 'https://connect.facebook.net/en_US/fbevents.js');
    }

    pixel('consent', 'grant');
  }

  private disableMetaPixel(): void {
    (window as TrackingWindow).fbq?.('consent', 'revoke');
    this.clearCookies(name => name === '_fbp' || name === '_fbc');
    this.lastMarketingPath = null;
  }

  private googleConsent(analytics: boolean): GoogleConsentState {
    return {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    };
  }

  private trackPageViews(): void {
    if (!this.routerReady || !this.currentPath) return;

    if (this.analyticsEnabled && this.lastAnalyticsPath !== this.currentPath) {
      (window as TrackingWindow).gtag?.('event', 'page_view', {
        page_path: this.currentPath,
        page_location: `${window.location.origin}${this.currentPath}`,
        page_title: document.title
      });
      this.lastAnalyticsPath = this.currentPath;
    }

    if (this.marketingEnabled && this.lastMarketingPath !== this.currentPath) {
      (window as TrackingWindow).fbq?.('track', 'PageView');
      this.lastMarketingPath = this.currentPath;
    }
  }

  private contactMethod(href: string | null): ContactMethod | null {
    if (!href) return null;

    let url: URL;
    try {
      url = new URL(href, window.location.origin);
    } catch {
      return null;
    }

    if (url.protocol === 'tel:') return 'phone';
    if (url.protocol === 'mailto:') return 'email';
    if (url.hostname === 'wa.me' || url.hostname.endsWith('.whatsapp.com')) {
      return 'whatsapp';
    }
    return null;
  }

  private normalizePath(url: string): string {
    return url.split(/[?#]/, 1)[0] || '/';
  }

  private loadScript(provider: 'google-analytics' | 'meta-pixel', src: string): void {
    if (document.querySelector(`script[data-domio-tracker="${provider}"]`)) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    script.dataset['domioTracker'] = provider;
    script.addEventListener('error', () => {
      script.remove();
      console.error(`Unable to load the ${provider} tracking script.`);
    }, { once: true });
    document.head.appendChild(script);
  }

  private clearCookies(matches: (name: string) => boolean): void {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=', 1)[0]?.trim();
      if (!name || !matches(name)) continue;

      const expiredCookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
      document.cookie = expiredCookie;
      document.cookie = `${expiredCookie}; Domain=${window.location.hostname}`;
    }
  }
}
