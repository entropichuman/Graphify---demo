# Graph Report - .  (2026-07-16)

## Corpus Check
- Corpus is ~5,052 words - fits in a single context window. You may not need a graph.

## Summary
- 166 nodes · 266 edges · 11 communities (10 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- App tsconfig options
- API Layer (Client & Tasks)
- Node tsconfig options
- Task Display & Formatting
- Auth & App Shell
- Board, Form & Validation
- Dev Dependencies
- Runtime Dependencies & Scripts
- Lint Configuration
- Root TS Config

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `compilerOptions` - 15 edges
3. `request()` - 10 edges
4. `Task` - 9 edges
5. `TaskCard()` - 8 edges
6. `react` - 7 edges
7. `useAuth()` - 7 edges
8. `TaskStatus` - 7 edges
9. `CreateTaskInput` - 7 edges
10. `scripts` - 5 edges

## Surprising Connections (you probably didn't know these)
- `login()` --calls--> `request()`  [EXTRACTED]
  src/api/authApi.ts → src/api/client.ts
- `getTask()` --calls--> `request()`  [EXTRACTED]
  src/api/tasksApi.ts → src/api/client.ts
- `TaskFormProps` --references--> `CreateTaskInput`  [EXTRACTED]
  src/components/TaskForm.tsx → src/types.ts
- `UseTasksResult` --references--> `CreateTaskInput`  [EXTRACTED]
  src/hooks/useTasks.ts → src/types.ts
- `UseTasksResult` --references--> `Task`  [EXTRACTED]
  src/hooks/useTasks.ts → src/types.ts

## Import Cycles
- None detected.

## Communities (11 total, 1 thin omitted)

### Community 0 - "App tsconfig options"
Cohesion: 0.08
Nodes (23): DOM, src, vite/client, compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx (+15 more)

### Community 1 - "API Layer (Client & Tasks)"
Cohesion: 0.18
Nodes (15): react, App(), Board(), COLUMNS, LoginBar(), WHY: A tiny header widget so the demo has something concrete to point at, TaskCounter(), TaskForm() (+7 more)

### Community 2 - "Node tsconfig options"
Cohesion: 0.17
Nodes (18): ApiError, makeId(), Method, NOTE: This is intentionally generic. Every domain module (tasksApi, authApi,, WHY: The demo needs to feel like a real app (network boundary, async I/O), request(), RequestOptions, sleep() (+10 more)

### Community 3 - "Task Display & Formatting"
Cohesion: 0.10
Nodes (19): node, vite.config.ts, compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection (+11 more)

### Community 4 - "Auth & App Shell"
Cohesion: 0.21
Nodes (17): listKnownUsers(), STATUS_ORDER, TaskCard(), TaskCardProps, COLUMN_LABEL, TaskListProps, Task, TaskStatus (+9 more)

### Community 5 - "Board, Form & Validation"
Cohesion: 0.13
Nodes (15): oxlint, devDependencies, oxlint, @types/node, @types/react, @types/react-dom, typescript, vite (+7 more)

### Community 6 - "Dev Dependencies"
Cohesion: 0.13
Nodes (14): dependencies, react, react-dom, name, private, scripts, build, dev (+6 more)

### Community 7 - "Runtime Dependencies & Scripts"
Cohesion: 0.22
Nodes (11): login(), users, PRIORITIES, STATUSES, TaskFormProps, CreateTaskInput, Priority, isValidEmail() (+3 more)

### Community 8 - "Lint Configuration"
Cohesion: 0.22
Nodes (8): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema, oxc, typescript, warn

## Knowledge Gaps
- **70 isolated node(s):** `$schema`, `typescript`, `oxc`, `react/rules-of-hooks`, `warn` (+65 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `API Layer (Client & Tasks)` to `Lint Configuration`, `Node tsconfig options`, `Runtime Dependencies & Scripts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `plugins` connect `Lint Configuration` to `API Layer (Client & Tasks)`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Board, Form & Validation` to `Dev Dependencies`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **What connects `$schema`, `typescript`, `oxc` to the rest of the system?**
  _70 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App tsconfig options` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Should `Task Display & Formatting` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Board, Form & Validation` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._