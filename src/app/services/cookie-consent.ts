import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

export const COOKIE_CONSENT_POLICY_VERSION = '2026-11-30-tracking-v1';
export const COOKIE_CONSENT_STORAGE_KEY = 'domio_cookie_consent';

export type OptionalCookieCategory = 'functional' | 'analytics' | 'marketing';
export type CookieConsentMode = 'hidden' | 'banner' | 'settings';

export interface OptionalCookiePreferences {
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

export interface CookieConsentRecord extends OptionalCookiePreferences {
  necessary: true;
  timestamp: string;
  policyVersion: string;
}

const defaultPreferences: OptionalCookiePreferences = {
  functional: false,
  analytics: false,
  marketing: false
};

function isConsentRecord(value: unknown): value is CookieConsentRecord {
  if (!value || typeof value !== 'object') return false;
  const record = value as Partial<CookieConsentRecord>;
  return record.necessary === true
    && typeof record.functional === 'boolean'
    && typeof record.analytics === 'boolean'
    && typeof record.marketing === 'boolean'
    && typeof record.timestamp === 'string'
    && !Number.isNaN(Date.parse(record.timestamp))
    && record.policyVersion === COOKIE_CONSENT_POLICY_VERSION;
}

@Injectable({ providedIn: 'root' })
export class CookieConsentService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly record = signal<CookieConsentRecord | null>(null);
  readonly mode = signal<CookieConsentMode>('hidden');
  readonly draft = signal<OptionalCookiePreferences>({ ...defaultPreferences });
  readonly persistenceError = signal(false);
  private initialized = false;

  constructor() {
    if (!this.isBrowser) return;

    try {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isConsentRecord(parsed)) this.record.set(parsed);
      }
    } catch (error) {
      console.error('Unable to read Domio cookie preferences from browser storage.', error);
      this.persistenceError.set(true);
    }
  }

  showInitialPrompt(): void {
    if (this.initialized) return;
    this.initialized = true;
    if (!this.record()) this.mode.set('banner');
  }

  openSettings(): void {
    const saved = this.record();
    this.draft.set(saved
      ? {
          functional: saved.functional,
          analytics: saved.analytics,
          marketing: saved.marketing
        }
      : { ...defaultPreferences });
    this.mode.set('settings');
  }

  customizeFromBanner(): void {
    this.draft.set({ ...defaultPreferences });
    this.mode.set('settings');
  }

  closeSettings(): void {
    this.mode.set(this.record() ? 'hidden' : 'banner');
  }

  dismiss(): void {
    this.mode.set('hidden');
  }

  updateDraft(category: OptionalCookieCategory, enabled: boolean): void {
    this.draft.update(preferences => ({ ...preferences, [category]: enabled }));
  }

  acceptAll(): boolean {
    return this.save({
      functional: true,
      analytics: true,
      marketing: true
    });
  }

  rejectOptional(): boolean {
    return this.save({ ...defaultPreferences });
  }

  saveDraft(): boolean {
    return this.save(this.draft());
  }

  hasConsent(category: 'necessary' | OptionalCookieCategory): boolean {
    if (category === 'necessary') return true;
    return this.record()?.[category] === true;
  }

  private save(preferences: OptionalCookiePreferences): boolean {
    const record: CookieConsentRecord = {
      necessary: true,
      ...preferences,
      timestamp: new Date().toISOString(),
      policyVersion: COOKIE_CONSENT_POLICY_VERSION
    };

    if (this.isBrowser) {
      try {
        window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
      } catch (error) {
        console.error('Unable to save Domio cookie preferences to browser storage.', error);
        this.persistenceError.set(true);
        return false;
      }
    }

    this.persistenceError.set(false);
    this.record.set(record);
    this.mode.set('hidden');
    return true;
  }
}
