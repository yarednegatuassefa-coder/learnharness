# Learning-pilot benchmark

The repository includes a deterministic synthetic benchmark for checking the learning-evaluation instrumentation:

```sh
npm run evaluate:pilot
npm run evaluate:pilot -- artifacts/learning-pilot/latest.json
```

The benchmark contains 12 paired cases and reports immediate accuracy, delayed retention, transfer, hint dependence, latency, and cost. The cases are fixed fixtures so changes to metric calculation or report shape are reproducible in CI and local development.

## Evidence boundary

This benchmark is a reporting and regression harness, not a learner-efficacy study. Its synthetic cases do not establish that LearnHarness improves real learning, mastery, or retention. Claims about efficacy require de-identified or consented learner data, a pre-registered protocol, a baseline condition, delayed follow-up, varied transfer tasks, and appropriate human review or statistical analysis.

The benchmark deliberately reports latency and cost separately from learning outcomes. A higher assisted score is not sufficient to justify a workflow if the result depends on excessive hints, latency, or cost.

## Recorded measures

- **Immediate accuracy:** correctness on the in-session concept check.
- **Delayed retention:** correctness on a later retrieval check, when present.
- **Transfer:** correctness on an unfamiliar application problem.
- **Hint dependence:** proportion of attempts that used a hint.
- **Latency and cost:** mean per-case estimates for the compared conditions.

The `summary` output includes paired-case count and deltas for the learning measures. Use the optional output path to preserve a JSON report as a CI artifact or attach it to an evaluation record.
