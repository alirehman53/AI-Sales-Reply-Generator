# ◈ SalesReply AI — AI Sales Reply Generator

> Paste any customer message. Get a high-converting, human-sounding reply in seconds.
> Built with Next.js + Gemini 1.5 Flash.

---

## 🧱 Stack

| Layer    | Tech                      |
|----------|---------------------------|
| Frontend | Next.js 14 (App Router)   |
| Backend  | Next.js API Routes        |
| AI Model | Gemini 1.5 Flash (Google) |
| Database | ❌ None (for now)         |
| Styling  | Pure CSS-in-JS (no libs)  |

---

## 🚀 Quick Start

### 1. Clone / download this project

```bash
git clone <your-repo-url>
cd ai-sales-reply
```

### 2. Install dependencies

```bash
npm install
# or
pnpm install
```

### 3. Set up your Gemini API Key

Copy the example env file:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in your key:

```env
GEMINI_API_KEY=your_actual_key_here
```

👉 Get a **free** Gemini API key at: https://aistudio.google.com/app/apikey

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
ai-sales-reply/
│
├── app/
│   ├── layout.tsx              ← Root layout + metadata
│   ├── page.tsx                ← Main UI (the full app)
│   ├── globals.css             ← Design system + CSS variables
│   └── api/
│       └── generate/
│           └── route.ts        ← POST /api/generate (backend)
│
├── components/
│   ├── ToneSelector.tsx        ← 4 tone buttons (professional/friendly/urgent/soft)
│   ├── NicheSelector.tsx       ← Pill buttons for business context
│   ├── ReplyOutput.tsx         ← Animated output card with skeleton loader
│   ├── CopyButton.tsx          ← Copy-to-clipboard with confirmation animation
│   ├── HistoryPanel.tsx        ← Session history of generated replies
│   └── CharCounter.tsx         ← Live character count with color warnings
│
├── lib/
│   ├── prompts.ts              ← MASTER PROMPT + tone/niche injection logic
│   ├── gemini.ts               ← Gemini API client (thin wrapper)
│   └── types.ts                ← Shared TypeScript types
│
├── .env.local.example          ← Copy to .env.local and fill in your key
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🧠 How the AI Works

### The Flow

```
User types message
  → Chooses tone (professional / friendly / urgent / soft)
  → Chooses niche (general / e-commerce / SaaS / service)
    → POST /api/generate
      → buildSalesPrompt() injects tone + niche context
        → callLLM() hits Gemini 1.5 Flash API
          → Reply returned → displayed in UI
```

### The Master Prompt (lib/prompts.ts)

The prompt uses structured sections for maximum AI instruction clarity:

- **Role definition** — "expert conversational sales copywriter"
- **Tone injection** — specific wording style per tone selected
- **Niche injection** — business-specific context
- **Strict rules** — prevents robotic/filler language
- **Sales techniques** — urgency, social proof, CTA
- **Output format** — reply text only, no preamble

### Gemini Config

```ts
temperature: 0.85   // Creative but not wild
topP: 0.92          // Diverse but controlled
maxOutputTokens: 256 // Short, punchy replies
```

---

## 🎨 UI Features

- **Dark editorial design** — gold accents, Playfair Display headings, IBM Plex Mono labels
- **Tone Selector** — 4 distinct styles that alter the prompt and AI behavior
- **Niche Selector** — adds business context to every reply
- **Skeleton loader** — shimmer animation while generating
- **Copy button** — one-click copy with ✓ confirmation
- **History panel** — last 20 replies stored in session
- **Example messages** — click to auto-fill and test immediately
- **Keyboard shortcut** — ⌘↵ / Ctrl↵ to generate
- **Regenerate** — get a different version of the same reply
- **Character counter** — warns at 75% and 90% of 2000 char limit

---

## 🔒 Security Notes

| Concern            | How It's Handled                                   |
|--------------------|----------------------------------------------------|
| API key exposure   | Key is server-side only, never sent to browser     |
| Input validation   | Message length, type, tone/niche validated in API  |
| Rate limiting      | 20 req/min per IP (in-memory, simple implementation)|
| Prompt injection   | Input is quoted literally in prompt, not interpreted|

---

## 🚢 Deployment

### Deploy to Vercel (recommended — takes 2 minutes)

```bash
npm i -g vercel
vercel
```

Then add `GEMINI_API_KEY` in your Vercel project's Environment Variables dashboard.

---

## 🔮 What to Build Next

Once this is running, here's the upgrade path:

| Feature                  | Effort | Impact |
|--------------------------|--------|--------|
| Advanced tone fine-tuning| Low    | High   |
| Product/brand context input | Low | High  |
| Save replies to DB       | Medium | High   |
| User accounts (auth)     | Medium | Medium |
| Usage limits per user    | Medium | Medium |
| Stripe subscription      | High   | High   |
| Multi-language replies   | Low    | Medium |

---

## 📄 License

MIT — use this however you want.
