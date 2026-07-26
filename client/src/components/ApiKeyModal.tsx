import { useState } from 'react';
import { getApiKey, setApiKey } from '../utils/storage';

interface ApiKeyModalProps {
  onKeySet: () => void;
}

export default function ApiKeyModal({ onKeySet }: ApiKeyModalProps) {
  const [key, setKey] = useState(getApiKey() || '');
  const [showGuide, setShowGuide] = useState(false);

  const handleSave = () => {
    const trimmed = key.trim();
    if (!trimmed) return;
    setApiKey(trimmed);
    onKeySet();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-md w-full p-6 shadow-2xl">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">🔑</div>
          <h2 className="text-xl font-bold text-zinc-100">设置 API Key</h2>
          <p className="text-sm text-zinc-400 mt-1">
            需要 DeepSeek API Key 才能使用聊天功能
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-zinc-300 mb-2">
            API Key
          </label>
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="sk-..."
            className="w-full bg-zinc-800 text-zinc-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/50 placeholder-zinc-500 text-sm"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          <p className="text-xs text-zinc-500 mt-2">
            Key 仅保存在你的浏览器中，不会上传到服务器
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={!key.trim()}
          className="w-full py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-700 disabled:opacity-50 text-white rounded-xl transition-colors font-medium mb-3"
        >
          开始使用
        </button>

        <button
          onClick={() => setShowGuide(!showGuide)}
          className="w-full text-sm text-purple-400 hover:text-purple-300 transition-colors"
        >
          {showGuide ? '收起' : '如何获取 API Key？'}
        </button>

        {showGuide && (
          <div className="mt-4 p-4 bg-zinc-800 rounded-xl text-sm text-zinc-300 space-y-2">
            <p className="font-medium text-zinc-200">获取 DeepSeek API Key 步骤：</p>
            <ol className="list-decimal pl-4 space-y-1">
              <li>
                访问{' '}
                <a
                  href="https://platform.deepseek.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 underline"
                >
                  platform.deepseek.com
                </a>
              </li>
              <li>注册或登录 DeepSeek 账号</li>
              <li>点击左侧 "API Keys" 菜单</li>
              <li>点击 "创建 API Key" 并复制密钥</li>
              <li>将密钥粘贴到上方输入框</li>
            </ol>
            <p className="text-xs text-zinc-500 mt-2">
              注意：使用 API 会产生费用，请参考 DeepSeek 定价页面。新用户通常有免费额度。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
