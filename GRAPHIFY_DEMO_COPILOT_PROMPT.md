# Graphify Live Demo — Copilot Build Prompt

## 0. Context — this uses the REAL `graphify` tool

This is **not** a concept to build from scratch. `graphify` (https://github.com/Graphify-Labs/graphify) is a real, existing CLI/skill: it parses a codebase locally with tree-sitter (no LLM call, zero token cost) into a queryable knowledge graph, then lets an AI coding assistant query that graph (`graphify query`, `graphify explain`, `graphify path`) instead of grepping or reading full files for context. Per the project's own benchmark table, building the graph costs **0 LLM credits**, versus per-token costs for other memory/RAG systems.

The goal of this build is a **two-part deliverable**:

1. A **sample target codebase** (a small React app) for graphify to analyze — realistic enough that the resulting graph is genuinely interesting on stage.
2. A **presentation harness** — a second small app that visually proves, with real numbers, how many tokens graphify saves versus stuffing raw files into an LLM's context, and lets you demo it live end-to-end.

Everything in the numbers must be **real, measured, and reproducible** — no mocked stats. That's the whole point of the demo.

---

## 1. Two-repo layout

```
graphify-demo/
├── sample-app/            # Part 1: the codebase being analyzed
│   └── (a small React app — see §2)
└── presentation/          # Part 2: the demo harness — see §4
```

---

## 2. Part 1 — Sample target codebase (`sample-app/`)

Scaffold a small, realistic React app with Vite + TypeScript — **not trivially small**: aim for 15–20 files with genuine cross-file structure (a few components, a couple of custom hooks, an API layer, some utils), so the graph graphify builds has real edges to show off (imports, calls, a couple of inheritance/extends relationships if you use any base classes).

Suggested shape: a small "task board" app —
- `src/api/tasksApi.ts`, `src/api/client.ts`
- `src/hooks/useTasks.ts`, `src/hooks/useAuth.ts`
- `src/components/TaskCard.tsx`, `TaskList.tsx`, `TaskForm.tsx`, `Board.tsx`
- `src/utils/validate.ts`, `src/utils/format.ts`
- `src/context/AuthContext.tsx`
- `src/App.tsx`, `src/main.tsx`

Include a few `// NOTE:` or `// WHY:` comments in 2–3 files — graphify extracts these as first-class rationale nodes linked to the code, and it's a nice thing to point out live ("it even pulled out *why* we did this").

This app doesn't need real backend logic — mock the API layer with in-memory data. It just needs to *look and import like* a real app.

---

## 3. Install and run graphify on the sample app

Run these for real, on `sample-app/`, before building the presentation harness — you need the real output files to build against.

```bash
# Install the CLI (isolated env, recommended)
uv tool install graphifyy
# If 'graphify' isn't found right after: uv tool update-shell, then open a new terminal

# Register the skill with your assistant (do this once per assistant)
graphify install --platform copilot   # for GitHub Copilot CLI
# or: graphify vscode install         # for VS Code Copilot Chat
```

Then, inside your assistant session (this is where Copilot's own token budget is spent, not Claude's), from inside `sample-app/`:

```
/graphify .
```

This produces, in `sample-app/graphify-out/`:

```
graphify-out/
├── graph.html         # interactive, clickable force-directed graph — open this in a browser
├── GRAPH_REPORT.md    # god nodes, communities, surprising connections, suggested questions
└── graph.json         # the full graph, queryable without re-reading files
```

Keep this output — the presentation harness reads from it directly.

Also capture, for the live demo, output from a couple of real queries against the graph, e.g.:

```bash
graphify explain "TaskCard"
graphify query "how does creating a task flow from the form to the API?"
graphify path "TaskForm" "tasksApi"
```

Save these outputs as fixture files too (e.g. `sample-app/graphify-out/sample-queries.json`) — the harness will display them next to the raw-context equivalent.

---

## 4. Part 2 — Presentation harness (`presentation/`)

### Tech stack
- Vite + React 18 + TypeScript + Tailwind CSS
- `framer-motion` for count-up numbers and reveal animations
- `recharts` for the token comparison chart
- `gpt-tokenizer` (cl100k_base) for token counting — label it in the UI as an approximate tokenizer, since it's not the exact Claude/Copilot tokenizer, but it's consistent enough to demonstrate the relative savings honestly
- A minimal Node/Express backend (`presentation/server/`) with one route, `POST /api/chat`, proxying to whichever LLM API you have a key for (Anthropic or OpenAI) — key stays server-side, read from `.env`

### Design system (match this — it's an existing product's design language)
- Primary green `#1a5c45`, teal light `#e1f5ee`, teal mid `#5dcaa5`, purple light `#eeedfe`, purple text `#534ab7`, amber light `#faeeda`
- Card borders `0.5px solid` neutral gray, `border-radius: 12px`
- Font weights strictly `400` and `500`
- Tabler Icons (`@tabler/icons-react`)

### Folder structure
```
presentation/
├── server/
│   └── index.ts                # /api/chat proxy
├── src/
│   ├── data/
│   │   └── sample-app-fixtures/   # copy of sample-app/src/*.tsx raw file contents
│   │                              # + copy of sample-app/graphify-out/{graph.json,GRAPH_REPORT.md,sample-queries.json}
│   ├── core/
│   │   └── tokenCounter.ts     # wraps gpt-tokenizer, countTokens(text): number
│   ├── components/
│   │   ├── GraphView.tsx           # embeds/renders the real graph.html (iframe is fine) or re-renders graph.json with react-flow for a themed look
│   │   ├── ReportHighlights.tsx    # pulls god nodes / surprising connections / suggested questions straight out of GRAPH_REPORT.md
│   │   ├── TokenDashboard.tsx      # before/after: tokens(raw file concat) vs tokens(graphify query/explain output), for the SAME question
│   │   ├── ChatCompare.tsx         # side-by-side: same question, answered once with raw files stuffed in context, once with graphify query output as context
│   │   └── PresentationNav.tsx     # "Step 1/2/3 →" bar to advance through the demo live
│   ├── App.tsx
│   └── main.tsx
```

### Build phases

**Phase 1 — Load real fixtures.** Copy `sample-app/src/**` raw file contents and `sample-app/graphify-out/{graph.json, GRAPH_REPORT.md, sample-queries.json}` into `presentation/src/data/sample-app-fixtures/`. No live parsing needed in the harness — graphify already did the real work; the harness visualizes and measures it.

**Phase 2 — Graph view.** `GraphView.tsx`: render the actual `graph.html` graphify produced (simplest: `<iframe src="/graph.html" />` served as a static asset) so what's on stage is the literal tool output, not a recreation. Optionally add a themed re-render of `graph.json` with `@xyflow/react` + `dagre` if you want the visual to match your color tokens — but always keep a toggle to show the raw `graph.html` too, since "this is the actual tool, unmodified" is a credibility point in a live demo.

**Phase 3 — Report highlights.** `ReportHighlights.tsx`: parse `GRAPH_REPORT.md` and pull out god nodes, communities, and suggested questions into styled cards.

**Phase 4 — Token dashboard.** `TokenDashboard.tsx`: pick one of the saved sample questions (e.g. "how does creating a task flow from the form to the API?"). Compute:
- `rawTokens` = `countTokens()` of every `sample-app/src` file concatenated, each prefixed `// FILE: {path}`
- `graphTokens` = `countTokens()` of the corresponding `graphify query` output for that same question (from `sample-queries.json`)

Show both as animated count-up numbers, a bar/donut chart of the ratio, and a "% saved" headline. This is the core "prove it" moment — both numbers must come from real fixture data, not hardcoded constants.

**Phase 5 — Side-by-side chat.** `ChatCompare.tsx`: one input (defaults to the same sample question), two response panes.
- Left: `POST /api/chat` with `{ context: rawFilesConcatenated, question }`
- Right: `POST /api/chat` with `{ context: graphifyQueryOutput, question }`
- Show both real responses and the real context-token count for each call.

**Phase 6 — Presentation nav.** `PresentationNav.tsx`: a bottom bar that reveals GraphView → ReportHighlights → TokenDashboard → ChatCompare in sequence, plus a reset/replay control.

---

## 5. Non-functional requirements
- Every number on screen must trace back to a real file in `graphify-out/` or a real tokenizer call — no placeholder statistics.
- Runs fully offline except for the two `/api/chat` calls in Phase 5 (those need network + an API key).
- Design for a 1920×1080 presentation screen.

---

## 6. Acceptance criteria
- [ ] `sample-app/` is a real, runnable Vite React app with 15+ files and genuine cross-file imports/calls
- [ ] `graphify install` + `/graphify .` has actually been run against it, producing real `graph.html` / `GRAPH_REPORT.md` / `graph.json`
- [ ] The presentation harness's token dashboard shows two real, correctly-computed token counts and an accurate % saved
- [ ] The side-by-side chat sends two real API calls and shows two real responses with real context-token counts
- [ ] The whole flow (graph view → report highlights → token dashboard → chat compare) runs live in under 3 minutes

---

## 7. Build order for Copilot
1. Scaffold and finish `sample-app/` first (§2) — commit it.
2. Stop and actually run `uv tool install graphifyy`, `graphify install --platform copilot`, then `/graphify .` inside `sample-app/` (§3) — do not simulate this step, it must produce real output files.
3. Only then start `presentation/`, working Phases 1 → 6 in order (§4).
4. Do not build Phase 5 (chat compare) before Phase 4 (token dashboard) is verified against real numbers — the credibility of the whole demo depends on Phase 4 being right first.
