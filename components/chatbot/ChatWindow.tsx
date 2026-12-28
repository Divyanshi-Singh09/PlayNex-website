'use client';

import React from 'react';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import type { ChatMessageItem, QuickActionItem } from './types';

interface ChatWindowProps {
  messages: ChatMessageItem[];
  quickActions: QuickActionItem[];
  isTyping: boolean;
  isMinimized: boolean;
  onMinimize: () => void;
  onRestore: () => void;
  onClose: () => void;
  onQuickAction: (action: QuickActionItem) => void;
  onSendMessage: (text: string) => void;
}

export default function ChatWindow({
  messages,
  quickActions,
  isTyping,
  isMinimized,
  onMinimize,
  onRestore,
  onClose,
  onQuickAction,
  onSendMessage,
}: ChatWindowProps) {
  if (isMinimized) {
    return (
      <div
        id="playnex-chat-window"
        className="pnx-chat-minimized"
        role="region"
        aria-label="Minimized PlayNex Assistant"
      >
        <button
          type="button"
          className="pnx-chat-restore-btn"
          onClick={onRestore}
        >
          <span className="pnx-chat-status-dot is-inline" aria-hidden="true" />
          <span>PlayNex Assistant</span>
          <small>Resume chat</small>
        </button>
        <button
          type="button"
          className="pnx-chat-icon-btn"
          onClick={onClose}
          aria-label="Close chat window"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <section
      id="playnex-chat-window"
      className="pnx-chat-window"
      role="dialog"
      aria-modal="false"
      aria-label="PlayNex Assistant chat window"
    >
      <ChatHeader onMinimize={onMinimize} onClose={onClose} />
      <ChatMessages
        messages={messages}
        quickActions={quickActions}
        isTyping={isTyping}
        onQuickAction={onQuickAction}
        onNavigate={onMinimize}
      />
      <ChatInput disabled={isTyping} onSend={onSendMessage} />
      <div className="pnx-chat-footer-note">
        <span>Guided PlayNex assistant</span>
      </div>
    </section>
  );
}
