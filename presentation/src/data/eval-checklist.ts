// Hand-authored ground truth for the 3 evaluation questions.
//
// Every "required" symbol is a real node in graphify-out/graph.json — a
// correct answer for the question CANNOT avoid mentioning it. If graphify's
// smaller context makes the model miss one of these, that is a real cost
// and the scorecard will show it.
//
// The lists are intentionally short and defensible: they're the minimum bar
// a domain expert would demand, not a wish list.

export interface EvalQuestion {
  id: string;
  display: string;
  question: string; // exact prompt sent to the model
  requiredSymbols: string[]; // must-mention symbols (case-insensitive, word boundary)
  correctAnswerSummary: string; // human-readable ground truth for the reader
}

export const EVAL_QUESTIONS: EvalQuestion[] = [
  {
    id: "flow-form-to-api",
    display: "How does creating a task flow from the form to the API?",
    question: "How does creating a task flow from the form to the API?",
    // Path in the actual code: TaskForm submit -> validateTaskInput ->
    // useTasks().createTask -> tasksApi.createTask -> request (client.ts).
    requiredSymbols: [
      "TaskForm",
      "validateTaskInput",
      "useTasks",
      "createTask",
      "request",
    ],
    correctAnswerSummary:
      "TaskForm collects fields → validateTaskInput() checks them → useTasks().createTask() is invoked → delegates to tasksApi.createTask() → which calls request() in client.ts.",
  },
  {
    id: "explain-taskcard",
    display: "Explain the TaskCard component",
    question: "Explain the TaskCard component.",
    // TaskCard is a component with TaskCardProps that renders a Task.
    requiredSymbols: ["TaskCard", "TaskCardProps", "Task"],
    correctAnswerSummary:
      "TaskCard is a presentational component. Its props (TaskCardProps) accept a Task and render its fields, using formatter helpers from utils/format.ts.",
  },
  {
    id: "path-form-to-api",
    display: "Shortest path from TaskForm to tasksApi",
    question:
      "What is the shortest dependency path in the codebase from the TaskForm component to the tasksApi module? List the intermediate files.",
    // Real path from `graphify path`: TaskForm <- TaskForm.tsx -> types.ts <- tasksApi.ts
    requiredSymbols: ["TaskForm", "types", "tasksApi"],
    correctAnswerSummary:
      "TaskForm.tsx and tasksApi.ts both import from types.ts, so the shortest dependency path (3 hops) goes TaskForm → TaskForm.tsx → types.ts ← tasksApi.ts.",
  },
];
