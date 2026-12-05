const fs = require('fs'); const path = require('path'); const { run, expected, db } = require('./run-evals'); const { QUESTIONS } = require('./questions'); const { sqlFor } = require('./analyst');
const root = path.join(__dirname, '..'); const pb = f => path.join(root, 'skills/flight-analysis', f);
const runs = [['v1', 'Playbook v1 (baseline)', 'playbook-v1.md'], ['v2', 'v2: a colleague\'s "cleanup"', 'playbook-v2-colleague-update.md'], ['v3', 'v3: fixed', 'playbook-v3-fixed.md']].map(([k, label, f]) => ({ key: k, label, text: fs.readFileSync(pb(f), 'utf8'), ...run(pb(f)) }));
const grid = {};
for (const den of ['all', 'completed']) for (const bl of ['skip', 'zero']) for (const dl of ['arrival15', 'departure>0']) {
  const cfg = { denominator: den, blanks: bl, delayed: dl }; const o = {};
  QUESTIONS.filter(q => q.key).forEach(q => { o[q.id] = Object.values(db.prepare(sqlFor(q.id, cfg)).get())[0]; }); grid[`${den}|${bl}|${dl}`] = o;
}
const q = s => db.prepare(s).all();
const tour = {
  total: q('SELECT COUNT(*) n FROM flights')[0].n,
  cancelled: q('SELECT SUM(cancelled) n FROM flights')[0].n, diverted: q('SELECT SUM(diverted) n FROM flights')[0].n,
  byDay: q("SELECT day, COUNT(*) flights, SUM(cancelled) cancelled, SUM(diverted) diverted, ROUND(100.0*SUM(CASE WHEN arr_delay IS NOT NULL AND arr_delay<15 THEN 1 ELSE 0 END)/COUNT(*),1) ontime FROM flights GROUP BY day ORDER BY CASE day WHEN 'Wed' THEN 1 WHEN 'Thu' THEN 2 WHEN 'Fri' THEN 3 WHEN 'Sat' THEN 4 ELSE 5 END"),
  byAirline: q("SELECT a.name, COUNT(*) flights, ROUND(100.0*SUM(CASE WHEN arr_delay IS NOT NULL AND arr_delay<15 THEN 1 ELSE 0 END)/COUNT(*),1) ontime FROM flights f JOIN airlines a ON a.code=f.airline GROUP BY f.airline ORDER BY ontime DESC"),
  byAirport: q("SELECT origin, COUNT(*) flights, ROUND(100.0*SUM(CASE WHEN arr_delay IS NOT NULL AND arr_delay<15 THEN 1 ELSE 0 END)/COUNT(*),1) ontime FROM flights GROUP BY origin ORDER BY ontime"),
  ordSat: q("SELECT COUNT(*) flights, SUM(cancelled) cancelled FROM flights WHERE day='Sat' AND origin='ORD'")[0],
  sample: [...q('SELECT * FROM flights WHERE cancelled=1 LIMIT 2'), ...q('SELECT * FROM flights WHERE diverted=1 LIMIT 1'), ...q('SELECT * FROM flights WHERE cancelled=0 AND diverted=0 LIMIT 3')],
};
fs.writeFileSync(path.join(root, 'console/data.js'), 'window.EVAL_DATA=' + JSON.stringify({ runs, grid, tour, questions: QUESTIONS.map(({ key, ...r }) => r), expected }) + ';');
console.log('ok', Object.keys(grid).length, tour.total);
