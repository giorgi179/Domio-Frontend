import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { Subject, of, throwError } from 'rxjs';
import { AdminService } from '../../services/admin';
import { AdminPanelComponent } from './admin-panel';

function listingDetails(images: Array<{ id: string; url: string; sortOrder: number; isMain: boolean }>) {
  return {
    title: 'House in Vake',
    description: 'Sunny home',
    dealType: 'Sale',
    propertyType: 'House',
    condition: 'OldBuild',
    status: 'Pending',
    price: 120000,
    currency: 'GEL',
    pledgeAmount: null,
    deposit: null,
    areaM2: 120,
    landAreaM2: 300,
    rooms: 4,
    bedrooms: 3,
    bathrooms: 2,
    floor: 1,
    totalFloors: 2,
    yearBuilt: 2018,
    city: 'Tbilisi',
    district: 'Vake',
    address: 'Example street',
    isPromoted: false,
    promotedUntil: null,
    expiresAt: null,
    categoryId: 'category-id',
    ownerId: null,
    images
  };
}

describe('AdminPanelComponent', () => {
  let fixture: ComponentFixture<AdminPanelComponent>;
  let users: ReturnType<typeof vi.fn>;
  let products: ReturnType<typeof vi.fn>;
  let createAgentUser: ReturnType<typeof vi.fn>;
  let deleteUser: ReturnType<typeof vi.fn>;
  let createProduct: ReturnType<typeof vi.fn>;
  let setProductStatus: ReturnType<typeof vi.fn>;
  let setUserRole: ReturnType<typeof vi.fn>;
  let categories: ReturnType<typeof vi.fn>;
  let uploadProductImages: ReturnType<typeof vi.fn>;
  let productDetails: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    users = vi.fn(() => of({ items: [], page: 1, pageSize: 20, totalCount: 0 }));
    products = vi.fn(() => of({ items: [], page: 1, pageSize: 20, totalCount: 0 }));
    createAgentUser = vi.fn(() => of({ id: 'agent-id' }));
    deleteUser = vi.fn(() => of(null));
    createProduct = vi.fn(() => of('product-id'));
    setProductStatus = vi.fn(() => of(null));
    setUserRole = vi.fn(() => of(null));
    categories = vi.fn(() => of([{ id: 'category-id', categoryName: 'House', productCount: 0 }]));
    uploadProductImages = vi.fn(() => of([{ id: 'image-id', url: '/images/house.jpg', sortOrder: 0, isMain: true }]));
    productDetails = vi.fn(() => of(listingDetails([])));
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
            categories,
            setUserActive: () => of(null),
            setUserVip: () => of(null),
            setUserRole,
            setUserVerified: () => of(null),
            deleteUser,
            createAgentUser,
            createProduct,
            product: productDetails,
            uploadProductImages,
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

  it('provides custom-select options for Admin filters, roles, VIP levels, and listing statuses', () => {
    const component = fixture.componentInstance;
    expect(component.roleFilterOptions().map(option => option.value)).toEqual(['', 'Customer', 'Admin', 'Agent', 'Support']);
    expect(component.activeFilterOptions().map(option => option.value)).toEqual(['all', 'active', 'inactive']);
    expect(component.verifiedFilterOptions().map(option => option.value)).toEqual(['all', 'verified', 'unverified']);
    expect(component.vipLevelOptions().map(option => option.value)).toEqual(component.vipLevels);
    expect(component.roleOptions().map(option => option.value)).toEqual(component.roles);
    expect(component.listingStatusOptions().map(option => option.value)).toEqual(component.listingStatuses);

    component.selectSection('users');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.panel-filters app-custom-select')).toHaveLength(3);
    expect(fixture.nativeElement.querySelectorAll('.panel-filters select')).toHaveLength(0);
  });

  it('allows assigning Agent through the role-change endpoint', () => {
    const component = fixture.componentInstance;
    const user = {
      id: 'user-id',
      firstName: 'Alex',
      lastName: 'Example',
      email: 'alex@example.com',
      phone: null,
      role: 'Customer',
      isActive: true,
      isVerified: true,
      vipLevel: 'Basic',
      vipExpiresAt: null,
      createdAt: '2026-01-01T00:00:00Z'
    };
    component.users.set([user]);
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.setUserRole(user, 'Agent');

    expect(setUserRole).toHaveBeenCalledWith(user.id, 'Agent');
    expect(component.users()).toEqual([expect.objectContaining({ id: user.id, role: 'Agent' })]);
    expect(component.roleSuccess()).toBe(component.i18n.t('admin.success.agentRoleUpdated'));
  });

  it('asks before deleting a user and makes no request when deletion is cancelled', () => {
    const component = fixture.componentInstance;
    const user = {
      id: 'user-id',
      firstName: 'Alex',
      lastName: 'Example',
      email: 'alex@example.com',
      phone: null,
      role: 'Admin',
      isActive: true,
      isVerified: true,
      vipLevel: 'Basic',
      vipExpiresAt: null,
      createdAt: '2026-01-01T00:00:00Z'
    };
    component.users.set([user]);
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);

    component.deleteUser(user);

    expect(confirm).toHaveBeenCalledWith(
      component.i18n.format('admin.confirm.deleteUser', { email: user.email })
    );
    expect(deleteUser).not.toHaveBeenCalled();
    expect(component.users()).toEqual([user]);
    confirm.mockRestore();
  });

  it('prevents duplicate deletes and refreshes the user page only after success', () => {
    const component = fixture.componentInstance;
    const user = {
      id: 'user-id',
      firstName: 'Alex',
      lastName: 'Example',
      email: 'alex@example.com',
      phone: null,
      role: 'Customer',
      isActive: true,
      isVerified: true,
      vipLevel: 'Basic',
      vipExpiresAt: null,
      createdAt: '2026-01-01T00:00:00Z'
    };
    const response = new Subject<null>();
    component.selectSection('users');
    component.users.set([user]);
    component.totalCount.set(1);
    deleteUser.mockReturnValue(response);
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const callsBeforeDelete = users.mock.calls.length;

    component.deleteUser(user);
    component.deleteUser(user);

    expect(deleteUser).toHaveBeenCalledTimes(1);
    expect(deleteUser).toHaveBeenCalledWith(user.id);
    expect(component.deletingUserId()).toBe(user.id);
    expect(component.users()).toEqual([user]);
    expect(users).toHaveBeenCalledTimes(callsBeforeDelete);

    response.next(null);
    response.complete();

    expect(component.deletingUserId()).toBeNull();
    expect(component.users()).toEqual([]);
    expect(component.totalCount()).toBe(0);
    expect(users).toHaveBeenCalledTimes(callsBeforeDelete + 1);
    expect(users).toHaveBeenLastCalledWith('', '', 1, 20, false, undefined, undefined);
  });

  it('surfaces the server error and preserves the user when deletion fails', () => {
    const component = fixture.componentInstance;
    const user = {
      id: 'user-id',
      firstName: 'Alex',
      lastName: 'Example',
      email: 'alex@example.com',
      phone: null,
      role: 'Admin',
      isActive: true,
      isVerified: true,
      vipLevel: 'Basic',
      vipExpiresAt: null,
      createdAt: '2026-01-01T00:00:00Z'
    };
    component.i18n.setLanguage('en');
    component.users.set([user]);
    deleteUser.mockImplementation(() => throwError(() => new HttpErrorResponse({
      status: 409,
      error: { message: 'Cannot delete the last Admin.' }
    })));
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.deleteUser(user);

    expect(component.error()).toBe('Cannot delete the last Admin.');
    expect(component.users()).toEqual([user]);
    expect(component.deletingUserId()).toBeNull();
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

  it('includes the pledge amount in the supported payload for a valid pledge listing', () => {
    const component = fixture.componentInstance;
    component.updateProductField('title', 'Pledged apartment');
    component.updateProductField('city', 'Tbilisi');
    component.updateProductField('district', 'Vake');
    component.updateProductField('address', 'Example street');
    component.updateProductField('categoryId', 'category-id');
    component.updateProductNumber('price', '100000');
    component.updateProductNumber('areaM2', '80');
    component.updateProductField('dealType', 'Pledge');
    component.updateProductNumber('pledgeAmount', '25000');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.saveProduct();

    expect(createProduct).toHaveBeenCalledWith(expect.objectContaining({
      dealType: 'Pledge',
      pledgeAmount: 25000
    }));
    confirm.mockRestore();
  });

  it('loads categories from the Admin API when the listing editor opens', () => {
    const component = fixture.componentInstance;
    component.selectSection('listings');
    component.openNewProduct();

    expect(categories).toHaveBeenLastCalledWith();
    expect(component.categories()).toEqual([{ id: 'category-id', categoryName: 'House', productCount: 0 }]);
    expect(component.categoryError()).toBe('');
  });

  it('shows category loading and empty states without inventing options', () => {
    const component = fixture.componentInstance;
    const categoryResponse = new Subject<Array<{ id: string; categoryName: string; productCount: number }>>();
    categories.mockReturnValue(categoryResponse);

    component.selectSection('listings');
    component.openNewProduct();
    fixture.detectChanges();
    expect(component.categoryLoading()).toBe(true);
    expect(fixture.nativeElement.textContent).toContain(component.i18n.t('common.loading'));

    categoryResponse.next([]);
    categoryResponse.complete();
    fixture.detectChanges();
    expect(component.categories()).toEqual([]);
    expect(fixture.nativeElement.textContent).toContain(component.i18n.t('admin.noCategories'));
    expect(fixture.nativeElement.querySelector('.product-form app-custom-select button[disabled]')).not.toBeNull();
  });

  it('renders every relevant create field, branded selects, and an image picker in the workflow', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.selectSection('listings');
    component.openNewProduct();
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('.product-form') as HTMLFormElement;
    const selectNames = Array.from(form.querySelectorAll('app-custom-select button'))
      .map(select => select.getAttribute('name'));
    expect(form.querySelectorAll('select')).toHaveLength(0);
    expect(selectNames).toEqual(expect.arrayContaining([
      'dealType', 'propertyType', 'condition', 'status', 'currency', 'category'
    ]));
    expect(form.querySelector('input[name="title"]')).not.toBeNull();
    expect(form.querySelector('textarea')).not.toBeNull();
    const fieldLabels = [
      component.i18n.t('admin.price'),
      component.i18n.t('admin.area'),
      component.i18n.t('admin.rooms'),
      component.i18n.t('admin.bedrooms'),
      component.i18n.t('admin.bathrooms'),
      component.i18n.t('admin.floor'),
      component.i18n.t('admin.totalFloors'),
      component.i18n.t('admin.yearBuilt'),
      component.i18n.t('admin.city'),
      component.i18n.t('admin.district'),
      component.i18n.t('admin.address')
    ];
    for (const label of fieldLabels) {
      expect(form.textContent).toContain(label);
    }
    component.updateProductField('propertyType', 'House');
    component.updateProductField('dealType', 'Pledge');
    fixture.detectChanges();
    expect(form.textContent).toContain(component.i18n.t('admin.landArea'));
    expect(form.querySelector('input[name="pledgeAmount"]')).not.toBeNull();
    component.updateProductField('dealType', 'Rent');
    fixture.detectChanges();
    expect(form.textContent).toContain(component.i18n.t('admin.deposit'));
    const imageInput = form.querySelector('input[type="file"]') as HTMLInputElement;
    expect(imageInput.multiple).toBe(true);
    expect(imageInput.accept).toContain('image/jpeg');
    expect(form.textContent).toContain('Listing images');
  });

  it('surfaces an API-backed category load error without inventing fallback categories', () => {
    categories.mockImplementation(() => throwError(() => new Error('unauthorized')));
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');

    component.selectSection('listings');
    component.openNewProduct();
    fixture.detectChanges();

    expect(component.categories()).toEqual([]);
    expect(component.categoryError()).toContain('Categories could not be loaded');
    expect(fixture.nativeElement.textContent).toContain('Categories could not be loaded');
    expect(fixture.nativeElement.textContent).toContain('Retry');
  });

  it('sends exactly the supported property DTO fields when creating a listing', () => {
    const component = fixture.componentInstance;
    component.productForm.update(form => ({
      ...form,
      title: 'Family home in Vake',
      description: 'Sunny renovated home',
      dealType: 'Rent',
      propertyType: 'House',
      condition: 'OldBuild',
      status: 'Pending',
      price: 2500,
      currency: 'USD',
      pledgeAmount: null,
      deposit: 500,
      areaM2: 160,
      landAreaM2: 400,
      rooms: 5,
      bedrooms: 3,
      bathrooms: 2,
      floor: 2,
      totalFloors: 2,
      yearBuilt: 2018,
      city: 'Tbilisi',
      district: 'Vake',
      address: '12 Example Street',
      categoryId: 'category-id'
    }));
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.saveProduct();

    expect(createProduct).toHaveBeenCalledWith({
      title: 'Family home in Vake',
      description: 'Sunny renovated home',
      dealType: 'Rent',
      propertyType: 'House',
      condition: 'OldBuild',
      status: 'Pending',
      price: 2500,
      currency: 'USD',
      pledgeAmount: null,
      deposit: 500,
      areaM2: 160,
      landAreaM2: 400,
      rooms: 5,
      bedrooms: 3,
      bathrooms: 2,
      floor: 2,
      totalFloors: 2,
      yearBuilt: 2018,
      city: 'Tbilisi',
      district: 'Vake',
      address: '12 Example Street',
      categoryId: 'category-id'
    });
    const payload = createProduct.mock.calls[0][0] as Record<string, unknown>;
    expect(payload).not.toHaveProperty('ownerId');
    expect(payload).not.toHaveProperty('isPromoted');
    expect(payload).not.toHaveProperty('expiresAt');
    confirm.mockRestore();
  });

  it('shows property-specific fields and removes values when they become irrelevant', () => {
    const component = fixture.componentInstance;
    component.selectSection('listings');
    component.openNewProduct();
    component.productForm.update(form => ({ ...form, landAreaM2: 250, rooms: 4, bedrooms: 2, bathrooms: 1 }));
    component.updateProductField('propertyType', 'Land');
    fixture.detectChanges();

    expect(component.showBuildingFields()).toBe(false);
    expect(component.showLandAreaField()).toBe(true);
    expect(component.productForm().rooms).toBeNull();
    expect(component.productForm().bedrooms).toBeNull();
    expect(fixture.nativeElement.querySelector('.product-form input[type="number"][min="0"][max="100"]')).toBeNull();

    component.updateProductField('dealType', 'Pledge');
    fixture.detectChanges();
    expect(component.showDepositField()).toBe(false);
    expect(fixture.nativeElement.querySelector('.product-form input[name="pledgeAmount"]')).not.toBeNull();
  });

  it('creates the listing first and persists selected images through the image API', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.updateProductField('title', 'House in Vake');
    component.updateProductField('city', 'Tbilisi');
    component.updateProductField('district', 'Vake');
    component.updateProductField('address', 'Test street 1');
    component.updateProductField('categoryId', 'category-id');
    component.updateProductNumber('price', '120000');
    component.updateProductNumber('areaM2', '120');
    const image = new File(['image'], 'house.jpg', { type: 'image/jpeg' });
    const savedImage = { id: 'image-id', url: 'https://images.example/house.jpg', sortOrder: 0, isMain: true };
    productDetails.mockReturnValue(of(listingDetails([savedImage])));
    component.imageFiles.set([image]);
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.saveProduct();

    expect(createProduct).toHaveBeenCalledWith(expect.objectContaining({
      title: 'House in Vake',
      categoryId: 'category-id',
      price: 120000,
      areaM2: 120
    }));
    expect(uploadProductImages).toHaveBeenCalledWith('product-id', [image]);
    expect(productDetails).toHaveBeenCalledWith('product-id');
    expect(component.productImages()).toEqual([savedImage]);
    expect(component.showProductEditor()).toBe(true);
    expect(component.productSuccess()).toContain('Listing and images were saved');
    expect(component.imageFiles()).toEqual([]);
    confirm.mockRestore();
  });

  it('keeps selected images and the created listing available for retry when image upload fails', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.selectSection('listings');
    component.openNewProduct();
    component.updateProductField('title', 'House in Vake');
    component.updateProductField('city', 'Tbilisi');
    component.updateProductField('district', 'Vake');
    component.updateProductField('address', 'Test street 1');
    component.updateProductField('categoryId', 'category-id');
    component.updateProductNumber('price', '120000');
    component.updateProductNumber('areaM2', '120');
    const image = new File(['image'], 'house.jpg', { type: 'image/jpeg' });
    component.imageFiles.set([image]);
    component.imagePreviews.set(['data:image/jpeg;base64,aW1hZ2U=']);
    uploadProductImages.mockImplementation(() => throwError(() => new Error('upload failed')));
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.saveProduct();

    expect(component.productEditingId()).toBe('product-id');
    expect(component.imageFiles()).toEqual([image]);
    expect(component.imagePreviews()).toHaveLength(1);
    expect(component.showProductEditor()).toBe(true);
    expect(component.productSuccess()).toBe('');
    expect(component.pendingImageUploadForCreatedListing()).toBe(true);
    expect(component.error()).toBe(component.i18n.t('admin.errors.listingCreatedImageUpload'));

    component.closeProductEditor();
    expect(component.showProductEditor()).toBe(true);

    const savedImage = { id: 'image-id', url: 'https://images.example/house.jpg', sortOrder: 0, isMain: true };
    uploadProductImages.mockReturnValue(of([savedImage]));
    productDetails.mockReturnValue(of(listingDetails([savedImage])));
    component.uploadImages();
    expect(component.imageFiles()).toEqual([]);
    expect(component.pendingImageUploadForCreatedListing()).toBe(false);
    expect(component.productImages()).toEqual([savedImage]);
    expect(component.productSuccess()).toContain('Listing and images were saved');
    confirm.mockRestore();
  });

  it('does not report photo success until persisted images reload from the product endpoint', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.selectSection('listings');
    component.openNewProduct();
    component.updateProductField('title', 'House in Vake');
    component.updateProductField('city', 'Tbilisi');
    component.updateProductField('district', 'Vake');
    component.updateProductField('address', 'Test street 1');
    component.updateProductField('categoryId', 'category-id');
    component.updateProductNumber('price', '120000');
    component.updateProductNumber('areaM2', '120');
    component.imageFiles.set([new File(['image'], 'house.jpg', { type: 'image/jpeg' })]);
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.saveProduct();

    expect(component.productSuccess()).toBe('');
    expect(component.pendingImageRefreshForCreatedListing()).toBe(true);
    expect(component.imageFiles()).toHaveLength(1);
    expect(component.error()).toContain('could not be reloaded from the server');
    expect(uploadProductImages).toHaveBeenCalledTimes(1);

    const savedImage = { id: 'image-id', url: 'https://images.example/house.jpg', sortOrder: 0, isMain: true };
    productDetails.mockReturnValue(of(listingDetails([savedImage])));
    component.refreshCreatedListingImages();

    expect(uploadProductImages).toHaveBeenCalledTimes(1);
    expect(component.pendingImageRefreshForCreatedListing()).toBe(false);
    expect(component.imageFiles()).toEqual([]);
    expect(component.productImages()).toEqual([savedImage]);
    expect(component.productSuccess()).toContain('Listing and images were saved');
    confirm.mockRestore();
  });

  it('rejects invalid, oversized, and over-limit image selections without dropping the current selection', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    const selected = new File(['selected'], 'selected.jpg', { type: 'image/jpeg' });
    component.imageFiles.set([selected]);
    const selectFiles = (files: File[]) => {
      const input = document.createElement('input');
      input.type = 'file';
      let inputValue = 'C:\\fakepath\\selected.jpg';
      Object.defineProperty(input, 'value', {
        configurable: true,
        get: () => inputValue,
        set: (value: string) => { inputValue = value; }
      });
      Object.defineProperty(input, 'files', { configurable: true, value: files });
      component.selectImageFiles({ target: input } as unknown as Event);
      expect(input.value).toBe('');
    };

    selectFiles([new File(['not an image'], 'notes.txt', { type: 'text/plain' })]);
    expect(component.error()).toBe(component.i18n.t('admin.errors.imageType'));
    expect(component.imageFiles()).toEqual([selected]);

    selectFiles([new File([new Uint8Array(8 * 1024 * 1024 + 1)], 'large.png', { type: 'image/png' })]);
    expect(component.error()).toBe(component.i18n.t('admin.errors.imageType'));
    expect(component.imageFiles()).toEqual([selected]);

    component.productImages.set(Array.from({ length: 6 }, (_, index) => ({
      id: `image-${index}`,
      url: `/images/${index}.jpg`,
      sortOrder: index,
      isMain: index === 0
    })));
    selectFiles([new File(['another'], 'another.jpg', { type: 'image/jpeg' })]);
    expect(component.error()).toBe(component.i18n.t('admin.errors.imageLimit'));
    expect(component.imageFiles()).toEqual([selected]);
  });

  it('appends later image selections and enforces the six-image total', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    const selectFiles = (files: File[]) => {
      const input = document.createElement('input');
      input.type = 'file';
      let inputValue = 'C:\\fakepath\\selected.jpg';
      Object.defineProperty(input, 'value', {
        configurable: true,
        get: () => inputValue,
        set: (value: string) => { inputValue = value; }
      });
      Object.defineProperty(input, 'files', { configurable: true, value: files });
      component.selectImageFiles({ target: input } as unknown as Event);
      expect(input.value).toBe('');
    };
    const firstBatch = Array.from({ length: 5 }, (_, index) =>
      new File([`image-${index}`], `image-${index}.jpg`, { type: 'image/jpeg' }));
    const sixth = new File(['sixth'], 'sixth.jpg', { type: 'image/jpeg' });
    const seventh = new File(['seventh'], 'seventh.jpg', { type: 'image/jpeg' });

    selectFiles(firstBatch);
    selectFiles([sixth]);
    expect(component.imageFiles()).toEqual([...firstBatch, sixth]);
    expect(component.error()).toBe('');

    selectFiles([seventh]);
    expect(component.imageFiles()).toEqual([...firstBatch, sixth]);
    expect(component.error()).toBe(component.i18n.t('admin.errors.imageLimit'));
  });

  it('removes one selected listing photo and keeps its remaining previews aligned', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.selectSection('listings');
    component.openNewProduct();
    const files = ['first.jpg', 'second.jpg', 'third.jpg'].map(name =>
      new File([name], name, { type: 'image/jpeg' }));
    const previews = ['first-preview', 'second-preview', 'third-preview'];
    component.imageFiles.set(files);
    component.imagePreviews.set(previews);
    fixture.detectChanges();

    const removeButtons = fixture.nativeElement.querySelectorAll('.admin-image-step .preview-remove');
    expect(removeButtons).toHaveLength(3);
    expect(removeButtons[1].getAttribute('aria-label')).toContain('second.jpg');
    removeButtons[1].click();

    expect(component.imageFiles()).toEqual([files[0], files[2]]);
    expect(component.imagePreviews()).toEqual([previews[0], previews[2]]);
  });

  it('ignores a pending preview callback for a removed photo and keeps later previews aligned', () => {
    const component = fixture.componentInstance;
    const readers: FileReader[] = [];
    const readAsDataURL = vi.spyOn(FileReader.prototype, 'readAsDataURL').mockImplementation(function (this: FileReader) {
      readers.push(this);
    });

    try {
      const input = document.createElement('input');
      input.type = 'file';
      Object.defineProperty(input, 'files', {
        configurable: true,
        value: [
          new File(['first'], 'first.jpg', { type: 'image/jpeg' }),
          new File(['second'], 'second.jpg', { type: 'image/jpeg' })
        ]
      });
      component.selectImageFiles({ target: input } as unknown as Event);
      component.removeImageFile(0);

      const completeReader = (reader: FileReader, result: string) => {
        Object.defineProperty(reader, 'result', { configurable: true, value: result });
        reader.onload?.call(reader, new ProgressEvent('load') as ProgressEvent<FileReader>);
      };
      completeReader(readers[0], 'removed-preview');
      completeReader(readers[1], 'remaining-preview');

      expect(component.imageFiles().map(file => file.name)).toEqual(['second.jpg']);
      expect(component.imagePreviews()).toEqual(['remaining-preview']);
    } finally {
      readAsDataURL.mockRestore();
    }
  });

  it('uses 320px panel layout rules instead of fixed-width desktop rows', () => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 320 });
    fixture.detectChanges();

    const panel = fixture.nativeElement.querySelector('.panel-layout');
    const styles = Array.from(document.querySelectorAll('style'))
      .map(style => style.textContent ?? '')
      .join('\n');

    expect(panel).not.toBeNull();
    expect(panel.querySelector('.sidebar')).not.toBeNull();
    expect(panel.querySelector('.panel-main')).not.toBeNull();
    expect(styles).toContain('max-width: 720px');
    expect(styles).toContain('grid-template-columns: minmax(0, 1fr)');
    expect(styles).toContain('min-width: 0');
    expect(styles).toContain('.category-admin-row');
    expect(styles).toContain('.admin-user-row');
  });
});
