// Phase 5 - Side-by-side chat.
//
// One question, two /api/chat calls: left pane uses raw src/ files as
// context, right pane uses the graphify query output for the same
// question. We show the real answers plus the real prompt-token counts
// the provider returned (falling back to our cl100k_base estimate when
// the provider doesn't echo usage).

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  IconBolt,
  IconCode,
  IconGraph,
  IconAlertCircle,
  IconArrowRight,
} from "@tabler/icons-react";
import {
  concatSampleFilesForRawContext,
  sampleQueries,
} from "../data/fixtures";
import { countTokens, TOKENIZER_NAME } from "../core/tokenCounter";
import {
  credsToRequestFields,
  useProviderCreds,
  type ProviderCreds,
} from "../core/providerCreds";
import { ProviderSettings } from "./ProviderSettings";

interface ChatResponse {
  provider: string;
  model: string;
  source?: "request" | "env";
  answer: string;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  } | null;
}

interface PaneState {
  status: "idle" | "loading" | "done" | "error";
  contextTokensLocal: number;
  contextChars: number;
  response?: ChatResponse;
  error?: string;
  elapsedMs?: number;
}

async function ask(
  context: string,
  question: string,
  label: string,
  creds: ProviderCreds
): Promise<ChatResponse> {
  const r = await fetch("/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      context,
      question,
      label,
      ...credsToRequestFields(creds),
    }),
  });
  if (!r.ok) {
    const body = await r.text();
    throw new Error(`server ${r.status}: ${body}`);
  }
  return (await r.json()) as ChatResponse;
}

export function ChatCompare() {
  const initial = sampleQueries.queries[0];
  const [question, setQuestion] = useState(
    typeof initial.input === "string" ? initial.input : initial.display
  );
  const [selectedId, setSelectedId] = useState(initial.id);
  const { creds, patch, clear } = useProviderCreds();

  const rawContext = useMemo(() => concatSampleFilesForRawContext(), []);
  const currentQuery = useMemo(
    () =>
      sampleQueries.queries.find((q) => q.id === selectedId) ??
      sampleQueries.queries[0],
    [selectedId]
  );
  const graphContext = currentQuery.output;

  const rawTokensLocal = useMemo(() => countTokens(rawContext), [rawContext]);
  const graphTokensLocal = useMemo(
    () => countTokens(graphContext),
    [graphContext]
  );

  const [left, setLeft] = useState<PaneState>({
    status: "idle",
    contextTokensLocal: rawTokensLocal,
    contextChars: rawContext.length,
  });
  const [right, setRight] = useState<PaneState>({
    status: "idle",
    contextTokensLocal: graphTokensLocal,
    contextChars: graphContext.length,
  });

  function onSelectQuery(id: string) {
    setSelectedId(id);
    const q = sampleQueries.queries.find((x) => x.id === id);
    if (q) {
      setQuestion(typeof q.input === "string" ? q.input : q.display);
      setLeft({
        status: "idle",
        contextTokensLocal: rawTokensLocal,
        contextChars: rawContext.length,
      });
      setRight({
        status: "idle",
        contextTokensLocal: countTokens(q.output),
        contextChars: q.output.length,
      });
    }
  }

  async function runBoth() {
    setLeft((s) => ({ ...s, status: "loading" }));
    setRight((s) => ({ ...s, status: "loading" }));
    const t0 = performance.now();

    const rawPromise = ask(rawContext, question, "raw src/ dump", creds)
      .then((res) => {
        setLeft({
          status: "done",
          contextTokensLocal: rawTokensLocal,
          contextChars: rawContext.length,
          response: res,
          elapsedMs: performance.now() - t0,
        });
      })
      .catch((err: Error) => {
        setLeft({
          status: "error",
          contextTokensLocal: rawTokensLocal,
          contextChars: rawContext.length,
          error: err.message,
        });
      });

    const graphPromise = ask(graphContext, question, "graphify output", creds)
      .then((res) => {
        setRight({
          status: "done",
          contextTokensLocal: graphTokensLocal,
          contextChars: graphContext.length,
          response: res,
          elapsedMs: performance.now() - t0,
        });
      })
      .catch((err: Error) => {
        setRight({
          status: "error",
          contextTokensLocal: graphTokensLocal,
          contextChars: graphContext.length,
          error: err.message,
        });
      });

    await Promise.all([rawPromise, graphPromise]);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      <header className="mb-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="pill pill-green">Phase 4 · Side-by-side chat</span>
          <span className="text-sm text-brand-inkMuted">
            Same question, two contexts, two real{" "}
            <span className="kbd">/api/chat</span> calls.
          </span>
        </div>
        <h2 className="text-3xl font-medium text-brand-ink">
          The proof: does graphify's smaller context give a worse answer?
        </h2>
      </header>

      <ProviderSettings creds={creds} onPatch={patch} onClear={clear} />

      <div className="mb-4 flex flex-wrap gap-2">
        {sampleQueries.queries.map((q) => (
          <button
            type="button"
            key={q.id}
            onClick={() => onSelectQuery(q.id)}
            className={`rounded-card border-hair px-3 py-1.5 text-xs transition ${
              q.id === selectedId
                ? "border-brand-green bg-brand-tealLight font-medium text-brand-green"
                : "border-brand-rule bg-white text-brand-inkMuted hover:bg-neutral-50"
            }`}
          >
            {q.display}
          </button>
        ))}
      </div>

      <div className="card p-4 mb-4 flex items-center gap-3">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="flex-1 rounded-md border-hair border-brand-rule bg-white px-3 py-2 text-sm text-brand-ink outline-none focus:border-brand-green"
          placeholder="Ask about the task-board codebase..."
        />
        <button
          type="button"
          onClick={runBoth}
          disabled={left.status === "loading" || right.status === "loading"}
          className="inline-flex items-center gap-2 rounded-md bg-brand-green px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          <IconBolt size={16} /> Ask both
          <IconArrowRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Pane
          title="Raw context (dump every src/ file)"
          icon={<IconCode size={16} />}
          tone="amber"
          state={left}
        />
        <Pane
          title="graphify context (query output only)"
          icon={<IconGraph size={16} />}
          tone="green"
          state={right}
        />
      </div>

      <p className="mt-3 text-xs text-brand-inkMuted">
        Local counts use <span className="kbd">{TOKENIZER_NAME}</span> on the
        context alone; provider counts come from{" "}
        <span className="kbd">usage.prompt_tokens</span> in the real API
        response and additionally include the system prompt (~30 tok), the{" "}
        <span className="kbd">CONTEXT/QUESTION</span> wrapper, and per-message
        framing — a fixed ~100–200 tok overhead on both panes, so the ratio is
        unchanged.
      </p>
    </motion.section>
  );
}

function Pane({
  title,
  icon,
  tone,
  state,
}: {
  title: string;
  icon: React.ReactNode;
  tone: "amber" | "green";
  state: PaneState;
}) {
  const toneClass = tone === "green" ? "pill-green" : "pill-amber";
  return (
    <div className="card p-5" style={{ minHeight: 420 }}>
      <div className="mb-3 flex items-center gap-2">
        <span className={`pill ${toneClass}`}>{icon} {title}</span>
      </div>

      <div className="mb-3 grid grid-cols-3 gap-2 text-xs">
        <Metric
          label="local tokens"
          value={state.contextTokensLocal.toLocaleString()}
          hint="cl100k_base count of the context we sent (matches Token Dashboard)"
        />
        <Metric
          label="provider prompt_tokens"
          value={
            state.response?.usage?.prompt_tokens?.toLocaleString() ?? "—"
          }
          delta={
            state.response?.usage
              ? state.response.usage.prompt_tokens - state.contextTokensLocal
              : undefined
          }
          hint="what the provider actually billed (context + system prompt + wrapper + message framing)"
        />
        <Metric
          label="elapsed"
          value={
            state.elapsedMs !== undefined
              ? `${Math.round(state.elapsedMs)} ms`
              : "—"
          }
        />
      </div>

      <div className="min-h-64 rounded-md border-hair border-brand-rule bg-neutral-50 p-3 text-sm text-brand-ink">
        {state.status === "idle" && (
          <span className="text-brand-inkMuted">
            Press <span className="kbd">Ask both</span> to send the request.
          </span>
        )}
        {state.status === "loading" && (
          <span className="text-brand-inkMuted">Waiting for the model…</span>
        )}
        {state.status === "error" && (
          <div className="flex gap-2 text-red-700">
            <IconAlertCircle size={16} className="mt-0.5" />
            <div>
              <div className="font-medium">Request failed</div>
              <pre className="whitespace-pre-wrap text-xs">{state.error}</pre>
            </div>
          </div>
        )}
        {state.status === "done" && state.response && (
          <div>
            <div className="mb-2 text-xs text-brand-inkMuted">
              {state.response.provider} · {state.response.model}
            </div>
            <div className="whitespace-pre-wrap leading-relaxed">
              {state.response.answer}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  delta,
  hint,
}: {
  label: string;
  value: string;
  delta?: number;
  hint?: string;
}) {
  const deltaSign = delta === undefined ? "" : delta > 0 ? "+" : "";
  const deltaText =
    delta !== undefined && Number.isFinite(delta)
      ? `${deltaSign}${delta.toLocaleString()} vs local`
      : null;
  return (
    <div
      className="rounded-md border-hair border-brand-rule bg-white p-2"
      title={hint}
    >
      <div className="text-[10px] uppercase tracking-wide text-brand-inkMuted">
        {label}
      </div>
      <div className="mt-0.5 flex items-baseline gap-1.5">
        <span className="text-sm font-medium tabular-nums text-brand-ink">
          {value}
        </span>
        {deltaText && (
          <span
            className="text-[10px] tabular-nums text-brand-inkMuted"
            title="context + system prompt + wrapper + per-message framing"
          >
            {deltaText}
          </span>
        )}
      </div>
    </div>
  );
}
