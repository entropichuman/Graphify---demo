# Lyra Agent: security-hardening

This file configures the Lyra `security-hardening` agent for this repository.

## Configuration

```json
{
  "id": "security-hardening",
  "enabled": true,
  "crewEnabled": false
}
```

## Guardrails

- Only modifies files within scoped paths agreed upon during setup.
- All actions are appended to `.lyra/audit.log`.
- Never touches `node_modules/`, `dist/`, `build/`, or lock files.
