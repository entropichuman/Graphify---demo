# graphify — Live Demo Pitch (One-Pager)

> Stop stuffing files into your AI's context. A local code graph beats raw context by **7×–290×**.

## The problem

AI coding assistants answer questions about a codebase by dumping raw files into the LLM's context window. That is expensive (tokens = money + latency), noisy (irrelevant code dilutes the signal), and doesn't scale to real repos.

## The insight

Most questions about code are questions about **relationships** — `imports`, `calls`, `contains`, `path`. A **local, deterministic knowledge graph** answers those in tokens, not files.

## The tool — [graphify](https://github.com/Graphify-Labs/graphify)

A real CLI that:

- Parses the repo locally with **tree-sitter** — no LLM call, **0 tokens** spent building the graph.
- Emits `graph.json` + interactive `graph.html` + `GRAPH_REPORT.md` (god nodes, communities, suggested questions).
- Extracts `// NOTE:` / `// WHY:` comments as first-class **rationale nodes** linked to the code they justify.
- Exposes three verbs the assistant uses instead of grep/read-file:
  - `graphify query "<natural-language question>"` — BFS over the graph.
  - `graphify explain <symbol>` — one symbol's connections.
  - `graphify path <A> <B>` — shortest path between two symbols.

## The measured claim

Same question, same tokenizer (`cl100k_base`), same fixture ([sample-queries.json](../sample-app/graphify-out/sample-queries.json)):

| Question | Raw context | Graphify context | Saved | Ratio |
|---|---:|---:|---:|---:|
| "How does creating a task flow from the form to the API?" | 13,761 tok | 1,755 tok | **87.3%** | 7.8× |
| `explain TaskCard` | 13,761 tok | 159 tok | **98.8%** | 86.6× |
| `path TaskForm → tasksApi` | 13,761 tok | 47 tok | **99.7%** | 292.8× |

Same encoding on both sides (`tiktoken` server-side, `gpt-tokenizer` in the browser), so on-stage numbers match the fixture exactly. Labelled as an approximation for Claude/Copilot; ratios generalize.

## What's in this repo

Two parts, one goal: prove the numbers on stage without mocking anything.

### `sample-app/` — the target codebase

React 19 + Vite + TypeScript, ~21 files, small "task board" app with real cross-file structure so the graph has real edges.

- [src/api/](../sample-app/src/api/) — `client.ts`, `tasksApi.ts`, `authApi.ts` (in-memory fake network with simulated latency).
- [src/hooks/](../sample-app/src/hooks/) — `useTasks.ts`, `useAuth.ts`.
- [src/components/](../sample-app/src/components/) — `Board.tsx`, `TaskList.tsx`, `TaskCard.tsx`, `TaskForm.tsx`, `LoginBar.tsx`.
- [src/context/AuthContext.tsx](../sample-app/src/context/AuthContext.tsx), [src/utils/](../sample-app/src/utils/), [src/types.ts](../sample-app/src/types.ts), [src/App.tsx](../sample-app/src/App.tsx).
- [graphify-out/](../sample-app/graphify-out/) — committed real output of `/graphify .`: `graph.html`, `graph.json`, `GRAPH_REPORT.md`, `manifest.json`, `cache/`, and [_measure_savings.py](../sample-app/graphify-out/_measure_savings.py) which runs the three real queries above and writes `sample-queries.json`.

### `presentation/` — the live demo harness

Vite + React 18 + TypeScript + Tailwind, Framer Motion, Recharts, Express `/api/chat` proxy. Client + server run together via `npm run dev`.

Four-step flow driven by [PresentationNav.tsx](../presentation/src/components/PresentationNav.tsx):

1. **[GraphView.tsx](../presentation/src/components/GraphView.tsx)** — iframes the *actual* `graph.html` graphify produced. Literal tool output, unmodified.
2. **[ReportHighlights.tsx](../presentation/src/components/ReportHighlights.tsx)** — parses `GRAPH_REPORT.md`; surfaces god nodes / communities / suggested questions as cards.
3. **[TokenDashboard.tsx](../presentation/src/components/TokenDashboard.tsx)** — the "prove it" moment. Animated raw-vs-graphify counts, ratio, % saved, Recharts bar chart. Numbers computed live and asserted equal to the fixture.
4. **[ChatCompare.tsx](../presentation/src/components/ChatCompare.tsx)** — one input, two real `/api/chat` calls. Left pane raw-files-as-context, right pane graphify-output-as-context. Real answers, real prompt-token counts (from provider `usage`), real latency.

Supporting core modules:

- [core/tokenCounter.ts](../presentation/src/core/tokenCounter.ts) — `gpt-tokenizer` cl100k_base wrapper.
- [core/evaluator.ts](../presentation/src/core/evaluator.ts) — deterministic grader for **coverage** (did the answer mention every required symbol?) and **groundedness** (of code-like tokens named, how many exist as nodes in `graph.json`? — the rest are hallucinations).
- [core/providerCreds.ts](../presentation/src/core/providerCreds.ts) — client-side credential state.
- [server/index.ts](../presentation/server/index.ts) — Express proxy supporting **OpenAI** or **Anthropic**. Keys resolved per-request (paste in UI) or from `.env`. Also `/api/health` and `/api/verify` (validate a key without spending tokens).

## Guardrails baked in

- Every on-screen number traces to a real fixture file or a real tokenizer call — no hardcoded stats.
- Runs fully offline except the two `/api/chat` calls in step 4.
- API keys never touch the client bundle; browser passes an ephemeral key or the server uses `.env` fallbacks.

## Try it

```bash
uv tool install graphifyy
graphify install --platform copilot
# then, inside sample-app/, in Copilot Chat:
/graphify .
```

Then in `presentation/`: `npm install && npm run dev`.

## Where it fits

A drop-in context layer for any AI coding assistant — Copilot, Claude Code, Cursor, Aider. Stop paying to re-read your own codebase.
