import { Component, Input, inject } from '@angular/core';
import { LocalizationService } from '../../services/localization';
import { siteContact } from '../footer/site-contact';

@Component({
  selector: 'app-whatsapp-chooser',
  standalone: true,
  templateUrl: './whatsapp-chooser.html',
  styleUrl: './whatsapp-chooser.scss'
})
export class WhatsAppChooserComponent {
  @Input() appearance: 'footer' | 'card' = 'footer';

  readonly i18n = inject(LocalizationService);
  readonly phones = siteContact.phones;

  whatsappHref(number: string): string {
    return `https://wa.me/${number}`;
  }
}
