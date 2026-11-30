import { afterRenderEffect, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CookieConsentService, OptionalCookieCategory } from '../../services/cookie-consent';
import { LocalizationService, TranslationKey } from '../../services/localization';

@Component({
  selector: 'app-cookie-consent',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cookie-consent.html',
  styleUrl: './cookie-consent.scss'
})
export class CookieConsentComponent {
  readonly consent = inject(CookieConsentService);
  readonly i18n = inject(LocalizationService);
  readonly optionalCategories: OptionalCookieCategory[] = ['functional', 'analytics', 'marketing'];
  private readonly categoryText: Record<OptionalCookieCategory, { title: TranslationKey; description: TranslationKey }> = {
    functional: {
      title: 'cookies.category.functional',
      description: 'cookies.category.functional.description'
    },
    analytics: {
      title: 'cookies.category.analytics',
      description: 'cookies.category.analytics.description'
    },
    marketing: {
      title: 'cookies.category.marketing',
      description: 'cookies.category.marketing.description'
    }
  };

  @ViewChild('dialog') private dialog?: ElementRef<HTMLDialogElement>;

  constructor() {
    afterRenderEffect(() => {
      const mode = this.consent.mode();
      const dialog = this.dialog?.nativeElement;
      if (!dialog) return;
      if (mode === 'hidden' && dialog.open) {
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
      } else if (mode !== 'hidden' && !dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      }
    });
  }

  acceptAll(): void {
    if (this.consent.acceptAll()) this.syncLanguagePreference();
  }

  rejectOptional(): void {
    if (this.consent.rejectOptional()) this.syncLanguagePreference();
  }

  savePreferences(): void {
    if (this.consent.saveDraft()) this.syncLanguagePreference();
  }

  updateCategory(category: OptionalCookieCategory, event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.consent.updateDraft(category, input.checked);
    }
  }

  categoryTitle(category: OptionalCookieCategory): TranslationKey {
    return this.categoryText[category].title;
  }

  categoryDescription(category: OptionalCookieCategory): TranslationKey {
    return this.categoryText[category].description;
  }

  handleCancel(event: Event): void {
    event.preventDefault();
    this.consent.dismiss();
  }

  private syncLanguagePreference(): void {
    if (this.consent.hasConsent('functional')) this.i18n.persistLanguagePreference();
    else this.i18n.clearLanguagePreference();
  }
}
