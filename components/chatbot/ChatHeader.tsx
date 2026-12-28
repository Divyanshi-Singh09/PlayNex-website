'use client';

import React from 'react';
import { CHATBOT_BRAND } from './responses';
import MascotIcon from './MascotIcon';

interface ChatHeaderProps {
  onMinimize: () => void;
  onClose: () => void;
}

export default function ChatHeader({ onMinimize, onClose }: ChatHeaderProps) {
  return (
    <header className="pnx-chat-header">
      <div className="pnx-chat-identity">
        <div className="pnx-chat-avatar" aria-hidden="true">
          <MascotIcon size="md" />
          <span className="pnx-chat-status-dot" />
        </div>

        <div className="pnx-chat-title-group">
          <div className="pnx-chat-title-row">
            <h2>{CHATBOT_BRAND.name}</h2>
            <span className="pnx-chat-online-badge">{CHATBOT_BRAND.status}</span>
          </div>
          <p>{CHATBOT_BRAND.tagline}</p>
        </div>
      </div>

      <div className="pnx-chat-header-actions">
        <button
          type="button"
          className="pnx-chat-icon-btn"
          onClick={onMinimize}
          aria-label="Minimize chat window"
          title="Minimize"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M5 12h14" />
          </svg>
        </button>
        <button
          type="button"
          className="pnx-chat-icon-btn"
          onClick={onClose}
          aria-label="Close chat window"
          title="Close"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
