import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { PublicListingDetails } from '../../models/public';
import { CatalogService } from '../../services/catalog';
import { ProductDetailComponent } from './product-detail';

describe('ProductDetailComponent SEO', () => {
  const listing: PublicListingDetails = {
    id: 'listing-1',
    title: 'Bright apartment',
    city: 'Tbilisi',
    district: 'Saburtalo',
    address: 'Example street',
    price: 180000,
    currency: 'GEL',
    dealType: 'Sale',
    propertyType: 'Apartment',
    ownerName: 'Domio agent',
    isPromoted: false,
    mainImageUrl: 'https://images.example.test/listing.jpg',
    images: ['https://images.example.test/listing.jpg']
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => listing.id } } }
        },
        {
          provide: CatalogService,
          useValue: { listing: () => of(listing) }
        }
      ]
    });
  });

  it('renders listing-specific social metadata and structured data', () => {
    TestBed.createComponent(ProductDetailComponent);

    expect(document.title).toBe('Bright apartment — Tbilisi | Domio');
    expect(TestBed.inject(Meta).getTag('property="og:image"')?.content)
      .toBe('https://images.example.test/listing.jpg');
    expect(document.getElementById('domio-structured-data')?.textContent)
      .toContain('"@type":"Residence"');
  });
});
