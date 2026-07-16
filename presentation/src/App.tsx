import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { IconBrandGithub, IconSparkles } from "@tabler/icons-react";
import { GraphView } from "./components/GraphView";
import { ReportHighlights } from "./components/ReportHighlights";
import { TokenDashboard } from "./components/TokenDashboard";
import { ChatCompare } from "./components/ChatCompare";
import { PresentationNav, type Step } from "./components/PresentationNav";

const STEPS: Step[] = [
  { id: "graph", title: "Graph", subtitle: "Interactive knowledge graph" },
  { id: "report", title: "Report", subtitle: "God nodes, surprises, questions" },
  { id: "tokens", title: "Tokens", subtitle: "Measured token savings" },
  { id: "chat", title: "Chat", subtitle: "Same question, two contexts" },
];

export default function App() {
  const [index, setIndex] = useState(0);
  const step = STEPS[index];

  return (
    <div className="min-h-full flex flex-col bg-white">
      <TopBar />

      <main className="mx-auto w-full max-w-[1800px] flex-1 px-8 pt-6 pb-28">
        <AnimatePresence mode="wait">
          {step.id === "graph" && <GraphView key="graph" />}
          {step.id === "report" && <ReportHighlights key="report" />}
          {step.id === "tokens" && <TokenDashboard key="tokens" />}
          {step.id === "chat" && <ChatCompare key="chat" />}
        </AnimatePresence>
      </main>

      <PresentationNav steps={STEPS} index={index} onIndexChange={setIndex} />
    </div>
  );
}

function TopBar() {
  return (
    <header className="border-b-hair border-brand-rule bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1800px] items-center justify-between px-8 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-card bg-brand-green text-white">
            <IconSparkles size={18} />
          </div>
          <div>
            <div className="text-sm font-medium text-brand-ink">
              graphify · live demo
            </div>
            <div className="text-xs text-brand-inkMuted">
              Real graph output · real tokenizer · real API calls
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="pill pill-purple">
            <IconBrandGithub size={14} /> Graphify-Labs/graphify
          </span>
        </div>
      </div>
    </header>
  );
}
