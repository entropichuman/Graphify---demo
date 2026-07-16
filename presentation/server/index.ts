// Minimal /api/chat proxy. Keeps LLM keys server-side; supports either OpenAI
// or Anthropic depending on which env var is set. Not both — first-set wins.
import "dotenv/config";
import express, { type Request, type Response } from "express";

const app = express();
app.use(express.json({ limit: "10mb" }));

const PORT = Number(process.env.PORT ?? 8787);

const ENV_OPENAI_KEY = process.env.OPENAI_API_KEY?.trim();
const ENV_OPENAI_MODEL = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";

const ENV_ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY?.trim();
const ENV_ANTHROPIC_MODEL =
  process.env.ANTHROPIC_MODEL?.trim() || "claude-3-5-sonnet-latest";

type Provider = "openai" | "anthropic";

type ChatBody = {
  context?: string;
  question?: string;
  label?: string;
  provider?: Provider;
  model?: string;
  apiKey?: string;
};

interface Creds {
  provider: Provider;
  model: string;
  apiKey: string;
  source: "request" | "env";
}

// Prefer the per-request credentials the browser sent (so the demo UI can
// let a presenter paste a key without touching .env), fall back to the
// server's own .env values.
function resolveCreds(body: ChatBody): Creds | { error: string } {
  const wantProvider = body.provider;
  const wantKey = body.apiKey?.trim();

  if (wantProvider && wantKey) {
    return {
      provider: wantProvider,
      model:
        body.model?.trim() ||
        (wantProvider === "openai" ? ENV_OPENAI_MODEL : ENV_ANTHROPIC_MODEL),
      apiKey: wantKey,
      source: "request",
    };
  }

  if (ENV_OPENAI_KEY) {
    return {
      provider: "openai",
      model: body.model?.trim() || ENV_OPENAI_MODEL,
      apiKey: ENV_OPENAI_KEY,
      source: "env",
    };
  }
  if (ENV_ANTHROPIC_KEY) {
    return {
      provider: "anthropic",
      model: body.model?.trim() || ENV_ANTHROPIC_MODEL,
      apiKey: ENV_ANTHROPIC_KEY,
      source: "env",
    };
  }
  return {
    error:
      "No API key configured. Either paste one in the UI settings panel or set OPENAI_API_KEY / ANTHROPIC_API_KEY in presentation/.env",
  };
}

app.get("/api/health", (_req, res) => {
  const envProvider = ENV_OPENAI_KEY
    ? "openai"
    : ENV_ANTHROPIC_KEY
      ? "anthropic"
      : null;
  res.json({
    ok: true,
    envProvider,
    envModel:
      envProvider === "openai"
        ? ENV_OPENAI_MODEL
        : envProvider === "anthropic"
          ? ENV_ANTHROPIC_MODEL
          : null,
    acceptsRequestKey: true,
  });
});

// Verify that a browser-supplied key is actually valid, without spending
// tokens on a full chat call. Uses the provider's cheapest list-models
// endpoint (OpenAI) or a 1-token messages call (Anthropic).
app.post("/api/verify", async (req: Request, res: Response) => {
  const body = (req.body ?? {}) as ChatBody;
  const creds = resolveCreds({ ...body, question: "verify", context: "" });
  if ("error" in creds) return res.status(400).json({ ok: false, error: creds.error });

  try {
    if (creds.provider === "openai") {
      const r = await fetch("https://api.openai.com/v1/models", {
        headers: { authorization: `Bearer ${creds.apiKey}` },
      });
      if (!r.ok) {
        const text = await r.text();
        return res
          .status(502)
          .json({ ok: false, error: `openai ${r.status}: ${text.slice(0, 200)}` });
      }
      return res.json({ ok: true, provider: creds.provider, model: creds.model, source: creds.source });
    }
    // Anthropic: cheapest verify is a 1-token messages ping.
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": creds.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: creds.model,
        max_tokens: 1,
        messages: [{ role: "user", content: "ping" }],
      }),
    });
    if (!r.ok) {
      const text = await r.text();
      return res
        .status(502)
        .json({ ok: false, error: `anthropic ${r.status}: ${text.slice(0, 200)}` });
    }
    return res.json({ ok: true, provider: creds.provider, model: creds.model, source: creds.source });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return res.status(500).json({ ok: false, error: msg });
  }
});

app.post("/api/chat", async (req: Request, res: Response) => {
  const body = (req.body ?? {}) as ChatBody;
  const { context = "", question = "", label = "" } = body;
  if (!question) {
    return res.status(400).json({ error: "missing 'question'" });
  }

  const creds = resolveCreds(body);
  if ("error" in creds) return res.status(500).json({ error: creds.error });

  const system =
    "You answer questions about a small React task-board codebase. Ground every claim in the provided CONTEXT. If the context is insufficient, say so.";
  const user = `CONTEXT (${label || "unlabeled"}):\n\n${context}\n\nQUESTION:\n${question}`;

  try {
    if (creds.provider === "openai") {
      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${creds.apiKey}`,
        },
        body: JSON.stringify({
          model: creds.model,
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
          temperature: 0.2,
        }),
      });
      if (!r.ok) {
        const text = await r.text();
        return res.status(502).json({ error: `openai ${r.status}: ${text}` });
      }
      const data = (await r.json()) as {
        choices: { message: { content: string } }[];
        usage?: { prompt_tokens: number; completion_tokens: number; total_tokens: number };
      };
      return res.json({
        provider: "openai",
        model: creds.model,
        source: creds.source,
        answer: data.choices[0]?.message?.content ?? "",
        usage: data.usage ?? null,
      });
    }

    // Anthropic
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": creds.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: creds.model,
        max_tokens: 1024,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });
    if (!r.ok) {
      const text = await r.text();
      return res.status(502).json({ error: `anthropic ${r.status}: ${text}` });
    }
    const data = (await r.json()) as {
      content: { type: string; text: string }[];
      usage?: { input_tokens: number; output_tokens: number };
    };
    const answer = data.content?.find((c) => c.type === "text")?.text ?? "";
    return res.json({
      provider: "anthropic",
      model: creds.model,
      source: creds.source,
      answer,
      usage: data.usage
        ? {
            prompt_tokens: data.usage.input_tokens,
            completion_tokens: data.usage.output_tokens,
            total_tokens: data.usage.input_tokens + data.usage.output_tokens,
          }
        : null,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return res.status(500).json({ error: msg });
  }
});

app.listen(PORT, () => {
  const envProvider = ENV_OPENAI_KEY ? "openai" : ENV_ANTHROPIC_KEY ? "anthropic" : "none";
  // eslint-disable-next-line no-console
  console.log(
    `[server] listening on http://localhost:${PORT}  envProvider=${envProvider}  (UI can also supply a key per request)`
  );
});
