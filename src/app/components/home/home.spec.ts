import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Home } from './home';
import { CatalogService } from '../../services/catalog';
import { AuthService } from '../../services/auth';
import { PublicListing } from '../../models/public';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  const summary = {
    activeListings: 7,
    cityCount: 2,
    activeAgents: 3,
    cities: [],
    propertyTypes: []
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { currentSession: null } },
        {
          provide: CatalogService,
          useValue: {
            listings: () => of({ items: [], page: 1, pageSize: 6, totalCount: 0 }),
            summary: () => of(summary)
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('uses the live public API summary metrics', () => {
    expect(component.summary()).toEqual(summary);
  });

  it('preserves the backend VIP placement order from confirmed public package fields', () => {
    const listing = (id: string, level: number, code: string, expiresAt: string | null = null): PublicListing => ({
      id, title: id, city: 'Tbilisi', price: 1, currency: 'GEL', dealType: 'Sale',
      propertyType: 'Apartment', ownerName: 'Agent', isPromoted: level > 0,
      promotionPackageCode: code, promotionLevel: level,
      promotionPlacement: `${code}-placement`, promotionExpiresAt: expiresAt
    });
    component.listings.set([
      listing('diamond', 5, 'DIAMOND'),
      listing('bronze', 1, 'BRONZE'),
      listing('silver', 2, 'SILVER'),
      listing('gold', 3, 'GOLD'),
      listing('platinum', 4, 'PLATINUM'),
      listing('basic', 0, 'BASIC'),
      listing('expired-diamond', 5, 'DIAMOND', '2000-01-01T00:00:00Z')
    ]);

    expect(component.homeVipListings().map(item => item.id)).toEqual([
      'diamond', 'bronze', 'silver', 'gold', 'platinum'
    ]);
    expect(component.featuredListings().map(item => item.id)).toEqual([
      'basic', 'expired-diamond'
    ]);
  });
});
