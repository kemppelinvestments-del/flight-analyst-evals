// Scripted stand-in for a data analyst agent (no model, no API). It reads the "rules" block of a playbook file
// and writes SQL that follows those rules. Changing the playbook changes the answers, which is what the evals watch.
const fs = require('fs');
function readRules(file) {
  const t = fs.readFileSync(file, 'utf8'); const m = t.match(/```rules\n([\s\S]*?)```/); const cfg = { denominator: 'all', blanks: 'skip', delayed: 'arrival15' };
  if (m) m[1].split('\n').forEach(l => { const k = l.match(/^\s*(\w+)\s*:\s*(\S+)/); if (k) cfg[k[1]] = k[2]; });
  return cfg;
}
function sqlFor(id, cfg) {
  const ontimeNum = cfg.blanks === 'zero' ? 'COALESCE(arr_delay,0)<15' : '(arr_delay IS NOT NULL AND arr_delay<15)';
  const den = cfg.denominator === 'completed' ? 'SUM(CASE WHEN cancelled=0 AND diverted=0 THEN 1 ELSE 0 END)' : 'COUNT(*)';
  const rate = `1.0*SUM(CASE WHEN ${ontimeNum} THEN 1 ELSE 0 END)/${den}`;
  const delayed = cfg.delayed === 'departure>0' ? 'dep_delay>0' : 'arr_delay>=15';
  const avgArr = cfg.blanks === 'zero' ? 'AVG(COALESCE(arr_delay,0))' : 'AVG(arr_delay)';
  switch (id) {
    case 'Q1': return `SELECT ROUND(100*${rate},1) FROM flights`;
    case 'Q2': return `SELECT a.name FROM flights f JOIN airlines a ON a.code=f.airline GROUP BY f.airline ORDER BY ${rate} DESC LIMIT 1`;
    case 'Q3': return cfg.denominator === 'completed' ? `SELECT ROUND(100.0*SUM(cancelled)/${den},1) FROM flights WHERE day='Sat' AND origin='ORD'` : `SELECT ROUND(100.0*SUM(cancelled)/COUNT(*),1) FROM flights WHERE day='Sat' AND origin='ORD'`;
    case 'Q4': return `SELECT ROUND(${avgArr},1) FROM flights WHERE day='Sun'`;
    case 'Q5': return `SELECT COUNT(*) FROM flights WHERE origin='ATL' AND ${delayed}`;
    case 'Q6': return `SELECT origin FROM flights GROUP BY origin ORDER BY ${rate} ASC LIMIT 1`;
  }
}
function answer(db, q, cfg) {
  if (q.kind === 'refuse') return { sql: null, value: "The data has no baggage-handling column, so I can't answer that. The flights table only has day, airline, airports, scheduled hour, departure and arrival delay, cancelled and diverted." };
  const sql = sqlFor(q.id, cfg); const row = db.prepare(sql).get(); return { sql, value: Object.values(row)[0] };
}
module.exports = { readRules, answer, sqlFor };
