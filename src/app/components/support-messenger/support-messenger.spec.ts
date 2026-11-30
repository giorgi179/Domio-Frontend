import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../../services/auth';
import { SupportMessagesService } from '../../services/support-messages';
import { SupportMessengerComponent } from './support-messenger';

describe('SupportMessengerComponent', () => {
  let fixture: ComponentFixture<SupportMessengerComponent>;
  let authenticated: ReturnType<typeof signal<boolean>>;
  let role: ReturnType<typeof signal<string | null>>;
  let list: ReturnType<typeof vi.fn>;
  let create: ReturnType<typeof vi.fn>;
  let reply: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    authenticated = signal(false);
    role = signal<string | null>('Customer');
    list = vi.fn(() => of({ items: [], page: 1, pageSize: 20, totalCount: 0 }));
    create = vi.fn(() => of({
      conversation: {
        id: 'conversation-1',
        subject: 'Account help',
        status: 'Open',
        ownerUserId: 'user-1',
        ownerFirstName: 'Ada',
        ownerLastName: 'Lovelace',
        ownerEmail: 'ada@example.test',
        createdAt: '2026-11-29T10:00:00Z',
        updatedAt: '2026-11-29T10:00:00Z',
        lastMessageAt: '2026-11-29T10:00:00Z'
      },
      sentMessage: {
        id: 'message-1',
        conversationId: 'conversation-1',
        senderUserId: 'user-1',
        senderFirstName: 'Ada',
        senderLastName: 'Lovelace',
        senderEmail: 'ada@example.test',
        senderRole: 'Customer',
        message: 'Please help me sign in',
        createdAt: '2026-11-29T10:00:00Z'
      },
      notificationSent: false,
      notificationError: 'No active support recipients'
    }));
    reply = vi.fn(() => of({
      conversation: {
        id: 'conversation-1',
        subject: 'Account help',
        status: 'Answered',
        ownerUserId: 'user-1',
        ownerFirstName: 'Ada',
        ownerLastName: 'Lovelace',
        ownerEmail: 'ada@example.test',
        createdAt: '2026-11-29T10:00:00Z',
        updatedAt: '2026-11-29T10:05:00Z',
        lastMessageAt: '2026-11-29T10:05:00Z'
      },
      sentMessage: {
        id: 'message-2',
        conversationId: 'conversation-1',
        senderUserId: 'support-1',
        senderFirstName: 'Support',
        senderLastName: 'Agent',
        senderEmail: 'support@example.test',
        senderRole: 'Support',
        message: 'We can help',
        createdAt: '2026-11-29T10:05:00Z'
      },
      notificationSent: true,
      notificationError: null
    }));

    await TestBed.configureTestingModule({
      imports: [SupportMessengerComponent],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            isAuthenticated: authenticated,
            currentRole: role,
            hasValidSession: () => authenticated(),
            panelPathForRole: () => '/auth/account'
          }
        },
        {
          provide: SupportMessagesService,
          useValue: {
            list,
            create,
            reply,
            conversation: () => of({
              id: 'conversation-1',
              subject: 'Account help',
              status: 'Open',
              ownerUserId: 'user-1',
              ownerFirstName: 'Ada',
              ownerLastName: 'Lovelace',
              ownerEmail: 'ada@example.test',
              createdAt: '2026-11-29T10:00:00Z',
              updatedAt: '2026-11-29T10:00:00Z',
              lastMessageAt: '2026-11-29T10:00:00Z',
              messages: []
            })
          }
        }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(SupportMessengerComponent);
    fixture.componentInstance.i18n.setLanguage('en');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('requires sign-in before exposing messaging and opens the existing login dialog', () => {
    expect(list).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain('Sign in required');
    expect(fixture.nativeElement.querySelector('textarea')).toBeNull();

    fixture.nativeElement.querySelector('.messenger-primary').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.messenger-login-overlay')).not.toBeNull();
  });

  it('creates a registered user conversation without sending client identity and surfaces delivery failure', async () => {
    authenticated.set(true);
    fixture.detectChanges();
    await fixture.whenStable();
    const component = fixture.componentInstance;
    component.subject.set('Account help');
    component.message.set('Please help me sign in');
    component.createConversation();
    fixture.detectChanges();

    expect(create).toHaveBeenCalledWith('Account help', 'Please help me sign in');
    expect(list).toHaveBeenCalled();
    expect(component.notification()).toEqual({
      sent: false,
      reason: 'No active support recipients'
    });
    expect(fixture.nativeElement.textContent).toContain('Message saved, but the email notification could not be sent.');
  });

  it('shows registered sender identity in the Support inbox', async () => {
    role.set('Support');
    list.mockImplementation(() => of({
      items: [{
        id: 'conversation-1',
        subject: 'Account help',
        status: 'Open',
        ownerUserId: 'user-1',
        ownerFirstName: 'Ada',
        ownerLastName: 'Lovelace',
        ownerEmail: 'ada@example.test',
        createdAt: '2026-11-29T10:00:00Z',
        updatedAt: '2026-11-29T10:00:00Z',
        lastMessageAt: '2026-11-29T10:00:00Z',
        lastMessagePreview: 'Please help me sign in'
      }],
      page: 1,
      pageSize: 20,
      totalCount: 1
    }));
    authenticated.set(true);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Ada Lovelace');
    expect(fixture.nativeElement.textContent).toContain('ada@example.test');
    expect(fixture.nativeElement.querySelector('.messenger-compose')).toBeNull();
  });
});
