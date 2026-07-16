
            # graphify — live demo

            A live, reproducible demonstration of how **[graphify](https://github.com/Graphify-Labs/graphify)** — a tree-sitter-based knowledge-graph tool — reduces the number of tokens an AI coding assistant needs to answer questions about a codebase, without giving up answer quality.

            Two things are shipped together:

            - A **sample React app** (`sample-app/`) that graphify analyses.
            - A **presentation harness** (`presentation/`) that displays the graph and, side-by-side, sends the *same* question to an LLM with two different contexts (naive full-file dump vs graphify's query output) — so an audience can watch the token savings happen in real time with real numbers.

            Every number on screen traces back to a real graphify run or a real tokenizer call. No mocked stats anywhere.

            > **How the pitch goes:** a real product's docs on graphify claim 87 %–99 % fewer tokens per code question. This repo lets you *reproduce* that claim on a real repo, in real time, in front of an audience, using real API bills as receipts.

            ---

            ## What the demo proves — the actual numbers

            Measured on this repo's [sample-app/](sample-app/) (22 code files, ~14K tokens of raw source), tokenizer `cl100k_base`:

            | Question type | Raw-dump tokens | Graphify tokens | Saved |
            |---|---:|---:|---:|
            | **flow** — *how does creating a task flow from the form to the API?* | 13,761 | 1,755 | **−87.2 %  (7.8×)** |
            | **explain** — *explain the TaskCard component* | 13,761 | 159 | **−98.8 %  (86.6×)** |
            | **path** — *shortest path: TaskForm → tasksApi* | 13,761 | 47 | **−99.7 %  (293×)** |

            The narrower the question, the bigger the win — because a raw-file-dump is always the same size regardless of what you asked, while graphify's context scales with the *answer*.

            Raw fixture: [sample-app/graphify-out/sample-queries.json](sample-app/graphify-out/sample-queries.json)
            Grading logic (WIP): [presentation/src/core/evaluator.ts](presentation/src/core/evaluator.ts)

            ---

            ## Repository layout

            ```
            GraphifyDemo/
            ├── sample-app/         ← Part 1: the codebase graphify analyses
            │   ├── src/            ← real React task-board app (components, hooks, api, utils)
            │   └── graphify-out/   ← graphify's real output + helper scripts + live-rebuild loop
            │
            └── presentation/       ← Part 2: the on-stage demo web app
                ├── server/         ← Express /api/chat proxy (keeps API key server-side)
                ├── public/         ← graphify's graph.html served verbatim
                └── src/
                    ├── data/       ← copied fixtures from sample-app/graphify-out/
                    ├── core/       ← token counter, evaluator, provider creds
                    └── components/ ← GraphView · ReportHighlights · TokenDashboard · ChatCompare · ProviderSettings
            ```

            - **sample-app/** — see [sample-app/README.md](sample-app/README.md)
            - **presentation/** — see [presentation/README.md](presentation/README.md)

            ---

            ## Quick start

            If you want to run this exact demo end-to-end, follow [SETUP.md](SETUP.md) — every command is copy-pasteable PowerShell that has been executed and verified.

            **TL;DR:**

            ```powershell
            # 1. Install graphify (once per machine)
            uv tool install graphifyy
            graphify vscode install     # optional — installs the /graphify skill in Copilot Chat

            # 2. Build the graph on the sample app
            cd sample-app
            $py = (Get-Content graphify-out\.graphify_python -Raw).Trim()
            & $py graphify-out\_rebuild.py    # ~2 seconds

            # 3. Measure real token savings
            & $py graphify-out\_measure_savings.py

            # 4. Start the presentation
            cd ..\presentation
            npm install
            npm run dev                        # http://localhost:5174/
            ```

            Full walk-through with troubleshooting, model-choice guidance, and the manual "code-only fast path" for hosts that can't dispatch subagents lives in [SETUP.md](SETUP.md).

            Unsure what a term means (`AST extraction`, `cl100k_base`, `god node`, `groundedness`, `hybrid retrieval`)? Everything is in [TERMINOLOGY.md](TERMINOLOGY.md).

            ---

            ## Live demo flow

            Three keystrokes and three tabs. Bottom nav in the presentation UI, also driven by ← / → arrow keys:

            1. **Graph** — the actual `graph.html` graphify produced, embedded verbatim. Not a re-render. Credibility point: "this is the raw tool output."
            2. **Report** — god nodes, cross-community surprising connections, auto-generated suggested questions parsed straight out of `GRAPH_REPORT.md`.
            3. **Tokens** — animated before/after count-ups, real numbers from real graphify runs. Cycle through 3 question types (flow / explain / path) to show the ratio spread.
            4. **Chat** — paste an OpenAI or Anthropic key in the settings card (kept only in `sessionStorage`), hit **Verify**, then **Ask both** — two parallel `/api/chat` calls, real answers, real `prompt_tokens` from the provider echoed on screen. The receipt is on the audience's screen.

            **Live-changing graph** (optional, ~30 s): edit a file in `sample-app/src/`, rerun `_rebuild.py`, watch the Graph tab pick up the new nodes. Nothing is faked — the interactive HTML actually regenerates.

            ---

            ## What this repo does *not* do (yet — see [TODO.md](TODO.md))

            Two honest gaps surfaced during the build:

            - **Ad-hoc chat questions still use pre-baked graphify context.** Only the 3 preset questions get context generated for them. An audience question ("how many priorities in the dropdown?") gets a stale context that can't answer it — because graphify's graph stores relationships, not literal values.
            - **The evaluator that grades answers on coverage + groundedness** (in [presentation/src/core/evaluator.ts](presentation/src/core/evaluator.ts) and [presentation/src/data/eval-checklist.ts](presentation/src/data/eval-checklist.ts)) is scaffolded but not yet wired into a UI panel.

            Both are planned. See [TODO.md](TODO.md) for the acceptance criteria and the two tasks (A: live `/api/graphify` endpoint; B: hybrid retrieval — graphify locates the file, a small targeted read ships the value; still ~50× smaller than the raw dump).

            ---

            ## Credits

            - **graphify** — Safi Shamsi et al. → https://github.com/Graphify-Labs/graphify (MIT)
            - **sample-app** — a mock task-board built specifically to have interesting graph edges for the demo
            - **presentation** — original for this repo. Design language borrowed from a specific product's system; see [`presentation/tailwind.config.js`](presentation/tailwind.config.js) for the tokens

            ---

            ## Files worth knowing about

            | File | Why |
            |---|---|
            | [SETUP.md](SETUP.md) | Reproducible copy-paste sequence to install, build, measure, and present |
            | [TERMINOLOGY.md](TERMINOLOGY.md) | Glossary for every shortcut/jargon term in the docs and code |
            | [TODO.md](TODO.md) | Two known gaps + acceptance criteria for the post-demo work |
            | [GRAPHIFY_DEMO_COPILOT_PROMPT.md](GRAPHIFY_DEMO_COPILOT_PROMPT.md) | The original spec Copilot was given to build this demo — kept as record |
            | [sample-app/graphify-out/](sample-app/graphify-out/) | Real graphify output + the helper scripts that drive the live-rebuild loop |

            ---

            ## License

            Not yet declared — this is a demo repo. graphify itself is MIT.