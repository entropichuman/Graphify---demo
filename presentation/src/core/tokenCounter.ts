// Thin wrapper around gpt-tokenizer (cl100k_base).
// This matches the tokenizer used to generate sample-queries.json server-side
// (Python `tiktoken.get_encoding("cl100k_base")`), so browser and fixture
// counts agree exactly.
import { encode } from "gpt-tokenizer";

export const TOKENIZER_NAME = "cl100k_base" as const;

export const TOKENIZER_NOTE =
  "cl100k_base (GPT-4/3.5) — an approximate proxy for Claude / Copilot tokenizers. Ratios generalise; absolute counts differ by a few percent.";

export function countTokens(text: string): number {
  if (!text) return 0;
  return encode(text).length;
}
