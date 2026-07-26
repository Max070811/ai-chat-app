import { useState, useCallback, useEffect } from 'react';
import type { Conversation, Message } from '../types';
import {
  getConversations,
  saveConversations,
  getActiveConversationId,
  setActiveConversationId,
} from '../utils/storage';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>(() =>
    getConversations<Conversation>()
  );
  const [activeId, setActiveId] = useState<string | null>(() =>
    getActiveConversationId()
  );

  // Persist to localStorage whenever conversations change
  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  // Persist active ID
  useEffect(() => {
    setActiveConversationId(activeId);
  }, [activeId]);

  const activeConversation = conversations.find((c) => c.id === activeId) || null;

  const createConversation = useCallback((): Conversation => {
    const newConv: Conversation = {
      id: generateId(),
      title: '新建对话',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveId(newConv.id);
    return newConv;
  }, []);

  const deleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (activeId === id) {
        const remaining = conversations.filter((c) => c.id !== id);
        setActiveId(remaining.length > 0 ? remaining[0].id : null);
      }
    },
    [activeId, conversations]
  );

  const updateConversation = useCallback(
    (id: string, updates: Partial<Conversation>) => {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, ...updates, updatedAt: Date.now() } : c
        )
      );
    },
    []
  );

  const addMessage = useCallback(
    (conversationId: string, message: Message) => {
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== conversationId) return c;
          // Auto-generate title from first user message
          const title =
            c.messages.length === 0 && message.role === 'user'
              ? message.content.slice(0, 30) + (message.content.length > 30 ? '...' : '')
              : c.title;
          return {
            ...c,
            title,
            messages: [...c.messages, message],
            updatedAt: Date.now(),
          };
        })
      );
    },
    []
  );

  const updateLastMessage = useCallback(
    (conversationId: string, content: string) => {
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== conversationId) return c;
          const messages = [...c.messages];
          if (messages.length > 0) {
            messages[messages.length - 1] = {
              ...messages[messages.length - 1],
              content,
            };
          }
          return { ...c, messages, updatedAt: Date.now() };
        })
      );
    },
    []
  );

  return {
    conversations,
    activeConversation,
    activeId,
    setActiveId,
    createConversation,
    deleteConversation,
    updateConversation,
    addMessage,
    updateLastMessage,
  };
}
