import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LocalizationService } from '../../services/localization';
import { siteContact } from '../footer/site-contact';
import { WhatsAppChooserComponent } from '../shared/whatsapp-chooser';
import { SupportMessengerComponent } from '../support-messenger/support-messenger';
import { isSiteInfoPageKey, siteInfoPages, SiteInfoPageContent, SiteInfoPageKey } from './site-info-content';
import { LegalDocument, legalDocuments } from './legal-documents';

@Component({
  selector: 'app-site-info',
  standalone: true,
  imports: [RouterLink, SupportMessengerComponent, WhatsAppChooserComponent],
  templateUrl: './site-info.html',
  styleUrl: './site-info.scss'
})
export class SiteInfoPage {
  readonly i18n = inject(LocalizationService);
  readonly contact = siteContact;
  readonly pageKey: SiteInfoPageKey;
  readonly page: SiteInfoPageContent;
  readonly legalDocument = computed<LegalDocument | null>(() => {
    if (this.pageKey === 'terms' || this.pageKey === 'privacy' || this.pageKey === 'cookies') {
      return legalDocuments[this.pageKey][this.i18n.language()];
    }
    return null;
  });

  constructor() {
    const pageKey = inject(ActivatedRoute).snapshot.data['siteInfoPage'];
    if (!isSiteInfoPageKey(pageKey)) {
      throw new Error(`Unknown site information page: ${String(pageKey)}`);
    }

    this.pageKey = pageKey;
    this.page = siteInfoPages[pageKey];
  }
}
