import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth';
import { LocalizationService, TranslationKey } from '../../services/localization';
import { GoogleAuthButtonComponent } from '../auth/google-auth-button';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, GoogleAuthButtonComponent],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly i18n = inject(LocalizationService);

  readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.maxLength(50)]],
    lastName: ['', [Validators.required, Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [
      Validators.required,
      Validators.minLength(12),
      Validators.pattern(/(?=.*[a-z])/),
      Validators.pattern(/(?=.*[A-Z])/),
      Validators.pattern(/(?=.*\d)/),
      Validators.pattern(/(?=.*[^\w\s])/)
    ]],
    terms: [false, Validators.requiredTrue]
  });

  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly serverError = signal('');
  readonly socialError = signal('');

  private readonly strengthLabelKeys: TranslationKey[] = [
    'password.strength0',
    'password.strength1',
    'password.strength2',
    'password.strength3',
    'password.strength4',
    'password.strength5'
  ];

  /** 0–5: სიგრძე, პატარა ასო, დიდი ასო, ციფრი, სპეციალური სიმბოლო */
  get strength(): number {
    const v = this.form.controls.password.value;
    return [
      v.length >= 12,
      /[a-z]/.test(v),
      /[A-Z]/.test(v),
      /\d/.test(v),
      /[^\w\s]/.test(v)
    ].filter(Boolean).length;
  }

  get strengthLabel(): string {
    return this.i18n.t(this.strengthLabelKeys[this.strength]);
  }

  invalid(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.serverError.set('');

    const { terms, ...dto } = this.form.getRawValue();
    this.auth
      .registerAction(dto)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => this.router.navigate(['/auth/verify']),
        error: e => this.serverError.set(this.i18n.apiError(e, 'errors.register'))
      });
  }

  authenticateWithGoogle(idToken: string): void {
    if (this.loading()) return;

    this.loading.set(true);
    this.socialError.set('');
    this.auth.loginWithGoogle({ idToken })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: response => void this.router.navigateByUrl(
          this.auth.panelPathForRole(response.data.user.role) ?? '/auth/account'
        ),
        error: error => this.socialError.set(
          this.i18n.apiError(error, 'errors.googleRegister')
        )
      });
  }
}