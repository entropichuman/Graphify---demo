// Provider + model + API key settings panel. Sits at the top of Phase 5.
// Key lives only in this browser tab's sessionStorage; a "Verify" button
// pings /api/verify to prove the key works before running the comparison.

import { useEffect, useState } from "react";
import {
  IconKey,
  IconCheck,
  IconAlertCircle,
  IconLoader2,
  IconEye,
  IconEyeOff,
  IconTrash,
} from "@tabler/icons-react";
import {
  DEFAULT_MODELS,
  credsToRequestFields,
  type Provider,
  type ProviderCreds,
} from "../core/providerCreds";

interface HealthResponse {
  ok: boolean;
  envProvider: Provider | null;
  envModel: string | null;
  acceptsRequestKey: boolean;
}

interface VerifyResponse {
  ok: boolean;
  provider?: Provider;
  model?: string;
  source?: "request" | "env";
  error?: string;
}

type VerifyState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ok"; provider: Provider; model: string; source: "request" | "env" }
  | { status: "error"; error: string };

export function ProviderSettings({
  creds,
  onPatch,
  onClear,
}: {
  creds: ProviderCreds;
  onPatch: (p: Partial<ProviderCreds>) => void;
  onClear: () => void;
}) {
  const [showKey, setShowKey] = useState(false);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [verify, setVerify] = useState<VerifyState>({ status: "idle" });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/health")
      .then((r) => r.json() as Promise<HealthResponse>)
      .then((h) => {
        if (!cancelled) setHealth(h);
      })
      .catch(() => {
        if (!cancelled) setHealth(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Reset verify state whenever the user edits any credential.
  useEffect(() => {
    setVerify({ status: "idle" });
  }, [creds.provider, creds.model, creds.apiKey]);

  async function runVerify() {
    setVerify({ status: "loading" });
    try {
      const r = await fetch("/api/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(credsToRequestFields(creds)),
      });
      const j = (await r.json()) as VerifyResponse;
      if (!r.ok || !j.ok) {
        setVerify({ status: "error", error: j.error ?? `HTTP ${r.status}` });
        return;
      }
      setVerify({
        status: "ok",
        provider: j.provider!,
        model: j.model!,
        source: j.source ?? "env",
      });
    } catch (err) {
      setVerify({
        status: "error",
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  const usingEnv = !creds.apiKey.trim() && health?.envProvider;
  const usingRequest = !!creds.apiKey.trim();

  return (
    <div className="card p-4 mb-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="pill pill-purple">
            <IconKey size={14} /> LLM settings
          </span>
          <span className="text-xs text-brand-inkMuted">
            Key stays in this browser tab · sent per request · never persisted
            server-side
          </span>
        </div>
        <StatusChip
          usingRequest={usingRequest}
          usingEnv={!!usingEnv}
          envProvider={health?.envProvider ?? null}
          envModel={health?.envModel ?? null}
          verify={verify}
        />
      </div>

      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-2">
          <FieldLabel>Provider</FieldLabel>
          <select
            value={creds.provider}
            onChange={(e) => onPatch({ provider: e.target.value as Provider })}
            className="w-full rounded-md border-hair border-brand-rule bg-white px-2 py-2 text-sm text-brand-ink outline-none focus:border-brand-green"
          >
            <option value="openai">OpenAI</option>
            <option value="anthropic">Anthropic</option>
          </select>
        </div>

        <div className="col-span-3">
          <FieldLabel>Model</FieldLabel>
          <input
            list={`models-${creds.provider}`}
            value={creds.model}
            onChange={(e) => onPatch({ model: e.target.value })}
            placeholder={DEFAULT_MODELS[creds.provider][0]}
            className="w-full rounded-md border-hair border-brand-rule bg-white px-2 py-2 text-sm text-brand-ink outline-none focus:border-brand-green"
          />
          <datalist id={`models-${creds.provider}`}>
            {DEFAULT_MODELS[creds.provider].map((m) => (
              <option value={m} key={m} />
            ))}
          </datalist>
        </div>

        <div className="col-span-5">
          <FieldLabel>
            API key{" "}
            <span className="text-brand-inkMuted">
              ({creds.provider === "openai" ? "sk-…" : "sk-ant-…"})
            </span>
          </FieldLabel>
          <div className="flex items-stretch gap-1">
            <input
              type={showKey ? "text" : "password"}
              autoComplete="off"
              spellCheck={false}
              value={creds.apiKey}
              onChange={(e) => onPatch({ apiKey: e.target.value })}
              placeholder={
                usingEnv
                  ? `using .env (${health?.envProvider}/${health?.envModel}) — paste to override`
                  : "paste key to enable side-by-side chat"
              }
              className="w-full rounded-md border-hair border-brand-rule bg-white px-2 py-2 text-sm text-brand-ink outline-none focus:border-brand-green font-mono"
            />
            <button
              type="button"
              onClick={() => setShowKey((s) => !s)}
              title={showKey ? "Hide key" : "Show key"}
              className="flex items-center justify-center rounded-md border-hair border-brand-rule bg-white px-2 text-brand-inkMuted hover:bg-neutral-50"
            >
              {showKey ? <IconEyeOff size={14} /> : <IconEye size={14} />}
            </button>
            {creds.apiKey && (
              <button
                type="button"
                onClick={onClear}
                title="Clear key from this session"
                className="flex items-center justify-center rounded-md border-hair border-brand-rule bg-white px-2 text-brand-inkMuted hover:bg-neutral-50"
              >
                <IconTrash size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="col-span-2 flex items-end">
          <button
            type="button"
            onClick={runVerify}
            disabled={verify.status === "loading"}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-brand-green px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {verify.status === "loading" ? (
              <>
                <IconLoader2 size={14} className="animate-spin" /> Verifying…
              </>
            ) : (
              <>Verify</>
            )}
          </button>
        </div>
      </div>

      {verify.status === "error" && (
        <div className="mt-3 flex items-start gap-2 rounded-md border-hair border-red-300 bg-red-50 p-2 text-xs text-red-700">
          <IconAlertCircle size={14} className="mt-0.5" />
          <div>
            <div className="font-medium">Verification failed</div>
            <pre className="mt-0.5 whitespace-pre-wrap font-mono">{verify.error}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1 block text-[10px] uppercase tracking-wide text-brand-inkMuted">
      {children}
    </label>
  );
}

function StatusChip({
  usingRequest,
  usingEnv,
  envProvider,
  envModel,
  verify,
}: {
  usingRequest: boolean;
  usingEnv: boolean;
  envProvider: Provider | null;
  envModel: string | null;
  verify: VerifyState;
}) {
  if (verify.status === "ok") {
    return (
      <span className="pill pill-green">
        <IconCheck size={14} /> {verify.provider} · {verify.model} · {verify.source}
      </span>
    );
  }
  if (usingRequest) {
    return (
      <span className="pill pill-amber">
        Using UI key · not verified yet
      </span>
    );
  }
  if (usingEnv && envProvider) {
    return (
      <span className="pill pill-green">
        Using .env · {envProvider} · {envModel}
      </span>
    );
  }
  return (
    <span className="pill" style={{ background: "#fef3c7", color: "#92400e" }}>
      <IconAlertCircle size={14} /> No key configured
    </span>
  );
}
