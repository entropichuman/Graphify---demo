// Phase 3 - Report highlights.
// Parses GRAPH_REPORT.md and surfaces the three sections the SKILL.md tells
// the agent to paste back after every run: God Nodes, Surprising Connections,
// and Suggested Questions.

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  IconAtom2,
  IconArrowsRight,
  IconQuestionMark,
  IconHash,
} from "@tabler/icons-react";
import { graphReportMarkdown } from "../data/fixtures";

interface GodNode {
  name: string;
  edges: number;
}

interface Surprise {
  source: string;
  relation: string;
  target: string;
  provenance?: string;
  sourceFile?: string;
  targetFile?: string;
}

interface Suggestion {
  question: string;
  reason?: string;
}

// Extract the block between two `##`-level headings.
function section(md: string, heading: RegExp): string {
  const lines = md.split(/\r?\n/);
  const start = lines.findIndex((l) => heading.test(l));
  if (start < 0) return "";
  const end = lines
    .slice(start + 1)
    .findIndex((l) => /^##\s/.test(l));
  return lines
    .slice(start + 1, end < 0 ? undefined : start + 1 + end)
    .join("\n")
    .trim();
}

function parseGodNodes(md: string): GodNode[] {
  const body = section(md, /^##\s+God Nodes/);
  const out: GodNode[] = [];
  for (const line of body.split(/\r?\n/)) {
    // "1. `compilerOptions` - 18 edges"
    const m = line.match(/^\d+\.\s+`([^`]+)`\s*[-\u2013]\s*(\d+)\s+edges?/);
    if (m) out.push({ name: m[1], edges: Number(m[2]) });
  }
  return out;
}

function parseSurprises(md: string): Surprise[] {
  const body = section(md, /^##\s+Surprising Connections/);
  const out: Surprise[] = [];
  const lines = body.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    // "- `login()` --calls--> `request()`  [EXTRACTED]"
    const m = lines[i].match(
      /^-\s+`([^`]+)`\s+--([^-]+?)-->\s+`([^`]+)`\s*(?:\[([^\]]+)\])?/
    );
    if (!m) continue;
    const [, source, relation, target, provenance] = m;
    // next non-empty indented line may hold the "src → tgt" path pair
    const next = lines[i + 1]?.trim() ?? "";
    let sourceFile: string | undefined;
    let targetFile: string | undefined;
    const pathMatch = next.match(/^(.+?)\s*[\u2192\-]>\s*(.+)$/);
    if (pathMatch && !next.startsWith("-")) {
      sourceFile = pathMatch[1].trim();
      targetFile = pathMatch[2].trim();
    }
    out.push({
      source,
      relation: relation.trim(),
      target,
      provenance,
      sourceFile,
      targetFile,
    });
  }
  return out;
}

function parseSuggestions(md: string): Suggestion[] {
  const body = section(md, /^##\s+Suggested Questions/);
  const out: Suggestion[] = [];
  const lines = body.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    // "- **Why does `react` connect ...?**"
    const m = lines[i].match(/^-\s+\*\*(.+?)\*\*\s*$/);
    if (!m) continue;
    const question = m[1].trim();
    // reason lives on the following italics line: "  _...higher betweenness.._"
    let reason: string | undefined;
    for (let j = i + 1; j < lines.length; j++) {
      const r = lines[j].trim();
      if (!r) continue;
      if (/^-\s+/.test(r)) break;
      const rm = r.match(/^_(.+)_$/);
      if (rm) {
        reason = rm[1];
      }
      break;
    }
    out.push({ question, reason });
  }
  return out;
}

function parseSummaryLine(md: string): {
  nodes?: number;
  edges?: number;
  communities?: number;
  extractedPct?: number;
  inferredPct?: number;
  ambiguousPct?: number;
  inputTokens?: number;
  outputTokens?: number;
} {
  const body = section(md, /^##\s+Summary/);
  const summary: ReturnType<typeof parseSummaryLine> = {};
  const l1 = body.match(/(\d+)\s+nodes.*?(\d+)\s+edges.*?(\d+)\s+communities/);
  if (l1) {
    summary.nodes = Number(l1[1]);
    summary.edges = Number(l1[2]);
    summary.communities = Number(l1[3]);
  }
  const l2 = body.match(
    /(\d+)%\s+EXTRACTED[\s\S]*?(\d+)%\s+INFERRED[\s\S]*?(\d+)%\s+AMBIGUOUS/
  );
  if (l2) {
    summary.extractedPct = Number(l2[1]);
    summary.inferredPct = Number(l2[2]);
    summary.ambiguousPct = Number(l2[3]);
  }
  const l3 = body.match(/([\d,]+)\s+input\s*[·.]\s*([\d,]+)\s+output/);
  if (l3) {
    summary.inputTokens = Number(l3[1].replace(/,/g, ""));
    summary.outputTokens = Number(l3[2].replace(/,/g, ""));
  }
  return summary;
}

export function ReportHighlights() {
  const parsed = useMemo(
    () => ({
      summary: parseSummaryLine(graphReportMarkdown),
      gods: parseGodNodes(graphReportMarkdown),
      surprises: parseSurprises(graphReportMarkdown),
      suggestions: parseSuggestions(graphReportMarkdown),
    }),
    []
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      <header className="mb-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="pill pill-green">Phase 2 · Report</span>
          <span className="text-sm text-brand-inkMuted">
            Parsed straight from{" "}
            <span className="kbd">GRAPH_REPORT.md</span> — nothing hand-picked.
          </span>
        </div>
        <h2 className="text-3xl font-medium text-brand-ink">
          What graphify surfaced from the code
        </h2>
        {parsed.summary.nodes !== undefined && (
          <p className="mt-2 text-brand-inkMuted">
            {parsed.summary.nodes} nodes · {parsed.summary.edges} edges ·{" "}
            {parsed.summary.communities} communities ·{" "}
            <span className="text-brand-green">
              {parsed.summary.extractedPct}% extracted
            </span>{" "}
            · <span className="kbd">
              {parsed.summary.inputTokens ?? 0} in / {parsed.summary.outputTokens ?? 0} out
            </span>{" "}
            LLM tokens spent building the graph
          </p>
        )}
      </header>

      <div className="grid grid-cols-3 gap-4">
        <div className="card p-5">
          <div className="mb-4 flex items-center gap-2">
            <IconAtom2 size={18} className="text-brand-green" />
            <h3 className="font-medium text-brand-ink">
              God Nodes{" "}
              <span className="text-brand-inkMuted">· most connected</span>
            </h3>
          </div>
          <ol className="space-y-2">
            {parsed.gods.slice(0, 10).map((g, i) => (
              <li key={`${g.name}-${i}`} className="flex items-baseline gap-3">
                <span className="w-5 text-right text-sm text-brand-inkMuted">
                  {i + 1}
                </span>
                <span className="kbd">{g.name}</span>
                <span className="ml-auto text-sm text-brand-inkMuted">
                  <IconHash size={12} className="inline -translate-y-px" />
                  {g.edges}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="card p-5">
          <div className="mb-4 flex items-center gap-2">
            <IconArrowsRight size={18} className="text-brand-purpleText" />
            <h3 className="font-medium text-brand-ink">
              Surprising Connections{" "}
              <span className="text-brand-inkMuted">· cross-community</span>
            </h3>
          </div>
          <ul className="space-y-3">
            {parsed.surprises.map((s, i) => (
              <li key={i} className="text-sm">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="kbd">{s.source}</span>
                  <span className="text-brand-inkMuted">--{s.relation}→</span>
                  <span className="kbd">{s.target}</span>
                  {s.provenance && (
                    <span className="pill pill-green" style={{ padding: "1px 6px" }}>
                      {s.provenance}
                    </span>
                  )}
                </div>
                {s.sourceFile && s.targetFile && (
                  <div className="mt-0.5 text-xs text-brand-inkMuted">
                    {s.sourceFile} → {s.targetFile}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5">
          <div className="mb-4 flex items-center gap-2">
            <IconQuestionMark size={18} className="text-brand-green" />
            <h3 className="font-medium text-brand-ink">
              Suggested Questions{" "}
              <span className="text-brand-inkMuted">· graph-native</span>
            </h3>
          </div>
          <ul className="space-y-3">
            {parsed.suggestions.slice(0, 6).map((s, i) => (
              <li key={i} className="text-sm">
                <div
                  className="text-brand-ink"
                  dangerouslySetInnerHTML={{
                    __html: s.question.replace(
                      /`([^`]+)`/g,
                      '<span class="kbd">$1</span>'
                    ),
                  }}
                />
                {s.reason && (
                  <div className="mt-1 text-xs italic text-brand-inkMuted">
                    {s.reason}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}
