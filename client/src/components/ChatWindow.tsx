import { useEffect, useRef } from 'react';
import type { Message } from '../types';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';

interface ChatWindowProps {
  messages: Message[];
  isStreaming: boolean;
  error: string | null;
  onSend: (content: string) => void;
  onClearError: () => void;
}

export default function ChatWindow({
  messages,
  isStreaming,
  error,
  onSend,
  onClearError,
}: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto py-4 scrollbar-thin">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-zinc-500 px-8 text-center">
            <div>
              <div className="text-6xl mb-4">🤖</div>
              <h2 className="text-xl font-semibold text-zinc-300 mb-2">
                开始对话
              </h2>
              <p className="text-sm">发送一条消息来开始与 DeepSeek AI 的对话</p>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              role={msg.role}
              content={msg.content}
              isStreaming={
                isStreaming &&
                msg.role === 'assistant' &&
                msg === messages[messages.length - 1]
              }
            />
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Error banner */}
      {error && (
        <div className="mx-4 mb-2 bg-red-900/50 border border-red-700 rounded-lg px-4 py-2 flex items-center gap-3">
          <span className="text-red-400 text-sm flex-1">{error}</span>
          <button
            onClick={onClearError}
            className="text-red-300 hover:text-red-200 text-sm"
          >
            ✕
          </button>
        </div>
      )}

      {/* Input */}
      <ChatInput onSend={onSend} disabled={isStreaming} />
    </div>
  );
}
