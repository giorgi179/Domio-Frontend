import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizationService } from '../../services/localization';
import { AuthService } from '../../services/auth';
import { CookieConsentService } from '../../services/cookie-consent';
import { WhatsAppChooserComponent } from '../shared/whatsapp-chooser';
import { siteContact } from './site-contact';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, WhatsAppChooserComponent],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  readonly i18n = inject(LocalizationService);
  readonly auth = inject(AuthService);
  readonly cookieConsent = inject(CookieConsentService);
  readonly panelPath = computed(
    () => this.auth.panelPathForRole(this.auth.currentRole()) ?? '/auth/account'
  );
  readonly contact = siteContact;
  readonly year = new Date().getFullYear();
}
