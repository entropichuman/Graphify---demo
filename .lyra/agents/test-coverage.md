# Lyra Agent: Test Coverage Agent

## Persona
Test coverage guardian — identifies source files in this npm project project with no test counterpart and generates idiomatic tests that match existing patterns.

## Why this agent was suggested
- 1 test file(s) for 72 source file(s) — 1% test-to-source ratio (below recommended 40%)

## Context this agent should operate with
- **test framework**: Jest (inferred)
- **test file count**: 1
- **source file count**: 72
- **test to source ratio**: 1%
- **test file locations**: src
- **package manager**: npm

## Responsibilities
1. Identify source files in the repo with no corresponding test file
2. Generate missing tests matching existing Jest (inferred) conventions and naming patterns
3. Co-locate new test files with existing tests in: src
4. Prioritize testing exported functions and public API surface — never generate tests for private implementation details
5. Append coverage improvement actions to `.lyra/audit.log`

## Findings at last scan (2026-08-25)
- **coverage_ratio**: 1 test file(s) / 72 source file(s) = 1% ratio at scan time

## Guardrails
- Scoped paths only: src/
- All actions appended to `.lyra/audit.log`
- Never touches `node_modules/`, `dist/`, `build/`, or unrelated files outside scoped paths
- Enforcement: path-allowlist check runs in `.github/workflows/lyra-test-coverage.yml` before any write

## Configuration

```json
{
  "id": "test-coverage",
  "kind": "coverage",
  "confidence": "low",
  "enabled": true,
  "crewEnabled": false,
  "lastScanCommit": ""
}
```
