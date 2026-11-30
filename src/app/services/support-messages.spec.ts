import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../enviroments/environment.development';
import { SupportMessagesService } from './support-messages';

describe('SupportMessagesService', () => {
  let service: SupportMessagesService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(SupportMessagesService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('uses the paged conversations endpoint and encodes a selected conversation id', () => {
    service.list(2, 20).subscribe();
    const listRequest = http.expectOne(request =>
      request.url === `${environment.apiUrl}/support/conversations` &&
      request.params.get('page') === '2' &&
      request.params.get('pageSize') === '20'
    );
    expect(listRequest.request.method).toBe('GET');
    listRequest.flush({ items: [], page: 2, pageSize: 20, totalCount: 0 });

    service.conversation('conversation/id').subscribe();
    const detailRequest = http.expectOne(
      `${environment.apiUrl}/support/conversations/conversation%2Fid`
    );
    expect(detailRequest.request.method).toBe('GET');
    detailRequest.flush({ id: 'conversation/id', subject: 'Help', messages: [] });
  });

  it('sends only subject/message when creating and only message when replying', () => {
    service.create('Account help', 'Please help me sign in').subscribe();
    const createRequest = http.expectOne(`${environment.apiUrl}/support/conversations`);
    expect(createRequest.request.method).toBe('POST');
    expect(createRequest.request.body).toEqual({
      subject: 'Account help',
      message: 'Please help me sign in'
    });
    expect(createRequest.request.body).not.toHaveProperty('senderEmail');
    expect(createRequest.request.body).not.toHaveProperty('ownerUserId');
    createRequest.flush({
      conversation: { id: 'c1', subject: 'Account help' },
      sentMessage: { id: 'm1', conversationId: 'c1', message: 'Please help me sign in' },
      notificationSent: false,
      notificationError: 'No support recipients'
    });

    service.reply('c1', 'We are checking this').subscribe();
    const replyRequest = http.expectOne(`${environment.apiUrl}/support/conversations/c1/messages`);
    expect(replyRequest.request.method).toBe('POST');
    expect(replyRequest.request.body).toEqual({ message: 'We are checking this' });
    replyRequest.flush({
      conversation: { id: 'c1', subject: 'Account help' },
      sentMessage: { id: 'm2', conversationId: 'c1', message: 'We are checking this' },
      notificationSent: true,
      notificationError: null
    });
  });
});
