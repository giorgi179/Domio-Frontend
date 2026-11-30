import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { finalize, switchMap } from 'rxjs';
import { CurrentUser } from '../../models/auth';
import { AuthService } from '../../services/auth';
import { LocalizationService } from '../../services/localization';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './account.html',
  styleUrl: './account.scss'
})
export class AccountComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly i18n = inject(LocalizationService);
  readonly isAuthenticated = this.auth.isAuthenticated;

  readonly user = signal<CurrentUser | null>(null);
  readonly loading = signal(false);
  readonly refreshing = signal(false);
  readonly loggingOut = signal(false);
  readonly error = signal('');

  readonly panelPath = () => {
    const role = this.user()?.role?.trim().toLowerCase();
    if (role === 'admin') return '/admin';
    if (role === 'agent') return '/agent';
    if (role === 'support') return '/support';
    return null;
  };

  readonly panelLabel = () => {
    const role = this.user()?.role?.trim().toLowerCase();
    if (role === 'admin') return 'account.openAdmin';
    if (role === 'agent') return 'account.openAgent';
    if (role === 'support') return 'account.openSupport';
    return 'account.workspace';
  };

  initials(profile: CurrentUser): string {
    const source = `${profile.name || profile.email || ''}`.trim();
    const parts = source.split(/[\s@]+/).filter(Boolean);
    return (parts.length > 1
      ? `${parts[0][0]}${parts[1][0]}`
      : parts[0]?.slice(0, 2) || 'D').toUpperCase();
  }

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    if (!this.auth.currentSession) {
      void this.router.navigate(['/auth/login']);
      return;
    }

    this.loading.set(true);
    this.error.set('');
    this.auth.getCurrentUser()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: user => this.user.set(user),
        error: error => this.showLoadError(error)
      });
  }

  refreshSession(): void {
    if (this.refreshing() || !this.auth.currentSession) return;

    this.refreshing.set(true);
    this.error.set('');
    this.auth.refreshSession()
      .pipe(
        switchMap(() => this.auth.getCurrentUser()),
        finalize(() => this.refreshing.set(false))
      )
      .subscribe({
        next: user => this.user.set(user),
        error: error => this.showLoadError(error)
      });
  }

  logout(): void {
    if (this.loggingOut()) return;

    this.loggingOut.set(true);
    this.error.set('');
    this.auth.logout()
      .pipe(finalize(() => this.loggingOut.set(false)))
      .subscribe({
        next: () => void this.router.navigate(['/auth/login']),
        error: error => this.error.set(
          this.i18n.apiError(error, 'errors.logout')
        )
      });
  }

  private showLoadError(error: unknown): void {
    if (!this.auth.currentSession) {
      this.error.set(this.i18n.t('errors.sessionExpired'));
      return;
    }
    this.error.set(error instanceof HttpErrorResponse
      ? this.i18n.apiError(error, 'errors.accountLoad')
      : this.i18n.t('errors.accountLoad'));
  }
}
