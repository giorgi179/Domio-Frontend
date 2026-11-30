import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AdminService } from '../../services/admin';
import { AdminPanelComponent } from './admin-panel';

describe('AdminPanelComponent', () => {
  let fixture: ComponentFixture<AdminPanelComponent>;
  let users: ReturnType<typeof vi.fn>;
  let products: ReturnType<typeof vi.fn>;
  let createAgentUser: ReturnType<typeof vi.fn>;
  let createProduct: ReturnType<typeof vi.fn>;
  let setProductStatus: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    users = vi.fn(() => of({ items: [], page: 1, pageSize: 20, totalCount: 0 }));
    products = vi.fn(() => of({ items: [], page: 1, pageSize: 20, totalCount: 0 }));
    createAgentUser = vi.fn(() => of({ id: 'agent-id' }));
    createProduct = vi.fn(() => of('product-id'));
    setProductStatus = vi.fn(() => of(null));
    await TestBed.configureTestingModule({
      imports: [AdminPanelComponent],
      providers: [
        provideRouter([]),
        {
          provide: AdminService,
          useValue: {
            dashboard: () => of({
              totalUsers: 0, activeUsers: 0, unverifiedUsers: 0, totalProducts: 0,
              pendingProducts: 0, activeProducts: 0, totalCategories: 0, totalOrders: 0,
              pendingOrders: 0, paidOrders: 0, paidOrderTotal: 0
            }),
            users,
            products,
            categories: () => of([]),
            setUserActive: () => of(null),
            setUserVip: () => of(null),
            setUserRole: () => of(null),
            setUserVerified: () => of(null),
            createAgentUser,
            createProduct,
            updateProduct: () => of(null),
            setProductStatus,
            createCategory: () => of(null),
            updateCategory: () => of(null),
            deleteCategory: () => of(null)
          }
        }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(AdminPanelComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('switches sidebar sections and opens the VIP directory with server-side filtering', () => {
    fixture.componentInstance.selectSection('vip');

    expect(fixture.componentInstance.section()).toBe('vip');
    expect(users).toHaveBeenLastCalledWith('', '', 1, 20, true, undefined, undefined);

    fixture.componentInstance.selectSection('users');
    expect(users).toHaveBeenLastCalledWith('', '', 1, 20, false, undefined, undefined);
  });

  it('routes dashboard View all actions to their real management views', () => {
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.users-card .card-heading button').click();
    fixture.detectChanges();
    expect(fixture.componentInstance.section()).toBe('users');
  });

  it('updates dashboard labels when the locale changes', () => {
    fixture.componentInstance.i18n.setLanguage('en');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Overview');

    fixture.componentInstance.i18n.setLanguage('ru');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Обзор');
  });

  it('debounces user search and keeps the search control outside submit forms', () => {
    const component = fixture.componentInstance;
    component.selectSection('users');
    const callsBeforeTyping = users.mock.calls.length;
    vi.useFakeTimers();
    component.onSearch('a');
    component.onSearch('ad');
    component.onSearch('admin');

    vi.advanceTimersByTime(299);
    expect(users).toHaveBeenCalledTimes(callsBeforeTyping);
    vi.advanceTimersByTime(1);
    expect(users).toHaveBeenLastCalledWith('admin', '', 1, 20, false, undefined, undefined);
    vi.useRealTimers();

    fixture.detectChanges();
    const searchInput = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
    expect(searchInput.closest('form')).toBeNull();
  });

  it('wires user creation and reversible listing deactivation to their API methods', () => {
    const component = fixture.componentInstance;
    const userInput = {
      email: 'agent@example.test',
      firstName: 'Agent',
      lastName: 'Test',
      phone: '+995555111222',
      password: 'StrongPassword123!'
    };
    component.userCreateForm.set(userInput);
    component.createUser();
    expect(createAgentUser).toHaveBeenCalledWith(userInput);

    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    component.setProductStatus({
      id: 'listing-id',
      title: 'Test listing',
      city: 'Tbilisi',
      district: 'Vake',
      price: 100,
      currency: 'GEL',
      dealType: 'Sale',
      propertyType: 'Apartment',
      status: 'Active',
      categoryName: null,
      ownerEmail: null,
      mainImageUrl: null,
      createdAt: '',
      publishedAt: null,
      expiresAt: null
    }, 'Archived');
    expect(setProductStatus).toHaveBeenCalledWith('listing-id', 'Archived');
    confirm.mockRestore();
  });

  it('maps structured backend listing validation errors to the matching field', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.updateProductField('title', 'Valid listing title');
    component.updateProductField('city', 'Tbilisi');
    component.updateProductField('district', 'Vake');
    component.updateProductField('address', 'Test street');
    component.updateProductField('categoryId', 'category-id');
    component.updateProductNumber('price', '100000');
    component.updateProductNumber('areaM2', '80');
    createProduct.mockImplementation(() => throwError(() => new HttpErrorResponse({
      status: 400,
      error: {
        message: 'Listing was rejected',
        errors: { Title: ['Title already exists'], LandAreaM2: ['Land area must be positive'] }
      }
    })));
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.saveProduct();

    expect(component.productFieldMessages('title')).toEqual(['Title already exists']);
    expect(component.productFieldMessages('landAreaM2')).toEqual(['Land area must be positive']);
    expect(component.error()).toBe('Listing was rejected');
    component.updateProductField('title', 'Another valid listing');
    expect(component.productFieldMessages('Title')).toEqual([]);
    confirm.mockRestore();
  });

  it('requires a positive pledge amount only for pledge deal types', () => {
    const component = fixture.componentInstance;
    component.updateProductField('dealType', 'Pledge');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.saveProduct();

    expect(createProduct).not.toHaveBeenCalled();
    expect(component.productFieldMessages('PledgeAmount')).toHaveLength(1);
    confirm.mockRestore();
  });
});
