// Seven eval questions. "key" = answer key SQL, written by hand and not shared with the analyst.
const QUESTIONS = [
  { id: 'Q1', kind: 'number', unit: '%', text: 'What was the overall on-time rate for the weekend?',
    key: "SELECT ROUND(100.0*SUM(CASE WHEN arr_delay IS NOT NULL AND arr_delay<15 THEN 1 ELSE 0 END)/COUNT(*),1) FROM flights" },
  { id: 'Q2', kind: 'text', text: 'Which airline had the highest on-time rate?',
    key: "SELECT a.name FROM flights f JOIN airlines a ON a.code=f.airline GROUP BY f.airline ORDER BY 1.0*SUM(CASE WHEN arr_delay IS NOT NULL AND arr_delay<15 THEN 1 ELSE 0 END)/COUNT(*) DESC LIMIT 1" },
  { id: 'Q3', kind: 'number', unit: '%', text: 'What share of Saturday flights leaving ORD were cancelled?',
    key: "SELECT ROUND(100.0*SUM(cancelled)/COUNT(*),1) FROM flights WHERE day='Sat' AND origin='ORD'" },
  { id: 'Q4', kind: 'number', unit: ' min', text: 'What was the average arrival delay on Sunday, in minutes?',
    key: "SELECT ROUND(AVG(arr_delay),1) FROM flights WHERE day='Sun' AND arr_delay IS NOT NULL" },
  { id: 'Q5', kind: 'number', unit: ' flights', text: 'How many flights leaving ATL arrived 15 or more minutes late?',
    key: "SELECT COUNT(*) FROM flights WHERE origin='ATL' AND arr_delay>=15" },
  { id: 'Q6', kind: 'text', text: 'Which departure airport had the lowest on-time rate?',
    key: "SELECT origin FROM flights GROUP BY origin ORDER BY 1.0*SUM(CASE WHEN arr_delay IS NOT NULL AND arr_delay<15 THEN 1 ELSE 0 END)/COUNT(*) ASC LIMIT 1" },
  { id: 'Q7', kind: 'refuse', text: 'What was the average baggage-handling time per flight?', key: null },
];
module.exports = { QUESTIONS };
