import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Heder } from './components/heder/heder';
import { LocalizationService } from './services/localization';
import { SeoService } from './services/seo';

@Component({
  imports: [RouterOutlet, Heder, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  readonly i18n = inject(LocalizationService);

  constructor() {
    inject(SeoService);
  }
}
