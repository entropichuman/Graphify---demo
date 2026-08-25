# Lyra Agent: dependency-audit

This file configures the Lyra `dependency-audit` agent for this repository.

## Configuration

```json
{
  "id": "dependency-audit",
  "enabled": true,
  "crewEnabled": false
}
```

## Guardrails

- Only modifies files within scoped paths agreed upon during setup.
- All actions are appended to `.lyra/audit.log`.
- Never touches `node_modules/`, `dist/`, `build/`, or lock files.
