# Lyra Agent: test-coverage

This file configures the Lyra `test-coverage` agent for this repository.

## Configuration

```json
{
  "id": "test-coverage",
  "enabled": true,
  "crewEnabled": false
}
```

## Guardrails

- Only modifies files within scoped paths agreed upon during setup.
- All actions are appended to `.lyra/audit.log`.
- Never touches `node_modules/`, `dist/`, `build/`, or lock files.
