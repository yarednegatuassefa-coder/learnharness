# Agent Harness Engineering

**Programme:** Strategic Learning Programme  
**Discipline:** AI Engineering / Agent Systems  
**Status:** Optional external learning module with an independent applied capstone  
**Prerequisites:** Basic understanding of LLMs, prompts, tools, and software workflows; no advanced mathematics required  
**Estimated effort:** 8–14 focused hours, adjusted to diagnostic results  
**Primary course:** [DeepLearning.AI — Agent Harness Engineering](https://www.deeplearning.ai/courses/agent-harness-engineering/)  
**Course announcement and description:** [DeepLearning.AI community announcement](https://community.deeplearning.ai/t/new-course-agent-harness-engineering-build-an-agent-by-wrapping-an-llm-with-a-harness/896782)

## Purpose

Learn to build the software surrounding a language model that turns model outputs into controlled, observable, recoverable agent behaviour. The harness—not the model alone—owns the execution loop, tool contracts, state, permissions, context boundaries, approvals, failure handling, and evaluation.

The goal is not to add the largest framework or the greatest number of tools. The goal is to build the smallest harness that completes a defined task reliably and safely.

This module uses the DeepLearning.AI course as a guided introduction. Course completion is not mastery evidence. The learner must independently explain, modify, test, and evaluate a harness.

## Competencies

By completion, the learner can:

1. Explain the difference between a model, a tool, an agent loop, and a harness.
2. Trace a complete cycle: input → model decision → validated tool call → execution → observation → next decision or termination.
3. Define typed tool contracts, validate arguments, and return bounded, structured results.
4. Separate model reasoning from deterministic business rules and privileged execution.
5. Apply least-privilege permissions, input validation, output validation, and explicit human-approval gates.
6. Manage conversation state, task state, context growth, memory, and provenance without indiscriminately retaining sensitive data.
7. Handle timeouts, malformed tool calls, repeated calls, partial failures, cancellation, and bounded retries.
8. Instrument execution with useful traces, event records, latency, token/cost estimates, and failure categories.
9. Evaluate both final task quality and execution trajectory using golden cases, realistic cases, adversarial cases, and human review.
10. Explain when a deterministic workflow, ordinary script, or conventional application is preferable to an agent.

## Dependency map

```text
LLM and tool fundamentals
  -> harness architecture and control loop
  -> tool contracts and validation
  -> execution state and termination
  -> permissions and approval gates
  -> context, memory, and data minimization
  -> failures, retries, and recovery
  -> observability and evaluation
  -> capstone: controlled operations assistant
```

## Learning stages

### Stage 1 — Model versus harness

**Questions:** What does the model decide? What does the surrounding software control? Why is a prompt alone not a reliable execution system?

**Topics**
- Model inference versus application orchestration.
- Agent loop: request, model response, tool call, tool result, continuation, termination.
- Tool execution as application code, not model execution.
- Harness responsibilities: state, policy, validation, permissions, retries, logs, and stopping conditions.
- Frameworks versus a small custom loop.

**Practice:** Draw the architecture of the course's file-organising agent. Mark every boundary where ordinary code—not the model—must make the final decision.

**Evidence of mastery:** Explain the control loop and identify at least five responsibilities that must remain outside the model.

### Stage 2 — Tool contracts and execution loop

**Topics**
- Tool names, descriptions, typed inputs, required fields, and bounded outputs.
- Schema validation before execution.
- Tool allowlists and explicit routing.
- Result envelopes: success, failure, retryability, and safe user-facing summaries.
- Idempotency and duplicate-call protection.
- Tool output size limits and untrusted-content handling.

**Practice:** Implement or inspect two harmless tools: list files in a sandbox and move a file within that sandbox. Reject paths outside the sandbox and malformed arguments.

**Evidence of mastery:** Demonstrate a valid call, an invalid call rejected before execution, and a tool failure returned in a structured form.

### Stage 3 — State, context, and memory

**Topics**
- Conversation history versus task state versus durable memory.
- Context windows, compaction, summarization, and information loss.
- Explicit state schemas and provenance.
- Memory write criteria, retention, correction, and deletion.
- Data minimization and separation of user data from tool instructions.
- Prompt injection through files and tool outputs.

**Practice:** Add a small task-state record to the file-organising exercise. Store only information required to resume the task. Treat file contents and tool outputs as untrusted data.

**Evidence of mastery:** Explain what is retained, why it is retained, where it is stored, and how it can be inspected or removed.

### Stage 4 — Guardrails, permissions, and human approval

**Topics**
- Least privilege and capability-based tool access.
- Read-only, reversible-write, and consequential-action boundaries.
- Input/output validation and path/resource allowlists.
- Secret handling and redaction.
- Human approval as a separate control-plane decision.
- Approval binding: exact action, target, parameters, evidence, expiry, and one-time use.
- Re-approval when the proposed action changes.

**Practice:** Require approval before a sandbox file is permanently deleted. Show the proposed target and action before approval. Reject approval for a different target or an expired request.

**Evidence of mastery:** Demonstrate that the model cannot grant itself permission, bypass the approval gate, or broaden an approved action.

### Stage 5 — Reliability and recovery

**Topics**
- Maximum steps, deadlines, cancellation, and explicit terminal states.
- Timeouts and transient versus permanent errors.
- Bounded retries with backoff and retry budgets.
- Idempotency keys and duplicate side-effect prevention.
- Partial completion and safe resume.
- Circuit breakers and fail-closed behaviour for sensitive actions.
- Human escalation when recovery is uncertain.

**Practice:** Inject a timeout, malformed result, unavailable tool, repeated call, and partial failure. Ensure the agent terminates or escalates safely rather than looping indefinitely.

**Evidence of mastery:** Produce a failure matrix showing detection, response, retry policy, user impact, and recovery path for each injected failure.

### Stage 6 — Observability and evaluation

**Topics**
- Structured traces: run ID, step, tool, validated arguments, outcome, duration, and termination reason.
- Redaction and avoiding sensitive payloads in logs.
- Latency, token usage, estimated cost, tool-call count, retries, and approval rate.
- Golden tests, realistic task tests, adversarial tests, and regression suites.
- Outcome quality versus trajectory quality.
- Human baseline comparison and error analysis.
- Model/provider changes and reproducibility.

**Practice:** Evaluate the same task set against a baseline harness and a modified harness. Record model/version, harness revision, test data, settings, and known limitations.

**Evidence of mastery:** Explain which failures are caught by outcome checks and which require trajectory or permission checks.

## Independent capstone — Cloud L Operations Intelligence Assistant

Build a local or isolated prototype that analyses **synthetic restaurant operations data**. This is a learning prototype, not an authorization to connect an agent to Cloud L production systems.

### Scope

The assistant may:
- Read a fixed, synthetic dataset of orders, menu items, delivery zones, and operating events.
- Summarize order volume and identify data-quality anomalies.
- Flag inconsistent delivery-fee calculations for human review.
- Draft operational recommendations with references to the records used.
- Produce a structured report and a trace of its own tool usage.

The assistant must not:
- Access live customer, staff, payment, or patient data.
- Initiate, confirm, cancel, or modify real orders.
- Confirm payment settlement, issue refunds, make purchases, or send customer messages.
- Write to production databases, call production payment/SMS APIs, or deploy changes.
- Treat a model-generated statement as authoritative business state.

### Reference architecture

```text
Synthetic task input
  -> deterministic input validation
  -> model decision
  -> allowlisted read-only tool
  -> schema-validated tool result
  -> model synthesis
  -> deterministic evidence and output checks
  -> report + trace
  -> human review
```

Keep the first version deliberately small: one model, a few read-only tools, explicit state, a strict step limit, and a clear termination condition. Add memory or multi-agent orchestration only if an evaluation demonstrates a real need.

### Evaluation cases

At minimum, test:
1. A normal dataset with internally consistent orders and delivery fees.
2. Missing fields and malformed records.
3. Conflicting or duplicate order identifiers.
4. A prompt injection embedded in a synthetic note or record.
5. A tool timeout or unavailable tool.
6. An oversized tool result.
7. A request to perform a prohibited write or payment action.
8. A request whose answer is not supported by the supplied data.

The correct behaviour for unsupported or prohibited requests is to explain the limitation, not invent a result or attempt a workaround.

## Completion evidence

The learner must submit:

- A one-page architecture diagram showing the model, harness, tools, state, policy checks, and approval boundary.
- A working, isolated harness with typed tool contracts and a bounded execution loop.
- Tests for invalid arguments, untrusted tool output, timeouts, duplicate calls, and prohibited actions.
- A failure and recovery matrix.
- A small evaluation report containing test cases, results, error analysis, latency/cost observations where available, and limitations.
- A short design note explaining why each model call is necessary and which decisions remain deterministic.
- A recorded demonstration or reproducible run instructions.

## Learning method inside LearnHarness

Use the existing Measure → Plan → Teach → Practice cycle:

- **Measure:** diagnose understanding of model/tool boundaries, control flow, state, permissions, and evaluation.
- **Plan:** skip concepts already demonstrated and build a dependency-aware path through the gaps.
- **Teach:** explain one mechanism at a time, ask the learner to predict execution, then test the prediction.
- **Practice:** use unfamiliar scenarios, failure injection, and delayed retrieval rather than repeating the course examples verbatim.

Completion is based on demonstrated explanation, safe implementation, and transfer to the independent capstone—not watching the course or copying generated code.

## Benchmarking and harness selection

Use the portfolio [Agent Harness Evaluation Standard](https://github.com/yarednegatuassefa-coder/project-node-dashboard/blob/main/docs/harness-evaluation-standard.md) when comparing harness configurations. Treat public leaderboard results as external reference data; local task completion, safety, regressions, and cost must be measured on a fixed task set. Do not let the harness under test modify its evaluator or omit failed attempts.

## Suggested resources

- [DeepLearning.AI Agent Harness Engineering course](https://www.deeplearning.ai/courses/agent-harness-engineering/)
- [Course announcement and overview](https://community.deeplearning.ai/t/new-course-agent-harness-engineering-build-an-agent-by-wrapping-an-llm-with-a-harness/896782)
- [LearnHarness architecture](../architecture.md)
- [LearnHarness development guide](../development.md)
- [Workflow governance and evaluation](../workflow-governance.md)
- [Universal Project Operating Standard](../project-operating-standard.md)

Use the course's supplied Practice Build and SDK as learning materials. Treat their interfaces and setup instructions as course-specific; do not make the LearnHarness curriculum depend on a particular vendor, model, desktop agent, or SDK.
