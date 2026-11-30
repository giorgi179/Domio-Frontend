import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { signal } from '@angular/core';
import { AuthService } from '../../services/auth';
import { SupportMessagesService } from '../../services/support-messages';
import { SupportPanelComponent } from './support-panel';

describe('SupportPanelComponent', () => {
  let fixture: ComponentFixture<SupportPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportPanelComponent],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            isAuthenticated: signal(true),
            currentRole: signal<string | null>('Support'),
            hasValidSession: () => true,
            panelPathForRole: () => '/support',
            getCurrentUser: () => of({
              id: 'support-1',
              name: 'Support Agent',
              email: 'support@example.test',
              role: 'Support'
            })
          }
        },
        {
          provide: SupportMessagesService,
          useValue: {
            list: () => of({ items: [], page: 1, pageSize: 20, totalCount: 0 }),
            conversation: () => of({
              id: 'conversation-1',
              subject: 'Test',
              status: 'Open',
              ownerUserId: 'user-1',
              ownerFirstName: 'Test',
              ownerLastName: 'User',
              ownerEmail: 'test@example.test',
              createdAt: '',
              updatedAt: '',
              messages: []
            }),
            create: () => of(null),
            reply: () => of(null)
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SupportPanelComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('keeps inbox and profile in separate panel sections', () => {
    const component = fixture.componentInstance;
    component.i18n.setLanguage('en');
    fixture.detectChanges();

    expect(component.section()).toBe('inbox');
    component.selectSection('profile');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Support Agent');
    expect(fixture.nativeElement.textContent).toContain('support@example.test');
  });

  it('uses 320px-safe Support and messenger stacking rules', () => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 320 });
    fixture.detectChanges();

    const panel = fixture.nativeElement.querySelector('.panel-layout.support-theme');
    const styles = Array.from(document.querySelectorAll('style'))
      .map(style => style.textContent ?? '')
      .join('\n');

    expect(panel).not.toBeNull();
    expect(panel.querySelector('.sidebar')).not.toBeNull();
    expect(panel.querySelector('.panel-main')).not.toBeNull();
    expect(styles).toContain('max-width: 820px');
    expect(styles).toContain('messenger-grid');
    expect(styles).toContain('max-width: 380px');
  });
});
