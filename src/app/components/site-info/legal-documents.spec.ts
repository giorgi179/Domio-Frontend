import { legalDocuments, LegalDocumentKey, LegalLanguage } from './legal-documents';

describe('legal documents', () => {
  const expectedSections: Record<LegalDocumentKey, number> = {
    terms: 16,
    privacy: 13,
    cookies: 11
  };
  const languages: LegalLanguage[] = ['ka', 'en', 'ru'];

  it('provides complete localized documents in every supported language', () => {
    for (const language of languages) {
      for (const [key, count] of Object.entries(expectedSections) as [LegalDocumentKey, number][]) {
        expect(legalDocuments[key][language].sections).toHaveLength(count);
        expect(legalDocuments[key][language].sections.every(section => section.title.trim().length > 0)).toBe(true);
      }
    }
  });

  it('clearly separates regular customer and Agent listing permissions', () => {
    const roles = legalDocuments.terms.ka.sections[1].bullets?.join(' ') ?? '';
    const userResponsibilities = legalDocuments.terms.ka.sections[3].paragraphs?.join(' ') ?? '';

    expect(roles).toContain('მომხმარებელს არ შეუძლია განცხადების დამოუკიდებლად');
    expect(userResponsibilities).toContain('არ აქვს უძრავი ქონების განცხადების დამოუკიდებლად');
  });

  it('includes a storage inventory and marks unverifiable third-party cookie details', () => {
    const inventory = legalDocuments.cookies.ka.sections.find(section => section.tableRows);
    const inventoryText = inventory?.tableRows?.flat().join(' ') ?? '';

    expect(inventoryText).toContain('auth_session');
    expect(inventoryText).toContain('app_language');
    expect(inventoryText).toContain('Google Identity Services');
    expect(inventoryText).toContain('[INFORMATION REQUIRED');
  });
});
