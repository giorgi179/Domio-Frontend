import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../enviroments/environment.development';
import {
  PagedSupportConversations,
  SupportConversationDetails,
  SupportMessageResult
} from '../models/support';

@Injectable({ providedIn: 'root' })
export class SupportMessagesService {
  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/support/conversations`;

  list(page = 1, pageSize = 20): Observable<PagedSupportConversations> {
    const params = new HttpParams().set('page', page).set('pageSize', pageSize);
    return this.http.get<PagedSupportConversations>(this.api, { params });
  }

  conversation(id: string): Observable<SupportConversationDetails> {
    return this.http.get<SupportConversationDetails>(`${this.api}/${encodeURIComponent(id)}`);
  }

  create(subject: string, message: string): Observable<SupportMessageResult> {
    return this.http.post<SupportMessageResult>(this.api, { subject, message });
  }

  reply(id: string, message: string): Observable<SupportMessageResult> {
    return this.http.post<SupportMessageResult>(
      `${this.api}/${encodeURIComponent(id)}/messages`,
      { message }
    );
  }
}
