// WHY: A tiny header widget so the demo has something concrete to point at
// when we show graphify picking up new components live.
import { useTasks } from "../hooks/useTasks";
import { useAuth } from "../hooks/useAuth";

export function TaskCounter() {
  const { tasks } = useTasks();
  const { user } = useAuth();
  const label = user ? `${user.name}: ${tasks.length}` : `${tasks.length}`;
  return <span className="task-counter">{label}</span>;
}