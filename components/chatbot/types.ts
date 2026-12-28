export type MessageSender = 'user' | 'assistant';

export type QuickActionId =
  | 'explore'
  | 'products'
  | 'partnerships'
  | 'contact';

export interface QuickActionItem {
  id: QuickActionId;
  label: string;
  description: string;
}

export interface ChatLink {
  label: string;
  href: string;
}

export interface ChatMessageItem {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  link?: ChatLink;
}
