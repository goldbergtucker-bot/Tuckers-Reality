// Big Brother 26 regression tests: node tools/test-bb26.js [runs]
global.window = global;
global.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} } };
const fs = require('fs'), path = require('path');
const load = f => eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
load('js/app.js'); load('js/simulator-engine.js'); load('data/big-brother/defaults.js'); load('data/big-brother/bb26-config.js');
const RS = global.RealitySim;
const N = +process.argv[2] || 200;
const cfg = RS.seasonConfigs['big-brother/bb26'];
const fails = {}, counts = {};
const check = (c, m) => { if (!c) fails[m] = (fails[m] || 0) + 1; };
const inc = k => counts[k] = (counts[k] || 0) + 1;

// season index + cast + photos
const root = path.join(__dirname, '..');
const idx = fs.readFileSync(path.join(root, 'data/big-brother/index.js'), 'utf8');
check(/id: "bb26", number: 26, title: "Big Brother 26"/.test(idx), 'BB26 missing from the season selector');
const CAST = ['Angela Murray', 'Brooklyn Rivera', 'Cam Sullivan-Brown', 'Cedric Hodges', 'Chelsie Baham', 'Joseph Rodriguez', 'Kenney Kelley', 'Kimo Apaka',
  'Leah Peters', 'Lisa Weintraub', 'Makensy Manbeck', 'Matt Hardeman', 'Quinn Martin', 'Rubina Bernabe', "T'kor Clottey", 'Tucker Des Lauriers'];
check(cfg.cast.length === 16 && CAST.every(n => cfg.cast.some(c => c.first + ' ' + c.last === n)), 'cast is not the 16 BB26 houseguests');
check(cfg.cast.every(c => fs.existsSync(path.join(root, c.photo))), 'a BB26 portrait is missing');
check(fs.existsSync(path.join(root, 'assets/big-brother/seasons/bb26.png')), 'BB26 logo missing');
// move-in groups: the first eight in the cast list moved in on night one
const G1 = ['Angela Murray', 'Cam Sullivan-Brown', 'Chelsie Baham', 'Joseph Rodriguez', 'Kimo Apaka', 'Makensy Manbeck', 'Rubina Bernabe', 'Tucker Des Lauriers'];
check(cfg.cast.slice(0, 8).every(c => G1.includes(c.first + ' ' + c.last)), 'move-in group 1 is wrong');

const nm = h => h.first + ' ' + h.last;
const ARENA = ['Glitch in the System', 'Security Race', 'Data Dump', 'Upload, Download', 'Digital Decryption', 'Puzzling Password', 'Bandwidth Boosters'];

function run(r) {
  const ev = side => r.events.filter(e => e.sidebar === side);
  const txt = JSON.stringify(r.events);
  check(!/undefined|NaN|\[object Object\]/.test(txt), 'broken text (undefined / NaN / [object Object])');
  check(r.winner && r.runnerUp && r.winner !== r.runnerUp, 'no finale');
  check(r.jurySize === 7, 'jury of 7');
  const places = r.houseguests.map(h => h.placement).filter(p => p != null);
  check(new Set(places).size === places.length && places.length === 16, 'placements');
  const reg = r.rounds.filter(x => !x.cancelled);
  check(reg.length === 14, 'expected 14 evictions (12 weeks + the Week 10 Double Eviction + the final eviction)');

  // Week 1: the AINSLEY vote, two Upgrades and two Downgrades
  const vote = ev('The 17th Houseguest?')[0];
  check(vote && vote.groups.length === 2 && vote.groups.every(g => g.hgs.length === 8), 'AINSLEY vote / move-in groups');
  const ups = r.events.filter(e => /^Upgrade \d/.test(e.sidebar)), downs = r.events.filter(e => /^Downgrade \d/.test(e.sidebar));
  check(ups.length === 2 && downs.length === 2, 'two Upgrade and two Downgrade pages');
  const voted = {}; vote.groups.forEach(g => g.hgs.forEach(c => voted[c.id] = c.lines[0].t));
  ups.filter(e => e.type === 'upgrade').forEach(e => { inc('upgrade won'); check(e.groups[0].hgs.every(c => voted[c.id] === 'Voted Yes'), 'a no-voter played for an Upgrade'); });
  ups.filter(e => e.type !== 'upgrade').forEach(() => inc('upgrade unclaimed'));
  const mascots = [];
  downs.filter(e => e.type === 'upgrade').forEach(e => { check(e.groups[0].hgs.every(c => voted[c.id] === 'Voted No'), 'a yes-voter played a Downgrade');
    mascots.push(r.byId[e.groups[0].hgs[e.groups[0].hgs.length - 1].id]); });
  const w1 = r.rounds.find(x => x.week === 1 && !x.de);
  mascots.forEach(m => {
    inc('mascot');
    check(w1.hoh !== m && w1.dethroned !== m, 'a mascot won the first HoH');
    check(!w1.povPlayers.includes(m), 'a mascot played in the Week 1 Veto');
    check(!(m.id in w1.votes), 'a mascot voted in Week 1');
    if (w1.initialNoms.includes(m)) inc('mascot nominated');
  });

  // AI Arena: Weeks 1-7 have three nominees and an arena; from Week 8 on, two nominees and no arena
  r.rounds.filter(x => !x.de && x.week).forEach(x => {
    if (x.week <= 7) {
      check(x.initialNoms.length === 3, 'week ' + x.week + ' does not have three nominees');
      check(x.arena && x.arenaNoms.length === 3 && !x.finalNoms.includes(x.arena) && x.finalNoms.length === 2, 'week ' + x.week + ' AI Arena');
      check(x.evicted !== x.arena, 'the AI Arena winner was evicted');
      if (x.arena && (x.savedList || []).length) {
        check(!x.savedList.some(s => x.arenaNoms.includes(s) && s !== x.arena), 'a vetoed nominee played the AI Arena');
      }
    } else if (x.initialNoms && x.week <= 12) {
      check(!x.arena && x.initialNoms.length === 2, 'week ' + x.week + ' should have two nominees and no AI Arena');
    }
  });
  const arenas = r.events.filter(e => e.type === 'arena');
  check(arenas.map(e => e.subtitle).join('|') === ARENA.join('|'), 'AI Arena competition names');
  const end = ev('AI Arena Ends'); check(end.length === 1, 'AI Arena end notice');

  // Deepfake HOH: used at most once, in Weeks 1-4; the dethroned HoH is safe, plays the Veto and doesn't vote
  const df = r.rounds.filter(x => x.deepfake);
  check(df.length <= 1, 'Deepfake HOH used more than once');
  df.forEach(x => {
    inc('deepfake used');
    check(x.week <= 4, 'Deepfake HOH used after Week 4');
    check(x.hoh === x.deepfake && x.dethroned !== x.deepfake, 'deepfake HoH bookkeeping');
    check(!x.initialNoms.includes(x.dethroned) && !(x.finalNoms || []).includes(x.dethroned), 'the dethroned HoH was nominated');
    check(x.povPlayers.includes(x.dethroned), 'the dethroned HoH did not play the Veto');
    if (x.povPlayers.includes(x.deepfake)) inc('Deepfake HOH drawn for the Veto');
    check(!(x.dethroned.id in x.votes) && !(x.deepfake.id in x.votes), 'the dethroned HoH or the Deepfake HOH voted');
    const next = r.rounds.find(y => y.week === x.week + 1 && !y.de);
    if (next && next.hoh === x.dethroned) inc('dethroned HoH won the next HoH');
  });
  // America's Power of Veto: at most once, Weeks 1-4, America's replacement isn't the HoH or the Veto holder
  const av = r.rounds.filter(x => x.americasVeto);
  check(av.length <= 1, "America's Veto used more than once");
  av.forEach(x => {
    inc("America's Veto used");
    check(x.week <= 4, "America's Veto used after Week 4");
    const a = x.americasVeto;
    check(a.repl !== x.hoh && a.repl !== x.pov && !x.vetoNoms.includes(a.repl) || (x.replList || []).includes(a.repl), "America's replacement");
    check(!(x.finalNoms || []).includes(a.target), "America's Veto target still on the block");
  });

  // AI Instigator: Week 6, paid $0-$20,000
  const ins = ev('AI Instigator'), pay = ev('Instigator Payday');
  check(ins.length === 1 && pay.length === 1, 'AI Instigator pages');
  if (pay[0]) { const m = JSON.stringify(pay[0]).match(/earns (\$[\d,]+)|earns nothing/); check(m, 'Instigator payday'); inc('instigator ' + (m && m[1] ? m[1] : '$0')); }

  // JANKIE Veto: Week 9, the Veto runner-up; usable only after the carnival game
  const w9 = r.rounds.find(x => x.week === 9 && !x.de);
  check(w9 && w9.jankie && w9.jankie !== w9.pov && w9.povPlayers.includes(w9.jankie), 'JANKIE Veto holder');
  if (w9 && w9.jankieTask === true) inc('JANKIE task made'); else if (w9 && w9.jankieTask === false) inc('JANKIE task failed');
  check(r.rounds.filter(x => x.jankie).length === 1, 'JANKIE Veto outside Week 9');

  // Week 10 Double Eviction, the Final HoH and the competition names
  check(r.rounds.some(x => x.de && x.week === 10), 'Week 10 Double Eviction');
  const fh = r.events.filter(e => /^Part [123]$/.test(e.sidebar)).map(e => e.subtitle);
  check(fh.join('|') === 'Sever the Source|Cerebral Shutdown|Data Destruction', 'Final HoH parts');
  const hohs = r.events.filter(e => e.sidebar === 'HoH Competition').map(e => e.subtitle);
  check(hohs[0] === 'New Rule' && hohs.includes('Ding Cam') && hohs.includes('Warning Messages') && hohs.includes('Hidden Agenda'), 'HoH competition names');
  const hn = r.events.filter(e => e.type === 'haveNots').length;
  check(hn <= 4, 'Have-Nots outside Weeks 1, 2, 5 and 7');
}

for (let i = 0; i < N; i++) for (const opts of [{ seed: 'a' + i }, { seed: 'n' + i, logic: false }]) {
  run(RS.simulateBigBrother({ config: cfg, title: 'BB26' }, cfg.cast, opts));
}
// a custom cast (other names and genders) must still work with every twist
const custom = cfg.cast.map((c, i) => ({ first: 'Player', last: String(i + 1), gender: i % 3 ? 'm' : 'f', photo: '' }));
for (let i = 0; i < 40; i++) {
  const r = RS.simulateBigBrother({ config: cfg, title: 'BB26' }, custom, { seed: 'c' + i });
  check(r.winner && !/undefined|NaN/.test(JSON.stringify(r.events)), 'custom cast');
}
console.log('runs=' + N * 2, 'counts', JSON.stringify(counts));
const fk = Object.keys(fails);
fk.forEach(k => console.log('FAIL', k, fails[k]));
console.log('fails', fk.length);
process.exit(fk.length ? 1 : 0);
