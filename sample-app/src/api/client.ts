// A tiny fetch-like client that runs entirely against in-memory data.
//
// WHY: The demo needs to feel like a real app (network boundary, async I/O)
// but we don't want to depend on a real backend during a live presentation.
// We simulate latency and jitter so the UI has to handle loading states
// properly, which gives graphify more interesting call edges to extract.

type Method = "GET" | "POST" | "PATCH" | "DELETE";

export interface RequestOptions {
  method?: Method;
  body?: unknown;
  // Simulated network latency in milliseconds. Individual callers can override
  // this for endpoints that are meant to feel snappy (auth) vs. slower (list).
  latencyMs?: number;
}

export class ApiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = "ApiError";
  }
}

// NOTE: This is intentionally generic. Every domain module (tasksApi, authApi,
// ...) funnels through here so the graph has a single "client" hub node with
// many callers — a nice "god node" for graphify to surface.
export async function request<T>(
  path: string,
  handler: () => T | Promise<T>,
  options: RequestOptions = {},
): Promise<T> {
  const latency = options.latencyMs ?? 120 + Math.random() * 180;
  await sleep(latency);
  try {
    return await handler();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    const message = err instanceof Error ? err.message : String(err);
    throw new ApiError(500, `Request to ${path} failed: ${message}`);
  }
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function makeId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}
