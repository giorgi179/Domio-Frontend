import { Component, DestroyRef, ElementRef, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EMPTY, Observable, Subject, catchError, debounceTime, distinctUntilChanged, finalize, forkJoin, switchMap, tap, timer } from 'rxjs';
import { AdminDashboard, AdminUser, AdminProduct, AdminCategory, AdminProductCreate, AdminProductDetails, AdminProductDto, AdminProductImage, PagedResult, VipLevel, AdminUserProfileInput } from '../../models/admin';
import { AdminService } from '../../services/admin';
import { LocalizationService, TranslationKey } from '../../services/localization';
import { LISTING_CONDITIONS, LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES } from '../../models/listing-options';
import { CustomSelectComponent, CustomSelectOption } from '../shared/custom-select';

type AdminSection = 'overview' | 'users' | 'listings' | 'categories' | 'vip';
const PAGE_SIZE = 20;
const DEFAULT_PRODUCT: AdminProductCreate = {
  title: '',
  description: null,
  dealType: 'Sale',
  propertyType: 'Apartment',
  condition: null,
  status: 'Pending',
  price: 0,
  currency: 'GEL',
  pledgeAmount: null,
  deposit: null,
  areaM2: 0,
  landAreaM2: null,
  rooms: null,
  bedrooms: null,
  bathrooms: null,
  floor: null,
  totalFloors: null,
  yearBuilt: null,
  city: '',
  district: '',
  address: '',
  isPromoted: false,
  promotedUntil: null,
  expiresAt: null,
  categoryId: null,
  ownerId: null
};

interface ProductEditorForm extends AdminProductCreate {
  promotedUntilInput: string;
  expiresAtInput: string;
}

type UserCreateKind = 'admin' | 'staff' | 'agent' | 'support';

type PageRequest =
  | { kind: 'users'; page: number }
  | { kind: 'products'; page: number }
  | { kind: 'cancel' };

interface SearchQuery {
  section: AdminSection;
  search: string;
  role: string;
  active: string;
  verified: string;
}

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [RouterLink, DatePipe, DecimalPipe, CustomSelectComponent],
  templateUrl: './admin-panel.html',
  styleUrls: ['./panel-shared.scss', './admin-panel.scss', './panel-responsive.scss']
})
export class AdminPanelComponent implements OnInit {
  private readonly admin = inject(AdminService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly pageRequests = new Subject<PageRequest>();
  private readonly searchQueries = new Subject<SearchQuery>();
  private readonly categorySearchInput = new Subject<string>();
  readonly i18n = inject(LocalizationService);
  readonly section = signal<AdminSection>('overview');
  readonly dashboard = signal<AdminDashboard | null>(null);
  readonly users = signal<AdminUser[]>([]);
  readonly products = signal<AdminProduct[]>([]);
  readonly categories = signal<AdminCategory[]>([]);
  readonly loading = signal(true);
  readonly savingUserId = signal<string | null>(null);
  readonly deletingUserId = signal<string | null>(null);
  readonly savingProductId = signal<string | null>(null);
  readonly savingCategory = signal(false);
  readonly savingUser = signal(false);
  readonly creatingUser = signal(false);
  readonly userCreateKind = signal<UserCreateKind>('agent');
  readonly userCreateForm = signal<AdminUserProfileInput>({
    email: '', firstName: '', lastName: '', phone: '', password: ''
  });
  readonly showProductEditor = signal(false);
  readonly productEditorLoading = signal(false);
  readonly productSaving = signal(false);
  readonly productEditingId = signal<string | null>(null);
  readonly pendingImageUploadForCreatedListing = signal(false);
  readonly pendingImageRefreshForCreatedListing = signal(false);
  readonly productImages = signal<AdminProductImage[]>([]);
  readonly imagePreviews = signal<string[]>([]);
  readonly categoryLoading = signal(false);
  readonly categoryError = signal('');
  readonly productSuccess = signal('');
  readonly productForm = signal<ProductEditorForm>({
    ...DEFAULT_PRODUCT,
    promotedUntilInput: '',
    expiresAtInput: ''
  });
  readonly imageFiles = signal<File[]>([]);
  readonly vipExpiryDays = signal(30);
  readonly newCategoryName = signal('');
  readonly editingCategoryId = signal<string | null>(null);
  readonly editedCategoryName = signal('');
  readonly error = signal('');
  readonly roleSuccess = signal('');
  readonly productFieldErrors = signal<Record<string, string[]>>({});
  readonly search = signal('');
  readonly categorySearch = signal('');
  readonly roleFilter = signal('');
  readonly activeFilter = signal('all');
  readonly verifiedFilter = signal('all');
  readonly page = signal(1);
  readonly totalCount = signal(0);
  readonly pageSize = PAGE_SIZE;
  readonly vipLevels: VipLevel[] = ['Basic', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
  readonly roles: string[] = ['Customer', 'Admin', 'Agent', 'Support'];
  readonly propertyTypes = LISTING_PROPERTY_TYPES;
  readonly dealTypes = LISTING_DEAL_TYPES;
  readonly conditions = LISTING_CONDITIONS;
  readonly statuses = ['Draft', 'Pending', 'Active', 'Reserved', 'Sold', 'Rented', 'Expired', 'Rejected', 'Archived'];
  readonly listingStatuses = this.statuses;
  readonly currencyOptions: CustomSelectOption[] = [
    { value: 'GEL', label: 'GEL' },
    { value: 'USD', label: 'USD' },
    { value: 'EUR', label: 'EUR' }
  ];
  readonly userCreateKindOptions = (): CustomSelectOption[] => [
      { value: 'admin', label: this.i18n.t('admin.adminRole') },
      { value: 'agent', label: this.i18n.t('admin.agentRole') },
      { value: 'support', label: this.i18n.t('admin.supportRole') },
      { value: 'staff', label: this.i18n.t('admin.staffSupport') }
    ];
  readonly roleFilterOptions = (): CustomSelectOption[] => [
      { value: '', label: this.i18n.t('admin.allRoles') },
      ...this.roles.map(role => ({ value: role, label: this.i18n.roleName(role) }))
    ];
  readonly activeFilterOptions = (): CustomSelectOption[] => [
      { value: 'all', label: this.i18n.t('admin.allAccounts') },
      { value: 'active', label: this.i18n.t('admin.active') },
      { value: 'inactive', label: this.i18n.t('admin.inactive') }
    ];
  readonly verifiedFilterOptions = (): CustomSelectOption[] => [
      { value: 'all', label: this.i18n.t('admin.allVerification') },
      { value: 'verified', label: this.i18n.t('admin.verified') },
      { value: 'unverified', label: this.i18n.t('admin.unverified') }
    ];
  readonly vipLevelOptions = (): CustomSelectOption[] =>
    this.vipLevels.map(level => ({ value: level, label: this.i18n.vipLevelName(level) }));
  readonly roleOptions = (): CustomSelectOption[] =>
    this.roles.map(role => ({ value: role, label: this.i18n.roleName(role) }));
  readonly listingStatusOptions = (): CustomSelectOption[] =>
    this.listingStatuses.map(status => ({ value: status, label: this.i18n.listingStatusName(status) }));
  readonly dealOptions = () => this.dealTypes.map(type => ({
    value: type,
    label: this.i18n.dealTypeName(type)
  }));
  readonly propertyOptions = () => this.propertyTypes.map(type => ({
    value: type,
    label: this.i18n.propertyTypeName(type)
  }));
  readonly conditionOptions = () => [
    { value: '', label: this.i18n.t('common.notSpecified') },
    ...this.conditions.map(condition => ({
      value: condition,
      label: this.i18n.conditionName(condition)
    }))
  ];
  readonly statusOptions = () => this.statuses.map(status => ({
    value: status,
    label: this.i18n.listingStatusName(status)
  }));
  readonly categoryOptions = () => [
    { value: '', label: this.i18n.t('admin.selectCategory') },
    ...this.categories().map(category => ({
      value: category.id,
      label: this.i18n.propertyTypeName(category.categoryName)
    }))
  ];
  readonly currentYearPlusFive = new Date().getUTCFullYear() + 5;

  showLandAreaField(): boolean {
    return ['Land', 'House', 'Cottage', 'Commercial', 'Warehouse', 'Hotel'].includes(this.productForm().propertyType);
  }

  showBuildingFields(): boolean {
    return this.productForm().propertyType !== 'Land';
  }

  showBedroomFields(): boolean {
    return ['Apartment', 'House', 'Cottage', 'Hotel'].includes(this.productForm().propertyType);
  }

  showDepositField(): boolean {
    return ['Rent', 'DailyRent', 'RoomRent', 'Lease', 'RentToOwn'].includes(this.productForm().dealType);
  }

  constructor() {
    this.pageRequests.pipe(
      switchMap(request => {
        if (request.kind === 'cancel') return EMPTY;
        this.loading.set(true);
        this.error.set('');
        const request$: Observable<unknown> = request.kind === 'users'
          ? this.admin.users(
            this.search().trim(),
            this.roleFilter(),
            request.page,
            PAGE_SIZE,
            this.section() === 'vip',
            this.activeFilter() === 'all' ? undefined : this.activeFilter() === 'active',
            this.verifiedFilter() === 'all' ? undefined : this.verifiedFilter() === 'verified'
          ).pipe(tap(result => this.setUserPage(result, request.page)))
          : this.admin.products('', this.search().trim(), request.page, PAGE_SIZE, true)
            .pipe(tap(result => this.setProductPage(result, request.page)));

        return request$.pipe(
          catchError(() => {
            this.error.set(this.i18n.t(request.kind === 'users' ? 'admin.errors.users' : 'admin.errors.listings'));
            return EMPTY;
          }),
          finalize(() => this.loading.set(false))
        );
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe();

    this.searchQueries.pipe(
      distinctUntilChanged((a, b) =>
        a.section === b.section &&
        a.search === b.search &&
        a.role === b.role &&
        a.active === b.active &&
        a.verified === b.verified
      ),
      switchMap(query => timer(300).pipe(tap(() => {
        if (query.section !== this.section()) return;
        this.page.set(1);
        if (query.section === 'users' || query.section === 'vip') this.loadUsers(1);
        else if (query.section === 'listings') this.loadProducts(1);
      }))),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe();

    this.categorySearchInput.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(value => this.categorySearch.set(value));
  }

  ngOnInit(): void {
    this.loadOverview();
  }

  selectSection(section: AdminSection): void {
    this.pageRequests.next({ kind: 'cancel' });
    this.section.set(section);
    this.error.set('');
    this.page.set(1);

    switch (section) {
      case 'users':
      case 'vip':
        this.loadUsers();
        break;
      case 'listings':
        this.loadProducts();
        break;
      case 'categories':
        this.loadCategories();
        break;
      case 'overview':
        this.loadOverview();
        break;
    }
  }

  loadOverview(): void {
    this.loading.set(true);
    this.error.set('');
    forkJoin({
      dashboard: this.admin.dashboard(),
      users: this.admin.users('', '', 1, 8),
      products: this.admin.products('Active', '', 1, 6)
    }).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: result => {
        this.dashboard.set(result.dashboard);
        this.users.set(result.users.items ?? []);
        this.products.set(result.products.items ?? []);
      },
      error: () => this.error.set(this.i18n.t('admin.errors.dashboard'))
    });
  }

  loadUsers(page = this.page()): void {
    this.pageRequests.next({ kind: 'users', page });
  }

  loadProducts(page = this.page()): void {
    this.pageRequests.next({ kind: 'products', page });
  }

  loadCategories(): void {
    this.categoryLoading.set(true);
    this.categoryError.set('');
    this.categories.set([]);
    this.admin.categories()
      .pipe(finalize(() => this.categoryLoading.set(false)))
      .subscribe({
      next: result => this.categories.set(result),
      error: () => this.categoryError.set(this.i18n.t('admin.errors.categories'))
    });
  }

  onSearch(value: string): void {
    this.search.set(value);
    this.page.set(1);
    this.pageRequests.next({ kind: 'cancel' });
    this.queueSearch();
  }

  onRoleChange(value: string): void {
    this.roleFilter.set(value);
    this.page.set(1);
    this.pageRequests.next({ kind: 'cancel' });
    this.queueSearch();
  }

  onActiveChange(value: string): void {
    this.activeFilter.set(value);
    this.page.set(1);
    this.pageRequests.next({ kind: 'cancel' });
    this.queueSearch();
  }

  onVerifiedChange(value: string): void {
    this.verifiedFilter.set(value);
    this.page.set(1);
    this.pageRequests.next({ kind: 'cancel' });
    this.queueSearch();
  }

  onCategorySearch(value: string): void {
    this.categorySearchInput.next(value);
  }

  visibleCategories(): AdminCategory[] {
    const query = this.categorySearch().trim().toLocaleLowerCase();
    return query
      ? this.categories().filter(category => category.categoryName.toLocaleLowerCase().includes(query))
      : this.categories();
  }

  changePage(direction: -1 | 1): void {
    const next = this.page() + direction;
    if (next < 1 || next > Math.ceil(this.totalCount() / PAGE_SIZE)) return;
    if (this.section() === 'listings') this.loadProducts(next);
    else this.loadUsers(next);
  }

  toggleUser(user: AdminUser): void {
    const active = !user.isActive;
    const consequence = this.i18n.format(active ? 'admin.confirm.reactivateUser' : 'admin.confirm.deactivateUser', { email: user.email });
    if (!window.confirm(consequence)) return;
    this.savingUserId.set(user.id);
    this.error.set('');
    this.admin.setUserActive(user.id, active)
      .pipe(finalize(() => this.savingUserId.set(null)))
      .subscribe({
      next: () => this.users.update(items =>
        items.map(item => item.id === user.id ? { ...item, isActive: active } : item)
      ),
      error: () => this.error.set(this.i18n.format('admin.errors.userUpdate', { email: user.email }))
    });
  }

  deleteUser(user: AdminUser): void {
    if (this.deletingUserId() !== null || this.savingUserId() === user.id) return;
    if (!window.confirm(this.i18n.format('admin.confirm.deleteUser', { email: user.email }))) return;

    this.deletingUserId.set(user.id);
    this.savingUserId.set(user.id);
    this.error.set('');
    this.admin.deleteUser(user.id)
      .pipe(finalize(() => {
        this.deletingUserId.set(null);
        this.savingUserId.set(null);
      }))
      .subscribe({
        next: () => {
          this.users.update(items => items.filter(item => item.id !== user.id));
          const remaining = Math.max(0, this.totalCount() - 1);
          this.totalCount.set(remaining);
          const nextPage = this.page() > 1 && (this.page() - 1) * PAGE_SIZE >= remaining
            ? this.page() - 1
            : this.page();
          this.loadUsers(nextPage);
        },
        error: error => this.error.set(error instanceof HttpErrorResponse
          ? this.i18n.apiError(error, 'admin.errors.userDelete')
          : this.i18n.t('admin.errors.userDelete'))
      });
  }

  setUserRole(user: AdminUser, role: string, select?: CustomSelectComponent): void {
    if (!this.roles.includes(role) || role === user.role) {
      select?.setValue(user.role);
      return;
    }
    if (!window.confirm(this.i18n.format('admin.confirm.changeRole', {
      email: user.email,
      from: this.i18n.roleName(user.role),
      to: this.i18n.roleName(role)
    }))) {
      select?.setValue(user.role);
      return;
    }
    this.savingUserId.set(user.id);
    this.error.set('');
    this.roleSuccess.set('');
    this.admin.setUserRole(user.id, role)
      .pipe(finalize(() => this.savingUserId.set(null)))
      .subscribe({
        next: () => {
          this.users.update(items => items.map(item => item.id === user.id ? { ...item, role } : item));
          if (role === 'Agent') this.roleSuccess.set(this.i18n.t('admin.success.agentRoleUpdated'));
        },
        error: () => {
          select?.setValue(user.role);
          this.error.set(this.i18n.format('admin.errors.roleUpdate', { email: user.email }));
        }
      });
  }

  setUserVerified(user: AdminUser): void {
    const isVerified = !user.isVerified;
    if (!window.confirm(this.i18n.format(isVerified ? 'admin.confirm.verify' : 'admin.confirm.unverify', { email: user.email }))) return;
    this.savingUserId.set(user.id);
    this.error.set('');
    this.admin.setUserVerified(user.id, isVerified)
      .pipe(finalize(() => this.savingUserId.set(null)))
      .subscribe({
        next: () => this.users.update(items => items.map(item => item.id === user.id ? { ...item, isVerified } : item)),
        error: () => this.error.set(this.i18n.format('admin.errors.verifyUpdate', { email: user.email }))
      });
  }

  setVip(user: AdminUser, value: string, select?: CustomSelectComponent): void {
    if (!this.vipLevels.includes(value as VipLevel)) {
      select?.setValue(user.vipLevel);
      return;
    }
    const vipLevel = value as VipLevel;
    const days = this.vipExpiryDays();
    if (vipLevel !== 'Basic' && (!Number.isInteger(days) || days < 1 || days > 3650)) {
      this.error.set(this.i18n.t('admin.errors.vipDays'));
      select?.setValue(user.vipLevel);
      return;
    }
    if (!window.confirm(vipLevel === 'Basic'
      ? this.i18n.format('admin.confirm.removeVip', { email: user.email })
      : this.i18n.format('admin.confirm.assignVip', { email: user.email, level: this.i18n.vipLevelName(vipLevel), days }))) {
      select?.setValue(user.vipLevel);
      return;
    }
    const vipExpiresAt = vipLevel === 'Basic' ? null : new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
    this.savingUserId.set(user.id);
    this.error.set('');
    this.admin.setUserVip(user.id, vipLevel, vipExpiresAt)
      .pipe(finalize(() => this.savingUserId.set(null)))
      .subscribe({
      next: () => this.users.update(items => items.map(item =>
        item.id === user.id ? { ...item, vipLevel, vipExpiresAt } : item
      )),
      error: () => {
        select?.setValue(user.vipLevel);
        this.error.set(this.i18n.format('admin.errors.vipUpdate', { email: user.email }));
      }
    });
  }

  setProductStatus(product: AdminProduct, value: string, select?: CustomSelectComponent): void {
    const status = value;
    if (status === product.status) return;
    const title = product.title ?? this.i18n.t('catalog.property');
    const prompt = status === 'Archived'
      ? this.i18n.format('admin.confirm.archiveListing', { title })
      : product.status === 'Archived' && status === 'Active'
        ? this.i18n.format('admin.confirm.reactivateListing', { title })
        : this.i18n.format('admin.confirm.changeListingStatus', { title, status: this.i18n.listingStatusName(status) });
    if (!window.confirm(prompt)) {
      select?.setValue(product.status ?? 'Draft');
      return;
    }
    this.error.set('');
    this.savingProductId.set(product.id);
    this.admin.setProductStatus(product.id, status ?? value)
      .pipe(finalize(() => this.savingProductId.set(null)))
      .subscribe({
      next: () => this.products.update(items =>
        items.map(item => item.id === product.id ? { ...item, status } : item)
      ),
      error: () => {
        select?.setValue(product.status ?? 'Draft');
        this.error.set(this.i18n.format('admin.errors.listingUpdate', { title: product.title ?? product.id }));
      }
    });
  }

  toggleCreateUser(): void {
    this.creatingUser.update(value => !value);
    this.error.set('');
  }

  setUserCreateKind(value: string): void {
    if (['admin', 'staff', 'agent', 'support'].includes(value)) this.userCreateKind.set(value as UserCreateKind);
  }

  updateUserCreateField(field: keyof AdminUserProfileInput, value: string): void {
    this.userCreateForm.update(form => ({ ...form, [field]: value }));
  }

  createUser(): void {
    if (this.savingUser()) return;
    const dto = this.userCreateForm();
    const kind = this.userCreateKind();
    this.savingUser.set(true);
    this.error.set('');
    const request = kind === 'admin'
      ? this.admin.createAdminUser(dto)
      : kind === 'staff'
        ? this.admin.createStaffUser({ ...dto, role: 'Support' })
        : kind === 'agent'
          ? this.admin.createAgentUser(dto)
          : this.admin.createSupportUser(dto);
    request.pipe(finalize(() => this.savingUser.set(false))).subscribe({
      next: () => {
        this.userCreateForm.set({ email: '', firstName: '', lastName: '', phone: '', password: '' });
        this.creatingUser.set(false);
        this.loadUsers(1);
      },
      error: () => this.error.set(this.i18n.t('admin.errors.createUser'))
    });
  }

  openNewProduct(): void {
    this.productEditingId.set(null);
    this.pendingImageUploadForCreatedListing.set(false);
    this.pendingImageRefreshForCreatedListing.set(false);
    this.productImages.set([]);
    this.imageFiles.set([]);
    this.imagePreviews.set([]);
    this.productSuccess.set('');
    this.productForm.set({ ...DEFAULT_PRODUCT, promotedUntilInput: '', expiresAtInput: '' });
    this.showProductEditor.set(true);
    this.productEditorLoading.set(false);
    this.error.set('');
    this.productFieldErrors.set({});
    this.loadCategories();
  }

  editProduct(product: AdminProduct): void {
    this.productEditingId.set(product.id);
    this.pendingImageUploadForCreatedListing.set(false);
    this.pendingImageRefreshForCreatedListing.set(false);
    this.showProductEditor.set(true);
    this.productEditorLoading.set(true);
    this.productImages.set([]);
    this.imageFiles.set([]);
    this.imagePreviews.set([]);
    this.productSuccess.set('');
    this.error.set('');
    this.productFieldErrors.set({});
    this.loadCategories();
    this.admin.product(product.id).pipe(finalize(() => this.productEditorLoading.set(false))).subscribe({
      next: details => {
        this.productForm.set(this.toEditorForm(details));
        this.productImages.set(details.images ?? []);
      },
      error: () => {
        this.error.set(this.i18n.format('admin.errors.loadListingDetail', { title: product.title ?? product.id }));
        this.showProductEditor.set(false);
      }
    });
  }

  closeProductEditor(): void {
    if (this.productSaving() || this.pendingImageUploadForCreatedListing() || this.pendingImageRefreshForCreatedListing()) return;
    this.showProductEditor.set(false);
    this.imageFiles.set([]);
    this.imagePreviews.set([]);
  }

  updateProductField(field: string, value: string): void {
    this.clearProductFieldError(
      field === 'expiresAtInput' ? 'ExpiresAt' :
        field === 'promotedUntilInput' ? 'PromotedUntil' : field
    );
    this.productForm.update(form => {
      switch (field) {
        case 'title': return { ...form, title: value };
        case 'description': return { ...form, description: value || null };
        case 'dealType': return {
          ...form,
          dealType: value,
          ...(value === 'Pledge' ? {} : { pledgeAmount: null }),
          ...(['Rent', 'DailyRent', 'RoomRent', 'Lease', 'RentToOwn'].includes(value) ? {} : { deposit: null })
        };
        case 'propertyType': return {
          ...form,
          propertyType: value,
          ...(value === 'Land' ? {
            condition: null,
            rooms: null,
            bedrooms: null,
            bathrooms: null,
            floor: null,
            totalFloors: null,
            yearBuilt: null
          } : {}),
          ...(['Apartment', 'House', 'Cottage', 'Hotel'].includes(value) ? {} : {
            bedrooms: null,
            bathrooms: null
          }),
          ...(['Land', 'House', 'Cottage', 'Commercial', 'Warehouse', 'Hotel'].includes(value)
            ? {}
            : { landAreaM2: null })
        };
        case 'condition': return { ...form, condition: value || null };
        case 'status': return { ...form, status: value };
        case 'currency': return { ...form, currency: value };
        case 'city': return { ...form, city: value };
        case 'district': return { ...form, district: value };
        case 'address': return { ...form, address: value };
        case 'categoryId': return { ...form, categoryId: value || null };
        case 'ownerId': return { ...form, ownerId: value || null };
        case 'promotedUntilInput': return { ...form, promotedUntilInput: value };
        case 'expiresAtInput': return { ...form, expiresAtInput: value };
        default: return form;
      }
    });
  }

  updateProductNumber(field: string, value: string): void {
    this.clearProductFieldError(field);
    const numberValue = value === '' ? null : Number(value);
    this.productForm.update(form => {
      switch (field) {
        case 'price': return { ...form, price: numberValue ?? 0 };
        case 'areaM2': return { ...form, areaM2: numberValue ?? 0 };
        case 'landAreaM2': return { ...form, landAreaM2: numberValue };
        case 'pledgeAmount': return { ...form, pledgeAmount: numberValue };
        case 'deposit': return { ...form, deposit: numberValue };
        case 'rooms': return { ...form, rooms: numberValue };
        case 'bedrooms': return { ...form, bedrooms: numberValue };
        case 'bathrooms': return { ...form, bathrooms: numberValue };
        case 'floor': return { ...form, floor: numberValue };
        case 'totalFloors': return { ...form, totalFloors: numberValue };
        case 'yearBuilt': return { ...form, yearBuilt: numberValue };
        default: return form;
      }
    });
  }

  setPromoted(value: boolean): void {
    if (value && !window.confirm(this.i18n.t('admin.confirm.promote'))) return;
    this.clearProductFieldError('IsPromoted');
    this.productForm.update(form => ({
      ...form,
      isPromoted: value,
      ...(value ? {} : { promotedUntil: null, promotedUntilInput: '' })
    }));
  }

  onProductSubmit(event: Event): void {
    event.preventDefault();
    this.saveProduct();
  }

  saveProduct(): void {
    if (this.productSaving()) return;
    const form = this.productForm();
    const validation: Record<string, string[]> = {};
    const addValidation = (field: string, messageKey: TranslationKey) => {
      validation[field] = [this.i18n.t(messageKey)];
    };
    if (form.title.trim().length < 5) addValidation('Title', 'agent.validation.title');
    if (!form.city.trim()) addValidation('City', 'agent.validation.city');
    if (!form.district.trim()) addValidation('District', 'agent.validation.district');
    if (!form.address.trim()) addValidation('Address', 'agent.validation.address');
    if (!form.categoryId) addValidation('CategoryId', 'agent.validation.category');
    if (!Number.isFinite(form.price) || form.price <= 0) addValidation('Price', 'agent.validation.price');
    if (!Number.isFinite(form.areaM2) || form.areaM2 <= 0) addValidation('AreaM2', 'agent.validation.area');
    if (form.dealType === 'Pledge' && (!form.pledgeAmount || form.pledgeAmount <= 0)) {
      validation['PledgeAmount'] = [this.i18n.t('admin.errors.pledgeRequired')];
    }
    if (Object.keys(validation).length) {
      this.productFieldErrors.set(validation);
      this.error.set(this.i18n.t('agent.errors.fixFields'));
      this.focusFirstProductError();
      return;
    }
    const dto: AdminProductCreate = {
      ...form,
      promotedUntil: form.promotedUntilInput ? new Date(form.promotedUntilInput).toISOString() : null,
      expiresAt: form.expiresAtInput ? new Date(form.expiresAtInput).toISOString() : null
    };
    if (dto.isPromoted && (!dto.promotedUntil || new Date(dto.promotedUntil) <= new Date())) {
      this.error.set(this.i18n.t('admin.errors.promotionDate'));
      return;
    }
    if (!window.confirm(this.i18n.format(
      this.productEditingId() ? 'admin.confirm.saveListing' : 'admin.confirm.createListing',
      { title: dto.title }
    ))) return;
    this.productSaving.set(true);
    this.error.set('');
    this.productSuccess.set('');
    this.productFieldErrors.set({});
    const id = this.productEditingId();
    const request = id
      ? this.admin.updateProduct(id, dto)
      : this.admin.createProduct(this.toProductDto(dto));
    request.subscribe({
      next: result => {
        if (id) {
          this.productSaving.set(false);
          this.showProductEditor.set(false);
          this.imageFiles.set([]);
          this.imagePreviews.set([]);
          this.productSuccess.set(this.i18n.t('admin.success.listingUpdated'));
          this.loadProducts(this.page());
          return;
        }

        const createdId = typeof result === 'string' ? result : '';
        const files = this.imageFiles();
        if (files.length && !createdId) {
          this.productSaving.set(false);
          this.error.set(this.i18n.t('admin.errors.listingCreatedMissingImageId'));
          this.loadProducts(1);
          return;
        }
        if (createdId && files.length) {
          this.uploadCreatedListingImages(createdId, files);
          return;
        }

        this.productSaving.set(false);
        this.showProductEditor.set(false);
        this.imageFiles.set([]);
        this.imagePreviews.set([]);
        this.productSuccess.set(this.i18n.t('admin.success.listingCreated'));
        this.loadProducts(1);
      },
      error: error => {
        this.productSaving.set(false);
        this.handleProductSaveError(error);
      }
    });
  }

  private uploadCreatedListingImages(id: string, files: File[]): void {
    this.productEditingId.set(id);
    this.showProductEditor.set(true);
    this.admin.uploadProductImages(id, files).subscribe({
      next: () => {
        this.pendingImageRefreshForCreatedListing.set(true);
        this.refreshCreatedListingDetails(id, files.length);
      },
      error: () => {
        this.productSaving.set(false);
        this.pendingImageUploadForCreatedListing.set(true);
        this.productSuccess.set('');
        this.loadProducts(1);
        this.error.set(this.i18n.t('admin.errors.listingCreatedImageUpload'));
      }
    });
  }

  refreshCreatedListingImages(): void {
    const id = this.productEditingId();
    if (!id || !this.pendingImageRefreshForCreatedListing() || this.productSaving()) return;
    this.productSaving.set(true);
    this.error.set('');
    this.refreshCreatedListingDetails(id, this.imageFiles().length);
  }

  private refreshCreatedListingDetails(id: string, expectedImageCount: number): void {
    this.admin.product(id)
      .pipe(finalize(() => this.productSaving.set(false)))
      .subscribe({
        next: details => {
          const images = details.images ?? [];
          this.productImages.set(images);
          if (images.length < expectedImageCount) {
            this.error.set(this.i18n.t('admin.errors.listingCreatedImageRefresh'));
            return;
          }

          this.productForm.set(this.toEditorForm(details));
          this.pendingImageUploadForCreatedListing.set(false);
          this.pendingImageRefreshForCreatedListing.set(false);
          this.imageFiles.set([]);
          this.imagePreviews.set([]);
          this.error.set('');
          this.productSuccess.set(this.i18n.t('admin.success.listingAndImagesCreated'));
          this.loadProducts(1);
        },
        error: () => this.error.set(this.i18n.t('admin.errors.listingCreatedImageRefresh'))
      });
  }

  private toProductDto(form: AdminProductCreate): AdminProductDto {
    return {
      title: form.title.trim(),
      description: form.description?.trim() || null,
      dealType: form.dealType,
      propertyType: form.propertyType,
      condition: form.condition,
      status: form.status,
      price: form.price,
      currency: form.currency,
      pledgeAmount: form.pledgeAmount,
      deposit: form.deposit,
      areaM2: form.areaM2,
      landAreaM2: form.landAreaM2 ?? null,
      rooms: form.rooms,
      bedrooms: form.bedrooms,
      bathrooms: form.bathrooms ?? null,
      floor: form.floor,
      totalFloors: form.totalFloors,
      yearBuilt: form.yearBuilt ?? null,
      city: form.city.trim(),
      district: form.district.trim(),
      address: form.address.trim(),
      categoryId: form.categoryId
    };
  }

  productFieldMessages(field: string): string[] {
    const normalize = (value: string) => value.replace(/[^a-z0-9]/gi, '').toLowerCase();
    const fieldKey = normalize(field);
    const entry = Object.entries(this.productFieldErrors())
      .find(([key]) => normalize(key) === fieldKey);
    return entry?.[1] ?? [];
  }

  productValidationFields(): Array<{ field: string; messages: string[] }> {
    return Object.entries(this.productFieldErrors()).map(([field, messages]) => ({ field, messages }));
  }

  selectImageFiles(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    input.value = '';
    if (!files.length) return;
    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    if (files.some(file => !allowed.has(file.type) || file.size > 8 * 1024 * 1024)) {
      this.error.set(this.i18n.t('admin.errors.imageType'));
      return;
    }
    const currentFiles = this.imageFiles();
    if (currentFiles.length + files.length + this.productImages().length > 6) {
      this.error.set(this.i18n.t('admin.errors.imageLimit'));
      return;
    }
    if (files.length < 1 || files.length > 6) {
      this.error.set(this.i18n.t('admin.errors.imageCount'));
      return;
    }
    this.error.set('');
    this.imageFiles.set([...currentFiles, ...files]);
    this.imagePreviews.update(previews => [...previews, ...new Array<string>(files.length).fill('')]);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const preview = reader.result;
        if (typeof preview === 'string') {
          const fileIndex = this.imageFiles().indexOf(file);
          if (fileIndex < 0) return;
          this.imagePreviews.update(previews => {
            const updated = [...previews];
            updated[fileIndex] = preview;
            return updated;
          });
        }
      };
      reader.readAsDataURL(file);
    });
  }

  removeImageFile(index: number): void {
    this.imageFiles.update(files => files.filter((_, fileIndex) => fileIndex !== index));
    this.imagePreviews.update(previews => previews.filter((_, previewIndex) => previewIndex !== index));
  }

  uploadImages(): void {
    const id = this.productEditingId();
    const files = this.imageFiles();
    if (!id || !files.length) return;
    this.productSaving.set(true);
    this.error.set('');
    this.admin.uploadProductImages(id, files).subscribe({
      next: images => {
        if (this.pendingImageUploadForCreatedListing()) {
          this.pendingImageUploadForCreatedListing.set(false);
          this.pendingImageRefreshForCreatedListing.set(true);
          this.refreshCreatedListingDetails(id, files.length);
          return;
        }

        this.productImages.update(current => [...current, ...images]);
        this.imageFiles.set([]);
        this.imagePreviews.set([]);
        this.error.set('');
        this.productSaving.set(false);
        this.loadProducts(this.page());
      },
      error: () => {
        this.productSaving.set(false);
        this.error.set(this.i18n.t(
          this.pendingImageUploadForCreatedListing()
            ? 'admin.errors.listingCreatedImageUpload'
            : 'admin.errors.imageUpload'
        ));
      }
    });
  }

  setMainImage(image: AdminProductImage): void {
    const id = this.productEditingId();
    if (!id || image.isMain) return;
    this.admin.setProductMainImage(id, image.id).subscribe({
      next: () => this.productImages.update(images => images.map(item => ({ ...item, isMain: item.id === image.id }))),
      error: () => this.error.set(this.i18n.t('admin.errors.mainImage'))
    });
  }

  deleteImage(image: AdminProductImage): void {
    const id = this.productEditingId();
    if (!id || !window.confirm(this.i18n.t('admin.confirm.deleteImage'))) return;
    this.admin.deleteProductImage(id, image.id).subscribe({
      next: () => this.admin.product(id).subscribe({
        next: details => this.productImages.set(details.images ?? []),
        error: () => this.error.set(this.i18n.t('admin.errors.imageList'))
      }),
      error: () => this.error.set(this.i18n.t('admin.errors.imageDelete'))
    });
  }

  private toEditorForm(details: AdminProductDetails): ProductEditorForm {
    return {
      ...details,
      promotedUntilInput: this.toLocalDateTime(details.promotedUntil),
      expiresAtInput: this.toLocalDateTime(details.expiresAt)
    };
  }

  private clearProductFieldError(field: string): void {
    const normalize = (value: string) => value.replace(/[^a-z0-9]/gi, '').toLowerCase();
    const fieldKey = normalize(field);
    this.productFieldErrors.update(errors => {
      const key = Object.keys(errors).find(candidate => normalize(candidate) === fieldKey);
      if (!key) return errors;
      const { [key]: _removed, ...remaining } = errors;
      return remaining;
    });
  }

  private focusFirstProductError(): void {
    setTimeout(() => {
      const field = this.host.nativeElement.querySelector('[aria-invalid="true"]') as HTMLElement | null;
      if (!field) return;
      const reduceMotion = this.host.nativeElement.ownerDocument.defaultView
        ?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      field.scrollIntoView?.({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      field.focus({ preventScroll: true });
    });
  }

  private handleProductSaveError(error: unknown): void {
    if (error instanceof HttpErrorResponse && typeof error.error === 'object' && error.error !== null) {
      const body = error.error as { message?: unknown; errors?: unknown };
      if (typeof body.errors === 'object' && body.errors !== null) {
        const mapped: Record<string, string[]> = {};
        for (const [field, rawMessages] of Object.entries(body.errors)) {
          const messages = Array.isArray(rawMessages) ? rawMessages : [rawMessages];
          mapped[field] = messages
            .filter((message): message is string => typeof message === 'string' && message.trim().length > 0)
            .map(message => this.i18n.translateServerMessage(message));
        }
        this.productFieldErrors.set(mapped);
        this.focusFirstProductError();
      }

      const serverMessage = typeof body.message === 'string' ? body.message.trim() : '';
      this.error.set(serverMessage
        ? this.i18n.translateServerMessage(serverMessage)
        : this.i18n.apiError(error, 'admin.errors.saveListing'));
      return;
    }

    this.error.set(this.i18n.t('admin.errors.saveListing'));
  }

  private toLocalDateTime(value: string | null): string {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
    return local.toISOString().slice(0, 16);
  }

  createCategory(): void {
    const categoryName = this.newCategoryName().trim();
    if (categoryName.length < 2 || this.savingCategory()) return;
    this.savingCategory.set(true);
    this.error.set('');
    this.admin.createCategory(categoryName)
      .pipe(finalize(() => this.savingCategory.set(false)))
      .subscribe({
        next: () => {
          this.newCategoryName.set('');
          this.loadCategories();
        },
        error: () => this.error.set(this.i18n.t('admin.errors.categoryCreate'))
      });
  }

  beginEditCategory(category: AdminCategory): void {
    this.editingCategoryId.set(category.id);
    this.editedCategoryName.set(category.categoryName);
  }

  saveCategory(category: AdminCategory): void {
    const categoryName = this.editedCategoryName().trim();
    if (categoryName.length < 2 || this.savingCategory()) return;
    this.savingCategory.set(true);
    this.error.set('');
    this.admin.updateCategory(category.id, categoryName)
      .pipe(finalize(() => this.savingCategory.set(false)))
      .subscribe({
        next: () => {
          this.editingCategoryId.set(null);
          this.loadCategories();
        },
        error: () => this.error.set(this.i18n.format('admin.errors.categoryUpdate', { name: category.categoryName }))
      });
  }

  deleteCategory(category: AdminCategory): void {
    if (category.productCount > 0) {
      this.error.set(this.i18n.format('admin.errors.categoryHasListings', { name: category.categoryName }));
      return;
    }
    if (!window.confirm(this.i18n.format('admin.confirm.deleteCategory', { name: category.categoryName }))) return;
    this.savingCategory.set(true);
    this.error.set('');
    this.admin.deleteCategory(category.id)
      .pipe(finalize(() => this.savingCategory.set(false)))
      .subscribe({
        next: () => this.loadCategories(),
        error: () => this.error.set(this.i18n.format('admin.errors.categoryDelete', { name: category.categoryName }))
      });
  }

  pageLabel(): string {
    const start = this.totalCount() ? (this.page() - 1) * PAGE_SIZE + 1 : 0;
    const end = Math.min(this.page() * PAGE_SIZE, this.totalCount());
    return this.i18n.format('common.rangeOf', { start, end, total: this.totalCount() });
  }

  sectionName(section: AdminSection): string {
    switch (section) {
      case 'overview': return this.i18n.t('admin.overview');
      case 'users': return this.i18n.t('admin.users');
      case 'listings': return this.i18n.t('admin.listings');
      case 'categories': return this.i18n.t('admin.categories');
      case 'vip': return this.i18n.t('admin.vipMembers');
    }
  }

  private setUserPage(result: PagedResult<AdminUser>, page: number): void {
    this.users.set(result.items ?? []);
    this.totalCount.set(result.totalCount);
    this.page.set(page);
  }

  private setProductPage(result: PagedResult<AdminProduct>, page: number): void {
    this.products.set(result.items ?? []);
    this.totalCount.set(result.totalCount);
    this.page.set(page);
  }

  private queueSearch(): void {
    this.searchQueries.next({
      section: this.section(),
      search: this.search(),
      role: this.roleFilter(),
      active: this.activeFilter(),
      verified: this.verifiedFilter()
    });
  }
}
