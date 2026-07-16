import type { Task, TaskStatus } from "../types";
import { listKnownUsers } from "../api/authApi";
import {
  formatDate,
  formatPriority,
  formatRelative,
  formatUser,
  priorityColor,
} from "../utils/format";

interface TaskCardProps {
  task: Task;
  onStatusChange: (id: string, next: TaskStatus) => void;
  onDelete: (id: string) => void;
}

const STATUS_ORDER: TaskStatus[] = ["todo", "in-progress", "done"];

export function TaskCard({ task, onStatusChange, onDelete }: TaskCardProps) {
  const assignee = task.assigneeId
    ? listKnownUsers().find((u) => u.id === task.assigneeId) ?? null
    : null;

  return (
    <article className="task-card">
      <header className="task-card__header">
        <span
          className="task-card__priority"
          style={{ backgroundColor: priorityColor(task.priority) }}
          title={`Priority: ${formatPriority(task.priority)}`}
        />
        <h3 className="task-card__title">{task.title}</h3>
      </header>
      {task.description && (
        <p className="task-card__desc">{task.description}</p>
      )}
      <footer className="task-card__footer">
        <span className="task-card__meta">
          {formatUser(assignee)} · {formatDate(task.createdAt)} ·
          {" "}
          <em>{formatRelative(task.updatedAt)}</em>
        </span>
        <div className="task-card__actions">
          <select
            aria-label="Change status"
            value={task.status}
            onChange={(e) =>
              onStatusChange(task.id, e.target.value as TaskStatus)
            }
          >
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
          >
            ✕
          </button>
        </div>
      </footer>
    </article>
  );
}
