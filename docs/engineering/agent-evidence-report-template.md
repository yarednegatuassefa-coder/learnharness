# Agent decision and evidence report

## Intent and outcome
- Original hypothesis / brief:
- Actual problem addressed:
- Definition of done:
- Outcome: met / partial / not met

## Decisions and assumptions
| Decision | Alternatives | Evidence / rationale | Human confirmation? |
|---|---|---|---|

## Change inventory
- Commit SHA:
- Files / plugins / tools / persistence changed:
- User-visible behavior:

## Verification evidence
| Check / command | Exit status | Artifact / log / screenshot | What it proves | What it does not prove |
|---|---:|---|---|---|

Separate unit, integration, E2E web, Electron desktop, plugin build, sandbox/tool permission, persistence/recovery, and provider checks. Do not claim a layer ran unless executed.

## Agent safety and learning integrity
- Tool permission boundaries exercised:
- Prompt injection / untrusted retrieval tested:
- Cancellation, timeout, retry and recovery tested:
- Cross-user persistence isolation tested:
- Learning evidence distinguished from confidence/graph presence:
- Licensing / attribution review:

## Independent review
- Fresh context separate from authoring: yes / no
- Trusted REVIEW.md base commit SHA:
- Findings with severity and reproducible evidence:
- Disposition:

## Blind spots and residual risk
- Untested paths / skipped checks:
- Remaining uncertainty:
- Rollback / recovery:

## Owner comprehension check
1. What is the most consequential agent permission or learning invariant changed?
2. What important runtime layer was not exercised?
3. What would you inspect first after a suspected unsafe tool action or lost state?

## Human decision record
- Product/security/privacy/licensing approval:
- Merge approval:
- Release approval:

A report is not approval. A passing check proves only the assertions executed.


## Base-branch refresh rule
When the target branch advances, record the exact new base commit and re-run the trusted-policy, diff-hygiene, and project verification workflows before merging. A previously passing check against an older base does not validate the updated merge candidate.
