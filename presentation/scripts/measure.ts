// Sanity check: recompute token counts for every sample-queries.json entry
// with the same tokenizer the browser uses (gpt-tokenizer / cl100k_base) and
// compare against the fixture (produced by Python tiktoken). Should match
// exactly - if it doesn't, one of the tokenizers is out of date.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { encode } from "gpt-tokenizer";

const here = dirname(fileURLToPath(import.meta.url));
const fixturePath = join(
  here,
  "..",
  "src",
  "data",
  "sample-app-fixtures",
  "sample-queries.json"
);

interface Query {
  id: string;
  display: string;
  output: string;
  graphTokens: number;
  rawTokens: number;
  savedPercent: number;
  ratio: number;
}
interface Fixture {
  tokenizer: string;
  rawBaseline: { tokens: number; files: number };
  rawFilesConcatenated: string;
  queries: Query[];
}

const fixture = JSON.parse(readFileSync(fixturePath, "utf-8")) as Fixture;

const rawTokens = encode(fixture.rawFilesConcatenated).length;
const rawMatches = rawTokens === fixture.rawBaseline.tokens;
console.log(`tokenizer: ${fixture.tokenizer}`);
console.log(`raw baseline: fixture=${fixture.rawBaseline.tokens} local=${rawTokens}  ${rawMatches ? "OK" : "MISMATCH"}`);

let allOk = rawMatches;
for (const q of fixture.queries) {
  const gt = encode(q.output).length;
  const ok = gt === q.graphTokens;
  allOk = allOk && ok;
  console.log(
    `  [${q.id}]  fixture=${q.graphTokens.toString().padStart(6)}  local=${gt.toString().padStart(6)}  ${ok ? "OK" : "MISMATCH"}  (saved ${q.savedPercent}% / ${q.ratio}x)`
  );
}

if (!allOk) {
  console.error("\ntokenizer parity check FAILED - fixture and gpt-tokenizer disagree.");
  process.exit(1);
}
console.log("\nAll counts match. Phase 4 dashboard will show these exact numbers.");
