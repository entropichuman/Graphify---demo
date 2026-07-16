// Deterministic grader. Same code path used by both:
//   - `npm run eval` (offline, writes eval-results.json)
//   - <EvalPanel /> "Run live" button (in-browser, calls /api/chat)
// so numbers are reproducible and the on-stage scorecard can be recomputed
// at any time from raw answers.

import type { GraphJson } from "../data/fixtures";

export interface CoverageResult {
  required: string[];
  matched: string[];
  missed: string[];
  score: number; // matched / required  (0..1)
}

export interface GroundednessResult {
  namedSymbols: string[]; // code-like tokens the answer named
  realSymbols: string[]; // subset that exist as nodes in graph.json
  inventedSymbols: string[]; // subset that do NOT exist -> hallucination
  score: number; // realSymbols / namedSymbols (1 if it named nothing code-like)
}

export interface AnswerScore {
  coverage: CoverageResult;
  groundedness: GroundednessResult;
}

// Build the set of "known symbols" once from graph.json — this is the
// ground-truth vocabulary the answer is allowed to name without inventing.
export function buildSymbolIndex(graph: GraphJson): Set<string> {
  const set = new Set<string>();
  for (const n of graph.nodes) {
    const rawId = String(n.id).toLowerCase();
    // Node ids often carry a path prefix (e.g. "src_hooks_usetasks_usetasks").
    // Add the id itself and the last underscore-separated segment so a plain
    // "useTasks" mention still matches.
    set.add(rawId);
    const last = rawId.split(/[_./]/).pop();
    if (last) set.add(last);

    if (typeof n.label === "string") {
      const label = n.label.replace(/\(\)$/, "").toLowerCase();
      if (label) set.add(label);
    }
    if (typeof n.source_file === "string") {
      const parts = n.source_file.split("/").pop();
      if (parts) {
        set.add(parts.toLowerCase());
        set.add(parts.replace(/\.[^.]+$/, "").toLowerCase());
      }
    }
  }
  // Well-known non-code tokens the grader should not treat as code-like.
  for (const w of [
    "the", "and", "for", "with", "from", "into", "into", "when",
    "then", "step", "which", "note", "this",
  ]) {
    set.add(w);
  }
  return set;
}

const CODE_LIKE_RE = /`([A-Za-z_][\w.]*?)`|\b([A-Z][A-Za-z0-9]{2,})\b|\b([a-z][A-Za-z0-9]{2,})\(\)/g;

function extractNamedSymbols(answer: string): string[] {
  const found = new Set<string>();
  let m: RegExpExecArray | null;
  while ((m = CODE_LIKE_RE.exec(answer))) {
    const raw = m[1] ?? m[2] ?? m[3];
    if (!raw) continue;
    // Strip trailing punctuation, drop pure prose words that happened to be
    // capitalized at sentence start (heuristic: keep if it also appears
    // lowercased elsewhere in the answer as a code token, or if it contains
    // a lowercase-uppercase boundary → camelCase / PascalCase code).
    const cleaned = raw.replace(/[.,;:!?]+$/, "");
    if (!cleaned) continue;
    if (/^[A-Z][a-z]+$/.test(cleaned)) {
      // "The", "This", "Node", "React" — plain capitalized words.
      // Keep only if it's a well-known identifier we track downstream; the
      // groundedness check will validate against the symbol index anyway.
      // Adding it is safe: if it's real (e.g. Task, Board, React), it's in
      // the graph; if not, it flags as invented. That's the honest behavior.
    }
    found.add(cleaned);
  }
  return [...found];
}

export function gradeAnswer(
  answer: string,
  requiredSymbols: string[],
  symbolIndex: Set<string>
): AnswerScore {
  const lc = answer.toLowerCase();

  const matched: string[] = [];
  const missed: string[] = [];
  for (const req of requiredSymbols) {
    // Word-boundary match, case insensitive. `useTasks` matches `useTasks()`,
    // `useTasks.`, etc., but not `useTasksResult`.
    const pattern = new RegExp(`\\b${escapeRe(req.toLowerCase())}\\b`);
    if (pattern.test(lc)) matched.push(req);
    else missed.push(req);
  }

  const named = extractNamedSymbols(answer);
  const real: string[] = [];
  const invented: string[] = [];
  for (const sym of named) {
    if (symbolIndex.has(sym.toLowerCase())) real.push(sym);
    else invented.push(sym);
  }

  return {
    coverage: {
      required: requiredSymbols,
      matched,
      missed,
      score: requiredSymbols.length ? matched.length / requiredSymbols.length : 1,
    },
    groundedness: {
      namedSymbols: named,
      realSymbols: real,
      inventedSymbols: invented,
      score: named.length ? real.length / named.length : 1,
    },
  };
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
