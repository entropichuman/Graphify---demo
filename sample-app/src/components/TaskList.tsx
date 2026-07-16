import type { Task, TaskStatus } from "../types";
import { TaskCard } from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  status: TaskStatus;
  onStatusChange: (id: string, next: TaskStatus) => void;
  onDelete: (id: string) => void;
}

const COLUMN_LABEL: Record<TaskStatus, string> = {
  todo: "To do",
  "in-progress": "In progress",
  done: "Done",
};

export function TaskList({
  tasks,
  status,
  onStatusChange,
  onDelete,
}: TaskListProps) {
  const filtered = tasks.filter((t) => t.status === status);

  return (
    <section className="task-column" data-status={status}>
      <header className="task-column__header">
        <h2>{COLUMN_LABEL[status]}</h2>
        <span className="task-column__count">{filtered.length}</span>
      </header>
      <div className="task-column__body">
        {filtered.length === 0 ? (
          <p className="task-column__empty">No tasks here yet.</p>
        ) : (
          filtered.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  );
}
