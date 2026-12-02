import { AfterViewInit, Component, DestroyRef, ElementRef, OnInit, QueryList, ViewChildren, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { Subscription, finalize, interval, switchMap, take, tap } from 'rxjs';
import { AuthService } from '../../services/auth';
import { LocalizationService } from '../../services/localization';

const LEN = 6;
const COOLDOWN = 120;

@Component({
  selector: 'app-verify',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './verify.html',
  styleUrl: './verify.scss'
})
export class VerifyComponent implements OnInit, AfterViewInit {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(LocalizationService);
  private timer?: Subscription;

  @ViewChildren('box') boxes!: QueryList<ElementRef<HTMLInputElement>>;

  readonly email = this.auth.pendingEmail ?? '';
  readonly digits = signal<string[]>(Array(LEN).fill(''));
  readonly seconds = signal(COOLDOWN);
  readonly countdown = computed(() => {
    const value = this.seconds();
    const minutes = Math.floor(value / 60).toString().padStart(2, '0');
    const seconds = (value % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  });
  readonly loading = signal(false);
  readonly resending = signal(false);
  readonly error = signal('');
  readonly success = signal(false);
  readonly complete = computed(() => this.digits().every(d => d !== ''));

  ngOnInit(): void {
    // გვერდის განახლების შემდეგ მონაცემები აღარ არის — ვბრუნდებით რეგისტრაციაზე
    if (!this.email) {
      this.router.navigate(['/auth/register']);
      return;
    }
    this.startTimer();
  }

  ngAfterViewInit(): void {
    this.focus(0);
  }

  private focus(i: number): void {
    this.boxes?.get(i)?.nativeElement.focus();
  }

  private startTimer(): void {
    this.timer?.unsubscribe();
    this.seconds.set(COOLDOWN);
    this.timer = interval(1000)
      .pipe(take(COOLDOWN), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.seconds.update(s => s - 1));
  }

  private setDigit(i: number, v: string): void {
    this.digits.update(d => d.map((x, k) => (k === i ? v : x)));
  }

  onInput(i: number, ev: Event): void {
    const input = ev.target as HTMLInputElement;
    const v = input.value.replace(/\D/g, '').slice(-1);
    input.value = v;
    this.setDigit(i, v);
    this.error.set('');
    if (v && i < LEN - 1) this.focus(i + 1);
    if (this.complete()) this.submit();
  }

  onKeydown(i: number, ev: KeyboardEvent): void {
    if (ev.key === 'Backspace' && !this.digits()[i] && i > 0) {
      this.setDigit(i - 1, '');
      this.boxes.get(i - 1)!.nativeElement.value = '';
      this.focus(i - 1);
    } else if (ev.key === 'ArrowLeft' && i > 0) {
      this.focus(i - 1);
    } else if (ev.key === 'ArrowRight' && i < LEN - 1) {
      this.focus(i + 1);
    }
  }

  onPaste(ev: ClipboardEvent): void {
    const text = (ev.clipboardData?.getData('text') ?? '').replace(/\D/g, '').slice(0, LEN);
    if (!text) return;
    ev.preventDefault();
    const next = Array.from({ length: LEN }, (_, k) => text[k] ?? '');
    this.digits.set(next);
    this.boxes.forEach((b, k) => (b.nativeElement.value = next[k]));
    this.focus(Math.min(text.length, LEN - 1));
    if (this.complete()) this.submit();
  }

  submit(): void {
    if (!this.complete() || this.loading() || this.success()) return;
    this.loading.set(true);
    this.error.set('');

    let verificationSucceeded = false;
    this.auth
      .verifyEmail(this.digits().join(''))
      .pipe(
        tap(() => {
          verificationSucceeded = true;
          this.success.set(true);
        }),
        switchMap(() => this.auth.loginAfterVerification()),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: response => void this.router.navigateByUrl(
          this.auth.panelPathForRole(response.data.user.role) ?? '/auth/account'
        ),
        error: e => this.error.set(this.i18n.apiError(
          e,
          verificationSucceeded ? 'errors.verifiedLogin' : 'errors.codeInvalid'
        ))
      });
  }

  resend(): void {
    if (this.success() || this.resending() || this.seconds() > 0) return;
    this.resending.set(true);
    this.error.set('');
    this.auth.resendCode().pipe(finalize(() => this.resending.set(false))).subscribe({
      next: () => {
        this.digits.set(Array(LEN).fill(''));
        this.boxes.forEach(b => (b.nativeElement.value = ''));
        this.startTimer();
        this.focus(0);
      },
      error: e => this.error.set(this.i18n.apiError(e, 'errors.codeSend'))
    });
  }
}