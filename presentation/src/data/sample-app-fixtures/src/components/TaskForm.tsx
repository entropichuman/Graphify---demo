import { useState, type FormEvent } from "react";
import type { CreateTaskInput, Priority, TaskStatus } from "../types";
import { validateTaskInput } from "../utils/validate";
import { useAuth } from "../hooks/useAuth";

interface TaskFormProps {
  onCreate: (input: CreateTaskInput) => Promise<void> | void;
}

const PRIORITIES: Priority[] = ["low", "medium", "high"];
const STATUSES: TaskStatus[] = ["todo", "in-progress", "done"];

export function TaskForm({ onCreate }: TaskFormProps) {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input: CreateTaskInput = {
      title,
      description,
      priority,
      status,
      assigneeId: user?.id ?? null,
    };
    const result = validateTaskInput(input);
    setErrors(result.errors);
    if (!result.ok) return;

    setSubmitting(true);
    try {
      await onCreate(input);
      setTitle("");
      setDescription("");
      setPriority("medium");
      setStatus("todo");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="task-form__row">
        <input
          className="task-form__title"
          type="text"
          placeholder="What needs doing?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!!errors.title}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          aria-label="Priority"
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
          aria-label="Status"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button type="submit" disabled={submitting}>
          {submitting ? "Adding…" : "Add task"}
        </button>
      </div>
      <textarea
        className="task-form__desc"
        placeholder="Optional description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      {errors.title && <p className="task-form__error">{errors.title}</p>}
      {errors.description && (
        <p className="task-form__error">{errors.description}</p>
      )}
    </form>
  );
}
