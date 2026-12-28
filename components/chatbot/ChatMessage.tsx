'use client';

import React from 'react';
import Link from 'next/link';
import type { ChatMessageItem } from './types';
import MascotIcon from './MascotIcon';

interface ChatMessageProps {
  message: ChatMessageItem;
  onNavigate?: () => void;
}

export function TypingIndicator() {
  return (
    <div className="pnx-msg-row is-assistant" aria-live="polite" aria-label="PlayNex Assistant is typing">
      <div className="pnx-msg-mini-avatar" aria-hidden="true">
        <MascotIcon size="sm" />
      </div>
      <div className="pnx-msg-bubble is-assistant is-typing">
        <span className="pnx-typing-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

export default function ChatMessage({ message, onNavigate }: ChatMessageProps) {
  const isUser = message.sender === 'user';

  return (
    <div className={`pnx-msg-row ${isUser ? 'is-user' : 'is-assistant'}`}>
      {!isUser && (
        <div className="pnx-msg-mini-avatar" aria-hidden="true">
          <MascotIcon size="sm" />
        </div>
      )}

      <div className={`pnx-msg-stack ${isUser ? 'is-user' : 'is-assistant'}`}>
        <div className={`pnx-msg-bubble ${isUser ? 'is-user' : 'is-assistant'}`}>
          <p>{message.text}</p>
          {message.link && (
            <Link
              href={message.link.href}
              className="pnx-msg-link"
              onClick={onNavigate}
            >
              {message.link.label} <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>
        <time className="pnx-msg-time">{message.timestamp}</time>
      </div>
    </div>
  );
}
