import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CookieConsentService } from './cookie-consent';
import { ConsentTrackingService } from './consent-tracking';

interface TrackingTestWindow extends Window {
  dataLayer?: unknown[][];
  gtag?: (...args: unknown[]) => void;
  fbq?: TrackingTestPixel;
  _fbq?: TrackingTestPixel;
}

type TrackingTestPixel = ((...args: unknown[]) => void) & { queue?: unknown[][] };

describe('ConsentTrackingService', () => {
  let consent: CookieConsentService;

  beforeEach(() => {
    localStorage.removeItem('domio_cookie_consent');
    document.head.querySelectorAll('script[data-domio-tracker]').forEach(script => script.remove());
    const trackingWindow = window as TrackingTestWindow;
    delete trackingWindow.dataLayer;
    delete trackingWindow.gtag;
    delete trackingWindow.fbq;
    delete trackingWindow._fbq;

    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    consent = TestBed.inject(CookieConsentService);
    TestBed.inject(ConsentTrackingService);
    TestBed.flushEffects();
  });

  afterEach(() => {
    document.body.replaceChildren();
    document.head.querySelectorAll('script[data-domio-tracker]').forEach(script => script.remove());
    const trackingWindow = window as TrackingTestWindow;
    delete trackingWindow.dataLayer;
    delete trackingWindow.gtag;
    delete trackingWindow.fbq;
    delete trackingWindow._fbq;
    localStorage.removeItem('domio_cookie_consent');
    TestBed.resetTestingModule();
  });

  function clickPhoneContact(): void {
    const contactLink = document.createElement('a');
    contactLink.href = 'tel:+995555000000';
    contactLink.addEventListener('click', event => event.preventDefault());
    document.body.append(contactLink);
    contactLink.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }

  it('does not load optional trackers before consent', () => {
    expect(document.querySelector('script[data-domio-tracker="google-analytics"]')).toBeNull();
    expect(document.querySelector('script[data-domio-tracker="meta-pixel"]')).toBeNull();
  });

  it('loads only the consented provider and stops sending events after withdrawal', () => {
    consent.updateDraft('analytics', true);
    expect(consent.saveDraft()).toBe(true);
    TestBed.flushEffects();

    expect(document.querySelector('script[data-domio-tracker="google-analytics"]')).not.toBeNull();
    expect(document.querySelector('script[data-domio-tracker="meta-pixel"]')).toBeNull();

    clickPhoneContact();

    const trackingWindow = window as TrackingTestWindow;
    const dataLayer = trackingWindow.dataLayer ?? [];
    const leadEventsBeforeWithdrawal = dataLayer.filter(args => args[0] === 'event' && args[1] === 'generate_lead').length;
    expect(leadEventsBeforeWithdrawal).toBe(1);

    consent.updateDraft('analytics', false);
    expect(consent.saveDraft()).toBe(true);
    TestBed.flushEffects();
    clickPhoneContact();

    expect(dataLayer.filter(args => args[0] === 'event' && args[1] === 'generate_lead')).toHaveLength(leadEventsBeforeWithdrawal);
    expect(dataLayer).toContainEqual(['consent', 'update', expect.objectContaining({ analytics_storage: 'denied' })]);
  });

  it('loads Meta Pixel only after marketing consent', () => {
    consent.updateDraft('marketing', true);
    expect(consent.saveDraft()).toBe(true);
    TestBed.flushEffects();

    expect(document.querySelector('script[data-domio-tracker="meta-pixel"]')).not.toBeNull();
    expect(document.querySelector('script[data-domio-tracker="google-analytics"]')).toBeNull();
  });

  it('revokes Meta Pixel and stops sending events when marketing consent is withdrawn', () => {
    consent.updateDraft('marketing', true);
    expect(consent.saveDraft()).toBe(true);
    TestBed.flushEffects();
    clickPhoneContact();

    const pixel = (window as TrackingTestWindow).fbq;
    const leadEventsBeforeWithdrawal = pixel?.queue?.filter(args => args[0] === 'track' && args[1] === 'Lead').length ?? 0;
    expect(leadEventsBeforeWithdrawal).toBe(1);

    consent.updateDraft('marketing', false);
    expect(consent.saveDraft()).toBe(true);
    TestBed.flushEffects();
    clickPhoneContact();

    expect(pixel?.queue?.filter(args => args[0] === 'track' && args[1] === 'Lead')).toHaveLength(leadEventsBeforeWithdrawal);
    expect(pixel?.queue).toContainEqual(['consent', 'revoke']);
  });
});
