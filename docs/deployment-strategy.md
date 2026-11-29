# LearnHarness — Deployment Strategy

**Status:** Proposed release policy. Hosted deployment remains subject to the blockers below.

## Product release model

LearnHarness is a desktop-first application with local filesystem and plugin workflows. Use immutable, versioned desktop release artifacts tied to a commit/tag. Validate packaged builds on supported operating systems, preserve user data, and publish release notes and checksums/signatures where supported. Roll out to internal/test users before general availability when a controlled distribution channel exists.

Do not treat a successful Vercel build as proof that the desktop application or its local persistence model works. Do not enable a public hosted deployment merely because a hosting project exists.

## Hosted deployment blockers

A hosted runtime must not be publicly exposed until all of the following are verified:
- Owner/user authentication and authorization are enforced on every page, API, streamed endpoint, and state-changing request.
- Persistent storage is provisioned, backed up, restored and tested across restarts.
- User/workspace isolation is enforced server-side; local filesystem assumptions are removed or safely abstracted.
- Concurrency, background tasks, plugin lifecycle and failure recovery are tested under the actual hosting runtime.
- Community plugins and agent tools run in an appropriate sandbox with least-privilege permissions; untrusted plugin code is not executed in the host process.
- Credentials are stored securely and never exposed to plugins, logs, browser bundles or untrusted agents.
- CI includes lint, typecheck, unit/integration tests, production build and hosted route smoke tests.
- Operational ownership, monitoring, incident response, backup retention and rollback are documented.

The current hosted readiness work explicitly excludes public exposure until the remaining gates pass. Community plugin execution must remain disabled in hosted owner mode until its sandbox and permissions are independently verified.

## Strategy applicability

- **Immutable:** required for desktop packages and any hosted release.
- **Ring:** internal/test cohort followed by wider distribution where the distribution channel supports it.
- **Blue-green/canary:** only for a future stateless hosted service with verified traffic shifting; not a substitute for data isolation or persistence.
- **Feature flags:** use to keep experimental integrations and risky tools off by default; every flag needs an owner and review date.
- **Shadow:** only for side-effect-free evaluation; do not duplicate tool execution, file writes, plugin actions, or external API calls.
- **GitOps/Kubernetes:** not justified for the current desktop-first product unless hosted scale and operational needs warrant it.

## Desktop release checklist

- [ ] Exact-SHA CI and packaged build pass
- [ ] Fresh install, upgrade, launch, and uninstall/repair paths tested
- [ ] Existing user data preserved and migration tested
- [ ] Plugin permissions and credential boundaries verified
- [ ] Release artifact version and checksum recorded
- [ ] Smoke tests pass on supported target platforms
- [ ] Human release approval recorded

## Hosted release checklist

- [ ] All hosted blockers above independently verified
- [ ] Auth, session expiry, authorization and CSRF/origin checks tested
- [ ] Persistent storage survives restart and restore test
- [ ] Tenant/user isolation tests pass
- [ ] Plugin/tool sandbox and least-privilege tests pass
- [ ] Secrets and telemetry controls verified
- [ ] Health/readiness, backup, rollback and incident runbooks tested
- [ ] Human approval before any public exposure

No automatic merge, public hosted release, or autonomous production deployment is authorized by this document.
