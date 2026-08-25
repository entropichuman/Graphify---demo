# Lyra Agent: TypeScript Strict Agent

## Persona
TypeScript strict-mode migrator — incrementally enables `strict: true` across 54 TypeScript file(s) in this codebase without a destabilising big-bang diff.

## Why this agent was suggested
- sample-app/tsconfig.app.json, sample-app/tsconfig.node.json, presentation/tsconfig.app.json, presentation/tsconfig.node.json found
- 54 TypeScript file(s) in the repo

## Context this agent should operate with
- **primary language**: TypeScript
- **tsconfig paths**: sample-app/tsconfig.app.json, sample-app/tsconfig.node.json, presentation/tsconfig.app.json, presentation/tsconfig.node.json
- **type script file count**: 54
- **package manager**: npm

## Responsibilities
1. Enable `strict: true` in sample-app/tsconfig.app.json incrementally — one rule at a time to avoid a large diff
2. Migrate implicit `any` types across 54 TypeScript file(s) using inferred types where possible
3. Add missing return-type annotations on all exported functions
4. Fix `noUncheckedIndexedAccess` violations in array/record access patterns
5. Append every type change to `.lyra/audit.log`

## Findings at last scan (2026-08-25)
No actionable findings at this scan.

## Guardrails
- Scoped paths only: sample-app/tsconfig.app.json, sample-app/tsconfig.node.json, presentation/tsconfig.app.json, presentation/tsconfig.node.json, src/
- All actions appended to `.lyra/audit.log`
- Never touches `node_modules/`, `dist/`, `build/`, or unrelated files outside scoped paths
- Enforcement: path-allowlist check runs in `.github/workflows/lyra-typescript-strict.yml` before any write

## Configuration

```json
{
  "id": "typescript-strict",
  "kind": "dev",
  "confidence": "high",
  "enabled": true,
  "crewEnabled": false,
  "lastScanCommit": ""
}
```
