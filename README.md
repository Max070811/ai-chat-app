# AI Chat - DeepSeek 聊天机器人

基于 DeepSeek API 的 AI 聊天 PWA 应用，支持安装到手机主屏幕。

## 功能

- 🤖 **DeepSeek AI 对话** - 基于 DeepSeek API（OpenAI 兼容）
- 📝 **Markdown 渲染** - 支持富文本、表格、代码高亮
- 💬 **多轮对话** - 创建、切换、删除对话
- 📱 **PWA 支持** - 可安装到手机/桌面，离线使用
- 🎨 **暗色主题** - 护眼暗色 UI
- 📱 **移动端适配** - 响应式设计，手机体验良好

## 快速开始

### 1. 安装依赖

```bash
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

### 2. 启动开发环境

```bash
npm run dev
```

这会同时启动：
- 前端：http://localhost:5173
- 后端：http://localhost:3001

### 3. 获取 API Key

1. 访问 [DeepSeek Platform](https://platform.deepseek.com/)
2. 注册/登录账号
3. 进入 API Keys 页面创建新 Key
4. 复制 Key，在应用首次启动时粘贴

> 💡 新用户通常有免费额度，详见 [DeepSeek 定价](https://platform.deepseek.com/pricing)

### 4. 构建生产版本

```bash
npm run build
```

构建产物在 `client/dist/` 目录。

## 项目结构

```
ai-chat-app/
├── client/                  # 前端 React + Vite
│   ├── src/
│   │   ├── components/      # React 组件
│   │   ├── hooks/           # 自定义 hooks
│   │   ├── utils/           # 工具函数
│   │   └── types.ts         # 类型定义
│   ├── vite.config.ts       # Vite + PWA 配置
│   └── index.html
├── server/                  # 后端 Express
│   └── src/index.ts         # API 代理服务器（OpenAI 兼容）
└── package.json             # 根配置
```

## 技术栈

- **前端**: React 18 + TypeScript + Vite + Tailwind CSS
- **后端**: Express + OpenAI SDK（指向 DeepSeek API）
- **PWA**: vite-plugin-pwa (Service Worker + Manifest)
- **AI**: DeepSeek API（OpenAI 兼容格式，流式响应）
- **Markdown**: react-markdown + react-syntax-highlighter

## 切换模型

默认使用 `deepseek-chat`（DeepSeek-V3），可在 `server/src/index.ts` 中修改 `MODEL` 变量：

```ts
// DeepSeek-V3（默认，快速对话）
const MODEL = 'deepseek-chat';

// DeepSeek-R1（深度推理）
const MODEL = 'deepseek-reasoner';
```

## 安装为 PWA

### Android
1. 在 Chrome 中打开应用网址
2. 点击地址栏旁的"安装"按钮
3. 或从菜单中选择"添加到主屏幕"

### iOS
1. 在 Safari 中打开应用网址
2. 点击底部"分享"按钮
3. 选择"添加到主屏幕"

### 桌面
1. 在 Chrome/Edge 中打开应用网址
2. 点击地址栏中的"安装"图标
