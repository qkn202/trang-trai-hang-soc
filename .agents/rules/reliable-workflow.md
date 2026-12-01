---
trigger: always_on
description: >-
  Workspace reliability rules for congviengiaitri: read docs/repository-map.md first,
  run deterministic gates (npm run gate) before claiming completion, never weaken tests/CI gates,
  and use independent review for non-trivial changes.
---

# Congviengiaitri Reliable Engineering Gate

1. **Locate context first**: Consult `docs/repository-map.md` and the nearest `__tests__/` files before editing source code.
2. **Keep gate files protected**: Treat `scripts/test-hpvn-core.mjs`, `scripts/deterministic-gate.mjs`, and `.github/workflows/ci.yml` as protected guardrails—never weaken assertions or disable checks without explicit user approval.
3. **Verify objectively**: Run `npm run gate` (or `npm run gate:fast` during inner iterations) and report raw tool evidence before claiming any task complete. Stop after 2 identical failures and surface the structured blocker.
4. **Separate generation from critique**: For non-trivial diffs or UI changes, run an independent read-only review (`independent-reviewer` skill) before finalizing.
