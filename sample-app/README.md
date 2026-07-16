# sample-app — the codebase graphify analyses

**Purpose:** be a small, realistic React app with enough cross-file structure that graphify's knowledge graph has *interesting* edges to show off on stage. This is not the demo itself; the demo is [../presentation/](../presentation/).

The app is a mock **task board** — a Vite + React 19 + TypeScript project with 22 code files spread across components, hooks, API layer, utils, and context. All the API calls resolve to in-memory mock data — no backend, no keys, no network. It just needs to *look and import like* a real app.

## What's interesting for graphify

The design intentionally exercises several graph features:

| Feature graphify surfaces | Where you'll see it in the graph |
|---|---|
| **God nodes** (highly-connected) | `Task`, `TaskCard()`, `request()`, `CreateTaskInput`, `compilerOptions` |
| **Communities** (auto-clustered subsystems) | *Auth & App Shell*, *API Layer*, *Board / Form / Validation*, *Task Display & Formatting*, config buckets |
| **Surprising connections** (cross-community edges) | `TaskForm() --calls--> useAuth()`, `login() --calls--> request()`, `UseTasksResult --references--> CreateTaskInput` |
| **Rationale nodes** (`// NOTE:` / `// WHY:` extracted as first-class) | Comments in [src/api/client.ts](src/api/client.ts), [src/hooks/useTasks.ts](src/hooks/useTasks.ts), [src/utils/format.ts](src/utils/format.ts), [src/components/TaskCounter.tsx](src/components/TaskCounter.tsx) |

## Structure

```
src/
├── api/
│   ├── client.ts         ← generic HTTP client with mocked latency; the request() god node
│   ├── tasksApi.ts       ← CRUD over an in-memory task store
│   └── authApi.ts        ← mock login + known-user list
├── hooks/
│   ├── useTasks.ts       ← fetch + mutation logic (calls tasksApi)
│   └── useAuth.ts        ← consumes AuthContext
├── components/
│   ├── Board.tsx         ← top-level layout, mounts TaskForm + TaskList
│   ├── TaskForm.tsx      ← form with validation, calls onCreate
│   ├── TaskList.tsx      ← renders columns of TaskCards
│   ├── TaskCard.tsx      ← purely presentational; calls format utilities
│   ├── TaskCounter.tsx   ← header widget (added live during demo)
│   └── LoginBar.tsx      ← auth UI
├── context/
│   └── AuthContext.tsx   ← useState-based auth provider
├── utils/
│   ├── validate.ts       ← pure validateTaskInput()
│   └── format.ts         ← pure formatters (date, priority, user)
├── types.ts              ← Task, User, Priority, TaskStatus, CreateTaskInput
├── App.tsx               ← root
└── main.tsx              ← Vite entry
```

## graphify-out/ — the real output

Every file here was produced by an actual graphify run — nothing is hand-written except the helper scripts.

| File | What it is |
|---|---|
| `graph.html` | Interactive force-directed graph. Open in any browser, no server. |
| `graph.json` | Machine-readable graph. Drives the presentation harness. |
| `GRAPH_REPORT.md` | Human-readable audit report — god nodes, communities, suggested questions. |
| `manifest.json` | File hashes for `graphify --update` (incremental rebuilds). |
| `cost.json` | Cumulative LLM token cost (0 for our code-only runs). |
| `sample-queries.json` | Real graphify outputs for the 3 preset questions + `cl100k_base` token measurements. |
| `cache/` | AST extraction cache — unchanged files skip re-parse. |
| `_rebuild.py` | Live-demo orchestrator. One command re-extracts + rebuilds + regenerates HTML + copies fresh outputs into the presentation harness. |
| `_run_*.py` | The individual pipeline stages that `_rebuild.py` calls. Explained in [../SETUP.md](../SETUP.md). |
| `_measure_savings.py` | Runs the 3 preset queries + counts tokens with `tiktoken`. Produces `sample-queries.json`. |

## Running the app locally

Just a normal Vite dev server (this is optional — the graph doesn't need the app to be running):

```powershell
npm install
npm run dev        # http://localhost:5173
```

## Rebuilding the graph

One command re-runs extraction, rebuilds the graph, regenerates `graph.html`, and syncs fresh outputs into the presentation harness (takes ~2 s):

```powershell
$py = (Get-Content graphify-out\.graphify_python -Raw).Trim()
& $py graphify-out\_rebuild.py
```

You'll see a diff summary like:

```
BEFORE: 163 nodes, 256 edges
AFTER:  166 nodes, 266 edges  (Δ nodes +3, Δ edges +10)

NEW nodes (3):
  + src_components_taskcounter_taskcounter
  + ...
```

This is the **live-changing graph** demo — save a code change, run the command, watch the graph update in real time. Full details in [../SETUP.md](../SETUP.md).

## First-time setup (or on a fresh clone)

The `_rebuild.py` script depends on a cached interpreter path in
`graphify-out/.graphify_python`. If that file is missing (fresh clone,
new machine), re-create it once:

```powershell
$py = (uv tool run --from graphifyy python -c "import sys; print(sys.executable)").Trim()
New-Item -ItemType Directory -Force graphify-out | Out-Null
Set-Content -Path graphify-out\.graphify_python -Value $py -Encoding utf8
```

Then run `_rebuild.py` as usual. See [../SETUP.md § Part 2](../SETUP.md#part-2--extract-your-projects-code-graph) for the full first-time flow.
