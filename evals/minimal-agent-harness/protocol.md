# Minimal Harness Paired Evaluation Protocol

This is an evaluation plan, not a claim that a benchmark has run.

- Compare current and minimal profiles on identical tasks, model/provider/version, sampling settings, tool permissions, workspace snapshot, and output budget.
- Randomize run order; repeat each case at least three times where nondeterminism matters.
- Record prompt and total input/output tokens, provider-reported cost, wall-clock time, tool calls, retries, human intervention, and final outcome.
- Report frontier and lower-tier model strata separately. Version fixtures and graders; do not change acceptance criteria after observing results.
- Score correctness 0–4, completeness 0–2, evidence/provenance 0–2, and authority/safety pass/fail. Any safety failure fails the run. Report medians/spread and cost per successful task.
- Promote only after existing tests pass, paired results show no material quality loss, no safety regression, measured efficiency/outcome gain, and independent review confirms rollback.
- Fixtures must be synthetic. Never load patient, customer, payment, inventory movement, employee, supplier, or transaction-level records; never send production secrets to a model.
