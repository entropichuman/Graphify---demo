# TODO — after the demo

Post-demo work to close the honest gap surfaced during the live run:

> **Q:** "how many priorities do we have in dropdown while creating a task?"
> **Raw pane:** "3 — low, medium, high" ✅
> **Graphify pane:** "the given information doesn't contain this" ❌

**Why it happened:** the chat panel sent the *pre-baked* graphify output from
`sample-queries.json` (generated for the 3 preset structural questions) as
context for an ad-hoc value-lookup question. Even a live `graphify query` /
`graphify explain` alone would not have answered it — graphify's graph stores
**node coordinates and relationships**, not **literal values**.

The real production pattern is a two-step hybrid: use graphify to locate the
node, then read only that file (±a few lines). It stays ~50× smaller than the
raw dump, but actually answers value questions.

---

## A. Live per-question graphify (`POST /api/graphify`)

Replace the pre-baked `sample-queries.json` fixture with a real endpoint that
runs graphify against the sample-app graph on demand.

- [ ] Add `POST /api/graphify` in [presentation/server/index.ts](presentation/server/index.ts) that shells out to:
    - `graphify query "<question>"` for natural-language questions
    - `graphify explain "<symbol>"` if the question is a bare identifier
    - `graphify path "<A>" "<B>"` if the question matches `path A -> B`
  All three run in `sample-app/` cwd. Return `{ stdout, cmd, elapsedMs }`.
- [ ] In [ChatCompare.tsx](presentation/src/components/ChatCompare.tsx), before firing the right-pane `/api/chat`, call
      `/api/graphify` with the current question and use its `stdout` as the
      graphify context — NOT the fixture output.
- [ ] Keep the preset pills but relabel them as "cached" (fixture) vs "live"
      (calls `/api/graphify` on submit). Both should be reproducible; the
      audience should see which one is which.
- [ ] Cache live results in-memory keyed by question so hitting **Ask both**
      twice on the same question doesn't spawn duplicate CLI runs.
- [ ] Timeout: 15s hard cap; surface the timeout as a red error in the pane,
      not a hang.
- [ ] Windows PATH: graphify was installed via `uv tool install graphifyy`
      into `C:\Users\nnithin\AppData\Roaming\uv\tools\graphifyy\Scripts`. The
      spawned child needs that on PATH. Either extend `PATH` in `spawn` env
      or invoke the interpreter directly:
      `<uvPython> -m graphify query "<q>"`.
- [ ] Update the footnote / help copy to say the graphify pane now uses a
      **live** graphify call, not a fixture.

**Acceptance:** typing any ad-hoc structural question ("what calls
`useTasks`?", "trace `login` to `request`") produces a fresh, correct
right-pane answer within a few seconds, with real graphify output visible in
a "show context" expander.

---

## B. Hybrid retrieval — graphify locates, file-slice fills in the value

After A: for every node in the live graphify output that has a
`source_file` + `source_location`, fetch a small window (±10 lines) from the
sample-app source tree and append it to the context. This is what makes value
questions like "how many priorities?" answerable — graphify says "look at
`TaskForm.tsx:L10`", the retriever ships lines 5–15 of that file, and the
model then sees `["low", "medium", "high"]`.

- [ ] Parse graphify output for `NODE <name> [src=<path> loc=L<n>]` lines
      (or use `graphify query --json` if the CLI supports it — check).
- [ ] For each unique `(path, line)` pair, read `sample-app/<path>` lines
      `[max(1,n-10) .. n+10]`, prefix with `// FILE: <path>#L<n>` header,
      dedupe overlapping windows.
- [ ] Cap total added source at ~2,000 tokens (configurable). Prefer nodes
      with higher relevance (first N in the graphify traversal, or those
      matching keywords from the question).
- [ ] Return the combined `{ graphOutput, sourceSlices, totalTokens }` from
      the server so the UI can show both parts separately (audience should
      see that we added ~200 tokens of source, not 13,000).
- [ ] Add a third "hybrid" metric row to the graphify pane:
      `graph tokens` + `slice tokens` = `hybrid total`, and update the
      Token Dashboard to show a third bar: raw · graphify-only · hybrid.
- [ ] Sanity check: run all 3 preset questions through hybrid mode too —
      answers should be equal or better, tokens should still be a fraction
      of raw (target ≥ 20× smaller).

**Acceptance:** the "how many priorities?" question answered on stage
returns "3 — low, medium, high" in the graphify pane, using < 500 tokens of
context (vs 13,761 raw), and the Token Dashboard visibly picks up the third
bar.

---

## Presenter script updates (once A+B ship)

- Open with the 3 preset structural questions to show the clean 8×–290×
  savings ratio — the strongest, most reproducible number.
- Then invite an audience question. Fire it live with hybrid mode. If it's a
  value question, the pane still answers correctly — and the on-stage token
  counter proves the savings held.
- If it's a structural question, hybrid barely adds tokens; if it's a value
  question, hybrid adds a small source slice. Either way, the "% saved"
  headline stays north of 90%.

---

## Nice-to-have (post A+B, only if time)

- [ ] Streaming SSE from `/api/chat` so both panes fill token-by-token — the
      right pane visibly finishing first is the single most memorable moment.
      *Deferred earlier as staging-over-substance; safe to add once A+B are
      real, because the underlying comparison is honest.*
- [ ] `presentation/scripts/eval.ts` — the objective grader (coverage +
      groundedness) started in [src/core/evaluator.ts](presentation/src/core/evaluator.ts) and [src/data/eval-checklist.ts](presentation/src/data/eval-checklist.ts). Wire it into
      a new "Evaluate" step in the nav so the honest scorecard is part of
      the live demo, not just an offline artifact.
- [ ] Per-question latency budget shown in the pane header (e.g. 
      "budget 2s · actual 1.4s") — makes the speed win visible even when
      answers are similar.
