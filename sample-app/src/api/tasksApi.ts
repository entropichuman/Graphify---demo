// Tasks API — in-memory store, exposed through the shared client.

import type {
  CreateTaskInput,
  Task,
  UpdateTaskInput,
} from "../types";
import { ApiError, makeId, request } from "./client";

const now = () => new Date().toISOString();

// Seed data — realistic-looking so the board renders non-trivially at startup.
const store: Task[] = [
  {
    id: "task_seed_01",
    title: "Wire up authentication flow",
    description: "Hook the AuthContext into the API client so requests carry the current user id.",
    status: "in-progress",
    priority: "high",
    assigneeId: "user_ada",
    createdAt: "2026-06-30T09:12:00.000Z",
    updatedAt: "2026-07-02T14:22:00.000Z",
  },
  {
    id: "task_seed_02",
    title: "Design empty-board illustration",
    description: "Replace the placeholder text when a column has zero tasks.",
    status: "todo",
    priority: "low",
    assigneeId: "user_grace",
    createdAt: "2026-07-01T08:00:00.000Z",
    updatedAt: "2026-07-01T08:00:00.000Z",
  },
  {
    id: "task_seed_03",
    title: "Add keyboard shortcuts",
    description: "N = new task, / = focus search, Esc = cancel form.",
    status: "todo",
    priority: "medium",
    assigneeId: null,
    createdAt: "2026-07-03T10:45:00.000Z",
    updatedAt: "2026-07-03T10:45:00.000Z",
  },
  {
    id: "task_seed_04",
    title: "Ship v0.1 to staging",
    description: "Cut a release once auth + board CRUD are green.",
    status: "done",
    priority: "high",
    assigneeId: "user_ada",
    createdAt: "2026-06-28T16:30:00.000Z",
    updatedAt: "2026-07-05T11:00:00.000Z",
  },
];

export async function listTasks(): Promise<Task[]> {
  return request("/tasks", () => store.map((t) => ({ ...t })));
}

export async function getTask(id: string): Promise<Task> {
  return request(`/tasks/${id}`, () => {
    const found = store.find((t) => t.id === id);
    if (!found) throw new ApiError(404, `Task ${id} not found`);
    return { ...found };
  });
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  return request("/tasks", () => {
    const task: Task = {
      id: makeId("task"),
      title: input.title,
      description: input.description ?? "",
      status: input.status ?? "todo",
      priority: input.priority ?? "medium",
      assigneeId: input.assigneeId ?? null,
      createdAt: now(),
      updatedAt: now(),
    };
    store.unshift(task);
    return { ...task };
  });
}

export async function updateTask(
  id: string,
  patch: UpdateTaskInput,
): Promise<Task> {
  return request(`/tasks/${id}`, () => {
    const idx = store.findIndex((t) => t.id === id);
    if (idx === -1) throw new ApiError(404, `Task ${id} not found`);
    const next: Task = {
      ...store[idx],
      ...patch,
      updatedAt: now(),
    };
    store[idx] = next;
    return { ...next };
  });
}

export async function deleteTask(id: string): Promise<void> {
  return request(`/tasks/${id}`, () => {
    const idx = store.findIndex((t) => t.id === id);
    if (idx === -1) throw new ApiError(404, `Task ${id} not found`);
    store.splice(idx, 1);
  });
}
