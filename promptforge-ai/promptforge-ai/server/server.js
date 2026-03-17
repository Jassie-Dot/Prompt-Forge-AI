/**
 * PromptForge AI — Server-Side API Proxy
 * ========================================
 * This Express server acts as a secure proxy between the frontend and OpenAI.
 * Use this when you want to:
 *  - Keep your OpenAI API key server-side (not exposed to the browser)
 *  - Add rate limiting, authentication, or usage tracking
 *  - Deploy as a SaaS product where users don't need their own API key
 *
 * Usage:
 *   npm install
 *   cp .env.example .env   (then fill in your key)
 *   node server.js
 *
 * The frontend's fetch('/api/generate') calls will be forwarded here.
 */

require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const path       = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────────────────────

app.use(express.json({ limit: '1mb' }));

// CORS — allow your deployed frontend origin in production
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || '*',
  methods: ['GET', 'POST', 'OPTIONS'],
}));

// ── Static Files ──────────────────────────────────────────────────────────────

// Serve index.html and any other static assets from the project root
app.use(express.static(path.join(__dirname, '..')));

// ── API Proxy Route ───────────────────────────────────────────────────────────

/**
 * POST /api/generate
 * Proxies the request to OpenAI using the server-side API key.
 * The request body should match the OpenAI Chat Completions format.
 */
app.post('/api/generate', async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: {
        message: 'OPENAI_API_KEY is not set on the server. Check your .env file.',
        type: 'server_error',
      }
    });
  }

  try {
    const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(req.body),
    });

    const data = await openaiRes.json();

    if (!openaiRes.ok) {
      return res.status(openaiRes.status).json(data);
    }

    return res.json(data);

  } catch (err) {
    console.error('[PromptForge] Proxy error:', err.message);
    return res.status(502).json({
      error: {
        message: `Proxy request failed: ${err.message}`,
        type: 'proxy_error',
      }
    });
  }
});

// ── Health Check ──────────────────────────────────────────────────────────────

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'PromptForge AI Proxy',
    version: '1.0.0',
    model: 'gpt-4o',
    keyConfigured: !!process.env.OPENAI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// ── Catch-all: serve index.html for SPA ──────────────────────────────────────

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ── Start ─────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║   ⚡ PromptForge AI Server             ║
  ║   http://localhost:${PORT}               ║
  ║   Model: GPT-4o                        ║
  ║   Key: ${process.env.OPENAI_API_KEY ? '✓ Configured' : '✗ NOT SET — add to .env'}   ║
  ╚════════════════════════════════════════╝
  `);
});
