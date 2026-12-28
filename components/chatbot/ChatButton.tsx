'use client';

import React from 'react';
import MascotIcon from './MascotIcon';

interface ChatButtonProps {
  isOpen: boolean;
  isMinimized: boolean;
  hasUnread: boolean;
  onClick: () => void;
}

export default function ChatButton({
  isOpen,
  isMinimized,
  hasUnread,
  onClick,
}: ChatButtonProps) {
  const expanded = isOpen && !isMinimized;

  return (
    <button
      type="button"
      className={`pnx-chat-fab ${expanded ? 'is-open' : ''}`}
      onClick={onClick}
      aria-label={expanded ? 'Close PlayNex Assistant' : 'Open PlayNex Assistant'}
      aria-expanded={expanded}
      aria-controls="playnex-chat-window"
    >
      <span className="pnx-chat-fab-glow" aria-hidden="true" />
      <span className="pnx-chat-fab-icon" aria-hidden="true">
        {expanded ? (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <MascotIcon size="lg" />
        )}
      </span>
      {hasUnread && !expanded && (
        <span className="pnx-chat-fab-dot" aria-label="New message available" />
      )}
    </button>
  );
}
