// useTasks — owns the tasks list state and all mutations.
//
// WHY: we deliberately centralise the fetch + mutation logic in a hook rather
// than smearing useState/useEffect calls across every component. This gives
// graphify a clean "domain" node with several inbound edges from components
// (TaskCard, TaskForm, Board), which is a common real-world pattern.

import { useCallback, useEffect, useState } from "react";
import type {
  CreateTaskInput,
  Task,
  UpdateTaskInput,
} from "../types";
import {
  createTask as apiCreate,
  deleteTask as apiDelete,
  listTasks as apiList,
  updateTask as apiUpdate,
} from "../api/tasksApi";

export interface UseTasksResult {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  create: (input: CreateTaskInput) => Promise<Task>;
  update: (id: string, patch: UpdateTaskInput) => Promise<Task>;
  remove: (id: string) => Promise<void>;
}

export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const next = await apiList();
      setTasks(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = useCallback(async (input: CreateTaskInput) => {
    const created = await apiCreate(input);
    setTasks((prev) => [created, ...prev]);
    return created;
  }, []);

  const update = useCallback(async (id: string, patch: UpdateTaskInput) => {
    const next = await apiUpdate(id, patch);
    setTasks((prev) => prev.map((t) => (t.id === id ? next : t)));
    return next;
  }, []);

  const remove = useCallback(async (id: string) => {
    await apiDelete(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { tasks, loading, error, refresh, create, update, remove };
}
