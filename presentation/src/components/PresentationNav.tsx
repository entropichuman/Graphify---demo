// Phase 6 - Presentation nav.
// Bottom bar advancing through GraphView -> ReportHighlights -> TokenDashboard
// -> ChatCompare. Left/right arrow keys work too, so the presenter can drive
// the demo from a clicker.

import { useEffect } from "react";
import {
  IconArrowLeft,
  IconArrowRight,
  IconRefresh,
} from "@tabler/icons-react";

export interface Step {
  id: string;
  title: string;
  subtitle: string;
}

export function PresentationNav({
  steps,
  index,
  onIndexChange,
}: {
  steps: Step[];
  index: number;
  onIndexChange: (i: number) => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ")
        onIndexChange(Math.min(steps.length - 1, index + 1));
      if (e.key === "ArrowLeft")
        onIndexChange(Math.max(0, index - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, steps.length, onIndexChange]);

  return (
    <nav
      className="fixed inset-x-0 bottom-4 z-50 mx-auto flex w-fit items-stretch gap-1 rounded-full border-hair border-brand-rule bg-white px-2 py-1.5 shadow-lg"
      style={{ boxShadow: "0 8px 24px rgba(28,35,32,0.08)" }}
    >
      <button
        type="button"
        onClick={() => onIndexChange(Math.max(0, index - 1))}
        disabled={index === 0}
        className="flex items-center justify-center rounded-full p-2 text-brand-ink disabled:opacity-30 hover:bg-neutral-100"
        aria-label="Previous"
      >
        <IconArrowLeft size={16} />
      </button>

      {steps.map((s, i) => (
        <button
          type="button"
          key={s.id}
          onClick={() => onIndexChange(i)}
          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition ${
            i === index
              ? "bg-brand-green text-white font-medium"
              : "text-brand-ink hover:bg-neutral-100"
          }`}
        >
          <span
            className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
              i === index
                ? "bg-white/20 text-white"
                : "bg-neutral-100 text-brand-inkMuted"
            }`}
          >
            {i + 1}
          </span>
          <span className="whitespace-nowrap">{s.title}</span>
        </button>
      ))}

      <button
        type="button"
        onClick={() =>
          onIndexChange(Math.min(steps.length - 1, index + 1))
        }
        disabled={index === steps.length - 1}
        className="flex items-center justify-center rounded-full p-2 text-brand-ink disabled:opacity-30 hover:bg-neutral-100"
        aria-label="Next"
      >
        <IconArrowRight size={16} />
      </button>

      <button
        type="button"
        onClick={() => onIndexChange(0)}
        className="ml-1 flex items-center gap-1 rounded-full px-3 py-1.5 text-xs text-brand-inkMuted hover:bg-neutral-100"
        title="Restart"
      >
        <IconRefresh size={14} /> Reset
      </button>
    </nav>
  );
}
