import { afterNextRender, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Heder } from './components/heder/heder';
import { CookieConsentComponent } from './components/cookie-consent/cookie-consent';
import { CookieConsentService } from './services/cookie-consent';
import { ConsentTrackingService } from './services/consent-tracking';
import { LocalizationService } from './services/localization';
import { SeoService } from './services/seo';

@Component({
  imports: [RouterOutlet, Heder, Footer, CookieConsentComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  readonly i18n = inject(LocalizationService);
  readonly cookieConsent = inject(CookieConsentService);

  constructor() {
    inject(SeoService);
    inject(ConsentTrackingService);
    afterNextRender(() => this.cookieConsent.showInitialPrompt());
  }
}
