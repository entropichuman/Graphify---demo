// Per-session LLM credentials, held in sessionStorage so the presenter can
// paste a key in the UI without touching .env, and it clears when the tab
// closes. The key is sent with each /api/chat request in the body — never
// stored on the server, never logged, never persisted in localStorage.

import { useCallback, useEffect, useState } from "react";

export type Provider = "openai" | "anthropic";

export interface ProviderCreds {
  provider: Provider;
  model: string;
  apiKey: string;
}

const STORAGE_KEY = "graphify.demo.creds.v1";

export const DEFAULT_MODELS: Record<Provider, string[]> = {
  openai: ["gpt-4o-mini", "gpt-4o", "gpt-4.1-mini", "gpt-4.1"],
  anthropic: [
    "claude-3-5-haiku-latest",
    "claude-3-5-sonnet-latest",
    "claude-3-7-sonnet-latest",
    "claude-sonnet-4-5",
  ],
};

const EMPTY: ProviderCreds = { provider: "openai", model: "gpt-4o-mini", apiKey: "" };

function read(): ProviderCreds {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<ProviderCreds>;
    return {
      provider: parsed.provider === "anthropic" ? "anthropic" : "openai",
      model:
        typeof parsed.model === "string" && parsed.model.trim()
          ? parsed.model.trim()
          : EMPTY.model,
      apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey : "",
    };
  } catch {
    return EMPTY;
  }
}

function write(creds: ProviderCreds) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(creds));
  } catch {
    /* ignore quota errors */
  }
}

export function useProviderCreds() {
  const [creds, setCreds] = useState<ProviderCreds>(() => read());

  useEffect(() => {
    write(creds);
  }, [creds]);

  const patch = useCallback((p: Partial<ProviderCreds>) => {
    setCreds((prev) => {
      const next = { ...prev, ...p };
      // If provider changed, pick a sensible default model for that provider
      // unless the caller explicitly set model in the same patch.
      if (p.provider && p.provider !== prev.provider && !p.model) {
        next.model = DEFAULT_MODELS[p.provider][0];
      }
      return next;
    });
  }, []);

  const clear = useCallback(() => setCreds(EMPTY), []);

  return { creds, patch, clear };
}

// Returns the subset of fields to attach to POST /api/chat body. If the key
// is empty, we omit provider/model too so the server falls back to .env.
export function credsToRequestFields(creds: ProviderCreds) {
  if (!creds.apiKey.trim()) return {};
  return {
    provider: creds.provider,
    model: creds.model.trim() || DEFAULT_MODELS[creds.provider][0],
    apiKey: creds.apiKey.trim(),
  };
}
