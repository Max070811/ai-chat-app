import { useState, useCallback } from 'react';
import type { Message } from '../types';
import { sendMessage } from '../utils/api';
import { getApiKey } from '../utils/storage';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

interface UseChatOptions {
  onAddMessage: (conversationId: string, message: Message) => void;
  onUpdateLastMessage: (conversationId: string, content: string) => void;
}

export function useChat({ onAddMessage, onUpdateLastMessage }: UseChatOptions) {
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = useCallback(
    async (conversationId: string, messages: Message[], userContent: string) => {
      const apiKey = getApiKey();
      if (!apiKey) {
        setError('请先设置 API Key');
        return;
      }

      setError(null);
      setIsStreaming(true);

      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: userContent,
        timestamp: Date.now(),
      };

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
      };

      // Add user message immediately
      onAddMessage(conversationId, userMessage);
      // Add empty assistant message placeholder
      onAddMessage(conversationId, assistantMessage);

      let fullContent = '';

      await sendMessage(
        {
          id: conversationId,
          title: '',
          messages: [...messages, userMessage],
          createdAt: 0,
          updatedAt: 0,
        },
        apiKey,
        (chunk) => {
          fullContent += chunk;
          onUpdateLastMessage(conversationId, fullContent);
        },
        (err) => {
          setError(err);
          setIsStreaming(false);
        },
        () => {
          setIsStreaming(false);
        }
      );
    },
    [onAddMessage, onUpdateLastMessage]
  );

  const clearError = useCallback(() => setError(null), []);

  return {
    send,
    isStreaming,
    error,
    clearError,
  };
}
