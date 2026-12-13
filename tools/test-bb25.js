// Big Brother 25 regression tests: node tools/test-bb25.js [runs]
global.window = global;
global.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} } };
const fs = require('fs'), path = require('path');
const load = f => eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
load('js/app.js'); load('js/simulator-engine.js'); load('data/big-brother/defaults.js'); load('data/big-brother/bb25-config.js');
const RS = global.RealitySim;
const N = +process.argv[2] || 200;
const cfg = RS.seasonConfigs['big-brother/bb25'];
const fails = {}, counts = {};
const check = (c, m) => { if (!c) fails[m] = (fails[m] || 0) + 1; };
const inc = k => counts[k] = (counts[k] || 0) + 1;

// season index + cast
const idx = fs.readFileSync(path.join(__dirname, '..', 'data/big-brother/index.js'), 'utf8');
check(/id: "bb25", number: 25, title: "Big Brother 25"/.test(idx), 'BB25 missing from the season selector');
const CAST = ['Jag Bains', 'Matt Klotz', 'Bowie Jane Ball', 'Felicia Cannon', 'Cirie Fields', 'America Lopez', 'Blue Kim', 'Cory Wurtenberger', 'Cameron Hardin',
  'Mecole Hayes', 'Jared Fields', 'Izzy Gleicher', 'Red Utley', 'Hisam Goueli', 'Reilly Smedley', 'Kirsten Elwin', 'Luke Valentine'];
check(cfg.cast.length === 17 && CAST.every(n => cfg.cast.some(c => c.first + ' ' + c.last === n)), 'cast is not the 17 BB25 houseguests');

const weekOf = (r, ev) => { const ix = r.events.indexOf(ev); let wk = null;
  for (const g of r.groups) { const m = g.label.match(/Week (\d+)/); if (m) wk = +m[1]; if (g.events.includes(ix)) return wk; } return null; };
const groupOf = (r, ev) => r.groups.find(g => g.events.includes(r.events.indexOf(ev)));
const nm = h => h.first + ' ' + h.last;

for (let i = 0; i < N; i++) for (const opts of [{ seed: 'b' + i }, { seed: 'n' + i, logic: false }]) {
  const r = RS.simulateBigBrother({ config: cfg, title: 'BB25' }, cfg.cast, opts);
  const ev = side => r.events.filter(e => e.sidebar === side);
  const txt = JSON.stringify(r.events);
  check(!/undefined|NaN|\[object Object\]/.test(txt), 'broken text (undefined / NaN / [object Object])');
  check(r.winner && r.runnerUp && r.winner !== r.runnerUp, 'no finale');
  const jv = r.events.find(e => e.sidebar === 'Jury Votes');
  check(jv && r.jurySize === 7, 'jury of 7');
  const places = r.houseguests.map(h => h.placement).filter(p => p != null);
  check(new Set(places).size === places.length, 'duplicate placements');

  // Week 1: four Nomination Competitions, Cirie sits them out, the HoH saves until two are left
  const nc = r.events.filter(e => e.type === 'nomComp');
  check(nc.length === 4, 'four nomination competitions');
  const ncPlayers = nc.flatMap(e => e.groups[0].hgs.map(c => nm(r.byId[c.id])));
  check(!ncPlayers.includes('Cirie Fields') && ncPlayers.length === 16, 'Cirie played a nomination competition / not 16 players');
  const losers = nc.map(e => r.byId[e.groups[0].hgs[e.groups[0].hgs.length - 1].id]);
  const w1 = r.rounds.find(x => x.week === 1 && !x.de);
  check(w1.initialNoms.length === 2 && w1.initialNoms.every(n => losers.includes(n)) && !w1.initialNoms.includes(w1.hoh), 'week 1 nominees are not two of the losers');
  check(!losers.includes(w1.hoh), 'a Nomination Competition loser won HoH');
  const hohEv1 = r.events.find(e => e.type === 'hoh');
  check(hohEv1 && JSON.stringify(hohEv1).indexOf('"saves') < 0, 'first HoH page');
  const nc1 = r.events.find(e => e.type === 'noms'); check(nc1 && /saves .* and /.test(JSON.stringify(nc1)), 'HoH did not save two nominees');
  check(nc.map(e => e.subtitle).join('|') === 'Kicking Butt|Puzzling Headlines|Goo-Pocalypse|Hold On Fright', 'nomination competition names');
  // comps 1 & 3 all women, comps 2 & 4 all men
  nc.forEach((e, gi) => { const g = gi % 2 === 0 ? 'f' : 'm'; check(e.groups[0].hgs.every(c => r.byId[c.id].gender === g) && e.groups[0].hgs.length === 4, 'nomination comp ' + (gi + 1) + ' is not 4 ' + (g === 'f' ? 'women' : 'men')); });
  check(r.byId[r.houseguests.find(h => h.name === 'Cirie Fields').id].special, 'Cirie is not marked as the 17th houseguest');

  // Week 2: Nether Region
  const n1 = ev('Nether Region')[0], n2 = ev('Nether Region 2')[0], w2 = r.rounds.find(x => x.week === 2 && !x.de);
  if (n1) {
    inc('nether');
    const safeH = r.byId[n1.groups[0].hgs[1].id];
    check(!w2.initialNoms.includes(safeH) && safeH !== w2.hoh, 'Nether Region safety ignored');
    if (n2) { const out = r.byId[n2.groups[0].hgs[1].id]; check(!w2.povPlayers.includes(out) && out !== w2.hoh && !w2.initialNoms.includes(out), 'Nether Region houseguest played the Veto'); }
  }

  // Week 4: Power of Invincibility
  const inv = r.events.filter(e => /^Power of Invincibility/.test(e.sidebar));
  check(inv.length >= 1 && weekOf(r, inv[0]) === 4, 'Power of Invincibility not awarded in week 4');
  check(inv[0].groups[0].label === 'Players' && inv[0].groups[0].hgs.length === 4, 'four players for the Power of Invincibility');
  const usedEv = inv.find(e => /secretly uses/.test(JSON.stringify(e)));
  if (usedEv) {
    inc('invincibility used');
    const wk = weekOf(r, usedEv); check(wk === 4 || wk === 5, 'Invincibility used outside its window: week ' + wk);
    const saved = r.byId[usedEv.groups[1].hgs[0].id];
    const hs = r.events.find(e => e.sidebar === 'House Status' && weekOf(r, e) === wk + 1);
    check(hs && JSON.stringify(hs).includes('"' + saved.id + '"'), 'saved houseguest not back in the house next week');
    check(r.rounds.filter(x => x.invincible).length === 1, 'invincibility round flag');
  } else inc('invincibility expired');

  // Have-Nots: weeks 1, 3, 4 (4/3/3) and Humili-week (everyone but the HoH)
  const hn = ev('Have-Nots');
  hn.forEach(e => { const wk = weekOf(r, e), n = e.groups[0].hgs.length, rd = r.rounds.find(x => x.week === wk && !x.de);
    check([1, 3, 4, 6].includes(wk), 'Have-Nots in week ' + wk);
    if (wk === 1) check(n === 4, 'week 1 Have-Nots ' + n);
    if (wk === 3 || wk === 4) check(n === 3, 'week ' + wk + ' Have-Nots ' + n);
    if (wk === 6) check(!e.groups[0].hgs.some(c => c.id === rd.hoh.id) && n >= 5, 'Humili-week Have-Nots'); });
  check(hn.length === 4, 'four Have-Not weeks');

  // Zombies: week 7 double eviction, week 8 paused, one comes back
  const z = ev('BB Zombies')[0];
  if (z) {
    inc('zombies');
    check(weekOf(r, z) === 8, 'zombie week is not week 8');
    const zs = z.groups[0].hgs.map(c => r.byId[c.id]);
    const w7 = r.rounds.filter(x => x.week === 7).map(x => x.evicted);
    check(zs.length === 2 && zs.every(h => w7.includes(h)), 'zombies are not the two week 7 evictees');
    check(!r.rounds.some(x => x.week === 8), 'week 8 had a HoH/eviction');
    const dd = ev('Do or Die')[0]; check(dd, 'no Do or Die');
    const w9 = r.rounds.find(x => x.week === 9 && !x.de);
    const backH = r.byId[dd.groups[1].hgs[0].id], goneH = r.byId[dd.groups[1].hgs[1].id];
    check(zs.includes(backH) && zs.includes(goneH) && backH !== goneH, 'Do or Die result');
    if (w9) {
      const inWeek9 = [w9.hoh].concat(w9.povPlayers || [], w9.finalNoms || []);
      check(!inWeek9.includes(goneH), 'eliminated zombie still playing');
    }
    const rr = ev('Resurrection Rumble')[0];
    check(rr && /decides who plays the Do or Die/.test(JSON.stringify(rr)), 'Resurrection Rumble');
    if (/makes .* play it/.test(JSON.stringify(rr))) inc('rumble winner made the other zombie play');
  } else check(r.rounds.filter(x => x.week === 7).length < 2, 'double eviction in week 7 but no zombies');

  // Comic-Week: Invisible HoH and two Vetoes
  const w11 = r.rounds.find(x => x.week === 11 && !x.de);
  if (w11 && w11.pov2) {
    inc('comic week');
    check(w11.invisibleHoh, 'Invisible HoH missing');
    check(w11.vetoHolders.length === 2 && w11.vetoHolders[0] === w11.pov2 && w11.vetoHolders[1] === w11.pov && w11.pov !== w11.pov2, 'two Vetoes / order at the meeting');
    const p2 = ev('PoV Competition 2')[0]; check(p2 && p2.subtitle === 'Time to Take Flight', 'second Veto competition');
    if (w11.savedList.length === 2) inc('both Vetoes used');
    check(!w11.finalNoms.some(n => w11.savedList.includes(n)), 'saved houseguest back on the block (week 11)');
    const w12 = r.rounds.find(x => x.week === 12 && !x.de);
    if (w12 && w12.hoh === w11.hoh) inc('Invisible HoH won the next HoH');
  }

  // Competition names by week (when the week is not overridden by a Final 5 / Final 4 stage)
  r.rounds.forEach(rd => {
    const key = rd.de ? rd.week + 'de' : String(rd.week);
    const hohEv = r.events.find(e => e.type === 'hoh' && (rd.de ? groupOf(r, e).label === 'Double Eviction' : groupOf(r, e).label === 'Week ' + rd.week) && weekOf(r, e) === rd.week);
    if (!hohEv || !cfg.weeks[key]) return;
    const stageName = Object.keys(cfg.weeks).filter(k => /^F\d$/.test(k)).map(k => cfg.weeks[k].hoh.name);
    if (stageName.includes(hohEv.subtitle)) return;
    check(hohEv.subtitle === cfg.weeks[key].hoh.name, 'week ' + key + ' HoH competition is ' + hohEv.subtitle);
  });
  ['F5', 'F4'].forEach(k => { const e = r.events.find(x => x.type === 'hoh' && x.subtitle === cfg.weeks[k].hoh.name); check(e, k + ' HoH competition missing'); });
  ['When Universes Collide', 'Multiverse Mix-Up', 'Jury Verse'].forEach(n => check(txt.includes(n), 'final HoH part ' + n));
}
console.log('runs=' + N * 2, 'counts', JSON.stringify(counts));
const fk = Object.keys(fails);
fk.forEach(k => console.log('FAIL', k, fails[k]));
console.log(fk.length ? 'fails ' + fk.length : 'fails 0');
