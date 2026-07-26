import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// DeepSeek models: 'deepseek-chat' (V3) or 'deepseek-reasoner' (R1)
const MODEL = 'deepseek-chat';

app.use(cors());
app.use(express.json());

// Serve static files from client build in production
const clientDistPath = path.resolve(__dirname, '../../client/dist');
app.use(express.static(clientDistPath));

// Proxy chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, apiKey } = req.body;

    if (!apiKey) {
      res.status(400).json({ error: 'API Key is required' });
      return;
    }

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: 'Messages array is required' });
      return;
    }

    const client = new OpenAI({
      apiKey,
      baseURL: 'https://api.deepseek.com/v1',
    });

    // Set up SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

    const stream = await client.chat.completions.create({
      model: MODEL,
      max_tokens: 4096,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ text: content })}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error: any) {
    console.error('Chat error:', error);
    const message = error?.message || 'Internal server error';
    if (!res.headersSent) {
      res.status(500).json({ error: message });
    } else {
      res.write(
        `data: ${JSON.stringify({ error: message })}\n\n`
      );
      res.end();
    }
  }
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// SPA fallback - serve index.html for any non-API route
app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
