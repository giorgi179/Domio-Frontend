import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { LoginResponse } from '../../models/auth';
import { AuthService } from '../../services/auth';
import { LoginComponent } from './login';

describe('LoginComponent role routing', () => {
  let selectedRole: string;
  let fixture: ComponentFixture<LoginComponent>;
  let navigationTarget: string;
  let loginEndpoint: string;

  function loginResponse(role: string): LoginResponse {
    return {
      message: 'ok',
      data: {
        accessToken: 'access-token',
        accessTokenExpiresAt: '2027-01-01T00:00:00Z',
        refreshToken: 'refresh-token',
        refreshTokenExpiresAt: '2027-02-01T00:00:00Z',
        user: {
          id: 'user-id',
          firstName: 'Test',
          lastName: 'User',
          email: 'test@example.com',
          phone: null,
          userIMG: null,
          role
        }
      }
    };
  }

  beforeEach(async () => {
    selectedRole = 'User';
    navigationTarget = '';
    loginEndpoint = '';
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        {
          provide: Router,
          useValue: {
            navigateByUrl: (url: string) => {
              navigationTarget = url;
              return Promise.resolve(true);
            }
          }
        },
        {
          provide: AuthService,
          useValue: {
            login: () => {
              loginEndpoint = 'standard';
              return of(loginResponse(selectedRole));
            },
            adminLogin: () => {
              loginEndpoint = 'admin';
              return of(loginResponse(selectedRole));
            },
            loginWithGoogle: () => of(loginResponse(selectedRole)),
            panelPathForRole: (role: string) => role.toLowerCase() === 'admin'
              ? '/admin'
              : role.toLowerCase() === 'agent'
                ? '/agent'
                : role.toLowerCase() === 'support'
                  ? '/support'
                  : '/auth/account'
          }
        }
      ]
    })
      .overrideComponent(LoginComponent, { set: { template: '' } })
      .compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({
      identifier: 'test@example.com',
      password: 'StrongPass123!'
    });
  });

  it('sends an administrator to the admin panel', () => {
    selectedRole = 'Admin';
    fixture.componentInstance.submit();
    expect(loginEndpoint).toBe('standard');
    expect(navigationTarget).toBe('/admin');
  });

  it('uses the admin login route for a username identifier', () => {
    const identifier = fixture.componentInstance.form.controls.identifier;
    identifier.setValue('configured-admin');
    selectedRole = 'Admin';
    fixture.componentInstance.submit();
    expect(loginEndpoint).toBe('admin');
    expect(navigationTarget).toBe('/admin');
  });

  it('sends an agent to the agent panel', () => {
    selectedRole = 'Agent';
    fixture.componentInstance.submit();
    expect(navigationTarget).toBe('/agent');
  });

  it('sends a regular user to their account', () => {
    fixture.componentInstance.submit();
    expect(navigationTarget).toBe('/auth/account');
  });
});
