'use client';

import React from 'react';
import type { QuickActionItem } from './types';

interface QuickActionsProps {
  actions: QuickActionItem[];
  disabled?: boolean;
  onSelect: (action: QuickActionItem) => void;
}

function ActionIcon({ id }: { id: QuickActionItem['id'] }) {
  switch (id) {
    case 'explore':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1z" />
        </svg>
      );
    case 'products':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      );
    case 'partnerships':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 11a4 4 0 1 0-8 0" />
          <path d="M4 20a6 6 0 0 1 12 0" />
          <path d="M19 8v6M22 11h-6" />
        </svg>
      );
    case 'contact':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" />
        </svg>
      );
  }
}

export default function QuickActions({
  actions,
  disabled = false,
  onSelect,
}: QuickActionsProps) {
  return (
    <div className="pnx-quick-actions" role="group" aria-label="Quick conversation options">
      <span className="pnx-quick-label">QUICK OPTIONS</span>
      <div className="pnx-quick-grid">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            className="pnx-quick-btn"
            disabled={disabled}
            onClick={() => onSelect(action)}
          >
            <span className="pnx-quick-icon" aria-hidden="true">
              <ActionIcon id={action.id} />
            </span>
            <span className="pnx-quick-copy">
              <strong>{action.label}</strong>
              <small>{action.description}</small>
            </span>
            <span className="pnx-quick-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
    </div>
  );
}
