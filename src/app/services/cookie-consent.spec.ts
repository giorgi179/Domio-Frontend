import { TestBed } from '@angular/core/testing';
import {
  COOKIE_CONSENT_POLICY_VERSION,
  COOKIE_CONSENT_STORAGE_KEY,
  CookieConsentService
} from './cookie-consent';

describe('CookieConsentService', () => {
  let service: CookieConsentService;

  beforeEach(() => {
    localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    TestBed.configureTestingModule({});
    service = TestBed.inject(CookieConsentService);
  });

  afterEach(() => {
    localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    TestBed.resetTestingModule();
  });

  it('shows the initial prompt only once during the app session', () => {
    service.showInitialPrompt();
    expect(service.mode()).toBe('banner');

    service.dismiss();
    service.showInitialPrompt();
    expect(service.mode()).toBe('hidden');
  });

  it('stores an explicit accept-all choice with timestamp and policy version', () => {
    expect(service.acceptAll()).toBe(true);

    const saved = JSON.parse(localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) ?? '{}');
    expect(saved).toMatchObject({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      policyVersion: COOKIE_CONSENT_POLICY_VERSION
    });
    expect(Date.parse(saved.timestamp)).not.toBeNaN();
    expect(service.mode()).toBe('hidden');
  });

  it('records rejection without enabling optional categories', () => {
    expect(service.rejectOptional()).toBe(true);

    expect(service.record()).toMatchObject({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false
    });
    expect(service.hasConsent('analytics')).toBe(false);
    expect(service.hasConsent('necessary')).toBe(true);
  });

  it('saves only individually selected categories', () => {
    service.customizeFromBanner();
    service.updateDraft('functional', true);
    service.updateDraft('analytics', true);

    expect(service.saveDraft()).toBe(true);
    expect(service.record()).toMatchObject({
      functional: true,
      analytics: true,
      marketing: false
    });
  });

  it('reopens preferences and requests a new choice after a policy version change', () => {
    service.rejectOptional();
    service.openSettings();
    expect(service.mode()).toBe('settings');

    localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify({
      necessary: true,
      functional: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
      policyVersion: 'older-version'
    }));
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const updatedPolicyService = TestBed.inject(CookieConsentService);
    updatedPolicyService.showInitialPrompt();

    expect(updatedPolicyService.record()).toBeNull();
    expect(updatedPolicyService.mode()).toBe('banner');
  });

  it('keeps a valid decision after the service is recreated', () => {
    service.rejectOptional();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const restored = TestBed.inject(CookieConsentService);

    restored.showInitialPrompt();

    expect(restored.mode()).toBe('hidden');
    expect(restored.hasConsent('functional')).toBe(false);
  });
});
