import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { GoogleAuthButtonComponent } from './google-auth-button';
import { Language, LocalizationService, TranslationKey } from '../../services/localization';

describe('GoogleAuthButtonComponent', () => {
  let fixtures: ComponentFixture<GoogleAuthButtonComponent>[] = [];
  let originalGoogle: typeof window.google;

  beforeEach(async () => {
    originalGoogle = window.google;
    window.__domioGoogleAuthState = undefined;

    await TestBed.configureTestingModule({
      imports: [GoogleAuthButtonComponent],
      providers: [{
        provide: LocalizationService,
        useValue: {
          language: signal<Language>('ka'),
          t: (key: TranslationKey) => key
        }
      }]
    }).compileComponents();
  });

  afterEach(() => {
    fixtures.forEach(fixture => fixture.destroy());
    fixtures = [];
    window.google = originalGoogle;
    window.__domioGoogleAuthState = undefined;
  });

  it('initializes Google once and routes credentials to the topmost button', async () => {
    let credentialCallback: ((response: { credential: string }) => void) | undefined;
    const google = {
      accounts: {
        id: {
          initialize: vi.fn(options => {
            credentialCallback = options.callback;
          }),
          renderButton: vi.fn()
        }
      }
    };
    window.google = google;

    const first = TestBed.createComponent(GoogleAuthButtonComponent);
    fixtures.push(first);
    first.detectChanges();
    await first.whenStable();

    const second = TestBed.createComponent(GoogleAuthButtonComponent);
    fixtures.push(second);
    second.detectChanges();
    await second.whenStable();

    const firstEmit = vi.spyOn(first.componentInstance.credential, 'emit');
    const secondEmit = vi.spyOn(second.componentInstance.credential, 'emit');

    expect(google.accounts.id.initialize).toHaveBeenCalledTimes(1);
    credentialCallback?.({ credential: 'google-id-token' });
    expect(firstEmit).not.toHaveBeenCalled();
    expect(secondEmit).toHaveBeenCalledWith('google-id-token');

    second.destroy();
    credentialCallback?.({ credential: 'google-id-token-2' });
    expect(firstEmit).toHaveBeenCalledWith('google-id-token-2');
  });
});
