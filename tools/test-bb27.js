// Big Brother 27 regression tests: node tools/test-bb27.js [runs]
global.window = global;
global.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} } };
const fs = require('fs'), path = require('path');
const load = f => eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
load('js/app.js'); load('js/simulator-engine.js'); load('data/big-brother/defaults.js'); load('data/big-brother/bb27-config.js');
const RS = global.RealitySim;
const N = +process.argv[2] || 200;
const cfg = RS.seasonConfigs['big-brother/bb27'];
const fails = {}, counts = {};
const check = (c, m) => { if (!c) fails[m] = (fails[m] || 0) + 1; };
const inc = k => counts[k] = (counts[k] || 0) + 1;
const root = path.join(__dirname, '..');

// season index, cast, photos, logo, news
const idx = fs.readFileSync(path.join(root, 'data/big-brother/index.js'), 'utf8');
check(/id: "bb27", number: 27, title: "Big Brother 27"/.test(idx), 'BB27 missing from the season selector');
const CAST = ['Adrian Rocha', 'Amy Bingham', 'Ashley Hollis', 'Ava Pearl', 'Jimmy Heagerty', 'Katherine Woodman', 'Keanu Soto', 'Kelley Jorgensen', 'Lauren Domingue',
  'Mickey Lee', 'Morgan Pope', 'Rylie Jeffries', 'Vince Panaro', 'Will Williams', 'Zach Cornell', 'Zae Frederich', 'Rachel Reilly'];
check(cfg.cast.length === 17 && CAST.every(n => cfg.cast.some(c => c.first + ' ' + c.last === n)), 'cast is not the 17 BB27 houseguests');
check(cfg.cast.every(c => fs.existsSync(path.join(root, c.photo))), 'a BB27 portrait is missing');
check(fs.existsSync(path.join(root, 'assets/big-brother/seasons/bb27.png')), 'BB27 logo missing');
check(cfg.cast[1].first === 'Amy' && cfg.cast[16].first === 'Rachel', 'Accomplice / Mystery Houseguest slots');
const site = fs.readFileSync(path.join(root, 'data/site.js'), 'utf8');
check((site.match(/date:/g) || []).length <= 6 && /Big Brother 27 Added/.test(site), 'news: BB27 story and at most 6 stories');

const BB = ['Ransom Note', 'Puzzling Prints', 'Study The Study', 'Safe Crackers', 'Jumbo Gemstones', 'Settle the Score', 'Hilltop Heist', 'Forensic Frenzy', 'Key to Safety',
  'Steal Power Orbs for the Mastermind So He Can Bring His Lair On-Line'];

function run(r, real) {
  const ev = side => r.events.filter(e => e.sidebar === side);
  const txt = JSON.stringify(r.events);
  check(!/undefined|NaN|\[object Object\]/.test(txt), 'broken text (undefined / NaN / [object Object])');
  check(!/expire: \./.test(txt), 'empty power list on the Powers Expire page');
  check(r.winner && r.runnerUp && r.winner !== r.runnerUp, 'no finale');
  check(r.jurySize === 7 && r.houseguests.filter(h => h.juror).length === 7, 'jury of 7');
  const places = r.houseguests.map(h => h.placement);
  check(new Set(places).size === 17 && places.every(p => p >= 1 && p <= 17), 'placements');
  const byName = n => r.houseguests.find(h => h.first === n);
  const amy = real ? byName('Amy') : r.houseguests.find(h => h.slot === 1), rachel = real ? byName('Rachel') : r.houseguests.find(h => h.slot === 16);

  // premiere: two groups (the Mystery Houseguest isn't in either), the Relic winner's four, the Accomplice vote
  const mm = ev('The Mastermind')[0];
  check(mm && mm.groups.length === 2 && mm.groups.every(g => g.hgs.length === 8) && !mm.groups.some(g => g.hgs.some(c => c.id === rachel.id)), 'premiere groups');
  check(ev('Reclaim the Relic').length === 1 && ev('BB Buy-Off').length === 1 && ev('Mystery Houseguest').length === 1, 'premiere pages');
  check(ev('Buy-Off Used').length === r.rounds.filter(x => x.buyOff).length, 'Buy-Off page');
  const four = ev('First HoH Players')[0];
  check(four, 'first HoH players page');
  const fourIds = four ? four.groups[1].hgs.map(c => c.id) : [];
  check(fourIds.length === 4 && !fourIds.includes(rachel.id), 'four first-HoH players (no Mystery Houseguest)');
  const caught = r.rounds.find(x => x.label === 'Accomplice');
  if (caught) {
    inc('Accomplice caught');
    check(caught.evicted === amy && amy.placement === 17 && !amy.juror, 'caught Accomplice evicted 17th');
  } else {
    inc('Accomplice safe');
    check(ev('Accomplice Safe').length === 1, 'Accomplice safe page');
  }
  const w1 = r.rounds.find(x => x.week === 1 && x.label === 'Wk 1');
  const w1hoh = w1.dethroned || w1.hoh;
  check(fourIds.includes(w1hoh.id) || fourIds.filter(id => r.byId[id].placement !== 17).length < 2, 'Week 1 HoH was not one of the four');

  // Week 2: three secret powers; their players didn't play for HoH; the outgoing HoH only played for a power
  const powers = ev('Secret Powers')[0];
  check(powers && powers.groups.length === 3, 'three secret powers awarded');
  const w2 = r.rounds.find(x => x.week === 2 && !x.de);
  if (powers && w2) {
    const seekers = powers.groups.flatMap(g => g.hgs.map(c => c.id));
    check(!seekers.includes((w2.dethroned || w2.hoh).id), 'a power player won the Week 2 HoH');
    check(w2.hoh !== w1hoh, 'the outgoing HoH won the Week 2 HoH');
  }
  // the powers: each used at most once, only before the jury (Week 8 at the latest)
  r.rounds.forEach(x => {
    if (x.interrogation) {
      inc('interrogation ' + (x.interrogation.caught ? 'caught' : 'took over'));
      check(x.week >= 3 && x.week <= 8, 'Interrogation outside Weeks 3-8');
      if (!x.interrogation.caught) {
        check(x.hoh === x.interrogation.by && x.dethroned === x.interrogation.hoh, 'Interrogation takeover bookkeeping');
        if (x.initialNoms.includes(x.dethroned)) inc('dethroned HoH nominated');
        const next = r.rounds.find(y => y.week === x.week + 1 && !y.de);
        if (next) check(next.hoh !== x.hoh || next.dethroned, 'the usurper won the next HoH as outgoing HoH');
      }
    }
    if (x.mysteryCompetitor) {
      inc('Mystery Competitor ' + (x.mysteryCompetitor.won ? 'won' : 'lost'));
      check(x.week <= 8 && x.initialNoms.includes(x.mysteryCompetitor.by), 'Mystery Competitor holder was not nominated');
      check(!x.povPlayers.includes(x.mysteryCompetitor.bumped), 'the bumped player still played');
      if (x.mysteryCompetitor.won) check(x.pov === x.mysteryCompetitor.by, 'Kaycee won but the holder didn\'t get the Veto');
    }
    if (x.mysteryVeto) {
      inc('Mystery Veto ' + (x.mysteryVeto.won ? 'won' : 'lost'));
      check(x.week <= 8, 'Mystery Veto after Week 8');
      // (the replacement may then win the Block Buster, so check the block the Block Buster was played from)
      // (or the replacement then buys their way off with the BB Buy-Off)
      const boughtOff = x.buyOff && x.buyOff.by === x.mysteryVeto.repl;
      if (boughtOff) inc('Mystery Veto replacement used the Buy-Off');
      if (x.mysteryVeto.repl) check(!(x.arenaNoms || x.finalNoms).includes(x.mysteryVeto.target) && (boughtOff || (x.arenaNoms || x.finalNoms).includes(x.mysteryVeto.repl)), 'Mystery Veto replacement');
    }
    if (x.buyOff) {
      inc('Buy-Off used');
      check(x.week <= 8 && !(x.arenaNoms || x.finalNoms).includes(x.buyOff.by) && (x.arenaNoms || x.finalNoms).includes(x.buyOff.repl), 'Buy-Off');
      check(x.evicted !== x.buyOff.by, 'Buy-Off holder evicted');
    }
  });
  ['interrogation', 'mysteryCompetitor', 'mysteryVeto', 'buyOff'].forEach(k => check(r.rounds.filter(x => x[k]).length <= 1, k + ' used twice'));

  // BB Block Buster: three nominees and a Block Buster in every regular eviction of Weeks 1-10, two nominees afterwards
  r.rounds.filter(x => /^Wk \d+$/.test(x.label)).forEach(x => {
    if (x.week <= 10) {
      check(x.initialNoms.length === 3 && x.arena && x.finalNoms.length === 2 && x.evicted !== x.arena, 'week ' + x.week + ' Block Buster');
    } else check(!x.arena && x.initialNoms.length === 2, 'week ' + x.week + ' should have two nominees');
  });
  r.rounds.filter(x => x.de).forEach(x => check(!x.arena, 'Block Buster in a Double Eviction'));
  check(r.events.filter(e => e.type === 'arena').map(e => e.subtitle).join('|') === BB.join('|'), 'Block Buster names');
  check(ev('BB Block Buster Ends').length === 1, 'Block Buster end notice');

  // Week 9 White Locust: one eviction to the jury, the fastest finisher is HoH
  const wl = r.rounds.find(x => x.label === 'White Locust');
  // (if the Accomplice was caught there are 16 houseguests, so the White Locust evictee places 8th)
  check(wl && wl.week === 9 && wl.evicted.juror && wl.evicted.placement === (caught ? 8 : 9), 'White Locust eviction (first juror)');
  const w9 = r.rounds.find(x => x.label === 'Wk 9');
  const chainPage = ev('Call-Out Chain')[0], nobody = chainPage && /Nobody finished/.test(chainPage.text.join(' '));
  if (nobody) inc('nobody finished the chain');
  if (wl && w9 && !nobody) { check(wl.initialNoms.includes(w9.hoh) && w9.hoh !== wl.evicted, 'Week 9 HoH was not a call-out chain finisher'); if (w9.hoh === r.rounds.find(x => x.label === 'Wk 8').hoh) inc('outgoing HoH won the chain'); }

  // structure: Double Evictions in Weeks 10 and 11, Final HoH in Week 12, 16 eliminations before the final 2
  // with the full 17 the real structure holds; a caught Accomplice leaves 16, so Week 11 becomes a single Final 4 eviction
  check(r.rounds.filter(x => x.de).map(x => x.week).join() === (caught ? '10' : '10,11'), 'Double Evictions in Weeks 10 and 11');
  check(r.events.filter(e => /^Part [123]$/.test(e.sidebar)).map(e => e.subtitle).join('|') === 'Locate the Lair|Unmask the Mastermind|Perjury Duty', 'Final HoH parts');
  const hohs = r.events.filter(e => e.sidebar === 'HoH Competition').map(e => e.subtitle);
  check(hohs[0] === 'Destroy the Lair' && hohs.includes('BB Break In') && hohs.includes('ForensiScope') && (caught || hohs.includes('Wretched Reactor')), 'HoH competition names');
  check(r.events.filter(e => e.type === 'hoh').length >= r.rounds.filter(x => x.hoh && !x.final3).length, 'missing HoH pages');
  check(r.events.filter(e => e.type === 'haveNots').length <= 5, 'Have-Nots outside Weeks 1, 2, 3, 7 and 8');
}

for (let i = 0; i < N; i++) for (const opts of [{ seed: 'a' + i }, { seed: 'n' + i, logic: false }]) {
  run(RS.simulateBigBrother({ config: cfg, title: 'BB27' }, cfg.cast, opts), true);
}
// a custom cast: the slots keep the twists
const custom = cfg.cast.map((c, i) => ({ first: 'Player', last: String(i + 1), gender: i % 3 ? 'm' : 'f', photo: '' }));
for (let i = 0; i < 40; i++) run(RS.simulateBigBrother({ config: cfg, title: 'BB27' }, custom, { seed: 'c' + i }), false);
console.log('runs=' + (N * 2 + 40), 'counts', JSON.stringify(counts));
const fk = Object.keys(fails);
fk.forEach(k => console.log('FAIL', k, fails[k]));
console.log('fails', fk.length);
process.exit(fk.length ? 1 : 0);
