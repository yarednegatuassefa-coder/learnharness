# LearnHarness

An agent harness for learning. LearnHarness measures current understanding, plans instruction, teaches concepts, and uses separate practice sessions to test transfer.

## Project learning and evaluation standards

- [Claude learning and certification path](docs/claude-learning-path.md): official Academy curriculum, staged practical evidence, and certification verification rules.
- [Universal Project Operating Standard](docs/project-operating-standard.md): reusable workflow specifications, evaluations, quality controls, and safe automation.
- [Workflow governance plan](docs/workflow-governance.md): repository-specific workflow governance.
- [Adversarial Architecture Review Protocol](docs/architecture-review/PROTOCOL.md): independent review and release gates.

The Claude path is a learning roadmap, not a claim that a particular professional credential is currently available or free. Verify credential eligibility and exam details with Anthropic before registering.

## How it works

1. **Measure** current understanding and dependencies.
2. **Plan** a path from current understanding to the learning goal.
3. **Teach** in small reasoning steps.
4. **Practice** with varied problems that test transfer.

See the documentation index at [docs/README.md](docs/README.md) for setup and product details.

## Development

```bash
npm ci
npm run plugins:setup
npm run dev
npm test
```

## License

[AGPL-3.0](LICENSE)
