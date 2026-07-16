# TERMINOLOGY — glossary for graphify, LLMs, and this repo

Alphabetised inside each section. Short definitions with concrete examples
from this repo whenever possible. If a term appears in [SETUP.md](SETUP.md) or
[GRAPHIFY_DEMO_COPILOT_PROMPT.md](GRAPHIFY_DEMO_COPILOT_PROMPT.md) and you have
to guess what it means, it should be here.

---

## 1. Graphify — core concepts

**graphify** — the tool this whole demo is about. A CLI that parses a folder
of files into a queryable knowledge graph without spending any LLM tokens for
the code parts. Ships as a `/graphify` slash-command skill for AI assistants.
Repo: https://github.com/Graphify-Labs/graphify.

**graphifyy** (two y's) — the **name of the PyPI package** you install:
`uv tool install graphifyy`. The **command** it installs is called just
`graphify`. Only difference is the extra `y`.

**knowledge graph** — a network of nodes (things: files, functions, classes,
config keys) connected by edges (relationships: imports, calls, contains,
references). Lets you *navigate* code as a map instead of grep-searching text.

**code corpus** — a fancy word for "the set of source files you're feeding
into graphify." Detected automatically by file extension.

**AST extraction** — Abstract Syntax Tree parsing. Graphify uses tree-sitter
to read your code's structure directly (deterministic, no LLM, zero tokens).
This is what makes graphify's code graph free to build. Only applies to code
files (`.ts`, `.py`, `.go`, etc.).

**semantic extraction** — the *other* extraction path, used only for docs,
PDFs, and images (not code). This one *does* need an LLM — either Gemini
(with a `GEMINI_API_KEY`) or the host agent's own subagents (Claude Code,
Cursor). If you don't have either, use the code-only fast path.

**structural vs semantic** — same distinction as above:
- *structural* = "how are these files connected?" — deterministic, from AST
- *semantic* = "what does this document mean?" — requires an LLM

**code-only corpus / code-only fast path** — the common case where your repo
is all `.ts` / `.py` / etc. Graphify skips semantic extraction entirely,
costs zero tokens, needs no API key. This is what we did for `sample-app/`.

**subagent dispatch** — the ability of an assistant (like Claude Code or
Cursor) to spawn parallel background "sub-conversations" to process work in
chunks. Copilot Chat can't do this today, which is why we used the code-only
fast path.

**`/graphify`** — the slash-command skill installed via `graphify vscode install`.
Type it in Copilot Chat / Claude Code and it runs the full pipeline
(detect → extract → cluster → export) on the current folder.

**`graphify query`, `graphify explain`, `graphify path`** — the three CLI
subcommands that let you *ask questions* of the already-built graph:

| Command | What it does | Example |
|---|---|---|
| `graphify query "..."` | BFS traversal from best-matching nodes; broad context | `graphify query "how does auth work"` |
| `graphify explain "X"` | Describes one node — its file, line, and connections | `graphify explain TaskCard` |
| `graphify path "A" "B"` | Shortest dependency path between two concepts | `graphify path TaskForm tasksApi` |

**`graphify --update`** — incremental rebuild that only re-extracts files
that changed since the last run. Uses `graphify-out/manifest.json` to
detect diffs. Cheap and fast.

**graphify-out/** — the folder graphify writes its outputs to (in whatever
directory you ran it from). Contents:

| File | What it is |
|---|---|
| `graph.json` | The full graph (nodes, edges, communities). Machine-readable, queryable, drives the harness. |
| `graph.html` | Standalone interactive force-directed graph. Open in any browser, no server. |
| `GRAPH_REPORT.md` | Human-readable report — god nodes, community summaries, suggested questions. |
| `manifest.json` | Records which files were extracted and their content hashes. Enables `--update`. |
| `cost.json` | Cumulative LLM token cost across all runs (0 for code-only). |
| `cache/` | AST + semantic extraction cache, keyed by file hash. |
| `sample-queries.json` | (Our addition) Pre-computed real graphify outputs + token measurements for the demo. |

---

## 2. Graph analysis vocabulary (appears in `GRAPH_REPORT.md`)

**node** — a "thing" in the graph. Can be a file, function, class, variable,
config key, or even a `// NOTE:` / `// WHY:` comment that graphify pulled out
as a first-class rationale node.

**edge** — a relationship between two nodes. Common relations graphify
extracts:

- `contains` — a file contains a function; a function contains a variable
- `imports` / `imports_from` — file A imports symbol/module B
- `calls` — function A calls function B
- `references` — a type references another type
- `method` — a class has this method

**god node** — a node with unusually many connections. Usually your core
abstractions or (sometimes) accidental dumping grounds. Named because "it
knows everything."

**community** — a densely-connected group of nodes automatically detected by
Louvain clustering. Roughly maps to "subsystems." In `sample-app` these came
out as "API Layer (Client & Tasks)", "Auth & App Shell", "Board, Form &
Validation", etc.

**cohesion (score)** — 0.0 to 1.0. How tightly-connected a community's
internal nodes are. Low cohesion (< 0.15) = probably worth splitting.

**betweenness centrality** — how often a node sits on the shortest path
between other nodes. High betweenness = "bridge" node. `react` in our graph
had betweenness 0.061 because it bridges Auth, Lint, API, and Form
communities.

**surprising connection** — an edge that crosses community boundaries in a
way you probably didn't expect. Graphify surfaces them because they're often
where bugs and coupling live.

**suggested question** — an English-language question the graph is uniquely
positioned to answer, auto-generated from god-node / bridge-node / low-
cohesion signals. Good demo bait.

**source_file / source_location** — every node knows what file it came from
and (usually) what line. This is what lets the hybrid pattern work: graphify
tells you *where*, then a small targeted file read tells you *what*.

**hyperedge** — a relationship involving more than two nodes at once. Only
produced by semantic extraction, never by AST alone.

**EXTRACTED / INFERRED / AMBIGUOUS** — confidence tags on every edge:
- *EXTRACTED* = literally in the code
- *INFERRED* = probably true based on naming/patterns
- *AMBIGUOUS* = graphify wasn't sure. Never invents. This audit trail is
  why the graph is trustworthy on stage.

**dangling / collapsed / self-loop edges** — health-check warnings. A
dangling edge points to a node that doesn't exist; a collapsed edge is
multiple edges between the same pair that got merged. The graph is still
usable; these are just diagnostics.

**BFS / DFS** — Breadth-First Search / Depth-First Search. `graphify query`
uses BFS by default (broad context — visits neighbors first); pass `--dfs`
to trace a specific chain (depth-first).

**MCP / MCP server** — Model Context Protocol. A way for AI agents to talk
to tools. `graphify --mcp` starts an MCP server so agents can query the
graph programmatically. Not used in this demo.

**Obsidian vault** — an optional export mode (`--obsidian`) that turns the
graph into one markdown file per node, linked with wikilinks — browsable in
Obsidian.app.

---

## 3. LLM / API vocabulary

**LLM** — Large Language Model. The neural network you pay per token to talk
to. Examples: GPT-4, Claude, Gemini.

**token** — the atomic unit an LLM reads and bills for. Roughly 4 characters
of English, but code varies. Not the same as "word" — `useEffect` might be
1 or 3 tokens depending on the model.

**tokenizer** — the algorithm that chops text into tokens. Different LLM
families use different ones. See `cl100k_base`.

**cl100k_base** — the tokenizer used by GPT-4 and GPT-3.5. We use it in
this demo because it's easy to reproduce (Python `tiktoken`, JS
`gpt-tokenizer`). It's an *approximation* for Claude/Copilot — the token
counts are within a few percent, so ratios like "graphify uses 87% fewer
tokens" hold across models.

**context / context window** — everything you send to the LLM in one call:
system prompt + user message + attached files. The LLM has a maximum
context size (e.g. 128K, 200K tokens); bigger context = slower + more
expensive per call.

**context stuffing / raw file dump** — the naive way to give an LLM
information about your codebase: paste every source file into the prompt.
The baseline this demo compares against.

**RAG** — Retrieval-Augmented Generation. Instead of stuffing every file,
retrieve only relevant chunks first, then send those to the LLM. Graphify
is a *structural* variant of RAG that uses graph traversal instead of vector
similarity.

**usage / prompt_tokens / completion_tokens** — every OpenAI / Anthropic
response includes a `usage` object with the *billed* token counts. The chat
compare screen shows these so you can see the real bill, not just our
estimate.

**system prompt / user prompt** — two roles in a chat request. The system
prompt sets behavior ("You answer questions about a React task-board
codebase"); the user prompt is the actual question. Both count toward
`prompt_tokens`.

**provider** — the company running the LLM: OpenAI or Anthropic (Gemini,
DeepSeek, Mistral, etc. exist but this demo only supports the first two).

**model** — the specific LLM behind a call. Providers offer several:
`gpt-4o-mini`, `gpt-4o`, `claude-3-5-haiku-latest`, `claude-3-5-sonnet-latest`,
etc. Trade off cost/speed/quality.

**API key / `sk-…` / `sk-ant-…`** — the secret that authenticates you with a
provider. OpenAI keys start with `sk-`; Anthropic keys start with `sk-ant-`.
Never commit them; treat them like passwords.

**hallucination** — when an LLM invents something that isn't true — an API
method that doesn't exist, a variable name it made up. The evaluator work
in [presentation/src/core/evaluator.ts](presentation/src/core/evaluator.ts)
grades for this ("groundedness").

**groundedness** — does every claim in the answer trace back to something
real in the source? An answer that names symbols that don't exist scores
low. Distinct from *correctness*.

**streaming (SSE)** — Server-Sent Events. A way to stream an LLM's answer
token-by-token as it's generated instead of waiting for the full reply. Not
enabled in this demo yet.

**Gemini** — Google's LLM family. Graphify uses Gemini (specifically
`gemini-3-flash-preview` by default) for semantic extraction *if*
`GEMINI_API_KEY` or `GOOGLE_API_KEY` is set. Not used for code.

**Copilot / Copilot Chat / Copilot CLI** — three related but distinct
GitHub products:
- *Copilot* = the code-completion IDE extension (grey-ghost-text)
- *Copilot Chat* = the chat panel inside VS Code (`Ctrl+Alt+I`)
- *Copilot CLI* = a separate `gh copilot` command-line tool

**Claude Code / Cursor** — competing AI coding assistants that support
subagent dispatch, which lets `/graphify .` run end-to-end without the
manual fast-path steps we needed in Copilot Chat.

---

## 4. Tooling & runtime

**uv** — a fast Python packager/toolchain from Astral. `uv tool install X`
installs X into an isolated venv and puts its CLI on your PATH.
Alternative to `pipx`.

**venv / virtual environment** — an isolated Python install so package X
in project A doesn't collide with package X in project B. `uv tool` manages
these for you invisibly.

**`uv pip install`** — installs a package into a specific interpreter's env.
We use it to add `tiktoken` into graphify's isolated venv so the measurement
script can use it.

**PATH** — the OS environment variable that tells the shell where to find
executables. When `uv tool install graphifyy` finishes, it adds its bin
directory to PATH, but *existing* terminals don't refresh — you have to open
a new one.

**PowerShell execution policy** — Windows security setting that can block
`.ps1` scripts (like `npm.ps1`). If you get "cannot be loaded because
running scripts is disabled," use `npm.cmd` instead of `npm`, or the
`cmd /c "..."` shim.

**Node.js / npm / npx** — Node.js is the JS runtime; `npm` is its package
manager; `npx` runs a package without installing globally. This repo's
presentation harness needs Node ≥ 18.

**Vite** — the dev server + build tool for the presentation harness. Serves
your app on http://localhost:5174 with instant HMR.

**HMR (Hot Module Reload)** — when you edit a React file, Vite pushes just
the change to the browser and the component re-renders without losing
state. What makes web dev feel instant.

**dev server** — a local server that runs your app during development
(hot-reload, source maps, better errors). Not for production.

**proxy (Vite proxy)** — Vite forwards requests matching a pattern to
another server. In this repo, `/api/*` on port 5174 (Vite) is proxied to
port 8787 (Express) so the browser doesn't hit CORS.

**Express** — a tiny Node.js HTTP framework. Our `/api/chat` and
`/api/verify` routes live in [server/index.ts](presentation/server/index.ts).

**concurrently** — a small utility that runs multiple commands in parallel
in one terminal, labelled by name. `npm run dev` uses it to run Vite +
Express side-by-side.

**tsx** — a Node CLI that runs TypeScript files directly (no build step).
Also has `tsx watch` which re-runs on file changes. Used for the server.

**tsc** — TypeScript's own compiler. `tsc -b --noEmit` typechecks without
producing output — our verification step.

**dotenv / `.env`** — a convention for loading environment variables from a
`.env` file at startup. Our server uses `import "dotenv/config"` at the top
so `process.env.OPENAI_API_KEY` works.

**Tailwind CSS** — utility-class CSS framework (`text-sm text-brand-ink
font-medium`). Configured in `tailwind.config.js`.

**PostCSS** — CSS post-processor. Tailwind is a PostCSS plugin.

**framer-motion** — React animation library. We use it for the reveal
animations between demo steps and the count-up numbers.

**recharts** — a React charting library. Not currently used but referenced
in the original spec for the token comparison chart.

**Tabler Icons** — an open-source SVG icon set. Imported via
`@tabler/icons-react`. We pinned `3.24.0` because `3.44.0` shipped a broken
package manifest.

**sessionStorage / localStorage** — browser key-value stores.
`sessionStorage` clears when the tab closes (safer for API keys);
`localStorage` persists forever. The UI key input uses `sessionStorage`.

**CORS** — Cross-Origin Resource Sharing. If a page on `:5174` fetches
`:8787` directly, the browser blocks it. Vite's proxy dodges this by making
both requests appear to come from `:5174`.

**CLI** — Command-Line Interface. Any tool you use in a terminal.

**shebang** — the `#!/usr/bin/env python` line at the top of a script that
tells the OS how to run it. Only matters on macOS/Linux; Windows ignores it.

---

## 5. Project-specific (this repo)

**sample-app/** — the small React task-board app that graphify analyzes.
The *subject* of the demo, not the demo itself. 22 code files.

**presentation/** — the React web app that visualises everything. The
*demo itself*. Has its own Vite build, its own server proxy.

**fixture / fixture file** — a copy of real graphify output stored in
[presentation/src/data/sample-app-fixtures/](presentation/src/data/sample-app-fixtures/)
so the presentation harness has data to display without needing graphify at
runtime. Copied verbatim from `sample-app/graphify-out/`.

**sample-queries.json** — the file containing our three real graphify
questions, their outputs, and the measured token counts. Drives the Token
Dashboard and Chat compare screens.

**GraphView** — Phase 2 component. Shows the actual `graph.html` in an
iframe.

**ReportHighlights** — Phase 3 component. Parses `GRAPH_REPORT.md` into
styled cards.

**TokenDashboard** — Phase 4 component. Animated before/after token counts
+ ratio chart.

**ChatCompare** — Phase 5 component. One question, two panes, two real
`/api/chat` calls, real usage numbers echoed from the provider.

**ProviderSettings** — the LLM settings card at the top of ChatCompare.
Provider dropdown, model input, API-key field, Verify button.

**PresentationNav** — Phase 6 component. Bottom bar to move between the
four steps (also driven by arrow keys).

**baseline** — the naive comparison target: every `src/` file
concatenated with `// FILE: <path>\n<contents>` headers. This is "what you
would do without graphify." Total: 13,761 tokens on `sample-app`.

**ratio / % saved** — the two ways of reporting the same thing:
`ratio = rawTokens / graphTokens` (e.g. 7.8×);
`% saved = (rawTokens - graphTokens) / rawTokens` (e.g. 87.2%).

**ad-hoc question vs preset question** — presets are the 3 in
`sample-queries.json` that we've already pre-run graphify against. Ad-hoc
is anything you type live — currently they still use the *preset* graphify
context, which is a known gap ([TODO.md](TODO.md)).

**hybrid retrieval / hybrid pattern** — the fix planned in
[TODO.md](TODO.md) for value-lookup questions: use graphify to find *which
file* holds the answer, then read *just that file* — still ~50× smaller
than the raw dump.

**local tokens vs provider prompt_tokens** — the two numbers shown on each
chat pane:
- *local tokens* = `cl100k_base` count of the context alone (what we control)
- *provider prompt_tokens* = actual billed count from the API response
  (includes system prompt, wrapper, message framing — a fixed ~150-tok
  overhead on both panes)

**"Ask both"** — the button that fires two parallel `/api/chat` requests
(raw context vs graphify context) for the same question.

---

## 6. Windows / shell gotchas that trip people up

**"'X' is not recognized"** — the shell can't find the command. Usually
one of:
- Command not installed → install it
- Installed but PATH not refreshed → open a **new** terminal window
- Wrong shell for the command (e.g. `npm` needs execution policy on PS)

**`npm.ps1` execution policy error** — use `npm.cmd` instead of `npm`, or
prefix with `cmd /c "..."`. Or, once, run
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

**Terminal appears to "hang" after running a Python script** — often output
buffering. Add `-u` (`python -u script.py`) or set
`$env:PYTHONUNBUFFERED = "1"` before the command.

**File permissions denied on `.env`** — usually because notepad has it
open. Close notepad; save first if you were editing.

**`Set-Location` not recognized** — a shell got launched in a weird state.
Open a new terminal. `cd` is an alias for `Set-Location` in PowerShell.

---

## Where to go from here

- **Learn by doing** — [SETUP.md](SETUP.md) walks the whole pipeline end-to-end
- **Presentation harness code** — [presentation/src/](presentation/src/)
- **Ground-truth demo outputs** — [sample-app/graphify-out/](sample-app/graphify-out/)
- **Open questions / known gaps** — [TODO.md](TODO.md)
- **Graphify itself** — https://github.com/Graphify-Labs/graphify
