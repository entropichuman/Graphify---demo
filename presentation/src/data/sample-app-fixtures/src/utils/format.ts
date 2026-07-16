// Formatting helpers — pure functions used by TaskCard and elsewhere.

import type { Priority, Task, User } from "../types";

const PRIORITY_LABEL: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const PRIORITY_COLOR: Record<Priority, string> = {
  low: "#5dcaa5",
  medium: "#e0a94a",
  high: "#c94a4a",
};

export function formatPriority(p: Priority): string {
  return PRIORITY_LABEL[p];
}

export function priorityColor(p: Priority): string {
  return PRIORITY_COLOR[p];
}

// NOTE: We intentionally format dates in the user's locale but pin the format
// to a compact "D MMM" style so cards stay narrow on the board.
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
  });
}

export function formatRelative(iso: string, now: Date = new Date()): string {
  const diffMs = now.getTime() - new Date(iso).getTime();
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

export function formatUser(user: User | null | undefined): string {
  if (!user) return "Unassigned";
  return user.name;
}

export function summarizeTask(task: Task): string {
  const bits = [task.title, `(${formatPriority(task.priority)})`];
  return bits.join(" ");
}
