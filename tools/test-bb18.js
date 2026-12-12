// Big Brother 18 regression tests: node tools/test-bb18.js [runs]
global.window = global;
global.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} } };
const fs = require('fs'), path = require('path');
const load = f => eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
load('js/app.js'); load('js/simulator-engine.js'); load('data/big-brother/defaults.js'); load('data/big-brother/bb18-config.js');
const RS = global.RealitySim;
const N = +process.argv[2] || 200;
const cfg = RS.seasonConfigs['big-brother/bb18'];
const fails = {}, counts = {};
const check = (c, m) => { if (!c) fails[m] = (fails[m] || 0) + 1; };
const inc = k => counts[k] = (counts[k] || 0) + 1;
const weekOf = (r, ev) => { const ix = r.events.indexOf(ev); let wk = null;
  for (const g of r.groups) { const m = g.label.match(/Week (\d+)/); if (m) wk = +m[1]; if (g.events.includes(ix)) return wk; } return null; };
const teamOfName = {};
cfg.special.teams.fixed.forEach(t => t.members.forEach(m => teamOfName[m] = t.name));

for (let i = 0; i < N; i++) for (const opts of [{ seed: 'e' + i }, { seed: 'r' + i, logic: false }]) {
  const r = RS.simulateBigBrother({ config: cfg, title: 'BB18' }, cfg.cast, opts);
  const ev = side => r.events.filter(e => e.sidebar === side);
  const txt = JSON.stringify(r.events);
  check(!/undefined|NaN|\[object Object\]/.test(txt), 'broken text');
  check(r.winner && r.runnerUp, 'no finale');
  const places = r.houseguests.map(h => h.placement).filter(p => p != null);
  check(new Set(places).size === places.length && places.length === 16, 'placements');

  // Night 1: Ride the Rocket, Hit The Road (2 team parts + an individual race), eviction before any HoH
  const rocket = ev('Ride the Rocket')[0], h1 = ev('Hit The Road 1')[0], h2 = ev('Hit The Road 2')[0], n1 = ev('Night 1 Eviction')[0];
  check(rocket && h1 && h2 && n1, 'premiere pages missing');
  const w1 = r.groups[0].events.map(x => r.events[x]);
  const firstHohIdx = w1.findIndex(e => e.type === 'hoh'), n1Idx = w1.indexOf(n1);
  check(n1Idx >= 0 && firstHohIdx > n1Idx, 'Night 1 eviction is not before the HoH');
  check(w1[firstHohIdx].sidebar === 'First HoH', 'first HoH should be chosen by the team, not a competition');
  const n1round = r.rounds.find(x => x.label === 'Night 1');
  check(n1round && (n1round.evicted.placement >= 15 || n1round.evicted.returned), 'Night 1 round / placement');
  const evictedTeam = teamOfName[n1round.evicted.name];
  const immuneTeam = rocket.groups[rocket.groups.length - 1].label.split(' — ')[0];
  check(evictedTeam !== immuneTeam, 'immune team member evicted on Night 1');
  const w1r = r.rounds.find(x => x.week === 1 && x.label !== 'Night 1');
  check(teamOfName[w1r.hoh.name] === evictedTeam, 'first HoH is not from the Night 1 losing team');
  check(!w1r.initialNoms.some(n => teamOfName[n.name] === immuneTeam), 'Safeville team nominated in Week 1');
  const hnW1 = r.events.find(e => e.sidebar === 'Have-Nots' && weekOf(r, e) === 1);
  const fallTeam = rocket.groups[0].label.split(' — ')[0];
  check(hnW1 && hnW1.groups[0].hgs.every(c => teamOfName[r.byId[c.id].name] === fallTeam), 'Week 1 Have-Nots are not the first team to fall');

  // Battle Back ladder: duels in Weeks 2-4 in that week's HoH format, final duel in Week 5
  const bb = ev('Battle Back');
  check(bb.length === 4, 'four Battle Back duels (got ' + bb.length + ')');
  bb.forEach(e => { const wk = weekOf(r, e); const hoh = cfg.weeks[String(wk)] && cfg.weeks[String(wk)].hoh;
    if (wk < 5) check(hoh && e.subtitle === hoh.name, 'duel in week ' + wk + ' is ' + e.subtitle);
    else check(e.subtitle === 'Electric BB Festival' && wk === 5, 'final duel'); });
  const first5 = r.rounds.filter(x => x.evicted).slice(0, 5).map(x => x.evicted);
  const winEv = ev('Battle Back Winner')[0];
  if (winEv) { const back = r.byId[winEv.groups[winEv.groups.length - 1].hgs[0].id]; check(first5.includes(back), 'Battle Back winner was not one of the first five evictees'); inc('battle back return'); }

  // Care Package: Eliminate Two Eviction Votes (Week 7)
  r.rounds.filter(x => x.blockedVoters).forEach(rd => { inc('votes eliminated'); check(rd.blockedVoters.length === 2 && rd.blockedVoters.every(v => !rd.votes[v.id]), 'blocked voters voted'); check(rd.week === 7, 'votes eliminated outside week 7'); });
  // Never Not Pass holder is never a Have-Not afterwards
  const nnp = r.events.find(e => /Never Not Pass/.test(JSON.stringify(e)) && e.sidebar === "America's Care Package");
  if (nnp) { const h = nnp.groups[0].hgs[0].id; r.events.filter(e => e.sidebar === 'Have-Nots' && weekOf(r, e) > 6).forEach(e => check(!e.groups[0].hgs.some(c => c.id === h), 'Never Not Pass holder became a Have-Not')); }
  // Six Veto players
  r.rounds.forEach(rd => { if (rd.povPlayers) check(rd.povPlayers.length <= 6, 'more than six Veto players'); });
}
console.log('runs=' + N * 2, 'counts', JSON.stringify(counts));
const fk = Object.keys(fails); fk.forEach(k => console.log('FAIL', k, fails[k]));
console.log(fk.length ? 'fails ' + fk.length : 'fails 0');
