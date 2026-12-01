import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { summarizeLearningPilot, type LearningPilotCase } from "../src/evaluation/learning-pilot.ts";

const topics = [
  "fractions",
  "probability",
  "cellular respiration",
  "gradient descent",
  "SQL joins",
  "graph traversal",
  "Bayes' rule",
  "linear regression",
  "memory allocation",
  "constitutional design",
  "spectral analysis",
  "causal inference",
];

/**
 * A deterministic synthetic benchmark. It is intentionally not presented as
 * evidence of real learner improvement: it checks that the reporting path can
 * handle immediate checks, delayed retrieval, transfer, hints, cost and
 * latency over a paired set larger than the original two-case smoke test.
 */
const cases: LearningPilotCase[] = topics.map((topic, index) => ({
  id: `synthetic-${topic.toLowerCase().replaceAll(" ", "-")}`,
  baseline: [
    {
      correct: index % 4 !== 0,
      transferred: index % 4 === 0,
      delayedCorrect: index % 3 === 0,
      hintUsed: index % 2 === 0,
    },
    {
      correct: index % 5 !== 0,
      transferred: index % 3 === 0,
      delayedCorrect: index % 4 === 0,
      hintUsed: index % 3 === 0,
    },
  ],
  assisted: [
    {
      correct: true,
      transferred: index % 6 !== 0,
      delayedCorrect: index % 5 !== 0,
      hintUsed: index % 4 === 0,
      misconceptionRepaired: index % 3 === 0,
    },
    {
      correct: index % 7 !== 0,
      transferred: index % 5 !== 0,
      delayedCorrect: index % 6 !== 0,
      hintUsed: index % 5 === 0,
      misconceptionRepaired: false,
    },
  ],
  baselineLatencyMs: 700 + index * 35,
  assistedLatencyMs: 1_050 + index * 45,
  baselineCostUsd: 0,
  assistedCostUsd: 0.03 + index * 0.004,
}));

const summary = summarizeLearningPilot(cases);
const report = {
  mode: "synthetic-benchmark",
  protocol: {
    version: 2,
    caseCount: cases.length,
    attemptsPerCondition: 2,
    measures: ["immediate_accuracy", "delayed_retention", "transfer", "hint_dependence", "latency", "cost"],
    limitation: "Synthetic deterministic fixtures validate instrumentation and reporting only; they do not establish real learner efficacy or mastery.",
  },
  summary,
};

console.log(JSON.stringify(report, null, 2));

const output = process.argv[2];
if (output) {
  const destination = path.resolve(output);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.error(`Wrote benchmark report to ${destination}`);
}
