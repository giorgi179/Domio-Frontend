import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { SeoService } from './seo';

describe('SeoService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
  });

  it('updates page title, search/social metadata, canonical URL, and robots policy', () => {
    const seo = TestBed.inject(SeoService);
    const meta = TestBed.inject(Meta);
    const title = TestBed.inject(Title);

    seo.update({
      title: 'Tbilisi apartment | Domio',
      description: 'A bright apartment in Tbilisi.',
      image: 'https://images.example.test/apartment.jpg',
      imageAlt: 'Apartment in Tbilisi',
      type: 'product',
      noIndex: true
    });

    expect(title.getTitle()).toBe('Tbilisi apartment | Domio');
    expect(meta.getTag('property="og:title"')?.content).toBe('Tbilisi apartment | Domio');
    expect(meta.getTag('property="og:image"')?.content).toBe('https://images.example.test/apartment.jpg');
    expect(meta.getTag('name="twitter:card"')?.content).toBe('summary_large_image');
    expect(meta.getTag('name="robots"')?.content).toBe('noindex, nofollow');
    expect(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toContain('/');
  });
});
