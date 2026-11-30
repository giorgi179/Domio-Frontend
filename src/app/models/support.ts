export interface SupportConversation {
  id: string;
  subject: string;
  status: string;
  ownerUserId: string;
  ownerFirstName: string;
  ownerLastName: string;
  ownerEmail: string;
  createdAt: string;
  updatedAt: string;
  lastMessageAt: string;
  lastMessagePreview: string;
}

export type SupportConversationMetadata = Omit<SupportConversation, 'lastMessagePreview'>;

export interface SupportMessage {
  id: string;
  conversationId: string;
  senderUserId: string;
  senderFirstName: string;
  senderLastName: string;
  senderEmail: string | null;
  senderRole: string;
  message: string;
  createdAt: string;
}

export interface SupportConversationDetails extends SupportConversationMetadata {
  messages: SupportMessage[];
}

export interface PagedSupportConversations {
  items: SupportConversation[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface SupportMessageResult {
  conversation: SupportConversationMetadata;
  sentMessage: SupportMessage;
  notificationSent: boolean;
  notificationError: string | null;
}
