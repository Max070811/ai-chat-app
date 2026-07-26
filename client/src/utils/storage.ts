const API_KEY_STORAGE_KEY = 'ai-chat-api-key';
const CONVERSATIONS_STORAGE_KEY = 'ai-chat-conversations';
const ACTIVE_CONVERSATION_KEY = 'ai-chat-active-conversation';

export function getApiKey(): string | null {
  return localStorage.getItem(API_KEY_STORAGE_KEY);
}

export function setApiKey(key: string): void {
  localStorage.setItem(API_KEY_STORAGE_KEY, key);
}

export function removeApiKey(): void {
  localStorage.removeItem(API_KEY_STORAGE_KEY);
}

export function getConversations<T>(): T[] {
  try {
    const raw = localStorage.getItem(CONVERSATIONS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveConversations<T>(conversations: T[]): void {
  localStorage.setItem(
    CONVERSATIONS_STORAGE_KEY,
    JSON.stringify(conversations)
  );
}

export function getActiveConversationId(): string | null {
  return localStorage.getItem(ACTIVE_CONVERSATION_KEY);
}

export function setActiveConversationId(id: string | null): void {
  if (id) {
    localStorage.setItem(ACTIVE_CONVERSATION_KEY, id);
  } else {
    localStorage.removeItem(ACTIVE_CONVERSATION_KEY);
  }
}
