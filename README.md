# Flight analyst evals

Seven eval questions that catch regressions in a data analyst agent. Made-up data, scripted stand-in agent, no API and no model.

Live results page: https://flight-analyst-evals.vercel.app

- `agent/gen-data.js` seeded made-up flights (2,079 rows, fictional airlines, a storm at ORD on Saturday). Not real airline data.
- `agent/db.js` loads them into SQLite (Node 22.5+, `node:sqlite`).
- `agent/questions.js` the 7 questions and hand-written answer-key SQL.
- `agent/analyst.js` scripted analyst: reads the `rules` block of a playbook and writes SQL from it.
- `agent/run-evals.js` runs all questions on a playbook. `agent/gate.js` fails if anything the baseline passed now breaks.
- `skills/flight-analysis/` playbook v1 (baseline), v2 (a colleague's "cleanup", 3/7), v3 (fixed, 7/7).

```
node agent/run-evals.js skills/flight-analysis/playbook-v2-colleague-update.md
node agent/gate.js skills/flight-analysis/playbook-v3-fixed.md
```
