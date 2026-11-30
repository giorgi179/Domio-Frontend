import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { CatalogService } from '../../services/catalog';
import { ProductsPageComponent } from './products-page';

describe('ProductsPageComponent', () => {
  it('loads the requested public page and preserves filters when moving pages', () => {
    const queryParamMap = new BehaviorSubject(convertToParamMap({
      search: 'villa',
      city: 'Tbilisi',
      dealType: 'Sale',
      propertyType: 'House',
      page: '2'
    }));
    const navigate = vi.fn(() => Promise.resolve(true));
    const listings = vi.fn(() => of({
      items: [],
      page: 2,
      pageSize: 20,
      totalCount: 41
    }));
    TestBed.configureTestingModule({
      providers: [
        { provide: ActivatedRoute, useValue: { queryParamMap, snapshot: {} } },
        { provide: Router, useValue: { navigate } },
        { provide: CatalogService, useValue: { listings } }
      ]
    });

    const component = TestBed.runInInjectionContext(() => new ProductsPageComponent());
    component.ngOnInit();

    expect(listings).toHaveBeenCalledWith({
      search: 'villa',
      city: 'Tbilisi',
      dealType: 'Sale',
      propertyType: 'House',
      page: 2,
      pageSize: 20
    });
    component.goToPage(3);
    expect(navigate).toHaveBeenCalledWith([], {
      relativeTo: expect.anything(),
      queryParams: { page: 3 },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  });
});
