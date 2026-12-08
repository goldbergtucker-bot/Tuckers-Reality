// Headless engine test: node tools/test-engine.js
// Runs many seasons across cast sizes and formats and checks invariants.
global.window = global;
global.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} } };
global.localStorage = undefined;
const fs = require('fs'), path = require('path');
const load = f => eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
load('js/app.js'); load('js/simulator-engine.js'); load('data/big-brother/defaults.js');
for (let n = 1; n <= 23; n++) load(`data/big-brother/bb${n}-config.js`);
const RS = global.RealitySim;
let fails = 0, runs = 0;
function check(cond, msg) { if (!cond) { fails++; if (fails < 20) console.log('FAIL:', msg); } }
const formats = [{}, { doubleEvictions: [3] }, { doubleEvictions: [2, 5], luxuryCompWeeks: [1, 4] }, { finalHohParts: 1, jurySize: 5 }, { jurySize: 0 }, { vetoPlayers: 4, outgoingHohCanPlay: true }];
for (let N = 4; N <= 24; N++) {
  for (const fmt of formats) {
    for (let s = 0; s < 25; s++) {
      runs++;
      const cast = Array.from({ length: N }, (_, i) => ({ first: 'HG', last: String(i + 1) }));
      const cfg = { castSize: N, cast: [], format: fmt, twists: [{ week: 1, after: 'hoh', title: 'The Twist', text: 'x' }] };
      let r;
      try { r = RS.simulateBigBrother({ config: cfg, title: 'T' }, cast, { seed: 'seed' + s }); }
      catch (e) { check(false, `N=${N} fmt=${JSON.stringify(fmt)} threw ${e.stack}`); continue; }
      const pl = r.houseguests.map(h => h.placement).sort((a, b) => a - b);
      check(pl.join() === Array.from({ length: N }, (_, i) => i + 1).join(), `placements N=${N} ${pl}`);
      check(r.winner.placement === 1, 'winner');
      const totalHoh = r.houseguests.reduce((a, h) => a + h.stats.hoh, 0);
      const hohEvents = r.events.filter(e => e.type === 'hoh' || e.type === 'fhoh3' || e.type === 'fhoh').length;
      check(totalHoh === hohEvents, `hoh count ${totalHoh} vs ${hohEvents}`);
      const totalPov = r.houseguests.reduce((a, h) => a + h.stats.pov, 0);
      check(totalPov === r.events.filter(e => e.type === 'pov').length, 'pov count');
      const evictions = r.events.filter(e => e.type === 'eviction').length;
      check(evictions === N - 3, `evictions ${evictions} N=${N}`);
      const jurors = r.houseguests.filter(h => h.juror).length;
      check(jurors === r.jurySize, `jurors ${jurors} vs ${r.jurySize} N=${N} ${JSON.stringify(fmt)}`);
      if (r.jurySize) check(r.winner.stats.juryVotes + r.runnerUp.stats.juryVotes === r.jurySize, 'jury votes sum');
      // every event belongs to a group; groups in order
      r.groups.forEach((g, gi) => g.events.forEach(ei => check(r.events[ei].group === gi, 'group idx')));
      // deterministic
      const r2 = RS.simulateBigBrother({ config: cfg, title: 'T' }, cast, { seed: 'seed' + s });
      check(r2.winner.name === r.winner.name && r2.events.length === r.events.length, 'determinism');
      // rounds: nominees never include HoH; voters never HoH or nominee
      r.rounds.forEach(rd => {
        if (rd.final3) return;
        check(rd.finalNoms.indexOf(rd.hoh) < 0, 'hoh nominated');
        Object.keys(rd.votes).forEach(v => check(v !== rd.hoh.id && !rd.finalNoms.some(n => n.id === v), 'bad voter'));
      });
      if (fmt.doubleEvictions && N >= 9) check(r.groups.some(g => g.kind === 'de'), `DE missing N=${N}`);
    }
  }
}
console.log(`runs=${runs} fails=${fails}`);
console.log('rowSizes', [10, 12, 13, 14, 16, 17, 20].map(n => n + ':' + RS.rowSizes(n).join('/')).join('  '));
const demo = RS.simulateBigBrother({ config: RS.seasonConfigs['big-brother/bb21'], title: 'Big Brother 21' }, Array.from({ length: 16 }, (_, i) => ({ first: 'Houseguest', last: String(i + 1) })), { seed: 'abc' });
console.log(demo.groups.map(g => g.label + '(' + g.events.length + ')').join(', '));
process.exit(fails ? 1 : 0);
