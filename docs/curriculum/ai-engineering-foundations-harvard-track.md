# AI Engineering Foundations — Harvard-informed learning track

**Programme placement:** Cross-disciplinary technical pathway within the existing twelve-domain Strategic Learning Programme  
**Primary domain:** 12 — Mechanistic Interpretability, AI Safety and Model Auditing  
**Applied pathway:** Forward Deployed Engineer (FDE), especially stages 2–5  
**Purpose:** Move from informed use of generative AI to the ability to design, build, evaluate and govern AI-enabled systems.

This is a learning track, not a thirteenth discipline. It supplies technical foundations used by the FDE pathway and by projects across the programme.

## Resource verification and scope

The social post that prompted this addition calls a set of six shortened LinkedIn URLs a newly released Harvard AI course. The short links do not establish that all six items are one Harvard course, that Harvard produced every item, or that they award a Harvard credential. This track therefore uses resources that can be verified on Harvard/CS50-owned pages and treats the remaining short links as unverified leads—not required curriculum.

### Verified Harvard / CS50 resources

1. **CS50x Artificial Intelligence lecture** — the lecture covers generative AI, prompt engineering, system/user prompts, decision trees, minimax, machine learning, reinforcement learning, deep learning, neural networks, LLMs, transformers and hallucinations.  
   - [CS50x 2026 lecture, notes, slides and source code](https://cs50.harvard.edu/x/weeks/ai/)  
   - [CS50x 2025 lecture](https://cs50.harvard.edu/x/2025/weeks/ai/)  
   - [CS50's 2025 lecture video](https://www.youtube.com/watch?v=1HuD2ryeOLg)

2. **CS50's Introduction to Artificial Intelligence with Python** — a full OpenCourseWare course with seven weeks of material and practical Python projects. Harvard states that the course can be taken for free through its OpenCourseWare site. It expects CS50x or at least one year of Python experience. A verified certificate or academic credit is a separate route and may cost money.  
   - [Official course and free OpenCourseWare instructions](https://cs50.harvard.edu/ai/)

3. **Teaching CS50 with AI: Leveraging Generative Artificial Intelligence in Computer Science Education** — a Harvard-authored research paper describing CS50.ai, system prompts, retrieval-augmented generation, embeddings, retrieval, and prompt-injection defenses. This is a technical case study, not a beginner course.  
   - [Harvard-hosted paper](https://cs.harvard.edu/malan/assets/pdfjs-2.9.359-dist/web/viewer.html?file=%2Fmalan%2Fpublications%2FV1fp0567-liu.pdf)

The course materials are free to access; do not imply that a free certificate, academic credit, instructor support or a credential is included. Confirm current prerequisites and terms on the official pages before starting.

## Learning outcomes

By completion, the learner should be able to:

- Explain at a useful conceptual level how generative models, tokens, embeddings, transformers and context windows work.
- Distinguish system/developer instructions, user input, retrieved context and tool output.
- Design prompts and structured outputs that are testable rather than merely persuasive.
- Explain RAG as a retrieval pipeline and identify where grounding can fail.
- Build or specify a bounded agent/tool workflow with explicit permissions and human approval gates.
- Evaluate model behaviour using representative test cases, counterexamples and adversarial inputs.
- Identify hallucination, prompt injection, data leakage, over-trust and automation risks.
- Produce an evidence-based technical decision record and explain what the tests do—and do not—prove.

## Six modules

### Module 1 — Generative AI and model fundamentals

**Study:** CS50x AI lecture; focus on generative AI, machine learning, deep learning, neural networks, LLMs, transformer architecture and hallucinations.

**Understand:** A language model generates likely continuations from learned statistical structure. Fluent output is not proof of factual accuracy, reasoning validity or access to current information. Distinguish model capability from the application around it.

**Exercise:** Explain the path from user text to tokens, model processing and generated output. Identify three ways an apparently convincing answer could still be wrong.

**Evidence:** A one-page concept map and a short oral/written explanation without copying the lecture notes.

### Module 2 — Prompt and context engineering

**Study:** CS50x sections on prompt engineering and system/user prompts. Compare instructions, user requests, conversation history, examples and structured output requirements.

**Understand:** A prompt is one control surface in a larger system. Better wording cannot compensate for missing data, weak permissions, poor retrieval, absent evaluation or an unsafe tool.

**Exercise:** For one low-risk task, create a baseline prompt and a revised prompt. Test both against at least ten varied cases, including ambiguous, incomplete and adversarial requests. Score accuracy, completeness, format validity and appropriate abstention.

**Evidence:** Prompt versions, test cases, scoring rubric, observed failures and a short explanation of which changes caused measurable improvement.

### Module 3 — Retrieval-augmented generation (RAG)

**Study:** Harvard's CS50.ai research paper, especially its description of lecture-caption segmentation, embeddings, vector search, retrieved passages and grounding model responses.

**Understand:** RAG normally involves source ingestion, chunking, embedding, indexing, query embedding, retrieval, context construction and generation. Retrieval can fail through stale sources, poor chunking, irrelevant matches, missing documents, access-control errors or malicious instructions embedded in retrieved content.

**Exercise:** Design a small source-grounded FAQ using public, non-sensitive documentation. Record the source passage for each answer. Include an unanswerable question and a malicious instruction inside a retrieved document; the system must treat retrieved text as data, not authority.

**Evidence:** Architecture/data-flow diagram, source list, retrieval examples, answer-to-source traceability, failure cases and privacy/access-control notes.

### Module 4 — Agents, tools and controlled action

**Study:** Use the FDE pathway's agent, tool, MCP and skills material after completing modules 1–3.

**Understand:** An agent is an application pattern that combines model decisions with tools, state and control flow. The application—not the model's confidence—must enforce permissions, validation, idempotency, approval and termination.

**Exercise:** Design or build a read-only agent using at least two tools. Define the allowed actions, denied actions, input/output schemas, error paths, audit trail and stopping conditions. Add an approval boundary before any consequential write.

**Evidence:** Tool contract, sequence diagram, permission matrix, test cases for invalid tool input and prompt injection, and a demonstration or inspectable implementation.

### Module 5 — Evaluation, reliability and safety

**Study:** CS50's discussion of hallucinations and prompt injection; Harvard's CS50.ai paper; the programme's domain 12 audit curriculum.

**Understand:** Evaluate the whole system, not only the model response. Test task success, factual grounding, schema validity, escalation, refusal/abstention, privacy boundaries, latency and cost. Use representative cases, edge cases, adversarial cases and regression tests.

**Exercise:** Create a minimum 20-case evaluation set for a narrow workflow. Include normal cases, edge cases, unknown-answer cases, prompt-injection attempts and unauthorized requests. Define pass/fail criteria before running the tests.

**Evidence:** Versioned test set, scoring rubric, results, failure analysis, remediation and residual-risk statement. Do not report a benchmark score without stating the sample and limitations.

### Module 6 — Applied system audit and capstone

Choose one approved project context:

- **MMV Medical:** administrative enquiry classification, language routing, lead qualification and staff handoff. No diagnosis, prescribing or autonomous clinical decision-making. Use synthetic or approved de-identified data.
- **Cloud L:** menu and order-status support. Payment, refunds, reservation commitments and order-state changes remain in deterministic authorized application logic.
- **Melat Supermarket:** sales summaries and replenishment recommendations. Purchasing, pricing, accounting and cash reconciliation require deterministic controls and owner approval.
- **Home:** read-only portfolio assistant with source provenance and least-privilege access. Writes, deployments, secrets, billing and destructive actions require explicit approval.

**Capstone deliverables:**
1. Problem statement, user and workflow map.
2. Architecture and data-flow diagram.
3. Prompt/context design or RAG/agent design, as appropriate.
4. Threat model and permission matrix.
5. Evaluation dataset, test results and failure analysis.
6. Human escalation and approval rules.
7. Cost/latency estimate and operational monitoring plan.
8. Short decision memo: deploy, revise, restrict or reject—with evidence and residual risk.

No live production action, patient data, payment execution, financial posting or destructive operation is part of this learning exercise.

## Suggested sequence and workload

| Week | Focus | Deliverable |
|---|---|---|
| 1 | Module 1: fundamentals | Concept map and explanation |
| 2 | Module 2: prompt/context engineering | Prompt comparison and 10+ test cases |
| 3 | Module 3: RAG | Source-grounded FAQ design |
| 4 | Module 4: agents and tools | Bounded read-only agent design |
| 5 | Module 5: evaluation and safety | 20-case evaluation report |
| 6 | Module 6: capstone | Audit dossier and deployment decision |

This is a suggested six-week cadence, not a requirement to advance by calendar time. Use the existing LearnHarness cycle: **Measure → Plan → Teach → Practice**. If a prerequisite is weak, remediate it before moving forward.

## Competence gates

A module is not complete merely because a video was watched or a course was completed. For each module, require:

1. **Explain:** teach the central concept in the learner's own words.
2. **Apply:** solve a new problem or produce the module's artifact.
3. **Challenge:** identify a counterexample, failure mode or condition under which the approach is inappropriate.
4. **Verify:** inspect the evidence and state what it establishes and what remains unknown.

For the capstone, require a defensible decision and explicit residual risks. The tracker may store learner-submitted evidence; it must not claim independent verification unless an artifact or test was actually inspected or executed.

## Integration with the existing twelve domains and FDE pathway

- Domain 12 owns model behaviour, interpretability, safety claims, auditing and governance.
- FDE Stage 2 uses Modules 1–2 for model/API and prompt/context foundations.
- FDE Stage 3 uses Modules 3–4 for retrieval, tools, MCP, agent boundaries and skills.
- FDE Stage 4 applies the concepts through software integration and testable implementations.
- FDE Stage 5 uses Module 5 for evaluation, reliability, security and deployment readiness.
- FDE Stage 6 uses Module 6 for a controlled pilot, operational handover and measurable impact.
- Domain 9 contributes data quality, measurement and privacy; domain 4 contributes customer value and operating economics; domain 5 contributes human factors and adoption; domain 8 contributes epistemic discipline and reasoning.

**The standard is not “knows how to prompt.” The standard is “can design, test, explain and govern an AI-enabled workflow, and knows when not to deploy it.”**
