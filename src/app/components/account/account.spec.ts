import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthTokens } from '../../models/auth';
import { AUTH_SESSION_STORAGE_KEY, AuthService } from '../../services/auth';
import { authInterceptor } from '../../services/auth.interceptor';
import { environment } from '../../enviroments/environment.development';
import { AccountComponent } from './account';

describe('AccountComponent', () => {
  let fixture: ComponentFixture<AccountComponent>;
  let http: HttpTestingController;

  const session: AuthTokens = {
    accessToken: 'access-token',
    accessTokenExpiresAt: '2027-01-01T00:00:00Z',
    refreshToken: 'refresh-token',
    refreshTokenExpiresAt: '2027-02-01T00:00:00Z'
  };

  beforeEach(async () => {
    localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session));
    await TestBed.configureTestingModule({
      imports: [AccountComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AccountComponent);
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
  });

  it('does not claim the account is verified or suggest login when the API is unavailable', () => {
    http.expectOne(`${environment.apiUrl}/Auth/me`)
      .flush({ message: 'Backend unavailable' }, { status: 502, statusText: 'Bad Gateway' });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).not.toContain('სისტემაში შესული ხართ.');
    expect(fixture.nativeElement.querySelector('.account-link')).toBeNull();
    expect(TestBed.inject(AuthService).currentSession).toEqual(session);
  });

  it('keeps the session when logout fails instead of treating it as successful', () => {
    http.expectOne(`${environment.apiUrl}/Auth/me`)
      .flush({ message: 'Backend unavailable' }, { status: 502, statusText: 'Bad Gateway' });
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('.account-button:not(.secondary-btn)') as HTMLButtonElement).click();
    http.expectOne(`${environment.apiUrl}/Auth/logout`)
      .flush({ message: 'Backend unavailable' }, { status: 502, statusText: 'Bad Gateway' });
    fixture.detectChanges();

    expect(TestBed.inject(AuthService).currentSession).toEqual(session);
    expect(fixture.nativeElement.querySelector('.account-error')).not.toBeNull();
  });

  it('allows retrying session refresh before the current-user lookup succeeds', () => {
    http.expectOne(`${environment.apiUrl}/Auth/me`)
      .flush({ message: 'Backend unavailable' }, { status: 502, statusText: 'Bad Gateway' });
    fixture.detectChanges();

    const refreshButton = fixture.nativeElement.querySelector('.secondary-btn') as HTMLButtonElement;
    expect(refreshButton.disabled).toBe(false);
    refreshButton.click();

    const refreshRequest = http.expectOne(`${environment.apiUrl}/Auth/refresh`);
    expect(refreshRequest.request.body).toEqual({ refreshToken: session.refreshToken });
    refreshRequest.flush({ message: 'Backend unavailable' }, { status: 502, statusText: 'Bad Gateway' });
    fixture.detectChanges();

    expect(TestBed.inject(AuthService).currentSession).toEqual(session);
    expect(fixture.nativeElement.querySelector('.account-error')).not.toBeNull();
  });
});
