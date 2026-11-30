import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { Heder } from './heder';
import { environment } from '../../enviroments/environment.development';
import { AuthSession } from '../../models/auth';
import { AUTH_SESSION_STORAGE_KEY, AUTH_USER_ROLE_STORAGE_KEY, AuthService } from '../../services/auth';
import { authInterceptor } from '../../services/auth.interceptor';

@Component({ standalone: true, template: '' })
class RegistrationRouteStub {}

@Component({ standalone: true, template: '' })
class PageRouteStub {}

describe('Heder', () => {
  let component: Heder;
  let fixture: ComponentFixture<Heder>;

  beforeEach(async () => {
    localStorage.removeItem('app_language');
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
    await TestBed.configureTestingModule({
      imports: [Heder],
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([
          { path: 'auth/register', component: RegistrationRouteStub },
          { path: 'products', component: PageRouteStub },
          { path: 'contact', component: PageRouteStub }
        ]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Heder);
    component = fixture.componentInstance;
    component.i18n.setLanguage('ka');
    await fixture.whenStable();
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    localStorage.removeItem(AUTH_USER_ROLE_STORAGE_KEY);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens the navigation and closes it with Escape', () => {
    fixture.detectChanges();

    const menuButton = fixture.nativeElement.querySelector('.menu-toggle') as HTMLButtonElement;
    const header = fixture.nativeElement.querySelector('header') as HTMLElement;

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');

    menuButton.click();
    fixture.detectChanges();

    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('.primary-nav').classList.contains('is-open')).toBe(true);

    header.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
  });

  it('changes language from the custom picker and closes the options panel', () => {
    fixture.detectChanges();

    const pickerButton = fixture.nativeElement.querySelector('.language-trigger') as HTMLButtonElement;
    pickerButton.click();
    fixture.detectChanges();

    const englishOption = fixture.nativeElement.querySelector('[data-language="en"]') as HTMLButtonElement;
    expect(englishOption.getAttribute('aria-pressed')).toBe('false');

    englishOption.click();
    fixture.detectChanges();

    expect(component.i18n.language()).toBe('en');
    expect(pickerButton.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.nativeElement.querySelector('.language-menu').hidden).toBe(true);
  });

  it('uses flag icons instead of language codes in the picker', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.language-flag svg').length).toBe(3);
    expect(fixture.nativeElement.querySelector('.language-code')).toBeNull();
  });

  it('links to home, all listings, and contact, and opens the login dialog', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.primary-nav a[href="/auth/home"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.primary-nav a[href="/products"]')?.textContent.trim()).toBe('ყველა განცხადება');
    expect(fixture.nativeElement.querySelector('.primary-nav a[href="/contact"]')?.textContent.trim()).toBe('კონტაქტი');
    expect(fixture.nativeElement.querySelector('.primary-nav a[href="/auth/register"]')).toBeNull();

    const loginButton = fixture.nativeElement.querySelector('.nav-login') as HTMLButtonElement;
    loginButton.click();
    fixture.detectChanges();

    expect(loginButton.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('app-login')).not.toBeNull();

    fixture.nativeElement.querySelector('.login-close').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
  });

  it('updates navbar labels when the selected language changes', () => {
    fixture.detectChanges();
    component.i18n.setLanguage('ru');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.primary-nav a[href="/products"]')?.textContent.trim()).toBe('Все объявления');
    expect(fixture.nativeElement.querySelector('.primary-nav a[href="/contact"]')?.textContent.trim()).toBe('Контакты');
  });

  it('navigates to registration from the login dialog', async () => {
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.nav-login').click();
    fixture.detectChanges();
    fixture.nativeElement.querySelector('app-login .foot a').click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/auth/register');
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
  });

  it('shows the signed-in user a link to their role-specific panel instead of login', () => {
    const session: AuthSession = {
      accessToken: 'test-access-token',
      accessTokenExpiresAt: '2027-01-01T00:00:00Z',
      refreshToken: 'test-refresh-token',
      refreshTokenExpiresAt: '2027-01-02T00:00:00Z',
      user: {
        id: 'agent-id',
        firstName: 'Agent',
        lastName: 'Test',
        email: 'agent@example.com',
        phone: null,
        userIMG: null,
        role: 'Agent'
      }
    };
    TestBed.inject(AuthService).login({
      identifier: session.user.email,
      password: 'irrelevant-test-value'
    }).subscribe();
    TestBed.inject(HttpTestingController)
      .expectOne(`${environment.apiUrl}/Auth/login`)
      .flush({ message: 'ok', data: session });
    fixture.detectChanges();

    const panelLink = fixture.nativeElement.querySelector('.nav-login') as HTMLAnchorElement;
    expect(panelLink.getAttribute('href')).toBe('/agent');
    expect(panelLink.textContent.trim()).toBe('ჩემს პანელზე გადასვლა');
    expect(fixture.nativeElement.querySelector('.nav-login button')).toBeNull();
  });
});
