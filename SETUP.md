# SETUP — Integrate graphify into your project (and optionally run this demo)

Reproducible, copy-paste sequence to go from "clean repo" → "queryable code
graph + measured token savings" → "live side-by-side chat comparison".

Everything below has been executed and verified on **Windows / PowerShell**.
On macOS/Linux, replace `Set-Location` with `cd` and `.\.venv\Scripts\python.exe`
with the corresponding `bin/python`. Every command is real, every number is
measured — no mocked data anywhere.

You can:

- **Read + run manually** (any terminal), or
- **Paste each `## Step N` block into Copilot Chat** — Copilot will execute the
  commands one step at a time and pause for you to verify between steps.

---

## Prerequisites

| Tool | Why | Check |
|---|---|---|
| **Windows PowerShell** (or any shell) | Run commands | `$PSVersionTable.PSVersion` |
| **Python 3.10+** (via `uv`, installed below) | graphify runtime | `uv --version` (installed in Step 1) |
| **Node.js 18+** | Presentation harness (optional) | `node --version` |
| **VS Code + GitHub Copilot Chat** | For the `/graphify` skill (optional; you can also drive graphify from the CLI) | — |

An LLM API key (OpenAI or Anthropic) is **only** required for Step 4 (the live
chat comparison). Steps 1–3 run fully offline and cost zero tokens.

---

## Part 1 — Install graphify (one-time per machine)

### Step 1.1 — Install `uv` (Astral's Python packager)

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

**Open a new terminal window** so `PATH` refreshes. Verify:

```powershell
uv --version
```

Alternatives if you don't want `uv`:
`winget install --id=astral-sh.uv -e` or `pip install uv`.

### Step 1.2 — Install the graphify CLI

```powershell
uv tool install graphifyy
uv tool update-shell    # updates PATH; open a new terminal after this
```

Verify:

```powershell
graphify --help
```

If `graphify` is not found: `uv tool update-shell` and open a new terminal.

### Step 1.3 — Register the graphify skill with your assistant (optional)

For VS Code Copilot Chat:

```powershell
graphify vscode install
```

For GitHub Copilot CLI: `graphify install --platform copilot`.

This installs the `/graphify` slash-command that drives the full pipeline
end-to-end.

---

## Part 2 — Extract your project's code graph

Three paths. Pick the one that fits your host — they all produce the same
`graphify-out/` output.

### Path A — Recommended: `/graphify` skill (Claude Code, Cursor, etc.)

Any assistant that can dispatch subagents (Claude Code, Cursor) runs this
end-to-end:

```
/graphify .
```

That's it. Skip to **Part 3**.

### Path B — Semantic extraction via Gemini (VS Code Copilot Chat + docs/images)

Copilot Chat can't dispatch subagents. If your repo has code **plus** docs /
papers / images, semantic extraction needs a Gemini key:

```powershell
$env:GEMINI_API_KEY = "your-key"    # or set GOOGLE_API_KEY
Set-Location <your-repo-root>
```

Then in Copilot Chat:

```
/graphify .
```

Graphify will use Gemini for docs/images and its own AST for code. Skip to
**Part 3**.

### Path C — Code-only fast path (no subagents, no Gemini key)

This is what this demo used, and it's the right choice for any code-focused
repo. Code goes through graphify's AST extractor (deterministic, zero LLM
tokens). Docs/images are skipped.

The nine steps below correspond exactly to the SKILL.md pipeline, expressed
as standalone scripts so any host can run them. Reusable scripts already live
at [sample-app/graphify-out/_*.py](sample-app/graphify-out/) — copy them into
your own project's `graphify-out/` folder to reuse.

#### Step 2.1 — Move to your project and resolve the graphify interpreter

```powershell
Set-Location <your-repo-root>

$py = (uv tool run --from graphifyy python -c "import sys; print(sys.executable)").Trim()
New-Item -ItemType Directory -Force graphify-out | Out-Null
Set-Content -Path graphify-out\.graphify_python -Value $py -Encoding utf8
(Resolve-Path .).Path | Set-Content graphify-out\.graphify_root -Encoding utf8

# Sanity check — should print "graphify OK"
& $py -c "import graphify; print('graphify OK')"
```

#### Step 2.2 — Copy the helper scripts

From this repo:

```powershell
Copy-Item D:\ReactJS\GraphifyDemo\sample-app\graphify-out\_*.py .\graphify-out\
```

Or grab them individually from [sample-app/graphify-out/](sample-app/graphify-out/):
`_run_detect.py`, `_run_ast.py`, `_run_semantic_empty.py`, `_merge_extract.py`,
`_run_build.py`, `_run_health.py`, `_inspect_communities.py`, `_run_label.py`,
`_run_manifest.py`, `_measure_savings.py`.

#### Step 2.3 — Detect files

```powershell
$py = (Get-Content graphify-out\.graphify_python -Raw).Trim()
& $py graphify-out\_run_detect.py
```

Reads the corpus, categorises by type (code / document / paper / image /
video), writes `graphify-out/.graphify_detect.json`. Verify totals are sane.

#### Step 2.4 — AST extraction (code) + empty semantic + merge

```powershell
& $py graphify-out\_run_ast.py
& $py graphify-out\_run_semantic_empty.py
& $py graphify-out\_merge_extract.py
```

Produces `.graphify_extract.json` with all structural nodes + edges. No LLM
call, no tokens spent.

#### Step 2.5 — Build the graph, cluster, analyze

```powershell
& $py graphify-out\_run_build.py
```

Writes `graph.json` (the queryable graph) and `GRAPH_REPORT.md` (community
report with god nodes, surprising connections, suggested questions).

#### Step 2.6 — Graph health check (non-destructive)

```powershell
& $py graphify-out\_run_health.py
```

Diagnoses dangling/collapsed edges. Warnings are surface-level; the graph is
still usable.

#### Step 2.7 — Label communities (one-time human step)

Inspect the auto-detected communities to name them:

```powershell
& $py graphify-out\_inspect_communities.py
```

Then **edit** `graphify-out\_run_label.py` — replace the `labels = { ... }`
dict with your own 2–5 word names based on the file paths shown, and run:

```powershell
& $py graphify-out\_run_label.py
```

This regenerates `GRAPH_REPORT.md` with meaningful community titles.

#### Step 2.8 — Export interactive HTML

```powershell
graphify export html
```

Opens as a standalone force-directed graph in any browser
(`graphify-out/graph.html`).

#### Step 2.9 — Save manifest + cost tracker

```powershell
& $py graphify-out\_run_manifest.py
```

Records the run (0 tokens for code-only) in `graphify-out/cost.json` and
saves `manifest.json` so future `graphify --update` runs are incremental.

---

## Part 3 — Measure token savings (the "prove it" step)

This is what turns the graph into a demonstrable number. It runs `graphify`
against your graph for a few real questions, counts tokens on both the
graphify output and the naive "concatenate every source file" baseline, and
writes a fixture the presentation harness reads.

### Step 3.1 — Install `tiktoken` into the graphify venv

```powershell
uv pip install --python (Get-Content graphify-out\.graphify_python -Raw).Trim() tiktoken
```

### Step 3.2 — Edit the questions to match your codebase

Open `graphify-out\_measure_savings.py` and edit the `QUERIES` array. Pick
3 real questions your codebase would need to answer — mix of question types:

- One **flow / traversal** question (`graphify query "..."`)
- One **entity explain** question (`graphify explain "SomeSymbol"`)
- One **shortest path** question (`graphify path "A" "B"`)

The three we used for the demo (in
[sample-app/graphify-out/_measure_savings.py](sample-app/graphify-out/_measure_savings.py))
are a good template.

### Step 3.3 — Run the measurement

```powershell
$py = (Get-Content graphify-out\.graphify_python -Raw).Trim()
$env:PYTHONUNBUFFERED = "1"
& $py -u graphify-out\_measure_savings.py
```

Produces `graphify-out/sample-queries.json` with, per question:

- `output` — the exact graphify CLI output
- `graphTokens` — `cl100k_base` count of graphify's output
- `rawTokens` — `cl100k_base` count of every `src/` file concatenated
- `savedTokens`, `savedPercent`, `ratio`

These are the numbers the presentation harness shows on screen. Our own run
(a 22-file React app) produced:

| Question type | graphify tokens | Saved vs raw dump |
|---|---:|---:|
| `query` — flow through the codebase | 1,755 | −87.2% (7.8×) |
| `explain` — describe a component | 159 | −98.8% (86.6×) |
| `path` — shortest path A → B | 47 | −99.7% (293×) |

---

## Part 4 — Wire into the presentation harness (optional)

Only needed if you want the live web UI shown during the demo (interactive
graph, God-nodes cards, animated token dashboard, side-by-side chat).

### Step 4.1 — Copy your `graphify-out/*` and `src/*` into the harness

```powershell
Set-Location D:\ReactJS\GraphifyDemo\presentation

# Overwrite the sample-app fixtures with your project's outputs
Remove-Item -Recurse -Force src\data\sample-app-fixtures\*
Copy-Item <your-project>\graphify-out\graph.json          src\data\sample-app-fixtures\
Copy-Item <your-project>\graphify-out\GRAPH_REPORT.md     src\data\sample-app-fixtures\
Copy-Item <your-project>\graphify-out\sample-queries.json src\data\sample-app-fixtures\
Copy-Item -Recurse <your-project>\src                     src\data\sample-app-fixtures\src

# Serve graphify's real HTML as a static asset (Phase 2 "Graph" tab)
Copy-Item <your-project>\graphify-out\graph.html          public\graph.html
```

### Step 4.2 — Install dependencies

```powershell
npm install
```

### Step 4.3 — (Optional) Add an LLM key for the live chat step

Only needed for Phase 5 (Chat / side-by-side). You can also skip this and
paste a key directly in the UI settings panel at demo time.

```powershell
Copy-Item .env.example .env
notepad .env    # uncomment ONE of OPENAI_API_KEY / ANTHROPIC_API_KEY
```

For a live demo we recommend `OPENAI_MODEL=gpt-4o-mini` — fast (~0.8s per
call) and cheap (~$0.02 per full comparison run).

### Step 4.4 — Start the dev servers

```powershell
npm run dev
```

Runs Vite (client, port 5174) and Express (API proxy, port 8787)
concurrently. Open http://localhost:5174/.

Verify the server picked up your key:

```powershell
curl http://localhost:8787/api/health
# expected: {"ok":true,"envProvider":"openai","envModel":"gpt-4o-mini","acceptsRequestKey":true}
```

If `envProvider: null`, either `.env` wasn't loaded (restart the server
terminal) or you're planning to paste the key in the UI (fine).

### Step 4.5 — Run through the four demo steps

Bottom nav (also driven by ← / → arrow keys):

1. **Graph** — the real `graph.html` graphify produced
2. **Report** — god nodes, communities, suggested questions from
   `GRAPH_REPORT.md`
3. **Tokens** — animated before/after token counts from `sample-queries.json`
4. **Chat** — paste API key in settings, click **Verify**, click **Ask both**

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `'graphify' is not recognized` right after `uv tool install` | `uv tool update-shell`, then open a **new** terminal |
| `'uv' is not recognized` in one terminal, works in another | Terminal was opened before `uv` was installed — open a new one |
| `/graphify` skill asks for API key on Copilot Chat | Copilot Chat can't dispatch subagents. Either set `GEMINI_API_KEY` (Path B above) or use the code-only helper scripts (Path C). graphify does **not** read `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`. |
| `graphify export html` fails with "graph is empty" | Extraction produced no nodes. Re-run Step 2.3 and check `total_files > 0`; often the corpus was all skipped as binary. |
| Presentation harness shows blank screen | Open browser devtools console. The graph.json normalisation in `presentation/src/data/fixtures.ts` expects `nodes` + `edges` (or NetworkX `links`) — a malformed graph.json will crash on load. |
| `@tabler/icons-react` fails to resolve in Vite | The pinned version `3.24.0` is known good. If npm installed a newer one, run `npm install @tabler/icons-react@3.24.0 --save-exact` and clear Vite's cache: `Remove-Item -Recurse -Force node_modules\.vite`. |
| Chat pane shows "no API key configured" | Either paste a key in the UI settings panel (kept only in `sessionStorage`, sent per request) or uncomment one block in `presentation/.env` and restart the server terminal (dotenv loads once at boot). |

---

## What the demo does NOT do (honest gaps)

Documented in [TODO.md](TODO.md) for post-demo work:

- **Ad-hoc questions on the chat step use pre-baked graphify output.** Only
  the 3 preset questions get context that was actually generated for them.
  For an audience-question demo, we need a live `/api/graphify` endpoint
  (planned).
- **Graphify's graph stores relationships, not literal values.** Questions
  like "how many priorities in the dropdown?" need a two-step hybrid:
  graphify locates the node, a small targeted file-slice ships the value.
  Still ~50× smaller than the raw dump, but requires the hybrid retriever
  (planned).

---

## One-shot verification — did everything work?

```powershell
Set-Location <your-repo-root>
Write-Host "== graphify-out ==" ; Get-ChildItem graphify-out | Select-Object Name, Length
Write-Host "== token savings ==" ; $j = Get-Content graphify-out\sample-queries.json -Raw | ConvertFrom-Json; $j.queries | ForEach-Object { "{0,-50} {1,6} tokens  -{2}%  ({3}x)" -f $_.display, $_.graphTokens, $_.savedPercent, $_.ratio }
```

Expected: at least `graph.html`, `graph.json`, `GRAPH_REPORT.md`,
`sample-queries.json` in `graphify-out/`, and three lines showing the
measured savings for your 3 questions.
