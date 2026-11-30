import { TestBed } from '@angular/core/testing';
import { Language, LocalizationService, translationKeys } from './localization';
import { LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES } from '../models/listing-options';
import { COOKIE_CONSENT_POLICY_VERSION, COOKIE_CONSENT_STORAGE_KEY } from './cookie-consent';

describe('LocalizationService', () => {
  let service: LocalizationService;

  beforeEach(() => {
    localStorage.removeItem('app_language');
    localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify({
      necessary: true,
      functional: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
      policyVersion: COOKIE_CONSENT_POLICY_VERSION
    }));
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocalizationService);
  });

  afterEach(() => {
    localStorage.removeItem('app_language');
    localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
  });

  it('uses Georgian by default', () => {
    expect(service.language()).toBe('ka');
    expect(service.t('nav.home')).toBe('მთავარი');
  });

  it('persists the selected language and updates document metadata', () => {
    service.setLanguage('ru');

    expect(localStorage.getItem('app_language')).toBe('ru');
    expect(document.documentElement.lang).toBe('ru');
    expect(document.title).toBe('Domio | Найди своё место');
    expect(service.t('nav.home')).toBe('Главная');
  });

  it('does not persist language when functional consent has not been granted', () => {
    TestBed.resetTestingModule();
    localStorage.removeItem('app_language');
    localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    TestBed.configureTestingModule({});
    const withoutConsent = TestBed.inject(LocalizationService);

    withoutConsent.setLanguage('ru');

    expect(localStorage.getItem('app_language')).toBeNull();
    expect(withoutConsent.language()).toBe('ru');
  });

  it('does not restore a legacy saved language without functional consent', () => {
    TestBed.resetTestingModule();
    localStorage.setItem('app_language', 'ru');
    localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    TestBed.configureTestingModule({});
    const withoutConsent = TestBed.inject(LocalizationService);

    expect(withoutConsent.language()).toBe('ka');
    expect(localStorage.getItem('app_language')).toBeNull();
  });

  it('translates known database roles and server errors', () => {
    service.setLanguage('en');

    expect(service.roleName('Admin')).toBe('Administrator');
    expect(service.translateServerMessage('This email is already registered!'))
      .toBe('An account with this email already exists.');
  });

  it('re-translates a stored database error immediately after language changes', () => {
    service.setLanguage('ka');
    const storedError = service.translateServerMessage('ამ ელფოსტით ანგარიში უკვე არსებობს.');

    service.setLanguage('ru');

    expect(service.translateServerMessage(storedError))
      .toBe('Аккаунт с таким адресом электронной почты уже существует.');
  });

  it('provides a non-empty translation for every registered key in every locale', () => {
    const languages: Language[] = ['ka', 'en', 'ru'];
    for (const language of languages) {
      service.setLanguage(language);
      for (const key of translationKeys) {
        if (key === 'verify.resendSuffix') continue;
        expect(service.t(key).trim(), `${key} (${language})`).not.toBe('');
      }
    }
  });

  it('interpolates values using the active locale', () => {
    service.setLanguage('ru');
    expect(service.format('common.pageOf', { page: 2, total: 5 })).toBe('Страница 2 из 5');
  });

  it('localizes every canonical listing type and deal type', () => {
    service.setLanguage('ru');
    expect(LISTING_PROPERTY_TYPES.map(type => service.propertyTypeName(type))).toEqual([
      'Квартира', 'Дом', 'Коттедж', 'Коммерческая', 'Офис', 'Склад', 'Отель', 'Гараж', 'Участок', 'Другое'
    ]);
    expect(LISTING_DEAL_TYPES.map(type => service.dealTypeName(type))).toHaveLength(10);
    expect(service.propertyTypeName('cottage')).toBe('Коттедж');
    expect(service.dealTypeName('dailyRent')).toBe('Посуточная аренда');
  });
});
