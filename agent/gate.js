// Regression gate: run the evals on a playbook and exit 1 if it scores below the saved baseline or breaks any question that passed before.
const fs = require('fs'); const path = require('path'); const { run } = require('./run-evals');
const base = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'baseline.json'), 'utf8'));
const r = run(process.argv[2]); const broke = r.results.filter(x => !x.pass && base.passing.includes(x.id));
console.log(`${r.file}: ${r.passed}/${r.total} (baseline ${base.passing.length}/${base.total})`);
broke.forEach(x => console.log(`  REGRESSION ${x.id}: expected ${x.expected}, got ${x.got}  | ${x.question}`));
if (broke.length || r.passed < base.passing.length) { console.log('GATE: FAIL'); process.exit(1); } console.log('GATE: PASS');
