# Lyra Agent: typescript-strict

This file configures the Lyra `typescript-strict` agent for this repository.

## Configuration

```json
{
  "id": "typescript-strict",
  "enabled": true,
  "crewEnabled": false
}
```

## Guardrails

- Only modifies files within scoped paths agreed upon during setup.
- All actions are appended to `.lyra/audit.log`.
- Never touches `node_modules/`, `dist/`, `build/`, or lock files.
