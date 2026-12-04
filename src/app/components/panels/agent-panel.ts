import { Component, ElementRef, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AdminCategory, AdminProduct, AdminProductImage, ListingStatus } from '../../models/admin';
import { ListingVipPackage, WalletProvider } from '../../models/listing-vip';
import { LISTING_CONDITIONS, LISTING_DEAL_TYPES, LISTING_PROPERTY_TYPES, ListingDealType } from '../../models/listing-options';
import { AdminService } from '../../services/admin';
import { ListingVipService } from '../../services/listing-vip';
import { LocalizationService, TranslationKey } from '../../services/localization';
import { CustomSelectComponent, CustomSelectOption } from '../shared/custom-select';

const PAGE_SIZE = 20;
interface AgentListingForm {
  title: string;
  description: string;
  dealType: ListingDealType;
  propertyType: (typeof LISTING_PROPERTY_TYPES)[number];
  condition: (typeof LISTING_CONDITIONS)[number] | null;
  status: ListingStatus;
  price: number;
  currency: 'GEL' | 'USD' | 'EUR';
  pledgeAmount: number | null;
  deposit: number | null;
  areaM2: number;
  landAreaM2: number | null;
  rooms: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  floor: number | null;
  totalFloors: number | null;
  yearBuilt: number | null;
  city: string;
  district: string;
  address: string;
  categoryId: string | null;
}
const DEFAULT_FORM = {
  title: '',
  description: '',
  dealType: 'Sale',
  propertyType: 'Apartment',
  condition: null,
  status: 'Draft' as ListingStatus,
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
  categoryId: null as string | null
} satisfies AgentListingForm;

@Component({
  standalone: true,
  selector: 'app-agent-panel',
  imports: [RouterLink, FormsModule, DecimalPipe, CustomSelectComponent],
  templateUrl: './agent-panel.html',
  styleUrls: ['./panel-shared.scss', './agent-panel.scss', './panel-responsive.scss']
})
export class AgentPanelComponent implements OnInit {
  private readonly admin = inject(AdminService);
  private readonly vip = inject(ListingVipService);
  private readonly host = inject(ElementRef<HTMLElement>);
  readonly i18n = inject(LocalizationService);
  readonly products = signal<AdminProduct[]>([]);
  readonly categories = signal<AdminCategory[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly savingProductId = signal<string | null>(null);
  readonly adding = signal(false);
  readonly section = signal<'workspace' | 'listings' | 'vip'>('workspace');
  readonly success = signal('');
  readonly error = signal('');
  readonly actionNotice = signal('');
  readonly fieldErrors = signal<Record<string, string[]>>({});
  readonly search = signal('');
  readonly page = signal(1);
  readonly pageSize = PAGE_SIZE;
  readonly propertyTypes = LISTING_PROPERTY_TYPES;
  readonly dealTypes = LISTING_DEAL_TYPES;
  readonly conditions = LISTING_CONDITIONS;
  readonly currentYearPlusFive = new Date().getUTCFullYear() + 5;
  readonly totalCount = signal(0);
  readonly form = signal<AgentListingForm>({ ...DEFAULT_FORM });
  readonly vipPackages = signal<ListingVipPackage[]>([]);
  readonly packagesLoading = signal(true);
  readonly walletBalance = signal<{ balance: number; currency: string } | null>(null);
  readonly walletLoading = signal(true);
  readonly selectedListingId = signal('');
  readonly orderProvider = signal<'Wallet' | WalletProvider>('Wallet');
  readonly topUpProvider = signal<WalletProvider>('TBC');
  readonly topUpAmount = signal<number | null>(null);
  readonly topUpAmountText = signal('');
  readonly busyPackageId = signal<string | null>(null);
  readonly topUpSaving = signal(false);
  readonly topUpError = signal('');
  readonly imageFiles = signal<File[]>([]);
  readonly imageUploading = signal(false);
  readonly newlyCreatedListingId = signal('');
  readonly managedListingId = signal('');
  readonly managedListingTitle = signal('');
  readonly managedImages = signal<AdminProductImage[]>([]);
  readonly imagePreviews = signal<string[]>([]);
  private readonly orderKeys = new Map<string, string>();
  private readonly topUpKeys = new Map<string, string>();
  readonly statuses: ListingStatus[] = ['Draft', 'Pending', 'Active', 'Reserved', 'Sold', 'Rented', 'Archived'];
  readonly listingOrderProviders: readonly ('Wallet' | WalletProvider)[] = ['Wallet', 'TBC', 'BOG', 'Other'];
  readonly walletProviders: readonly WalletProvider[] = ['TBC', 'BOG'];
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
    ...this.conditions.map(type => ({ value: type, label: this.i18n.conditionName(type) }))
  ];
  readonly currencyOptions: CustomSelectOption[] = [
    { value: 'GEL', label: 'GEL' },
    { value: 'USD', label: 'USD' },
    { value: 'EUR', label: 'EUR' }
  ];
  readonly categoryOptions = () => [
    { value: '', label: this.i18n.t('agent.selectCategory') },
    ...this.categories().map(category => ({
      value: category.id,
      label: this.i18n.propertyTypeName(category.categoryName)
    }))
  ];
  readonly statusOptions = () => this.statuses.map(status => ({
    value: status,
    label: this.i18n.listingStatusName(status)
  }));
  readonly topUpProviderOptions: CustomSelectOption[] = this.walletProviders.map(provider => ({
    value: provider,
    label: provider === 'TBC'
      ? 'საქართველოს ბანკი · TBC'
      : 'საქართველოს ბანკი · BOG'
  }));
  readonly listingProviderOptions = () => this.listingOrderProviders.map(provider => ({
    value: provider,
    label: provider === 'Wallet'
      ? this.i18n.t('agent.vip.walletProvider')
      : provider
  }));
  readonly vipListingOptions = () => [
    { value: '', label: this.i18n.t('agent.vip.selectListing') },
    ...this.products().map(product => ({
      value: product.id,
      label: `${product.title || this.i18n.t('catalog.untitled')} · ${product.city}`
    }))
  ];

  ngOnInit(): void {
    this.loadListings();
    this.admin.categories().subscribe({
      next: values => this.categories.set(values),
      error: () => this.error.set(this.i18n.t('agent.errors.categories'))
    });
    this.loadVipData();
  }

  selectSection(section: 'workspace' | 'listings' | 'vip'): void {
    this.section.set(section);
    if (section === 'listings') this.loadListings();
    if (section === 'vip') this.loadVipData();
  }

  manageVipFor(product: AdminProduct): void {
    this.selectedListingId.set(product.id);
    this.selectSection('vip');
  }

  toggleAdd(): void {
    this.adding.update(value => !value);
    this.error.set('');
    this.fieldErrors.set({});
    if (!this.adding()) {
      this.imageFiles.set([]);
      this.imagePreviews.set([]);
    }
  }

  selectListingImages(event: Event): void {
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
    if (currentFiles.length + files.length > 6) {
      this.error.set(this.i18n.t('agent.errors.imageCount'));
      return;
    }
    this.error.set('');
    this.imageFiles.set([...currentFiles, ...files]);
    this.imagePreviews.update(previews => [...previews, ...new Array<string>(files.length).fill('')]);
    for (const file of files) {
      const reader = new FileReader();
      reader.onload = () => {
        const preview = reader.result;
        const fileIndex = this.imageFiles().indexOf(file);
        if (typeof preview === 'string' && fileIndex >= 0) {
          this.imagePreviews.update(current => {
            const previews = [...current];
            previews[fileIndex] = preview;
            return previews;
          });
        }
      };
      reader.readAsDataURL(file);
    }
  }

  removeImageFile(index: number): void {
    this.imageFiles.update(files => files.filter((_, fileIndex) => fileIndex !== index));
    this.imagePreviews.update(previews => previews.filter((_, previewIndex) => previewIndex !== index));
  }

  clearListingImages(): void {
    this.imageFiles.set([]);
    this.imagePreviews.set([]);
  }

  openListingImages(product: AdminProduct): void {
    this.managedListingId.set(product.id);
    this.managedListingTitle.set(product.title || this.i18n.t('catalog.untitled'));
    this.imageFiles.set([]);
    this.imagePreviews.set([]);
    this.error.set('');
    this.admin.product(product.id).subscribe({
      next: details => this.managedImages.set(details.images ?? []),
      error: () => this.error.set(this.i18n.t('admin.errors.loadListingDetail'))
    });
  }

  closeListingImages(): void {
    this.managedListingId.set('');
    this.managedListingTitle.set('');
    this.managedImages.set([]);
    this.imageFiles.set([]);
    this.imagePreviews.set([]);
  }

  selectManagedListingImages(event: Event): void {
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
    if (files.length + currentFiles.length + this.managedImages().length > 6) {
      this.error.set(this.i18n.t('admin.errors.imageLimit'));
      return;
    }
    this.error.set('');
    this.imageFiles.set([...currentFiles, ...files]);
    this.imagePreviews.update(previews => [...previews, ...new Array<string>(files.length).fill('')]);
    for (const file of files) {
      const reader = new FileReader();
      reader.onload = () => {
        const preview = reader.result;
        const fileIndex = this.imageFiles().indexOf(file);
        if (typeof preview === 'string' && fileIndex >= 0) {
          this.imagePreviews.update(current => {
            const previews = [...current];
            previews[fileIndex] = preview;
            return previews;
          });
        }
      };
      reader.readAsDataURL(file);
    }
  }

  uploadManagedListingImages(): void {
    const id = this.managedListingId();
    const files = this.imageFiles();
    if (!id || !files.length || this.imageUploading()) return;
    this.imageUploading.set(true);
    this.error.set('');
    this.admin.uploadProductImages(id, files)
      .pipe(finalize(() => this.imageUploading.set(false)))
      .subscribe({
        next: images => {
          this.managedImages.update(current => [...current, ...images]);
          this.imageFiles.set([]);
          this.imagePreviews.set([]);
          this.success.set(this.i18n.t('agent.success.imagesUploaded'));
        },
        error: () => this.error.set(this.i18n.t('admin.errors.imageUpload'))
      });
  }

  setManagedMainImage(image: AdminProductImage): void {
    const id = this.managedListingId();
    if (!id || image.isMain) return;
    this.admin.setProductMainImage(id, image.id).subscribe({
      next: () => this.managedImages.update(images =>
        images.map(item => ({ ...item, isMain: item.id === image.id }))
      ),
      error: () => this.error.set(this.i18n.t('admin.errors.mainImage'))
    });
  }

  deleteManagedImage(image: AdminProductImage): void {
    const id = this.managedListingId();
    if (!id || !window.confirm(this.i18n.t('admin.confirm.deleteImage'))) return;
    this.admin.deleteProductImage(id, image.id).subscribe({
      next: () => this.managedImages.update(images => images.filter(item => item.id !== image.id)),
      error: () => this.error.set(this.i18n.t('admin.errors.imageDelete'))
    });
  }

  uploadCreatedListingImages(): void {
    const id = this.newlyCreatedListingId();
    const files = this.imageFiles();
    if (!id || !files.length || this.imageUploading()) return;
    this.imageUploading.set(true);
    this.error.set('');
    this.admin.uploadProductImages(id, files)
      .pipe(finalize(() => this.imageUploading.set(false)))
      .subscribe({
        next: () => {
          this.success.set(this.i18n.t('agent.success.imagesUploaded'));
          this.imageFiles.set([]);
          this.newlyCreatedListingId.set('');
          this.loadListings(1);
        },
        error: () => this.error.set(this.i18n.t('admin.errors.imageUpload'))
      });
  }

  updateForm<K extends keyof AgentListingForm>(key: K, value: AgentListingForm[K]): void {
    this.clearFieldError(String(key));
    this.error.set('');
    this.form.update(current => ({ ...current, [key]: value }));
  }

  updateOptionalNumber(key: 'landAreaM2' | 'rooms' | 'bedrooms' | 'bathrooms' | 'floor' | 'totalFloors' | 'yearBuilt' | 'pledgeAmount' | 'deposit', value: string): void {
    const parsed = value === '' ? null : Number(value);
    this.updateForm(key, parsed);
  }

  setCondition(value: string): void {
    this.updateForm('condition', value ? value as AgentListingForm['condition'] : null);
  }

  onSearch(value: string): void {
    this.search.set(value);
    this.loadListings(1);
  }

  changePage(direction: -1 | 1): void {
    const next = this.page() + direction;
    if (next < 1 || next > Math.ceil(this.totalCount() / PAGE_SIZE)) return;
    this.loadListings(next);
  }

  createListing(): void {
    const value = this.form();
    if (this.saving()) return;

    const errors: Record<string, string[]> = {};
    const addError = (field: string, key: TranslationKey) => {
      errors[field] = [this.i18n.t(key)];
    };
    if (value.title.trim().length < 5) addError('Title', 'agent.validation.title');
    if (!value.city.trim()) addError('City', 'agent.validation.city');
    if (!value.district.trim()) addError('District', 'agent.validation.district');
    if (!value.address.trim()) addError('Address', 'agent.validation.address');
    if (!value.categoryId) addError('CategoryId', 'agent.validation.category');
    if (!Number.isFinite(value.price) || value.price <= 0) addError('Price', 'agent.validation.price');
    if (!Number.isFinite(value.areaM2) || value.areaM2 <= 0) addError('AreaM2', 'agent.validation.area');
    if (value.dealType === 'Pledge' &&
      (value.pledgeAmount === null || !Number.isFinite(value.pledgeAmount) || value.pledgeAmount <= 0)) {
      addError('PledgeAmount', 'agent.validation.pledgeAmount');
    }

    if (Object.keys(errors).length) {
      this.fieldErrors.set(errors);
      this.error.set(this.i18n.t('agent.errors.fixFields'));
      this.focusFirstInvalidField();
      return;
    }

    this.saving.set(true);
    this.error.set('');
    this.fieldErrors.set({});
    this.success.set('');
    this.admin.createProduct({
      ...value,
      isPromoted: false,
      promotedUntil: null,
      expiresAt: null,
      ownerId: null
    })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: listingId => {
          this.selectedListingId.set(listingId);
          this.newlyCreatedListingId.set(listingId);
          const files = this.imageFiles();
          if (files.length) {
            this.imageUploading.set(true);
            this.admin.uploadProductImages(listingId, files)
              .pipe(finalize(() => this.imageUploading.set(false)))
              .subscribe({
                next: () => {
                  this.success.set(this.i18n.t('agent.success.createdDraftWithPhotos'));
                  this.imageFiles.set([]);
                  this.imagePreviews.set([]);
                  this.newlyCreatedListingId.set('');
                },
                error: () => {
                  this.success.set(this.i18n.t('agent.success.createdDraft'));
                  this.error.set(this.i18n.t('admin.errors.imageUpload'));
                }
              });
          } else {
            this.success.set(this.i18n.t('agent.success.createdDraft'));
            this.newlyCreatedListingId.set('');
          }
          this.form.set({ ...DEFAULT_FORM });
          this.adding.set(false);
          this.section.set('listings');
          this.loadListings(1);
        },
        error: error => this.handleCreateError(error)
      });
  }

  fieldMessages(field: string): string[] {
    const normalize = (value: string) => value.replace(/[^a-z0-9]/gi, '').toLowerCase();
    const fieldKey = normalize(field);
    const entry = Object.entries(this.fieldErrors()).find(([key]) => normalize(key) === fieldKey);
    return entry?.[1] ?? [];
  }

  changeListingStatus(product: AdminProduct, status: ListingStatus, select: CustomSelectComponent): void {
    this.updateStatus(product, status, () => select.setValue(product.status ?? 'Draft'));
  }

  updateStatus(product: AdminProduct, status: ListingStatus, revert?: () => void): void {
    if (status === product.status) return;
    if (status === 'Active' && product.status === 'Draft' && !product.promotionPackageCode) {
      revert?.();
      this.error.set(this.i18n.t('agent.errors.basicRequired'));
      return;
    }
    const title = product.title ?? this.i18n.t('catalog.property');
    const prompt = status === 'Archived'
      ? this.i18n.format('agent.confirm.deactivate', { title })
      : product.status === 'Archived' && status === 'Active'
        ? this.i18n.format('agent.confirm.reactivate', { title })
        : this.i18n.format('agent.confirm.status', { title, status: this.i18n.listingStatusName(status) });
    if (!window.confirm(prompt)) {
      revert?.();
      return;
    }
    this.savingProductId.set(product.id);
    this.error.set('');
    this.admin.setProductStatus(product.id, status)
      .pipe(finalize(() => this.savingProductId.set(null)))
      .subscribe({
        next: () => this.products.update(items =>
          items.map(item => item.id === product.id ? { ...item, status } : item)
        ),
        error: () => {
          revert?.();
          this.error.set(this.i18n.format('agent.errors.listingStatus', { title: product.title ?? product.id }));
        }
      });
  }

  archive(product: AdminProduct): void {
    this.updateStatus(product, product.status === 'Archived' ? 'Active' : 'Archived');
  }

  setTopUpAmount(value: string): void {
    this.topUpError.set('');
    this.error.set('');
    this.topUpAmountText.set(value);
    const normalized = value.trim().replace(',', '.');
    const parsed = normalized === '' ? null : Number(normalized);
    if (normalized !== '' && (!Number.isFinite(parsed) || parsed === null || parsed < 1)) {
      this.topUpError.set(this.i18n.t('agent.errors.topUpAmountMin'));
      this.topUpAmount.set(null);
      return;
    }
    this.topUpAmount.set(parsed);
  }

  buyPackage(packageItem: ListingVipPackage): void {
    const listingId = this.selectedListingId();
    if (!listingId || this.busyPackageId()) return;

    const provider = this.orderProvider();
    const intent = `${listingId}:${packageItem.id}:${provider}`;
    const idempotencyKey = this.orderKeys.get(intent) ?? this.newIdempotencyKey();
    this.orderKeys.set(intent, idempotencyKey);
    this.busyPackageId.set(packageItem.id);
    this.error.set('');
    this.actionNotice.set('');
    this.vip.createListingOrder(listingId, packageItem.id, provider, idempotencyKey)
      .pipe(finalize(() => this.busyPackageId.set(null)))
      .subscribe({
        next: order => {
          this.orderKeys.delete(intent);
          this.actionNotice.set(this.i18n.format(
            order.status === 'Paid' ? 'agent.vip.orderPaid' : 'agent.vip.orderPending',
            { package: order.packageCode, status: order.status }
          ));
          if (order.status === 'Paid') this.loadWallet();
          this.loadListings();
        },
        error: error => this.error.set(error instanceof HttpErrorResponse
          ? this.i18n.apiError(error, 'agent.errors.order')
          : this.i18n.t('agent.errors.order'))
      });
  }

  createTopUp(): void {
    const amount = this.topUpAmount();
    this.topUpError.set('');
    if (this.topUpSaving() || amount === null || !Number.isFinite(amount) || amount < 1) {
      this.topUpError.set(this.i18n.t('agent.errors.topUpAmountMin'));
      return;
    }
    if (!['TBC', 'BOG'].includes(this.topUpProvider())) {
      this.topUpError.set(this.i18n.t('agent.errors.topUpProvider'));
      return;
    }

    const provider = this.topUpProvider();
    const intent = `${amount}:${provider}`;
    const idempotencyKey = this.topUpKeys.get(intent) ?? this.newIdempotencyKey();
    this.topUpKeys.set(intent, idempotencyKey);
    this.topUpSaving.set(true);
    this.error.set('');
    this.actionNotice.set('');
    this.vip.createTopUp(amount, provider, idempotencyKey)
      .pipe(finalize(() => this.topUpSaving.set(false)))
      .subscribe({
        next: topUp => {
          this.topUpKeys.delete(intent);
          this.actionNotice.set(this.i18n.format('agent.vip.topUpPending', {
            amount: topUp.amount,
            currency: topUp.currency,
            status: topUp.status
          }));
        },
        error: error => this.error.set(error instanceof HttpErrorResponse
          ? this.mapTopUpError(error)
          : this.i18n.t('agent.errors.topUp'))
      });
  }

  private mapTopUpError(error: HttpErrorResponse): string {
    if (error.status === 401) return this.i18n.t('agent.errors.topUpAuth');
    if (error.status === 400) return this.i18n.t('agent.errors.topUpAmountMin');
    if (error.status === 0) return this.i18n.t('agent.errors.topUpNetwork');
    return this.i18n.t('agent.errors.topUp');
  }

  pageLabel(): string {
    const first = this.totalCount() ? (this.page() - 1) * PAGE_SIZE + 1 : 0;
    return this.i18n.format('common.rangeOf', {
      start: first,
      end: Math.min(this.page() * PAGE_SIZE, this.totalCount()),
      total: this.totalCount()
    });
  }

  private loadListings(page = this.page()): void {
    this.loading.set(true);
    this.error.set('');
    this.admin.products('', this.search().trim(), page, PAGE_SIZE, true)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: result => {
          this.products.set(result.items ?? []);
          this.totalCount.set(result.totalCount);
          this.page.set(page);
        },
        error: () => this.error.set(this.i18n.t('agent.errors.load'))
      });
  }

  private loadVipData(): void {
    this.packagesLoading.set(true);
    this.vip.packages()
      .pipe(finalize(() => this.packagesLoading.set(false)))
      .subscribe({
        next: packages => this.vipPackages.set([...packages].sort((a, b) => a.sortOrder - b.sortOrder)),
        error: error => this.error.set(error instanceof HttpErrorResponse
          ? this.i18n.apiError(error, 'agent.errors.packages')
          : this.i18n.t('agent.errors.packages'))
      });
    this.loadWallet();
  }

  private loadWallet(): void {
    this.walletLoading.set(true);
    this.vip.wallet()
      .pipe(finalize(() => this.walletLoading.set(false)))
      .subscribe({
        next: balance => this.walletBalance.set(balance),
        error: error => this.error.set(error instanceof HttpErrorResponse
          ? this.i18n.apiError(error, 'agent.errors.wallet')
          : this.i18n.t('agent.errors.wallet'))
      });
  }

  private newIdempotencyKey(): string {
    return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  private clearFieldError(field: string): void {
    const normalize = (value: string) => value.replace(/[^a-z0-9]/gi, '').toLowerCase();
    const fieldKey = normalize(field);
    this.fieldErrors.update(errors => {
      const key = Object.keys(errors).find(candidate => normalize(candidate) === fieldKey);
      if (!key) return errors;
      return Object.fromEntries(Object.entries(errors).filter(([candidate]) => candidate !== key));
    });
  }

  private handleCreateError(error: unknown): void {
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
        this.fieldErrors.set(mapped);
        if (Object.keys(mapped).length) this.focusFirstInvalidField();
      }

      const serverMessage = typeof body.message === 'string' ? body.message.trim() : '';
      this.error.set(serverMessage
        ? this.i18n.translateServerMessage(serverMessage)
        : this.i18n.apiError(error, 'agent.errors.create'));
      return;
    }

    this.error.set(this.i18n.t('agent.errors.create'));
  }

  private focusFirstInvalidField(): void {
    setTimeout(() => {
      const field = this.host.nativeElement.querySelector('[aria-invalid="true"]') as HTMLElement | null;
      if (!field) return;
      const reduceMotion = this.host.nativeElement.ownerDocument.defaultView
        ?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      field.scrollIntoView?.({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      field.focus({ preventScroll: true });
    });
  }
}
