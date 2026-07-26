import { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import ApiKeyModal from './components/ApiKeyModal';
import WelcomeScreen from './components/WelcomeScreen';
import { useConversations } from './hooks/useConversations';
import { useChat } from './hooks/useChat';
import { getApiKey } from './utils/storage';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(() => !!getApiKey());

  const {
    conversations,
    activeConversation,
    activeId,
    setActiveId,
    createConversation,
    deleteConversation,
    addMessage,
    updateLastMessage,
  } = useConversations();

  const { send, isStreaming, error, clearError } = useChat({
    onAddMessage: addMessage,
    onUpdateLastMessage: updateLastMessage,
  });

  const handleSend = useCallback(
    (content: string) => {
      if (!activeConversation) return;
      send(activeConversation.id, activeConversation.messages, content);
    },
    [activeConversation, send]
  );

  const handleApiKeySet = useCallback(() => {
    setHasApiKey(true);
    setShowApiKeyModal(false);
  }, []);

  const handleNewConversation = useCallback(() => {
    if (!hasApiKey) {
      setShowApiKeyModal(true);
      return;
    }
    createConversation();
    setSidebarOpen(false);
  }, [hasApiKey, createConversation]);

  const showWelcome = !activeConversation;

  return (
    <div className="h-dvh bg-zinc-950 text-zinc-100 flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        isOpen={sidebarOpen}
        onSelect={setActiveId}
        onNew={handleNewConversation}
        onDelete={deleteConversation}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center gap-3 px-4 py-3 border-b border-zinc-800 bg-zinc-900 flex-shrink-0">
          {/* Hamburger menu */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <h1 className="text-lg font-semibold text-zinc-200 truncate">
            {activeConversation?.title || 'DeepSeek Chat'}
          </h1>

          <div className="flex-1" />

          <button
            onClick={() => setShowApiKeyModal(true)}
            className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            title="API Key 设置"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </header>

        {/* Content */}
        {showWelcome ? (
          <WelcomeScreen
            onCreateConversation={handleNewConversation}
            hasApiKey={hasApiKey}
            onSetApiKey={() => setShowApiKeyModal(true)}
          />
        ) : (
          <ChatWindow
            messages={activeConversation!.messages}
            isStreaming={isStreaming}
            error={error}
            onSend={handleSend}
            onClearError={clearError}
          />
        )}
      </div>

      {/* API Key Modal */}
      {showApiKeyModal && (
        <ApiKeyModal
          onKeySet={handleApiKeySet}
        />
      )}
    </div>
  );
}
