import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../services/auth';
import { Footer } from './footer';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;
  const authenticated = signal(false);

  afterEach(() => {
    authenticated.set(false);
    localStorage.removeItem('app_language');
  });

  beforeEach(async () => {
    localStorage.removeItem('app_language');
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            isAuthenticated: authenticated,
            currentRole: signal('Customer'),
            panelPathForRole: () => '/auth/account'
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
  });

  it('links to all company information pages and credits the creator', () => {
    const footer = fixture.nativeElement as HTMLElement;
    const links = Array.from(footer.querySelectorAll('a')).map(link => link.getAttribute('href'));

    expect(links).toEqual(expect.arrayContaining(['/about', '/help', '/contact', '/terms', '/privacy']));
    expect(footer.textContent).toContain('Giorgi Meshveliani');
  });

  it('uses the selected language for its navigation labels', () => {
    fixture.componentInstance.i18n.setLanguage('en');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Explore');
    expect(fixture.nativeElement.textContent).toContain('Privacy policy');
  });

  it('hides sign-in and registration calls to action for authenticated users', () => {
    fixture.componentInstance.i18n.setLanguage('en');
    authenticated.set(true);
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(text).not.toContain('Create account');
    expect(text).not.toContain('Log in');
    expect(text).toContain('Go to my panel');
  });
});
