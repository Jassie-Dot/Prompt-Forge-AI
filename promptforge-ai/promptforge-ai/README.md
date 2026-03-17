# ⚡ PromptForge AI v1.0.0

**Professional Prompt Engineering Studio** powered by **OpenAI GPT-4o**.

Generate, enhance, and manage powerful AI prompts for ChatGPT, Midjourney, coding, business, marketing, and more — using the proven ROLE · TASK · CONTEXT · FORMAT · CONSTRAINTS framework.

---

## ✨ Features

- **Prompt Generator** — Select category + describe goal → GPT-4o forges an optimized structured prompt
- **Prompt Enhancer** — Paste any weak prompt → rebuilt with full 5-part structure
- **Prompt Library** — 12 battle-tested prompts across 6 categories, ready to copy
- **Quality Scoring** — AI-assigned 0–100 score with improvement suggestions
- **Copy & Download** — One-click copy or .txt download for every prompt
- **Favorites + History** — Persisted in localStorage between sessions
- **Settings Tab** — Manage OpenAI API key (stored locally, never transmitted)

---

## 🏗 Project Structure

```
promptforge-ai/
├── index.html          ← Standalone frontend (React 18 CDN + CSS vars)
├── server/
│   ├── server.js       ← Express proxy (keeps API key server-side)
│   ├── package.json    ← Server dependencies
│   └── .env.example    ← Copy to .env, add your OpenAI key
├── vercel.json         ← Vercel static deploy config
├── package.json        ← Root npm scripts
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

### Option A — Open Directly (No Install)

1. Open `index.html` in any modern browser
2. Go to **Settings** tab → enter your OpenAI API key (`sk-proj-...`)
3. Start forging prompts!

> Key is saved in `localStorage` — never leaves your browser.

### Option B — Express Server (Production / SaaS)

```bash
cd server
npm install
cp .env.example .env        # Add OPENAI_API_KEY to .env
node server.js              # → http://localhost:3000
```

The frontend auto-uses `/api/generate` when no client-side key is set.

---

## ☁️ Deployment

### Vercel (Static — recommended for Gumroad product)

```bash
npm i -g vercel
vercel              # From project root — detects vercel.json
```

Or: [vercel.com](https://vercel.com) → New Project → Import repo → Deploy.

### Render (Full-Stack with Proxy)

1. New Web Service → connect GitHub repo
2. Root directory: `server` | Build: `npm install` | Start: `node server.js`
3. Add env var: `OPENAI_API_KEY=sk-proj-your-key`

### Local (Development)

```bash
npm run setup       # Install server deps
npm run dev         # Start with nodemon hot-reload
```

---

## 🔑 API Key Options

| Mode | How | Best For |
|---|---|---|
| Client-side | Settings tab in app | Personal use, Gumroad buyers |
| Server-side | `.env` → `OPENAI_API_KEY` | SaaS, shared deployments |

Get your key: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

---

## 🤖 Prompt Structure System

```
ROLE:         Define who the AI should act as
TASK:         Clearly explain the objective
CONTEXT:      Provide detailed background
FORMAT:       Specify how the response should be structured
CONSTRAINTS:  Add limitations and rules
```

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (CDN), vanilla CSS custom properties |
| Backend | Node.js 18+, Express 4 |
| AI | OpenAI GPT-4o, JSON mode |
| Storage | Browser localStorage |
| Fonts | Outfit + Space Mono (Google Fonts) |
| Build | None required — open index.html directly |

---

## 🎨 Customization

**Change accent color** — edit `--amber: #F59E0B` in CSS vars at top of `index.html`

**Add a category** — add to `CATS` array: `{ id:'legal', label:'Legal', icon:'⚖', color:'#818CF8', desc:'...' }`

**Add library prompts** — add to `LIBRARY` array with `id, cat, score, title, desc, prompt`

**Change model** — edit `const OPENAI_MODEL = 'gpt-4o'` (use `gpt-4o-mini` for lower cost)

---

## 📄 License

MIT — Free to use, modify, and resell as a digital product.

*⚡ PromptForge AI — Prompt Engineering Studio*
