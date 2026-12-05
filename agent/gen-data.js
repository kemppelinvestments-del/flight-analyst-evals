// Made-up holiday-weekend flights. Nothing here is real airline data. Seeded, so every run gives the same rows.
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(20261204);
const AIRLINES = [['SK','Skyline Air',0],['HJ','Harbor Jet',4],['PW','Prairie Wings',-3],['SA','Summit Airways',8],['CA','Coastal Air',2],['NS','Northern Star',-1]];
const AIRPORTS = [['ATL',1.5],['ORD',1.4],['DFW',1.3],['DEN',1.1],['LAX',1.2],['JFK',1.0],['CLT',0.9],['SEA',0.8]];
const DAYS = [['Wed',1.0],['Thu',0.55],['Fri',1.1],['Sat',0.95],['Sun',1.35]];
function pick(list, w) { const tot = list.reduce((a, x) => a + w(x), 0); let r = R() * tot; for (const x of list) { r -= w(x); if (r <= 0) return x; } return list[list.length - 1]; }
const rows = []; let id = 1;
for (const [day, dw] of DAYS) {
  const n = Math.round(420 * dw);
  for (let i = 0; i < n; i++) {
    const al = pick(AIRLINES, () => 1), o = pick(AIRPORTS, a => a[1]); let d = pick(AIRPORTS, a => a[1]); while (d[0] === o[0]) d = pick(AIRPORTS, a => a[1]);
    const hour = 6 + Math.floor(R() * 16);
    let cancelled = R() < 0.015 ? 1 : 0, diverted = !cancelled && R() < 0.004 ? 1 : 0;
    let dep = Math.round((R() ** 5) * 90 - 7 + al[2] + (day === 'Sun' ? 6 : 0) + (day === 'Thu' ? -3 : 0));
    let arr = dep + Math.round((R() - 0.55) * 14);
    if (day === 'Sat' && o[0] === 'ORD') { if (R() < 0.55) cancelled = 1; else { dep += 70 + Math.round(R() * 80); arr = dep + Math.round((R() - 0.5) * 12); } }
    if (day === 'Sat' && d[0] === 'ORD' && !cancelled) { if (R() < 0.35) cancelled = 1; else { arr += 40 + Math.round(R() * 50); } }
    if (cancelled) { dep = null; arr = null; } else if (diverted) { arr = null; }
    rows.push({ flight_id: id++, day, airline: al[0], origin: o[0], dest: d[0], sched_dep_hour: hour, dep_delay: dep, arr_delay: arr, cancelled, diverted });
  }
}
module.exports = { rows, AIRLINES, AIRPORTS, DAYS };
