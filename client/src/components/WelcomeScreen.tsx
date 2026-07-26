interface WelcomeScreenProps {
  onCreateConversation: () => void;
  hasApiKey: boolean;
  onSetApiKey: () => void;
}

export default function WelcomeScreen({
  onCreateConversation,
  hasApiKey,
  onSetApiKey,
}: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center max-w-md">
        <div className="text-7xl mb-6">🤖</div>
        <h1 className="text-2xl font-bold text-zinc-100 mb-3">
          AI Chat
        </h1>
        <p className="text-zinc-400 mb-8 leading-relaxed">
          基于 DeepSeek API 的智能聊天助手，支持 Markdown 和代码高亮，可安装到手机主屏幕
        </p>

        <div className="space-y-3">
          {!hasApiKey ? (
            <button
              onClick={onSetApiKey}
              className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-colors font-medium"
            >
              🔑 设置 API Key
            </button>
          ) : (
            <button
              onClick={onCreateConversation}
              className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-colors font-medium"
            >
              💬 开始新对话
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 text-center text-xs text-zinc-500">
          <div>
            <div className="text-2xl mb-1">💡</div>
            智能对话
          </div>
          <div>
            <div className="text-2xl mb-1">📝</div>
            Markdown
          </div>
          <div>
            <div className="text-2xl mb-1">📱</div>
            PWA 安装
          </div>
        </div>
      </div>
    </div>
  );
}
