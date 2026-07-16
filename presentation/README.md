# presentation — the on-stage demo harness

**Purpose:** turn the raw graphify output from [../sample-app/graphify-out/](../sample-app/graphify-out/) into a live, on-stage demo that visually proves — with real numbers and real API bills — how much smaller graphify's context is versus a naive full-file dump, and shows that the answer quality stays the same.

This is a Vite + React 18 + TypeScript SPA plus a minimal Express server that proxies the two `/api/chat` calls the demo makes. Nothing else is server-side; the LLM key can live in `.env` or be pasted in the UI.

## What the audience sees

Bottom nav with four steps (also driven by ← / → arrow keys):

| Step | Component | Data source |
|---|---|---|
| **1. Graph** | [`GraphView.tsx`](src/components/GraphView.tsx) | Embeds the actual `graph.html` graphify produced (from [public/graph.html](public/graph.html)) verbatim in an iframe. Header stats read from `graph.json`. |
| **2. Report** | [`ReportHighlights.tsx`](src/components/ReportHighlights.tsx) | Parses `GRAPH_REPORT.md` and pulls god nodes, communities, suggested questions into styled cards. |
| **3. Tokens** | [`TokenDashboard.tsx`](src/components/TokenDashboard.tsx) | Animated before/after count-ups. Both numbers come from `sample-queries.json` — the same values `_measure_savings.py` computed. |
| **4. Chat** | [`ChatCompare.tsx`](src/components/ChatCompare.tsx) + [`ProviderSettings.tsx`](src/components/ProviderSettings.tsx) | One question, two real `POST /api/chat` calls in parallel. Shows the answers, the provider's echoed `usage.prompt_tokens`, and elapsed ms. Key can be pasted in the UI. |

## Tech stack

- **Vite + React 18 + TypeScript** — client
- **Tailwind CSS** — the design system (green `#1a5c45` / teal / purple / amber palette; see [`tailwind.config.js`](tailwind.config.js))
- **framer-motion** — reveal animations and count-ups
- **`@tabler/icons-react` (pinned 3.24.0)** — icon set. Pinned because 3.44.0 shipped a broken package manifest.
- **`gpt-tokenizer` (cl100k_base)** — in-browser tokenizer that matches Python's `tiktoken`, so on-screen counts equal the ones baked into the fixtures.
- **Express + `dotenv` + `tsx`** — the API proxy; `tsx watch` restarts on file save.
- **`concurrently`** — runs Vite + Express side-by-side under one `npm run dev`.

## Structure

```
presentation/
├── server/
│   └── index.ts                    ← /api/chat + /api/verify + /api/health
├── public/
│   └── graph.html                  ← the actual graphify graph.html, served static
├── src/
│   ├── main.tsx                    ← Vite entry
│   ├── App.tsx                     ← nav + step routing
│   ├── data/
│   │   ├── fixtures.ts             ← loader: exports graph, graphReportMarkdown, sampleQueries, sampleFiles
│   │   ├── eval-checklist.ts       ← ground-truth per-question required symbols (WIP evaluator)
│   │   └── sample-app-fixtures/    ← COPIED from ../sample-app/ (graph.json, GRAPH_REPORT.md,
│   │                                 sample-queries.json, and every src/ file for the raw baseline)
│   ├── core/
│   │   ├── tokenCounter.ts         ← wraps gpt-tokenizer, exports countTokens() + TOKENIZER_NAME
│   │   ├── providerCreds.ts        ← useProviderCreds hook + sessionStorage persistence
│   │   └── evaluator.ts            ← objective grader: coverage + groundedness (WIP)
│   └── components/
│       ├── GraphView.tsx           ← Phase 1 (iframe of graph.html)
│       ├── ReportHighlights.tsx    ← Phase 2 (parses GRAPH_REPORT.md)
│       ├── TokenDashboard.tsx      ← Phase 3 (animated numbers)
│       ├── ChatCompare.tsx         ← Phase 4 (parallel /api/chat)
│       ├── ProviderSettings.tsx    ← key/model UI, /api/verify integration
│       └── PresentationNav.tsx     ← bottom step bar + arrow-key nav
└── scripts/
    └── measure.ts                  ← sanity check: recomputes fixture tokens with the in-browser tokenizer
```

## Getting it running

```powershell
npm install
npm run dev            # http://localhost:5174/ (client)  ·  http://localhost:8787 (API)
```

### For the live chat step (Phase 4)

You need **one** API key from OpenAI or Anthropic. Two ways to supply it:

**Option A — server-side `.env`** (survives restarts):

```powershell
Copy-Item .env.example .env
notepad .env       # uncomment ONE of OPENAI_API_KEY / ANTHROPIC_API_KEY
npm run dev        # restart so dotenv picks it up
```

**Option B — paste in the UI settings panel** (kept only in this browser tab's `sessionStorage`; sent per request; never persisted server-side).

Either way, click **Verify** in the settings panel before running the comparison — it hits `/api/verify` and confirms the key + model are valid without spending tokens on a full chat call.

Recommended model for a live demo: `gpt-4o-mini` — ~0.8 s per call, ~$0.02 per full comparison run. Fast enough that both panes finish before the audience gets restless.

## The Vite proxy

Browser `/api/*` on port 5174 is proxied to the Express server on port 8787 (see [`vite.config.ts`](vite.config.ts)). This dodges CORS and keeps the API key server-side.

## Design tokens

Match the specific product design language the demo is presented in the context of:

- Primary green `#1a5c45`, teal light `#e1f5ee`, teal mid `#5dcaa5`
- Purple light `#eeedfe`, purple text `#534ab7`, amber light `#faeeda`
- Card borders `0.5px` neutral gray, `border-radius: 12px`
- Font weights strictly `400` and `500`

All tokens live in [`tailwind.config.js`](tailwind.config.js) under `brand.*`.

## Verifying the fixtures

The token numbers on-screen must equal the ones in `sample-queries.json`. Rerun the sanity check any time you update the fixtures:

```powershell
npm run measure
```

Should print `OK` for every question. A `MISMATCH` means the browser's `gpt-tokenizer` and Python's `tiktoken` disagree — usually because the fixtures were regenerated with a different tokenizer version.

## Refreshing fixtures after a live rebuild

If you rebuild the graph in `sample-app/` (via `_rebuild.py`), the harness fixtures update automatically — `_rebuild.py`'s `sync_to_harness()` step copies fresh `graph.json`, `GRAPH_REPORT.md`, and `graph.html` here. Vite HMR reloads the JSON/MD without a refresh; the `graph.html` inside the iframe needs a click of the **Reload** button in the top-right of the Graph tab (or Ctrl+F5).

## Known gaps

- Ad-hoc chat questions still use the pre-baked graphify output from the 3 preset questions — for anything else, the right pane can't answer. Fix planned in [../TODO.md](../TODO.md) (Task A: live `/api/graphify` endpoint).
- The evaluator scaffolded in [`src/core/evaluator.ts`](src/core/evaluator.ts) + [`src/data/eval-checklist.ts`](src/data/eval-checklist.ts) isn't wired into the UI yet.
