import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AdminService } from '../../services/admin';
import { ListingVipService } from '../../services/listing-vip';
import { AgentPanelComponent } from './agent-panel';

describe('AgentPanelComponent', () => {
  let fixture: ComponentFixture<AgentPanelComponent>;
  let createProduct: ReturnType<typeof vi.fn>;
  let products: ReturnType<typeof vi.fn>;
  let setProductStatus: ReturnType<typeof vi.fn>;
  let createListingOrder: ReturnType<typeof vi.fn>;
  let createTopUp: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    createProduct = vi.fn(() => of('created-id'));
    products = vi.fn(() => of({ items: [], page: 1, pageSize: 20, totalCount: 0 }));
    setProductStatus = vi.fn(() => of(null));
    createListingOrder = vi.fn(() => of({
      id: 'order-id', listingId: 'listing-id', packageId: 'package-id', packageCode: 'BRONZE',
      level: 1, amount: 10, currency: 'GEL', provider: 'Other', status: 'Pending', createdAt: ''
    }));
    createTopUp = vi.fn(() => of({
      id: 'topup-id', amount: 25, currency: 'GEL', provider: 'TBC', status: 'Pending', createdAt: ''
    }));
    await TestBed.configureTestingModule({
      imports: [AgentPanelComponent],
      providers: [
        provideRouter([]),
        {
          provide: AdminService,
          useValue: {
            products,
            categories: () => of([{ id: 'category-id', categoryName: 'Homes', productCount: 0 }]),
            createProduct,
            setProductStatus
          }
        },
        {
          provide: ListingVipService,
          useValue: {
            packages: () => of([{
              id: 'package-id', code: 'BRONZE', level: 1, name: 'Bronze', price: 10,
              currency: 'GEL', durationDays: 30, benefitDescription: 'Highlighted listing',
              placement: 'Homepage', sortOrder: 1
            }]),
            wallet: () => of({ balance: 2, currency: 'GEL' }),
            createListingOrder,
            createTopUp
          }
        }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(AgentPanelComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('creates an unpublished draft and leaves the separate VIP flow unopened', () => {
    const component = fixture.componentInstance;
    component.updateForm('title', 'Agent owned home');
    component.updateForm('city', 'Tbilisi');
    component.updateForm('district', 'Vake');
    component.updateForm('address', 'Test street');
    component.updateForm('price', 100000);
    component.updateForm('areaM2', 75);
    component.updateForm('categoryId', 'category-id');
    component.updateForm('propertyType', 'House');

    component.createListing();

    expect(createProduct).toHaveBeenCalledWith(expect.objectContaining({
      status: 'Draft',
      categoryId: 'category-id',
      propertyType: 'House',
      condition: null,
      rooms: null,
      bedrooms: null,
      bathrooms: null,
      floor: null,
      totalFloors: null,
      yearBuilt: null,
      landAreaM2: null,
      pledgeAmount: null,
      deposit: null,
      isPromoted: false,
      promotedUntil: null,
      ownerId: null
    }));
    expect(component.section()).toBe('listings');
    expect(component.selectedListingId()).toBe('created-id');
    expect(createListingOrder).not.toHaveBeenCalled();
    expect(products).toHaveBeenCalledTimes(2);
  });

  it('appends listing photo selections and preserves them when the six-photo limit is exceeded', () => {
    const component = fixture.componentInstance;
    const selectFiles = (files: File[]) => {
      const input = document.createElement('input');
      Object.defineProperty(input, 'files', { value: files });
      const event = new Event('change');
      Object.defineProperty(event, 'target', { value: input });
      component.selectListingImages(event);
      expect(input.value).toBe('');
    };
    const files = Array.from({ length: 7 }, (_, index) =>
      new File([`image-${index}`], `image-${index}.jpg`, { type: 'image/jpeg' })
    );

    selectFiles(files.slice(0, 2));
    selectFiles(files.slice(2, 4));
    expect(component.imageFiles()).toEqual(files.slice(0, 4));

    selectFiles([new File(['unsupported'], 'unsupported.gif', { type: 'image/gif' })]);
    expect(component.imageFiles()).toEqual(files.slice(0, 4));
    expect(component.error()).toBeTruthy();

    selectFiles(files.slice(4));
    expect(component.imageFiles()).toEqual(files.slice(0, 4));
    expect(component.error()).toBeTruthy();
  });

  it('appends photos for an existing listing without exceeding its remaining photo slots', () => {
    const component = fixture.componentInstance;
    component.managedImages.set(Array.from({ length: 4 }, (_, index) => ({
      id: `existing-${index}`,
      url: `https://example.test/${index}.jpg`,
      sortOrder: index,
      isMain: index === 0
    })));
    const selectFiles = (files: File[]) => {
      const input = document.createElement('input');
      Object.defineProperty(input, 'files', { value: files });
      const event = new Event('change');
      Object.defineProperty(event, 'target', { value: input });
      component.selectManagedListingImages(event);
      expect(input.value).toBe('');
    };
    const files = Array.from({ length: 3 }, (_, index) =>
      new File([`image-${index}`], `image-${index}.jpg`, { type: 'image/jpeg' })
    );

    selectFiles(files.slice(0, 1));
    selectFiles(files.slice(1, 2));
    expect(component.imageFiles()).toEqual(files.slice(0, 2));

    selectFiles(files.slice(2));
    expect(component.imageFiles()).toEqual(files.slice(0, 2));
    expect(component.error()).toBeTruthy();
  });

  it('removes one pending photo and keeps its preview aligned for an existing listing', () => {
    const component = fixture.componentInstance;
    component.selectSection('listings');
    component.managedListingId.set('listing-id');
    const files = ['first.jpg', 'second.jpg', 'third.jpg'].map(name =>
      new File([name], name, { type: 'image/jpeg' }));
    const previews = ['first-preview', 'second-preview', 'third-preview'];
    component.imageFiles.set(files);
    component.imagePreviews.set(previews);
    fixture.detectChanges();

    const removeButtons = fixture.nativeElement.querySelectorAll('.agent-preview-grid .preview-remove');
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
      Object.defineProperty(input, 'files', {
        configurable: true,
        value: [
          new File(['first'], 'first.jpg', { type: 'image/jpeg' }),
          new File(['second'], 'second.jpg', { type: 'image/jpeg' })
        ]
      });
      const event = new Event('change');
      Object.defineProperty(event, 'target', { value: input });
      component.selectListingImages(event);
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

  it('keeps pending external orders pending and does not change listing state optimistically', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.selectedListingId.set('listing-id');
    component.orderProvider.set('Other');
    component.buyPackage(component.vipPackages()[0]);

    expect(createListingOrder).toHaveBeenCalledWith(
      'listing-id',
      'package-id',
      'Other',
      expect.any(String)
    );
    expect(component.actionNotice()).toContain('Pending');
    expect(component.actionNotice()).not.toContain('marked Paid');
    expect(component.products()).toEqual([]);
  });

  it('creates a pending top-up request without crediting the displayed wallet balance', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.setTopUpAmount('25');
    component.createTopUp();

    expect(createTopUp).toHaveBeenCalledWith(25, 'TBC', expect.any(String));
    expect(component.walletBalance()).toEqual({ balance: 2, currency: 'GEL' });
    expect(component.actionNotice()).toContain('Pending');
    expect(component.actionNotice()).toContain('No charge was made');
  });

  it('shows individual required-field errors and focuses the first invalid field', async () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.adding.set(true);

    component.createListing();
    fixture.detectChanges();
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(createProduct).not.toHaveBeenCalled();
    expect(component.error()).toBe('Please correct the highlighted fields.');
    expect(component.fieldMessages('Title')).toEqual(['Enter a title with at least 5 characters.']);
    expect(component.fieldMessages('City')).toEqual(['Enter a city or location.']);
    expect(component.fieldMessages('District')).toEqual(['Enter a district.']);
    expect(component.fieldMessages('Address')).toEqual(['Enter an address.']);
    expect(component.fieldMessages('CategoryId')).toEqual(['Select a category.']);
    expect(component.fieldMessages('Price')).toEqual(['Price must be greater than zero.']);
    expect(component.fieldMessages('AreaM2')).toEqual(['Area must be greater than zero.']);
    expect(fixture.nativeElement.querySelector('[name="title"]')?.getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(fixture.nativeElement.querySelector('[name="title"]'));
  });

  it('requires a category before creating a listing', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.updateForm('title', 'Agent owned home');
    component.updateForm('city', 'Tbilisi');
    component.updateForm('district', 'Vake');
    component.updateForm('address', 'Test street');
    component.updateForm('price', 100000);
    component.updateForm('areaM2', 75);

    component.createListing();

    expect(createProduct).not.toHaveBeenCalled();
    expect(component.fieldMessages('CategoryId')).toEqual(['Select a category.']);
  });

  it('requires a positive pledge amount only for pledge listings', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.updateForm('title', 'Agent owned home');
    component.updateForm('city', 'Tbilisi');
    component.updateForm('district', 'Vake');
    component.updateForm('address', 'Test street');
    component.updateForm('price', 100000);
    component.updateForm('areaM2', 75);
    component.updateForm('categoryId', 'category-id');
    component.updateForm('dealType', 'Pledge');

    component.createListing();

    expect(createProduct).not.toHaveBeenCalled();
    expect(component.fieldMessages('PledgeAmount')).toEqual(['Enter a pledge amount greater than zero.']);
  });

  it('maps structured backend listing errors to fields and focuses the first one', async () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    component.adding.set(true);
    component.updateForm('title', 'Agent owned home');
    component.updateForm('city', 'Tbilisi');
    component.updateForm('district', 'Vake');
    component.updateForm('address', 'Test street');
    component.updateForm('price', 100000);
    component.updateForm('areaM2', 75);
    component.updateForm('categoryId', 'category-id');
    createProduct.mockImplementation(() => throwError(() => new HttpErrorResponse({
      status: 400,
      error: { message: 'Please correct the listing', errors: { PropertyType: ['Choose a valid property type'] } }
    })));

    component.createListing();
    fixture.detectChanges();
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(component.fieldMessages('propertyType')).toEqual(['Choose a valid property type']);
    expect(component.error()).toBe('Please correct the listing');
    const propertySelect = fixture.nativeElement.querySelector('[name="property"] button[role="combobox"]');
    expect(propertySelect?.getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(propertySelect);
  });

  it('deactivates an owned listing through status PATCH and requests archived rows', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const listing = {
      id: 'listing-id', title: 'Agent listing', city: 'Tbilisi', district: 'Vake',
      price: 100, currency: 'GEL', dealType: 'Sale', propertyType: 'Apartment',
      status: 'Active', categoryName: null, ownerEmail: null, mainImageUrl: null,
      createdAt: '', publishedAt: null, expiresAt: null
    };
    fixture.componentInstance.archive(listing);

    expect(setProductStatus).toHaveBeenCalledWith('listing-id', 'Archived');
    expect(products).toHaveBeenCalledWith('', '', 1, 20, true);
    confirm.mockRestore();
  });

  it('does not activate a draft unless the server confirms an applied package', () => {
    const listing = {
      id: 'draft-id', title: 'Unpaid draft', city: 'Tbilisi', district: 'Vake',
      price: 100, currency: 'GEL', dealType: 'Sale', propertyType: 'Apartment',
      status: 'Draft', categoryName: null, ownerEmail: null, mainImageUrl: null,
      createdAt: '', publishedAt: null, expiresAt: null
    };

    fixture.componentInstance.i18n.setLanguage('en');
    fixture.componentInstance.updateStatus(listing, 'Active');

    expect(setProductStatus).not.toHaveBeenCalled();
    expect(fixture.componentInstance.error()).toContain('Purchase a package');
  });

  it('keeps the Agent form and VIP flow in 320px stacking rules', () => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 320 });
    fixture.componentInstance.adding.set(true);
    fixture.detectChanges();

    const panel = fixture.nativeElement.querySelector('.panel-layout.agent-theme');
    const styles = Array.from(document.querySelectorAll('style'))
      .map(style => style.textContent ?? '')
      .join('\n');

    expect(panel).not.toBeNull();
    expect(panel.querySelector('.agent-form-grid')).toBeDefined();
    expect(styles).toContain('max-width: 420px');
    expect(styles).toContain('agent-form-grid');
    expect(styles).toMatch(/\.agent-theme[^{}]*\.agent-form-grid[^{}]*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)/);
    expect(styles).toContain('vip-package-grid');
  });
});
