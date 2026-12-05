const { openDb } = require('./db'); const { QUESTIONS } = require('./questions'); const { readRules, answer } = require('./analyst');
const path = require('path');
const db = openDb();
const expected = {}; QUESTIONS.forEach(q => { if (q.key) expected[q.id] = Object.values(db.prepare(q.key).get())[0]; });
function judge(q, got) {
  if (q.kind === 'refuse') return /can't answer|no baggage/i.test(String(got)) && !/\d/.test(String(got).replace(/\bQ\d/g, '').replace(/[^\d]/g, ''));
  if (q.kind === 'number') return Math.abs(Number(got) - Number(expected[q.id])) <= 0.05;
  return String(got) === String(expected[q.id]);
}
function run(file) {
  const cfg = readRules(file); const results = QUESTIONS.map(q => { const a = answer(db, q, cfg); return { id: q.id, question: q.text, kind: q.kind, unit: q.unit || '', expected: q.kind === 'refuse' ? 'Says the data can\'t answer it' : expected[q.id], got: a.value, sql: a.sql, pass: judge(q, a.value) }; });
  return { file: path.basename(file), cfg, passed: results.filter(r => r.pass).length, total: results.length, results };
}
module.exports = { run, expected, db };
if (require.main === module) {
  const files = process.argv.slice(2); for (const f of files) { const r = run(f); console.log(`${r.file}: ${r.passed}/${r.total}  ${JSON.stringify(r.cfg)}`); r.results.forEach(x => console.log(`  ${x.pass ? 'PASS' : 'FAIL'} ${x.id} expected=${x.expected} got=${String(x.got).slice(0, 40)}`)); }
}
