import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { CurrentUser } from '../../models/auth';
import { AuthService } from '../../services/auth';
import { LocalizationService } from '../../services/localization';
import { SupportMessengerComponent } from '../support-messenger/support-messenger';

@Component({
  standalone: true,
  selector: 'app-support-panel',
  imports: [RouterLink, SupportMessengerComponent],
  templateUrl: './support-panel.html',
  styleUrls: ['./panel-shared.scss', './support-panel.scss', './panel-responsive.scss']
})
export class SupportPanelComponent implements OnInit {
  private readonly auth = inject(AuthService);
  readonly i18n = inject(LocalizationService);
  readonly user = signal<CurrentUser | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly section = signal<'inbox' | 'profile'>('inbox');

  selectSection(section: 'inbox' | 'profile'): void {
    this.section.set(section);
  }

  ngOnInit(): void {
    this.auth.getCurrentUser()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: user => this.user.set(user),
        error: () => this.error.set(this.i18n.t('support.errors.load'))
      });
  }
}
