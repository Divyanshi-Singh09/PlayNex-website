'use client';

import React, { useEffect, useRef } from 'react';
import ChatMessage, { TypingIndicator } from './ChatMessage';
import QuickActions from './QuickActions';
import type { ChatMessageItem, QuickActionItem } from './types';

interface ChatMessagesProps {
  messages: ChatMessageItem[];
  quickActions: QuickActionItem[];
  isTyping: boolean;
  onQuickAction: (action: QuickActionItem) => void;
  onNavigate?: () => void;
}

export default function ChatMessages({
  messages,
  quickActions,
  isTyping,
  onQuickAction,
  onNavigate,
}: ChatMessagesProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  const showInitialQuickActions = messages.length <= 1;

  return (
    <div className="pnx-chat-body" role="log" aria-live="polite" aria-label="Chat messages">
      {messages.map((msg, idx) => (
        <React.Fragment key={msg.id}>
          <ChatMessage message={msg} onNavigate={onNavigate} />
          {idx === 0 && showInitialQuickActions && (
            <QuickActions
              actions={quickActions}
              disabled={isTyping}
              onSelect={onQuickAction}
            />
          )}
        </React.Fragment>
      ))}

      {!showInitialQuickActions && !isTyping && (
        <div className="pnx-quick-compact" role="group" aria-label="Suggested follow-ups">
          {quickActions.map((action) => (
            <button
              key={action.id}
              type="button"
              className="pnx-quick-chip"
              onClick={() => onQuickAction(action)}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}

      {isTyping && <TypingIndicator />}
      <div ref={endRef} />
    </div>
  );
}
