// Phase 2 - Graph view.
// Renders the literal graph.html graphify produced (served from /graph.html
// out of public/). Keeping the raw tool output on stage is a credibility
// point - nothing about the graph is re-drawn by the harness.

import { useState } from "react";
import { IconExternalLink, IconRefresh } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { graph } from "../data/fixtures";

export function GraphView() {
  const [nonce, setNonce] = useState(0);
  const nodeCount = graph.nodes.length;
  const edgeCount = graph.edges.length;
  const communityCount = graph.communities
    ? Object.keys(graph.communities).length
    : new Set(
        graph.nodes.map((n) => n.community).filter((c) => c !== undefined)
      ).size;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      <header className="mb-6 flex items-end justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="pill pill-green">Phase 1 · Graph</span>
            <span className="text-brand-inkMuted text-sm">
              This is the actual <span className="kbd">graph.html</span>{" "}
              produced by <span className="kbd">/graphify .</span> — nothing
              is re-drawn.
            </span>
          </div>
          <h2 className="text-3xl font-medium text-brand-ink">
            {nodeCount} nodes · {edgeCount} edges · {communityCount} communities
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNonce((n) => n + 1)}
            className="pill hover:bg-neutral-50"
          >
            <IconRefresh size={14} /> Reload
          </button>
          <a
            href="/graph.html"
            target="_blank"
            rel="noreferrer"
            className="pill pill-purple"
          >
            <IconExternalLink size={14} /> Open standalone
          </a>
        </div>
      </header>
      <div
        className="card-hero overflow-hidden"
        style={{ height: "68vh", minHeight: 560 }}
      >
        <iframe
          key={nonce}
          title="graphify graph.html"
          src="/graph.html"
          className="h-full w-full"
          style={{ border: "0" }}
        />
      </div>
    </motion.section>
  );
}
