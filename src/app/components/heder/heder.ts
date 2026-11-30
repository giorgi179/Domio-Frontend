import { Component, computed, ElementRef, HostListener, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Language, LocalizationService, TranslationKey } from '../../services/localization';
import { AuthService } from '../../services/auth';
import { LoginComponent } from '../login/login';


@Component({
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LoginComponent],
  selector: 'app-heder',
  styleUrl: './heder.scss',
  templateUrl: './heder.html',
})
export class Heder implements OnInit {
  readonly i18n = inject(LocalizationService);
  readonly auth = inject(AuthService);
  private readonly host = inject(ElementRef<HTMLElement>);
  readonly panelPath = computed(
    () => this.auth.panelPathForRole(this.auth.currentRole()) ?? '/auth/account'
  );
  readonly menuOpen = signal(false);
  readonly languageMenuOpen = signal(false);
  readonly loginModalOpen = signal(false);
  readonly languageOptions = [
    { value: 'ka', label: 'language.georgian' },
    { value: 'en', label: 'language.english' },
    { value: 'ru', label: 'language.russian' }
  ] as const;

  ngOnInit(): void {
    if (!this.auth.hasValidSession() || this.auth.currentRole()) return;
    this.auth.getCurrentUser().subscribe({
      error: () => console.warn('Could not resolve the signed-in user role for panel navigation.')
    });
  }

  toggleMenu(): void {
    const open = !this.menuOpen();
    if (open) this.closeLanguageMenu();
    this.menuOpen.set(open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  openLoginModal(): void {
    this.closeMenu();
    this.closeLanguageMenu();
    this.loginModalOpen.set(true);
  }

  closeLoginModal(): void {
    this.loginModalOpen.set(false);
  }

  toggleLanguageMenu(): void {
    const open = !this.languageMenuOpen();
    if (open) this.closeMenu();
    this.languageMenuOpen.set(open);
  }

  closeLanguageMenu(): void {
    this.languageMenuOpen.set(false);
  }

  selectLanguage(language: Language): void {
    this.i18n.setLanguage(language);
    this.closeLanguageMenu();
  }

  get selectedLanguageName(): string {
    const labels: Record<Language, TranslationKey> = {
      ka: 'language.georgian',
      en: 'language.english',
      ru: 'language.russian'
    };
    return this.i18n.t(labels[this.i18n.language()]);
  }

  @HostListener('document:click', ['$event'])
  closePopupsOnOutsideClick(event: MouseEvent): void {
    const target = event.target;
    if (!(target instanceof Node)) return;

    const insideHeader = this.host.nativeElement.contains(target);
    const insideLoginModal = this.containsTarget(target, '.login-overlay');
    if (!insideHeader && !insideLoginModal) {
      this.closeMenu();
      this.closeLanguageMenu();
      this.closeLoginModal();
      return;
    }

    if (insideLoginModal && !this.containsTarget(target, '.login-dialog')) {
      this.closeLoginModal();
    }

    if (!insideHeader) return;
    if (!this.containsTarget(target, '.menu-toggle, .primary-nav')) this.closeMenu();
    if (!this.containsTarget(target, '.language-picker')) this.closeLanguageMenu();
  }

  @HostListener('document:keydown.escape')
  closePopupsOnEscape(): void {
    this.closeMenu();
    this.closeLanguageMenu();
    this.closeLoginModal();
  }

  private containsTarget(target: Node, selector: string): boolean {
    return this.host.nativeElement.querySelector(selector)?.contains(target) ?? false;
  }
}
