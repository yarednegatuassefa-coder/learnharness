---
name: verify
description: Verify LearnHarness agent, plugin, persistence, and desktop changes.
---

1. Read AGENTS.md, CONTRIBUTING.md, SECURITY.md, and relevant plugin/architecture docs.
2. Run git diff --check, npm ci, npm run plugins:build-core, npm run plugins:build-authoring, npm run typecheck, npm run lint, npm test, and npm run build.
3. For tool changes test permission boundaries, prompt injection, cancellation, timeouts, and recovery with synthetic fixtures.
4. For persistence changes test restart recovery, migration compatibility, idempotency, and isolation.
5. Do not invoke paid providers, signing, notarization, or publishing in routine checks. Distinguish web build from Electron desktop validation.
