import type { TaskStatus } from "../types";
import { useTasks } from "../hooks/useTasks";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

const COLUMNS: TaskStatus[] = ["todo", "in-progress", "done"];

export function Board() {
  const { tasks, loading, error, create, update, remove } = useTasks();

  async function handleStatusChange(id: string, next: TaskStatus) {
    await update(id, { status: next });
  }

  async function handleDelete(id: string) {
    await remove(id);
  }

  return (
    <div className="board">
      <TaskForm onCreate={async (input) => void (await create(input))} />
      {error && <p className="board__error">{error}</p>}
      <div className="board__columns" aria-busy={loading}>
        {COLUMNS.map((status) => (
          <TaskList
            key={status}
            tasks={tasks}
            status={status}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
