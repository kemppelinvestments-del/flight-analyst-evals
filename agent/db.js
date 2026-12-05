const { DatabaseSync } = require('node:sqlite');
const { rows, AIRLINES } = require('./gen-data');
function openDb() {
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE airlines(code TEXT PRIMARY KEY, name TEXT); CREATE TABLE flights(flight_id INTEGER PRIMARY KEY, day TEXT, airline TEXT REFERENCES airlines(code), origin TEXT, dest TEXT, sched_dep_hour INT, dep_delay INT, arr_delay INT, cancelled INT, diverted INT)');
  const a = db.prepare('INSERT INTO airlines VALUES (?,?)'); AIRLINES.forEach(x => a.run(x[0], x[1]));
  const f = db.prepare('INSERT INTO flights VALUES (?,?,?,?,?,?,?,?,?,?)');
  rows.forEach(r => f.run(r.flight_id, r.day, r.airline, r.origin, r.dest, r.sched_dep_hour, r.dep_delay, r.arr_delay, r.cancelled, r.diverted));
  return db;
}
module.exports = { openDb };
