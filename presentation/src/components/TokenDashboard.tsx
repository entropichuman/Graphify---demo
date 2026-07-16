// Phase 4 - Token dashboard.
//
// The "prove it" moment. For each saved sample question we compute
// - rawTokens: countTokens(every src/* file concatenated, prefixed // FILE:)
// - graphTokens: countTokens(graphify's actual output for that question)
// - saved / percent / ratio
// using gpt-tokenizer (cl100k_base) in the browser. The same cl100k_base
// tokenizer produced the fixture server-side (Python tiktoken), so the
// numbers on stage match the ones in sample-queries.json exactly.

import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  IconArrowDownRight,
  IconChartBar,
  IconCode,
  IconGraph,
  IconInfoCircle,
} from "@tabler/icons-react";
import {
  concatSampleFilesForRawContext,
  sampleFiles,
  sampleQueries,
  type SampleQuery,
} from "../data/fixtures";
import { TOKENIZER_NAME, TOKENIZER_NOTE, countTokens } from "../core/tokenCounter";

interface Measured {
  query: SampleQuery;
  rawTokens: number;
  graphTokens: number;
  savedTokens: number;
  savedPercent: number;
  ratio: number;
}

function CountUp({ value, className = "" }: { value: number; className?: string }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18, mass: 1 });
  const rounded = useTransform(spring, (v) => Math.round(v).toLocaleString());
  useEffect(() => {
    mv.set(value);
  }, [value, mv]);
  return <motion.span className={className}>{rounded}</motion.span>;
}

export function TokenDashboard() {
  // Precompute once - concat + tokenise is cheap for this corpus but do it
  // in a memo so component re-renders don't repay it.
  const measured = useMemo<Measured[]>(() => {
    const rawConcat = concatSampleFilesForRawContext();
    const rawTokens = countTokens(rawConcat);
    return sampleQueries.queries.map((q) => {
      const graphTokens = countTokens(q.output);
      const saved = rawTokens - graphTokens;
      return {
        query: q,
        rawTokens,
        graphTokens,
        savedTokens: saved,
        savedPercent: (saved / rawTokens) * 100,
        ratio: rawTokens / graphTokens,
      };
    });
  }, []);

  const [selectedId, setSelectedId] = useState(measured[0]?.query.id);
  const current =
    measured.find((m) => m.query.id === selectedId) ?? measured[0];

  // Sanity check: does our in-browser count match the fixture (produced by
  // tiktoken server-side)? Same cl100k_base tokenizer -> should be exact.
  const fixtureMatches =
    current &&
    current.rawTokens === current.query.rawTokens &&
    current.graphTokens === current.query.graphTokens;

  if (!current) return null;

  const chartData = [
    {
      name: "Raw context",
      tokens: current.rawTokens,
      color: "#faeeda",
      stroke: "#b47c1f",
    },
    {
      name: "graphify",
      tokens: current.graphTokens,
      color: "#5dcaa5",
      stroke: "#1a5c45",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      <header className="mb-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="pill pill-green">Phase 3 · Token dashboard</span>
          <span className="pill pill-purple">
            <IconInfoCircle size={12} /> {TOKENIZER_NAME}
          </span>
          <span className="text-sm text-brand-inkMuted">{TOKENIZER_NOTE}</span>
        </div>
        <h2 className="text-3xl font-medium text-brand-ink">
          How many tokens did graphify save?
        </h2>
      </header>

      {/* Question selector */}
      <div className="mb-6 flex flex-wrap gap-2">
        {measured.map((m) => (
          <button
            type="button"
            key={m.query.id}
            onClick={() => setSelectedId(m.query.id)}
            className={`rounded-card border-hair px-4 py-2 text-left text-sm transition ${
              m.query.id === selectedId
                ? "border-brand-green bg-brand-tealLight font-medium text-brand-green"
                : "border-brand-rule bg-white text-brand-ink hover:bg-neutral-50"
            }`}
          >
            <div className="text-xs uppercase tracking-wide text-brand-inkMuted">
              graphify {m.query.type}
            </div>
            <div className="mt-0.5">{m.query.display}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Left column - three big numbers */}
        <div className="col-span-4 space-y-4">
          <div className="card-hero p-6">
            <div className="mb-2 flex items-center gap-2 text-brand-inkMuted">
              <IconCode size={16} />
              <span className="text-sm">Raw context (all src/ files)</span>
            </div>
            <div className="text-5xl font-medium text-brand-ink tabular-nums">
              <CountUp value={current.rawTokens} />
            </div>
            <div className="mt-1 text-sm text-brand-inkMuted">
              tokens · {sampleFiles.length} files concatenated
            </div>
          </div>

          <div className="card-hero p-6 bg-brand-tealLight border-brand-tealMid">
            <div className="mb-2 flex items-center gap-2 text-brand-green">
              <IconGraph size={16} />
              <span className="text-sm font-medium">graphify context</span>
            </div>
            <div className="text-5xl font-medium text-brand-green tabular-nums">
              <CountUp value={current.graphTokens} />
            </div>
            <div className="mt-1 text-sm text-brand-inkMuted">
              tokens · from <span className="kbd">graphify {current.query.type}</span>
            </div>
          </div>

          <div className="card-hero p-6 bg-brand-purpleLight border-brand-purpleText">
            <div className="mb-2 flex items-center gap-2 text-brand-purpleText">
              <IconArrowDownRight size={16} />
              <span className="text-sm font-medium">Saved</span>
            </div>
            <div className="text-5xl font-medium text-brand-purpleText tabular-nums">
              <CountUp value={Math.round(current.savedPercent * 10) / 10} />
              <span className="text-3xl">%</span>
            </div>
            <div className="mt-1 text-sm text-brand-inkMuted">
              <CountUp value={current.savedTokens} /> tokens ·{" "}
              {current.ratio.toFixed(1)}× smaller
            </div>
          </div>
        </div>

        {/* Right column - chart */}
        <div className="col-span-8">
          <div className="card p-6" style={{ height: "100%" }}>
            <div className="mb-3 flex items-center gap-2">
              <IconChartBar size={16} className="text-brand-inkMuted" />
              <h3 className="font-medium text-brand-ink">
                Context sent to the LLM · {current.query.display}
              </h3>
            </div>
            <div style={{ width: "100%", height: 420 }}>
              <ResponsiveContainer>
                <BarChart
                  data={chartData}
                  layout="vertical"
                  margin={{ top: 20, right: 40, bottom: 20, left: 60 }}
                >
                  <XAxis
                    type="number"
                    stroke="#5a6b64"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="#5a6b64"
                    tick={{ fontSize: 13, fontWeight: 500 }}
                    width={110}
                  />
                  <Tooltip
                    formatter={(v: number) => `${v.toLocaleString()} tokens`}
                    contentStyle={{
                      borderRadius: 12,
                      border: "0.5px solid #e5e9e7",
                      fontSize: 13,
                    }}
                  />
                  <Bar dataKey="tokens" radius={[6, 6, 6, 6]}>
                    {chartData.map((d) => (
                      <Cell
                        key={d.name}
                        fill={d.color}
                        stroke={d.stroke}
                        strokeWidth={0.5}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-brand-inkMuted">
              <span>
                Same tokenizer (<span className="kbd">{TOKENIZER_NAME}</span>) for
                both bars.
              </span>
              <span>
                Fixture parity:{" "}
                {fixtureMatches ? (
                  <span className="pill pill-green" style={{ padding: "1px 6px" }}>
                    exact match with tiktoken
                  </span>
                ) : (
                  <span className="pill pill-amber" style={{ padding: "1px 6px" }}>
                    diverged — check tokenizer versions
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
