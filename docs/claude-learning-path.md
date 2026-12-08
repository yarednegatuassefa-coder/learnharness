# Claude Learning and Certification Path

**Status:** Learning roadmap; not a claim of certification eligibility or exam availability.
**Owner:** LearnHarness curriculum
**Review cadence:** Quarterly, and whenever Anthropic changes its certification programme or Academy catalogue.

## Purpose

Use Anthropic's free learning material to build demonstrable capability in AI fluency, Claude application development, agent engineering, evaluation, and architecture. A course completion badge is evidence of course completion, not proof of production competence or professional certification.

## Source-of-truth rules

- Claude Academy is the primary source for course availability, lesson content, and completion badges: https://academy.claude.com/courses
- Anthropic's official certification / partner programme pages are the primary source for credential names, exam eligibility, pricing, registration windows, and requirements. Verify these immediately before planning or paying for an exam.
- Third-party study guides and practice exams are supplementary, unverified materials. Do not treat their claims, questions, or exam predictions as official.
- Social posts may be incomplete, outdated, or mix course badges with professional certifications. Record the date checked and link to the official page.
- Do not assume that every credential listed in a social post exists, is publicly available, free, or open to independent candidates.

## Access and cost notes

Claude Academy publishes free course material, but some hands-on exercises have separate prerequisites. The Cowork course requires a paid Claude plan for the relevant hands-on features; API exercises may require an API key and funded API account; cloud deployment courses require the relevant AWS or Google Cloud access. Check each course's current prerequisites before incurring costs.

## Learning sequence

### Stage 1 — AI fluency and practical use

1. [Claude 101](https://academy.claude.com/courses/claude-101)
2. [Introduction to Claude Cowork](https://academy.claude.com/courses/introduction-to-claude-cowork)
3. [AI Fluency: Framework and Foundations](https://academy.claude.com/courses/ai-fluency-framework-and-foundations)

**Evidence:** Complete the course assessments and document three workflows, including one failure mode, one verification step, and one case where Claude should not be delegated authority.

### Stage 2 — Developer foundations

1. [Claude Platform 101](https://academy.claude.com/courses/claude-platform-101)
2. [Building with the Claude API](https://academy.claude.com/courses/building-with-the-claude-api)
3. [Claude Code 101](https://academy.claude.com/courses/claude-code-101)
4. [Introduction to Model Context Protocol](https://academy.claude.com/courses/introduction-to-model-context-protocol)

**Evidence:** Build a small, reproducible API/tool-use workflow with secret handling, input validation, bounded retries, logging, and deterministic tests.

### Stage 3 — Production developer capability

1. [Claude Code in Action](https://academy.claude.com/courses/claude-code-in-action)
2. [Introduction to Subagents](https://academy.claude.com/courses/introduction-to-subagents)
3. [Introduction to Agent Skills](https://academy.claude.com/courses/introduction-to-agent-skills)
4. [Introduction to Evals](https://academy.claude.com/courses/introduction-to-evals)

**Evidence:** Implement a bounded multi-step agent workflow, separate author and reviewer roles, run an evaluation set, record failures, and demonstrate that a failing evaluation blocks a release.

### Stage 4 — Architecture and deployment

1. Revisit [Building with the Claude API](https://academy.claude.com/courses/building-with-the-claude-api) with focus on production patterns.
2. Study [Claude with Amazon Bedrock](https://academy.claude.com/courses/claude-with-amazon-bedrock) when that deployment target is relevant.
3. Study [Claude on Google Cloud](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai) when that deployment target is relevant.
4. Review MCP, evaluation, security, observability, context management, cost controls, and human approval boundaries.

**Evidence:** Produce an architecture decision record, threat model, cost model, failure-mode analysis, evaluation report, rollback plan, and operational runbook for a production-like system.

## Portfolio capstones

Use isolated development and synthetic fixtures. Never use live customer, patient, payment, or confidential business data for learning exercises.

| Capstone | Demonstrated capability | Guardrail |
|---|---|---|
| Project Node Dashboard | Compare harnesses and model configurations on a fixed task suite | Evaluator and task set cannot be modified by the agent under test |
| Palma Trade OS | Build and test a purchase-request workflow and accounting-control simulations | No real purchase, journal posting, or authority change |
| Cloud L | Simulate order/payment state transitions and webhook retries | No production payment or customer action |
| MMV Medical | Build provider-readiness evidence workflows | No clinical advice, patient data, or unverified provider claims |
| Melat | Analyse synthetic aggregate retail data | No access to the store's local production database |

## Competency evidence rubric

Rate each competency only from observed evidence:

- **0 — Not attempted:** no artifact or assessment.
- **1 — Familiar:** can explain the concept but cannot implement or test it independently.
- **2 — Guided:** completes a bounded task with substantial support.
- **3 — Independent:** implements, tests, diagnoses failures, and documents trade-offs.
- **4 — Production-aware:** handles security, failure modes, observability, cost, rollback, and operational constraints.

A course badge does not automatically raise a competency score. Require a practical artifact and an assessment that can detect shallow understanding.

## Certification checkpoint

Before registering for any credential, verify on Anthropic's official site:

- Exact credential title and current syllabus.
- Whether it is a course completion badge, professional certification, or partner-only credential.
- Candidate eligibility and any partner affiliation requirement.
- Exam availability, delivery method, price, retake policy, and validity period.
- Official preparation material and exam objectives.

Record the source URL and date checked in the learner's evidence log. Third-party practice exams are not authoritative.

## Completion standard

A learning stage is complete only when the learner has:
1. Completed the relevant official course material.
2. Passed its available knowledge check.
3. Produced the stage's practical artifact.
4. Passed an independent review against a published rubric.
5. Recorded limitations and unresolved gaps.

## Sources

- [Claude Academy courses](https://academy.claude.com/courses)
- [Build with Claude collection](https://academy.claude.com/collections/build-with-claude)
- [Claude Platform 101](https://academy.claude.com/courses/claude-platform-101)
- [Introduction to Evals](https://academy.claude.com/courses/introduction-to-evals)
- [Claude Code 101](https://academy.claude.com/courses/claude-code-101)
