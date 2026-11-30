import { Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { LocalizationService } from '../../services/localization';
import { AuthService } from '../../services/auth';
import { GoogleAuthButtonComponent } from '../auth/google-auth-button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, GoogleAuthButtonComponent],
  host: { '[class.modal-mode]': 'modal()' },
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly i18n = inject(LocalizationService);
  readonly modal = input(false);
  readonly close = output<void>();
  readonly form = this.fb.nonNullable.group({
    identifier: ['', [Validators.required, Validators.maxLength(256)]],
    password: ['', [Validators.required, Validators.maxLength(128)]]
  });

  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly serverError = signal('');
  readonly socialError = signal('');

  invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  submit(): void {
    if (this.loading()) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.serverError.set('');

    const { identifier, password } = this.form.getRawValue();
    const normalizedIdentifier = identifier.trim();
    const isPhone = /^[+\d\s().-]+$/.test(normalizedIdentifier)
      && /\d/.test(normalizedIdentifier);
    const usesAdminLogin = !normalizedIdentifier.includes('@') && !isPhone;
    const login = usesAdminLogin
      ? this.auth.adminLogin({ identifier: normalizedIdentifier, password })
      : this.auth.login({ identifier: normalizedIdentifier, password });

    login
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: response => {
          this.close.emit();
          this.navigateForRole(response.data.user.role);
        },
        error: error => this.serverError.set(
          this.i18n.apiError(error, 'errors.login')
        )
      });
  }

  authenticateWithGoogle(idToken: string): void {
    if (this.loading()) return;
    if (!idToken) {
      this.socialError.set(this.i18n.t('errors.googleToken'));
      return;
    }

    this.loading.set(true);
    this.socialError.set('');
    this.auth.loginWithGoogle({ idToken })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: response => {
          this.close.emit();
          this.navigateForRole(response.data.user.role);
        },
        error: error => this.socialError.set(
          this.i18n.apiError(error, 'errors.googleLogin')
        )
      });
  }

  private navigateForRole(role: string | null | undefined): void {
    void this.router.navigateByUrl(this.auth.panelPathForRole(role) ?? '/auth/account');
  }
}
