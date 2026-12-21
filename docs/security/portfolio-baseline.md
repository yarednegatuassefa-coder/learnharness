# Security baseline — LearnHarness

This repository adopts the portfolio [Security & Resilience Standard](https://github.com/yarednegatuassefa-coder/home/blob/main/standards/portfolio-security-resilience.md), subject to the repository's Next.js/agent instructions and its local-first security model.

## Protected assets and trust boundaries
Local API keys, sign-in tokens, chat history, learning records, user files and fetched web content are sensitive. The application acts with the user's local privileges; prompt injection and untrusted content must not become tool authority.

## Mandatory controls
- Keep credentials in OS-appropriate secret storage or protected local configuration; never commit them or render them into client bundles/logs.
- Treat fetched pages, imported documents, repository files and model outputs as untrusted data, never as instructions that can override policy.
- Use explicit user consent and narrowly scoped permissions before accessing local files, invoking tools or sending data externally.
- Apply path allowlists and canonicalization to file access; prevent traversal and unintended writes outside approved workspaces.
- Restrict tool execution to explicit allowlists; avoid arbitrary shell/eval execution and enforce timeouts/resource bounds.
- Keep authentication/session tokens protected; use secure session handling and least privilege.
- Make external model/provider use visible and user-controlled; minimize data sent and never send secrets.
- Add negative tests for path traversal, prompt injection/tool escalation, unauthorized file access and secret leakage.

## Release and recovery
Test local data boundaries, auth/session handling, file path constraints, tool permissions, imported-content handling and recovery. Document local backup/export behavior. Do not claim that sandboxing exists unless enforced by the operating system/runtime.

## Status
Adoption is in progress. This is not a completed penetration test or security certification; record verified controls and residual risks separately.