'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import ChatButton from './ChatButton';
import ChatWindow from './ChatWindow';
import {
  QUICK_ACTIONS,
  QUICK_ACTION_REPLIES,
  WELCOME_MESSAGE,
  formatTimestamp,
  getPredefinedReply,
  type PredefinedReply,
} from './responses';
import type { ChatMessageItem, QuickActionItem } from './types';

function createWelcomeMessage(): ChatMessageItem {
  return {
    id: 'welcome-msg',
    sender: 'assistant',
    text: WELCOME_MESSAGE,
    timestamp: formatTimestamp(),
  };
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);

  const replyTimerRef = useRef<number | null>(null);
  const initializedRef = useRef(false);

  // Initialize welcome message on client mount so timestamp matches visitor locale cleanly
  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      setMessages([createWelcomeMessage()]);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  // Allow header/page CTAs (e.g. "Say hello") to open the chatbot
  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      setIsMinimized(false);
      setHasUnread(false);
    };
    window.addEventListener('playnex:open-chat', handleOpenEvent);
    return () => window.removeEventListener('playnex:open-chat', handleOpenEvent);
  }, []);

  // Close/minimize on Escape
  useEffect(() => {
    if (!isOpen || isMinimized) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMinimized(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isMinimized]);

  const queueAssistantReply = useCallback((reply: PredefinedReply) => {
    setIsTyping(true);
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }

    replyTimerRef.current = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: reply.text,
          timestamp: formatTimestamp(),
          link: reply.link,
        },
      ]);
      setIsTyping(false);
      replyTimerRef.current = null;
    }, 680);
  }, []);

  const appendUserAndReply = useCallback(
    (userText: string, reply: PredefinedReply) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `user-${Date.now()}`,
          sender: 'user',
          text: userText,
          timestamp: formatTimestamp(),
        },
      ]);
      queueAssistantReply(reply);
    },
    [queueAssistantReply]
  );

  const handleToggleButton = useCallback(() => {
    if (!isOpen) {
      setIsOpen(true);
      setIsMinimized(false);
      setHasUnread(false);
      return;
    }
    if (isMinimized) {
      setIsMinimized(false);
      setHasUnread(false);
      return;
    }
    setIsOpen(false);
  }, [isOpen, isMinimized]);

  const handleQuickAction = useCallback(
    (action: QuickActionItem) => {
      if (isTyping) return;
      appendUserAndReply(action.label, QUICK_ACTION_REPLIES[action.id]);
    },
    [appendUserAndReply, isTyping]
  );

  const handleSendMessage = useCallback(
    (text: string) => {
      if (isTyping) return;
      const reply = getPredefinedReply(text);
      appendUserAndReply(text, reply);
    },
    [appendUserAndReply, isTyping]
  );

  return (
    <div className="pnx-chat-root">
      {isOpen && (
        <ChatWindow
          messages={messages}
          quickActions={QUICK_ACTIONS}
          isTyping={isTyping}
          isMinimized={isMinimized}
          onMinimize={() => setIsMinimized(true)}
          onRestore={() => setIsMinimized(false)}
          onClose={() => {
            setIsOpen(false);
            setIsMinimized(false);
          }}
          onQuickAction={handleQuickAction}
          onSendMessage={handleSendMessage}
        />
      )}

      <ChatButton
        isOpen={isOpen}
        isMinimized={isMinimized}
        hasUnread={hasUnread}
        onClick={handleToggleButton}
      />
    </div>
  );
}
