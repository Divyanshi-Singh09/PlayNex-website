'use client';

import React, { useState } from 'react';

interface ChatInputProps {
  disabled?: boolean;
  onSend: (message: string) => void;
}

export default function ChatInput({ disabled = false, onSend }: ChatInputProps) {
  const [value, setValue] = useState('');

  const trimmed = value.trim();
  const canSend = trimmed.length > 0 && !disabled;

  const submit = () => {
    if (!canSend) return;
    onSend(trimmed);
    setValue('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form className="pnx-chat-input-bar" onSubmit={handleSubmit}>
      <label htmlFor="pnx-chat-input" className="sr-only">
        Type your message to PlayNex Assistant
      </label>
      <input
        id="pnx-chat-input"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask about PlayNex..."
        autoComplete="off"
        maxLength={320}
      />
      <button
        type="submit"
        className="pnx-chat-send-btn"
        disabled={!canSend}
        aria-label="Send message"
      >
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 2L11 13" />
          <path d="M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
      </button>
    </form>
  );
}
