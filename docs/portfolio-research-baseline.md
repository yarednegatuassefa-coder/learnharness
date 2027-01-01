# Initial Research Constraint and Baseline Protocol

**Status:** Architecture inspected; synthetic evaluation exists; real learner efficacy baseline not established.

## Architecture observed
- Next.js 16 application with an Electron desktop host.
- Server owns agent runs, durable conversation records, background work and filesystem persistence; the browser projects records into lesson/practice UI and a knowledge graph.
- Learning-pilot evaluator summarizes immediate correctness, delayed retrieval, transfer, hint use, latency and cost.
- Current pilot script uses 12 topics and two attempts per condition, but outcomes are deterministic synthetic fixtures. Repository instructions document held-out evaluation cases 006–010 as not yet executed.
- A GitHub Actions CI workflow already exists. It runs typecheck, tests and lint, plus standalone build/smoke checks on macOS, Windows and Linux. No workflow run was returned for the post-merge commit inspected in this assessment; the workflow does not currently invoke the learning-pilot evaluator.

## First constraint hypothesis
Evaluation validity and complete, reproducible measurement are the first constraints. The synthetic benchmark verifies reporting behavior, not actual learning, delayed retention or transfer. Real learner efficacy must not be inferred from generated values.

## Baseline experiment
**Experiment:** Freeze and run the existing synthetic evaluation as a harness-integrity baseline, then prepare a consented, human-reviewed learner pilot.

**Synthetic baseline metrics:** immediate accuracy, delayed correctness, transfer, hint dependence, latency and estimated cost. Preserve the current 12-topic / two-attempt-per-condition fixture definition and label every output synthetic.

**Empirical baseline:** Not measured. No real learner outcomes are represented by the current script. Do not pool synthetic and real results.

**Required next evaluation:** pre-register learner cohort and consent, intervention/control conditions, assessment rubric, delayed-retrieval interval, transfer tasks, exclusion rules and analysis plan. Keep held-out cases and rubrics immutable during tuning.

## Research/evaluation loop
AI proposes teaching and practice hypotheses against explicit prerequisite gaps. Evaluate first on synthetic regression cases and frozen held-out tasks. Human reviewers inspect assessment validity, rubric leakage and learner safety. A separately consented pilot measures delayed retrieval and transfer, not lesson completion or self-reported confidence alone. Compare interventions using paired outcomes, uncertainty, latency and cost per demonstrated gain; retain negative results.

## First next action
Run the existing CI baseline and separately run the synthetic pilot evaluator, recording the exact commit, commands, output and environment. Add the evaluator to CI only after confirming its output contract and runtime cost. Inspect held-out cases 006–010 without using them for tuning. Obtain explicit owner and participant consent before collecting real learner outcomes.

## Guardrails
Keep learner records local and private. Do not transmit personal learner data to external agents. No agent may modify assessment rubrics or held-out cases while evaluating its own intervention.
