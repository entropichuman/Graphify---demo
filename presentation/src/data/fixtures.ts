// Fixture loader — everything the harness shows on stage originates here.
// All data is real graphify tool output copied at build time from
// ../sample-app/graphify-out/*, plus the raw source of ../sample-app/src/**.

import graphReportRaw from "./sample-app-fixtures/GRAPH_REPORT.md?raw";
import graphJson from "./sample-app-fixtures/graph.json";
import sampleQueriesJson from "./sample-app-fixtures/sample-queries.json";

// Eager-load every raw source file in the sample app so we can compute the
// "raw context" baseline in-browser with the exact same tokenizer the
// server uses. `?raw` returns file contents as a string.
const rawModules = import.meta.glob("./sample-app-fixtures/src/**/*.{ts,tsx,css}", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export interface SampleFile {
  path: string; // e.g. "src/api/client.ts"
  contents: string;
}

export const sampleFiles: SampleFile[] = Object.entries(rawModules)
  .map(([abs, contents]) => ({
    // "./sample-app-fixtures/src/api/client.ts" -> "src/api/client.ts"
    path: abs.replace(/^\.\/sample-app-fixtures\//, ""),
    contents,
  }))
  .sort((a, b) => a.path.localeCompare(b.path));

export const graphReportMarkdown: string = graphReportRaw;

export interface GraphNode {
  id: string;
  label?: string;
  kind?: string;
  source_file?: string;
  community?: number;
  [k: string]: unknown;
}

export interface GraphEdge {
  source: string;
  target: string;
  relation?: string;
  [k: string]: unknown;
}

export interface GraphJson {
  nodes: GraphNode[];
  edges: GraphEdge[];
  communities?: Record<string, string[]>;
  [k: string]: unknown;
}

// graphify emits NetworkX node-link JSON, which uses `links` for the edge
// array. Normalise it to `edges` here so every consumer can use one name.
const rawGraph = graphJson as unknown as {
  nodes: GraphNode[];
  links?: GraphEdge[];
  edges?: GraphEdge[];
  communities?: Record<string, string[]>;
};
export const graph: GraphJson = {
  ...rawGraph,
  nodes: rawGraph.nodes ?? [],
  edges: rawGraph.edges ?? rawGraph.links ?? [],
  communities: rawGraph.communities,
};

export interface SampleQuery {
  id: string;
  type: "query" | "explain" | "path";
  input: string | string[];
  display: string;
  output: string;
  graphTokens: number;
  rawTokens: number;
  savedTokens: number;
  savedPercent: number;
  ratio: number;
}

export interface SampleQueriesFixture {
  tokenizer: string;
  tokenizerNote: string;
  sampleAppRoot: string;
  rawBaseline: {
    files: number;
    chars: number;
    tokens: number;
    description: string;
  };
  rawFilesConcatenated: string;
  queries: SampleQuery[];
}

export const sampleQueries: SampleQueriesFixture =
  sampleQueriesJson as SampleQueriesFixture;

// Build the raw context in the browser (same format as sample-queries.json's
// rawFilesConcatenated field) — used as the fallback and verified against
// the fixture at load time.
export function concatSampleFilesForRawContext(): string {
  return sampleFiles.map((f) => `// FILE: ${f.path}\n${f.contents}\n`).join("\n");
}
