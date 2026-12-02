import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { environment } from '../../enviroments/environment.development';
import { AuthService } from '../../services/auth';
import { authInterceptor } from '../../services/auth.interceptor';
import { RegisterComponent } from './register';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  afterEach(() => {
    http.verify();
    sessionStorage.removeItem('auth_pending_email');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sends only the registration DTO, then stores the pending email and opens verification', () => {
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.form.setValue({
      firstName: 'Nino',
      lastName: 'Test',
      email: 'nino@example.com',
      password: 'StrongPass123!',
      terms: true
    });

    component.submit();

    const request = http.expectOne(`${environment.apiUrl}/User/register-action`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      firstName: 'Nino',
      lastName: 'Test',
      email: 'nino@example.com',
      password: 'StrongPass123!'
    });
    request.flush({ message: 'Verification code sent.' });

    expect(TestBed.inject(AuthService).pendingEmail).toBe('nino@example.com');
    expect(navigate).toHaveBeenCalledWith(['/auth/verify']);
    expect(component.loading()).toBe(false);
    expect(component.serverError()).toBe('');
  });

  it('shows the backend error and does not navigate when registration is rejected', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate');
    component.form.setValue({
      firstName: 'Nino',
      lastName: 'Test',
      email: 'nino@example.com',
      password: 'StrongPass123!',
      terms: true
    });

    component.submit();
    http.expectOne(`${environment.apiUrl}/User/register-action`).flush(
      { message: 'Email is already registered.' },
      { status: 400, statusText: 'Bad Request' }
    );

    expect(component.serverError()).not.toBe('');
    expect(navigate).not.toHaveBeenCalled();
    expect(component.loading()).toBe(false);
  });
});
