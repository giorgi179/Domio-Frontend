import { Language } from '../../services/localization';

export const siteContact = {
  email: 'hello@domio.ge',
  phone: '+995 555 00 00 00',
  location: {
    ka: 'თბილისი, საქართველო',
    en: 'Tbilisi, Georgia',
    ru: 'Тбилиси, Грузия'
  } satisfies Record<Language, string>
} as const;
