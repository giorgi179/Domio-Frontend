import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, Output, PLATFORM_ID, ViewChild, effect, inject, signal } from '@angular/core';
import { environment } from '../../enviroments/environment.development';
import { Language, LocalizationService } from '../../services/localization';

interface GoogleCredentialResponse {
  credential: string;
}

interface GoogleIdentityServices {
  accounts: {
    id: {
      initialize(options: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
        context: 'signin' | 'signup';
        ux_mode: 'popup';
      }): void;
      renderButton(
        element: HTMLElement,
        options: {
          type: 'standard';
          theme: 'outline';
          size: 'large';
          text: 'continue_with';
          shape: 'rectangular';
          width: number;
          logo_alignment: 'left';
          locale: Language;
        }
      ): void;
    };
  };
}

interface GoogleAuthState {
  initializedClients: WeakSet<GoogleIdentityServices>;
  credentialHandlers: Set<(response: GoogleCredentialResponse) => void>;
}

declare global {
  interface Window {
    google?: GoogleIdentityServices;
    __domioGoogleAuthState?: GoogleAuthState;
  }
}

let googleScriptLoad: Promise<void> | null = null;

function getGoogleAuthState(): GoogleAuthState {
  if (!window.__domioGoogleAuthState) {
    window.__domioGoogleAuthState = {
      initializedClients: new WeakSet(),
      credentialHandlers: new Set()
    };
  }
  return window.__domioGoogleAuthState;
}

function registerCredentialHandler(
  handler: (response: GoogleCredentialResponse) => void
): () => void {
  const handlers = getGoogleAuthState().credentialHandlers;
  handlers.add(handler);
  return () => handlers.delete(handler);
}

function dispatchCredential(response: GoogleCredentialResponse): void {
  const activeHandler = Array.from(getGoogleAuthState().credentialHandlers).pop();
  activeHandler?.(response);
}

function loadGoogleIdentityServices(): Promise<void> {
  if (window.google) return Promise.resolve();
  if (googleScriptLoad) return googleScriptLoad;

  googleScriptLoad = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Google Identity Services failed to load.'));
    document.head.appendChild(script);
  });

  return googleScriptLoad;
}

@Component({
  selector: 'app-google-auth-button',
  standalone: true,
  templateUrl: './google-auth-button.html',
  styleUrl: './google-auth-button.scss'
})
export class GoogleAuthButtonComponent implements AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  readonly i18n = inject(LocalizationService);
  private destroyed = false;
  private googleReady = false;
  private readonly languageEffect = effect(() => {
    const language = this.i18n.language();
    if (!isPlatformBrowser(this.platformId)) return;
    const google = window.google;
    if (this.googleReady && !this.destroyed && google) this.renderButton(google, language);
  });

  @Input() disabled = false;
  @Input() context: 'signin' | 'signup' = 'signin';
  @Output() credential = new EventEmitter<string>();
  @Output() loadError = new EventEmitter<string>();
  @ViewChild('googleButton', { static: true }) private googleButton!: ElementRef<HTMLDivElement>;

  readonly loading = signal(true);

  ngAfterViewInit(): void {
    this.initialize();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.unregisterCredentialHandler?.();
  }

  private unregisterCredentialHandler: (() => void) | null = null;

  private initialize(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (!environment.googleClientId) {
      this.loading.set(false);
      this.loadError.emit(this.i18n.t('errors.googleClient'));
      return;
    }

    this.unregisterCredentialHandler = registerCredentialHandler(response => {
      if (!response.credential) {
        this.loadError.emit(this.i18n.t('errors.googleToken'));
        return;
      }
      this.credential.emit(response.credential);
    });

    void loadGoogleIdentityServices()
      .then(() => {
        if (this.destroyed) return;
        const google = window.google;
        if (!google) throw new Error('Google Identity Services did not initialize.');

        const initializedClients = getGoogleAuthState().initializedClients;
        if (!initializedClients.has(google)) {
          google.accounts.id.initialize({
            client_id: environment.googleClientId,
            context: this.context,
            ux_mode: 'popup',
            callback: dispatchCredential
          });
          initializedClients.add(google);
        }
        this.googleReady = true;
        this.renderButton(google, this.i18n.language());
      })
      .catch(error => {
        if (this.destroyed) return;
        this.loadError.emit(this.i18n.t('errors.googleLoad'));
        console.error('Google Identity Services initialization failed.', error);
      })
      .finally(() => {
        if (!this.destroyed) this.loading.set(false);
      });
  }

  private renderButton(google: GoogleIdentityServices, locale: Language): void {
    const element = this.googleButton.nativeElement;
    const width = Math.min(400, Math.max(200, Math.floor(element.getBoundingClientRect().width)));
    element.replaceChildren();
    google.accounts.id.renderButton(element, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      text: 'continue_with',
      shape: 'rectangular',
      width,
      logo_alignment: 'left',
      locale
    });
  }
}
