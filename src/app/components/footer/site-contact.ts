import { Language } from '../../services/localization';

const phones = [
  { number: '995597040055', display: '+995 597 04 00 55' },
  { number: '995574151850', display: '+995 574 15 18 50' }
] as const;

export const siteContact = {
  email: 'Giorgimeshveliani03@gmail.com',
  phone: phones[0].display,
  phones,
  socialLinks: {
    facebook: null as string | null,
    instagram: null as string | null
  },
  location: {
    ka: 'თბილისი, საქართველო',
    en: 'Tbilisi, Georgia',
    ru: 'Тбилиси, Грузия'
  } satisfies Record<Language, string>
} as const;
