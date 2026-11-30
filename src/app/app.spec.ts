import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('redirects the root URL to the localized home page', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    expect(router.url).toBe('/auth/home');
  });

  it('keeps the full footer after the registration form in normal page flow', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();

    await router.navigateByUrl('/auth/register');
    fixture.detectChanges();
    expect(fixture.nativeElement.classList.contains('auth-layout')).toBe(false);
    expect(fixture.nativeElement.querySelector('.auth-scroll-area')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-footer').classList.contains('pinned-footer')).toBe(false);
    fixture.destroy();
  });
});
