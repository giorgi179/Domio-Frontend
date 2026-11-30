import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { distinctUntilChanged } from 'rxjs';
import { AuthService } from '../../services/auth';
import { LocalizationService } from '../../services/localization';
import { SupportMessagesService } from '../../services/support-messages';
import { SupportConversation, SupportConversationDetails, SupportMessageResult } from '../../models/support';
import { LoginComponent } from '../login/login';

const PAGE_SIZE = 20;

@Component({
  selector: 'app-support-messenger',
  standalone: true,
  imports: [FormsModule, RouterLink, LoginComponent],
  templateUrl: './support-messenger.html',
  styleUrl: './support-messenger.scss'
})
export class SupportMessengerComponent {
  readonly auth = inject(AuthService);
  readonly i18n = inject(LocalizationService);
  private readonly support = inject(SupportMessagesService);
  private readonly destroyRef = inject(DestroyRef);

  readonly isStaffInbox = computed(() =>
    ['admin', 'support'].includes(this.auth.currentRole()?.trim().toLowerCase() ?? '')
  );
  readonly title = computed(() => this.isStaffInbox()
    ? this.i18n.t('supportChat.inbox')
    : this.i18n.t('supportChat.title'));
  readonly conversations = signal<SupportConversation[]>([]);
  readonly selected = signal<SupportConversationDetails | null>(null);
  readonly selectedId = signal<string | null>(null);
  readonly loadingList = signal(true);
  readonly loadingThread = signal(false);
  readonly sending = signal(false);
  readonly page = signal(1);
  readonly pageSize = PAGE_SIZE;
  readonly totalCount = signal(0);
  readonly subject = signal('');
  readonly message = signal('');
  readonly reply = signal('');
  readonly error = signal('');
  readonly notification = signal<{ sent: boolean; reason: string | null } | null>(null);
  readonly loginModalOpen = signal(false);
  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.totalCount() / PAGE_SIZE)));
  private authGeneration = 0;

  constructor() {
    this.auth.hasValidSession();
    toObservable(this.auth.isAuthenticated)
      .pipe(distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe(authenticated => {
        if (authenticated) {
          const generation = ++this.authGeneration;
          this.loadConversations(1, generation);
        } else {
          this.authGeneration++;
          this.conversations.set([]);
          this.selected.set(null);
          this.selectedId.set(null);
          this.totalCount.set(0);
          this.page.set(1);
          this.loadingList.set(false);
          this.loadingThread.set(false);
          this.sending.set(false);
          this.notification.set(null);
          this.error.set('');
        }
      });
  }

  canSend(): boolean {
    return !this.sending() &&
      !!this.subject().trim() &&
      this.subject().trim().length <= 120 &&
      !!this.message().trim() &&
      this.message().trim().length <= 5000;
  }

  canReply(): boolean {
    return !this.sending() && !!this.reply().trim() && this.reply().trim().length <= 5000;
  }

  createConversation(): void {
    if (!this.auth.hasValidSession() || this.isStaffInbox() || !this.canSend()) return;
    const generation = this.authGeneration;
    this.sending.set(true);
    this.error.set('');
    this.notification.set(null);
    this.support.create(this.subject().trim(), this.message().trim())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: result => {
          if (generation !== this.authGeneration || !this.auth.hasValidSession()) return;
          this.sending.set(false);
          this.subject.set('');
          this.message.set('');
          this.setNotification(result);
          this.selected.set({ ...result.conversation, messages: [result.sentMessage] });
          this.selectedId.set(result.conversation.id);
          this.loadConversations(1);
        },
        error: error => {
          if (generation !== this.authGeneration) return;
          this.sending.set(false);
          this.error.set(this.i18n.apiError(error, 'supportChat.errors.create'));
        }
      });
  }

  openConversation(conversation: SupportConversation): void {
    if (!this.auth.hasValidSession()) return;
    const generation = this.authGeneration;
    this.selectedId.set(conversation.id);
    this.selected.set(null);
    this.loadingThread.set(true);
    this.error.set('');
    this.support.conversation(conversation.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: details => {
          if (generation !== this.authGeneration || !this.auth.hasValidSession()) return;
          this.selected.set(details);
          this.loadingThread.set(false);
        },
        error: error => {
          if (generation !== this.authGeneration) return;
          this.loadingThread.set(false);
          this.error.set(this.i18n.apiError(error, 'supportChat.errors.thread'));
        }
      });
  }

  sendReply(): void {
    const conversation = this.selected();
    if (!conversation || !this.auth.hasValidSession() || !this.canReply()) return;
    const generation = this.authGeneration;
    this.sending.set(true);
    this.error.set('');
    this.notification.set(null);
    this.support.reply(conversation.id, this.reply().trim())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: result => {
          if (generation !== this.authGeneration || !this.auth.hasValidSession()) return;
          this.sending.set(false);
          this.reply.set('');
          this.selected.set({
            ...result.conversation,
            messages: [...conversation.messages, result.sentMessage]
          });
          this.setNotification(result);
          this.loadConversations(this.page());
        },
        error: error => {
          if (generation !== this.authGeneration) return;
          this.sending.set(false);
          this.error.set(this.i18n.apiError(error, 'supportChat.errors.reply'));
        }
      });
  }

  changePage(direction: -1 | 1): void {
    const next = this.page() + direction;
    if (next < 1 || next > this.pageCount()) return;
    this.loadConversations(next);
  }

  closeLogin(): void {
    this.loginModalOpen.set(false);
  }

  senderName(firstName: string, lastName: string): string {
    return [firstName, lastName].filter(Boolean).join(' ') || this.i18n.t('supportChat.owner');
  }

  statusLabel(status: string): string {
    if (status === 'Answered') return this.i18n.t('supportChat.statusAnswered');
    if (status === 'Open') return this.i18n.t('supportChat.statusOpen');
    return status;
  }

  formatDate(value: string | null | undefined): string {
    if (!value) return '—';
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '—';
    return new Intl.DateTimeFormat(this.i18n.language(), {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date);
  }

  private loadConversations(page: number, generation = this.authGeneration): void {
    if (!this.auth.hasValidSession()) return;
    this.loadingList.set(true);
    this.error.set('');
    this.support.list(page, PAGE_SIZE)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: result => {
          if (generation !== this.authGeneration || !this.auth.hasValidSession()) return;
          this.conversations.set(result.items ?? []);
          this.page.set(result.page);
          this.totalCount.set(result.totalCount);
          this.loadingList.set(false);
        },
        error: error => {
          if (generation !== this.authGeneration) return;
          this.loadingList.set(false);
          this.error.set(this.i18n.apiError(error, 'supportChat.errors.list'));
        }
      });
  }

  private setNotification(result: SupportMessageResult): void {
    this.notification.set({
      sent: result.notificationSent,
      reason: result.notificationError
    });
  }
}
