import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AuthService } from '../../services/auth';
import { VerifyComponent } from './verify';

describe('VerifyComponent', () => {
  let component: VerifyComponent;
  let fixture: ComponentFixture<VerifyComponent>;
  let auth: {
    pendingEmail: string;
    verifyEmail: ReturnType<typeof vi.fn>;
    loginAfterVerification: ReturnType<typeof vi.fn>;
    panelPathForRole: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    auth = {
      pendingEmail: 'verify@example.com',
      verifyEmail: vi.fn(() => of({ message: 'verified' })),
      loginAfterVerification: vi.fn(() => of({ data: { user: { role: 'User' } } })),
      panelPathForRole: vi.fn(() => '/auth/account')
    };

    await TestBed.configureTestingModule({
      imports: [VerifyComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: auth }
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(VerifyComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => fixture.destroy());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('logs in and navigates to the account after successful verification', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    component.digits.set(['1', '2', '3', '4', '5', '6']);

    component.submit();

    expect(auth.verifyEmail).toHaveBeenCalledWith('123456');
    expect(auth.loginAfterVerification).toHaveBeenCalledOnce();
    expect(auth.panelPathForRole).toHaveBeenCalledWith('User');
    expect(navigate).toHaveBeenCalledWith('/auth/account');
    expect(component.success()).toBe(true);
    expect(component.error()).toBe('');
  });

  it('does not attempt login when the verification code is rejected', () => {
    auth.verifyEmail.mockReturnValue(throwError(() => new Error('Invalid code')));
    component.digits.set(['1', '2', '3', '4', '5', '6']);

    component.submit();

    expect(auth.loginAfterVerification).not.toHaveBeenCalled();
    expect(component.success()).toBe(false);
    expect(component.error()).not.toBe('');
  });

  it('reports a sign-in failure without treating a verified email as an invalid code', () => {
    auth.loginAfterVerification.mockReturnValue(throwError(() => new Error('Login failed')));
    component.digits.set(['1', '2', '3', '4', '5', '6']);

    component.submit();

    expect(component.success()).toBe(true);
    expect(component.error()).not.toBe('');
  });
});
