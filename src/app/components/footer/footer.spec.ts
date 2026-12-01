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
    const anchors = Array.from(footer.querySelectorAll('a'));
    const links = anchors.map(link => link.getAttribute('href'));

    expect(links).toEqual(expect.arrayContaining(['/about', '/help', '/contact', '/terms', '/privacy', '/cookies']));
    expect(footer.textContent).toContain('Giorgi Meshveliani');
    expect(footer.textContent).toContain('Giorgimeshveliani03@gmail.com');
    expect(footer.textContent).toContain('+995 597 04 00 55');
    expect(footer.textContent).toContain('+995 574 15 18 50');
    expect(links).toContain('https://wa.me/995597040055');
    expect(links).toContain('https://wa.me/995574151850');
  });

  it('reopens cookie preferences from the legal footer section', () => {
    const buttons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'));
    const settings = buttons.find(button => button.textContent?.includes('ქუქი-ფაილების პარამეტრები'));
    expect(settings).toBeTruthy();

    settings?.click();

    expect(fixture.componentInstance.cookieConsent.mode()).toBe('settings');
  });

  it('uses the selected language for its navigation labels', () => {
    fixture.componentInstance.i18n.setLanguage('en');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Explore');
    expect(fixture.nativeElement.textContent).toContain('Privacy policy');
  });

  it('wraps long footer links within their mobile grid columns', () => {
    const email = fixture.nativeElement.querySelector('.footer-group a[href^="mailto:"]') as HTMLAnchorElement;

    expect(email).not.toBeNull();
    expect(getComputedStyle(email).minWidth).toBe('0px');
    expect(getComputedStyle(email).overflowWrap).toBe('anywhere');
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
