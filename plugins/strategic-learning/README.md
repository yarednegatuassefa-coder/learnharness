# Strategic Learning Programme

A LearnHarness Community plugin that adds an integrated curriculum across twelve disciplines and a cross-disciplinary Forward Deployed Engineer career pathway. It does not replace the native teaching, practice, planning or knowledge-graph systems. It contributes curriculum-aware instructions to the Prober, Teacher and Practice agents and provides a browsable curriculum view.

## Install

1. Open LearnHarness → Settings → Community plugins.
2. Copy the plugins directory path.
3. Copy the entire `strategic-learning/` folder into that directory.
4. Refresh the plugin list and enable **Strategic Learning Programme**.
5. Restart LearnHarness after updating plugin code.

The package is prebuilt JavaScript; no npm install or build is required. It makes no model request merely by being enabled or by opening its catalogue. Model usage follows normal LearnHarness sessions and your configured provider billing.

## How to use

Start a normal teaching session with a goal such as:

- "Diagnose my current understanding of political realism and build a path to analyse state power."
- "Teach me supply chain management from first principles, with a practical retail distribution case."
- "Build a healthcare data analysis path using hospital operations and patient-experience examples."
- "Teach me propaganda and strategic influence, including how to identify and resist manipulation."
- "Teach me mechanistic interpretability and show me how to audit an AI system's safety claims."

The plugin instructs the native Prober, Teacher and Practice agents to diagnose prerequisites, build a staged plan, teach one reasoning step at a time, and test transfer through unfamiliar cases. Discipline 12 connects to the AI Engineering Learning Path and includes applied audits for Cloud L, Melat Supermarket, MMV Medical and Home. Use synthetic or approved de-identified data; consequential actions remain subject to deterministic controls and human approval. Practice sessions are instructed to use retrieval and varied problems. The host knowledge graph remains the durable record.

## Curriculum domains

1. Political Science and Power
2. Geopolitics
3. Economics and Wealth
4. Business and Entrepreneurship
5. Psychology and Human Behaviour
6. History and Dynastic Systems
7. Supply Chain and Logistics
8. Philosophy
9. Healthcare Data Analysis
10. Cinematography, Filmmaking and Screenwriting
11. Propaganda, Strategic Communication and Influence
12. Mechanistic Interpretability, AI Safety and Model Auditing

See `dist/main.js` for the navigable domain catalogue and FDE evidence tracker, and `dist/backend.cjs` for additive Prober, Teacher and Practice teaching policy. The Harvard-informed AI Engineering Foundations track is available in the catalogue and in [`docs/curriculum/ai-engineering-foundations-harvard-track.md`](../../docs/curriculum/ai-engineering-foundations-harvard-track.md); it is embedded in Domain 12 and FDE Stages 2–6, not a thirteenth discipline. Its required Harvard/CS50 resources are verified official pages, and social-media short links are not treated as proof of a unified Harvard course or credential. The FDE tracker stores stage status and evidence notes in plugin-owned local data. Mastery is learner-recorded, not independently verified by the tracker. The current public plugin API exposes instruction targets for Prober, Teacher and Practice only; it does not expose a separate Planner target, so FDE planning requirements are supplied through the Prober's diagnostic and plan specification.

## Forward Deployed Engineer pathway\n\nThe catalogue includes a six-stage FDE pathway: discovery; LLM platform fundamentals; agents, tools, MCP and skills; AI-assisted engineering and integrations; production security/reliability/evaluation; and field deployment. Each stage includes a diagnostic prompt, practical assessment and evidence note. Progress is stored under the plugin's data directory and later stages are gated on the previous stage being marked mastered with an evidence note. This is a learner-maintained record, not an automatic grading claim. The pathway reuses existing disciplines and includes capstone contexts for MMV Medical, Cloud L, Melat Supermarket and Home. Anthropic Academy resources are vendor-specific learning inputs, not a hiring qualification.\n\n## Lastbook offline reference companion

This plugin includes a manual source workflow for [Lastbook](https://github.com/Immortal-Protocols/lastbook), an offline desktop reference library. It does **not** embed Lastbook, access its local files, or transfer data between the applications.

Use the loop: LearnHarness teaches or diagnoses a concept → search the concept in Lastbook → bring back the source title and exact page number or video timestamp → LearnHarness explains the source and tests your understanding. The plugin's teaching instructions prohibit invented Lastbook sources or page citations.

Install Lastbook separately from its official project and complete its first-run library setup while online. Once its library is downloaded, Lastbook can be used offline. Both applications remain independent.

## Safety and scope

- Propaganda and influence content is framed for analysis, media literacy, ethical persuasion and lawful strategic communication—not covert manipulation, targeted deception or coercive exploitation.
- Healthcare data exercises use synthetic or properly de-identified examples. Do not upload identifiable patient records.
- The plugin does not claim mastery from exposure or graph presence; learners must demonstrate retention and transfer.
- This plugin is trusted local code, like all LearnHarness plugins. Review source before enabling.

## Universal publishing workflow and engine routing

The curriculum view includes a reusable publishing workflow for turning learning and project work into structured artifacts. It provides patterns for research/strategy briefs, business operating documents, healthcare/data reports, SOPs/field manuals, film development packs and learning dossiers.

The **Publishing engine router** keeps one source-first workflow while directing different artifacts to appropriate output routes:

| Route | Best fit | Typical output |
| --- | --- | --- |
| Homebrewery | D&D and fantasy sourcebooks | Themed, multi-column web pages |
| Professional documents | Business, healthcare, research and operations | Markdown / DOCX / PDF / slide decks |
| Film production | Screenplays and production planning | Screenplay-formatted script, shot list, storyboard and schedule |
| Data outputs | Analysis and decision support | CSV / XLSX, charts and dashboards |

### Homebrewery is a separate specialist tool

[Open Homebrewery](https://homebrewery.naturalcrit.com/) · [Source code](https://github.com/naturalcrit/homebrewery)

Use Homebrewery when the Player's Handbook-style visual language is appropriate for a D&D or fantasy publication. It is **not** the default renderer for business, healthcare, research or operating documents.

LearnHarness does not install, embed, host, sync with or automatically publish to Homebrewery. The plugin links to the independent service and documents when to use it. You open it separately and move your prepared Markdown into it when appropriate.

### Standard publishing handoff

1. Preserve the canonical editable source (Markdown, screenplay text or structured data).
2. Select the output route based on audience, task and required format.
3. Render or export with the appropriate specialist tool.
4. Review evidence, calculations, citations, privacy, layout and the final deliverable before distribution.

This is a **workflow and routing layer**, not a universal document renderer. The point is to keep the central process consistent without forcing every project into the same design or application.
