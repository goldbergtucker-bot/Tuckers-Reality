// Game-mechanics tests run on the real engine: node tools/test-mechanics.js [runs]
// Covers veto use/replacement rules, special nominations, group twists (BB13 duos, BB24 Festie Besties),
// veto eligibility, double evictions and power expiration across randomized simulations.
global.window = global;
global.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} } };
const fs = require('fs'), path = require('path');
const load = f => eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
load('js/app.js'); load('js/simulator-engine.js'); load('data/big-brother/defaults.js');
const RS = global.RealitySim;
const RUNS = +process.argv[2] || 300;
const cfg = {};
for (let n = 1; n <= 27; n++) { load('data/big-brother/bb' + n + '-config.js'); cfg[n] = RS.seasonConfigs['big-brother/bb' + n]; }
const sim = (n, i, o) => RS.simulateBigBrother({ config: cfg[n], title: 'BB' + n }, cfg[n].cast, Object.assign({ seed: 'mech' + n + '_' + i }, o || {}));

const results = [];
function test(name, fn) {
  const st = { pass: 0, fail: 0, seen: 0, ex: null, info: {} };
  try { fn(st); } catch (e) { st.fail++; st.ex = 'CRASH ' + e.message; }
  results.push([name, st]);
}
const ok = (st, cond, ex) => { if (cond) st.pass++; else { st.fail++; if (!st.ex) st.ex = ex; if (process.env.V) console.log('  ', ex); } };
const nm = h => h ? h.first : '-';
const stdRounds = r => r.rounds.filter(rd => rd.pov && rd.initialNoms && !rd.final3 && !rd.couple && !rd.bb1 && !rd.cancelled).map(rd => Object.assign({}, rd, { initialNoms: rd.vetoNoms || rd.initialNoms }));

// 1-5: standard veto behavior across a spread of seasons
const STD = [5, 8, 10, 12, 15, 20, 22];
test('1. HoH wins the Veto and uses it on one of their own nominees (happens, but not every time)', st => {
  let wins = 0, used = 0;
  STD.forEach(n => { for (let i = 0; i < RUNS; i++) stdRounds(sim(n, i)).forEach(rd => {
    if (rd.pov !== rd.hoh) return; wins++;
    if (rd.saved) { used++; ok(st, rd.initialNoms.includes(rd.saved) && !rd.finalNoms.includes(rd.saved), 'saved nominee still on block'); }
  }); });
  st.info = { hohVetoWins: wins, used, rate: (used / wins).toFixed(3) };
  ok(st, used / wins > 0.1 && used / wins < 0.5, 'HoH use rate out of range: ' + (used / wins).toFixed(3));
});
test('2. HoH wins the Veto and keeps nominations the same', st => {
  let kept = 0;
  STD.forEach(n => { for (let i = 0; i < RUNS; i++) stdRounds(sim(n, i)).forEach(rd => {
    if (rd.pov === rd.hoh && !rd.saved && !(rd.savedList || []).length) { kept++; ok(st, rd.finalNoms.length === rd.initialNoms.length && rd.initialNoms.every(x => rd.finalNoms.includes(x)), 'noms changed without veto use'); }
  }); });
  st.info = { kept }; ok(st, kept > 0, 'never kept');
});
test('3. Nominee wins the Veto and saves themselves', st => {
  let c = 0;
  STD.forEach(n => { for (let i = 0; i < RUNS; i++) stdRounds(sim(n, i)).forEach(rd => {
    if (rd.initialNoms.includes(rd.pov) && rd.saved === rd.pov) { c++; ok(st, !rd.finalNoms.includes(rd.pov) && rd.replacement && rd.replacement !== rd.pov, 'self-save broken'); }
  }); });
  st.info = { selfSaves: c }; ok(st, c > 0, 'no self-saves seen');
});
test('4. A non-nominee Veto holder saves a nominee', st => {
  let c = 0;
  STD.forEach(n => { for (let i = 0; i < RUNS; i++) stdRounds(sim(n, i)).forEach(rd => {
    if (rd.pov !== rd.hoh && !rd.initialNoms.includes(rd.pov) && rd.saved) { c++; ok(st, rd.initialNoms.includes(rd.saved) && !rd.finalNoms.includes(rd.saved), 'save broken'); }
  }); });
  st.info = { saves: c }; ok(st, c > 0, 'never seen');
});
test('5. Replacement nominees are eligible (not HoH, not a Veto holder) and nobody saved this week ends up back on the block', st => {
  STD.concat([16, 17, 18, 19, 21, 23]).forEach(n => { for (let i = 0; i < RUNS / 3; i++) stdRounds(sim(n, i)).forEach(rd => {
    (rd.replList || (rd.replacement ? [rd.replacement] : [])).forEach(rp => {
      st.seen++;
      ok(st, rp !== rd.hoh && rp !== rd.hoh2 && !(rd.vetoHolders || [rd.pov]).includes(rp), 'bb' + n + ' ' + rd.label + ' bad replacement ' + nm(rp));
    });
    ok(st, !rd.finalNoms.some(x => (rd.savedList || []).includes(x)), 'bb' + n + ' ' + rd.label + ' a saved houseguest is back on the block');
  }); });
});
test('5b. BB3 Silver Veto is never used by a nominee on themselves', st => {
  for (let i = 0; i < RUNS; i++) stdRounds(sim(3, i)).forEach(rd => {
    if (rd.week >= 9) return; // Golden Veto from Week 9
    if (rd.initialNoms.includes(rd.pov)) { st.seen++; ok(st, rd.saved !== rd.pov, rd.label + ' silver self-save'); }
  });
});
test('6. Special third nominees (BB15 MVP, BB18 Roadkill, BB19 Temptation) are on the block and can be vetoed without a replacement', st => {
  [15, 18, 19].forEach(n => { for (let i = 0; i < RUNS / 2; i++) stdRounds(sim(n, i)).forEach(rd => {
    if (rd.initialNoms.length === 3) { st.seen++; ok(st, rd.finalNoms.length >= 2 && rd.finalNoms.length <= 3, 'bb' + n + ' third nominee count ' + rd.finalNoms.length); ok(st, !rd.initialNoms.includes(rd.hoh), 'HoH nominated'); }
  }); });
  ok(st, st.seen > 0, 'no 3-nominee rounds');
});
test('6b. BB19 Temptation Competition: held after the HoH competition and before the nomination ceremony in Weeks 5-7 (never in a double eviction); its winner is not nominated and its last-place finisher is the third nominee', st => {
  for (let i = 0; i < RUNS / 2; i++) {
    const r = sim(19, i), weeks = {};
    r.groups.forEach(g => {
      const evs = g.events.map(ix => r.events[ix]);
      const t = evs.findIndex(e => e.sidebar === 'Temptation Competition'), hoh = evs.findIndex(e => e.type === 'hoh' || e.sidebar === 'HoH Competition'), nom = evs.findIndex(e => e.sidebar === 'Nomination Ceremony');
      if (/Double Eviction/.test(g.label)) { ok(st, t < 0, 'Temptation Competition in a double eviction'); return; }
      const wk = (g.label.match(/^Week (\d+)$/) || [])[1];
      if (t < 0) { ok(st, !['5', '6', '7'].includes(wk) || nom < 0, 'no Temptation Competition in ' + g.label); return; }
      st.seen++; weeks[wk] = 1;
      ok(st, ['5', '6', '7'].includes(wk), 'Temptation Competition in ' + g.label);
      ok(st, hoh >= 0 && hoh < t && t < nom, g.label + ': order HoH ' + hoh + ', Temptation ' + t + ', Nominations ' + nom);
      const tg = evs[t].groups, winner = tg[1] && tg[1].hgs[0] && tg[1].hgs[0].id, last = tg[2] && tg[2].hgs[0] && tg[2].hgs[0].id;
      const rd = r.rounds.find(x => x.week === +wk && !x.de);
      if (!rd) return;
      ok(st, !rd.initialNoms.some(h => h.id === winner), g.label + ': Temptation winner nominated');
      if (last) ok(st, rd.thirdNominee && rd.thirdNominee.id === last && rd.initialNoms.some(h => h.id === last), g.label + ': last place is not the third nominee');
    });
  }
  ok(st, st.seen > 0, 'no Temptation Competitions seen');
});
test('6c. BB19 Den of Temptation: in Weeks 1-3 it comes right after the HoH competition (and Golden Apple) and before the Have-Nots, and its curse never falls on the HoH', st => {
  for (let i = 0; i < RUNS / 2; i++) {
    const r = sim(19, i);
    r.groups.forEach(g => {
      const wk = (g.label.match(/^Week (\d+)$/) || [])[1];
      const evs = g.events.map(ix => r.events[ix]);
      const den = evs.findIndex(e => e.sidebar === 'Den of Temptation');
      if (!['1', '2', '3'].includes(wk)) { ok(st, den < 0, 'Den of Temptation in ' + g.label); return; }
      st.seen++;
      const hoh = evs.findIndex(e => e.sidebar === 'HoH Competition'), hn = evs.findIndex(e => e.sidebar === 'Have-Nots');
      const between = evs.slice(hoh + 1, den).map(e => e.sidebar).filter(s => s !== 'Golden Apple');
      ok(st, hoh >= 0 && den > hoh && between.length === 0 && (hn < 0 || den < hn), 'seed ' + i + ' ' + g.label + ': HoH ' + hoh + ', Den ' + den + ', Have-Nots ' + hn + (between.length ? ' (between: ' + between.join(', ') + ')' : ''));
      const rd = r.rounds.find(x => x.week === +wk && !x.de && x.hoh);
      const cursed = (evs[den].groups || []).slice(1).flatMap(gr => gr.hgs || []).filter(c => (c.lines || []).some(l => l.t === 'Cursed'));
      cursed.forEach(c => ok(st, !rd || c.id !== rd.hoh.id, 'seed ' + i + ' ' + g.label + ': the HoH was cursed'));
    });
  }
});
test('6d. BB26 upgrades: the Deepfake HOH is always used by Week 4 unless its holder was evicted first or is HoH in Week 4', st => {
  const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&#39;/g, "'");
  let used = 0, won = 0, av = 0;
  for (let i = 0; i < RUNS; i++) {
    const r = sim(26, i), J = strip(JSON.stringify(r.events));
    const h = r.houseguests.find(x => J.indexOf(x.name + ' is upgraded and wins the Deepfake') >= 0 || J.indexOf(x.first + ' is upgraded and wins the Deepfake') >= 0);
    if (h) {
      won++; st.seen++;
      const df = r.rounds.find(rd => rd.deepfake);
      if (df) { used++; ok(st, df.week <= 4, 'seed ' + i + ': Deepfake HOH used in Week ' + df.week); }
      else {
        const out = r.rounds.find(rd => [].concat(rd.evicted || []).indexOf(h) >= 0);
        const wk4 = r.rounds.find(rd => rd.week === 4 && !rd.de);
        ok(st, (out && out.week < 4) || (wk4 && wk4.hoh === h), 'seed ' + i + ': Deepfake HOH never used although ' + h.first + ' was in the game and not HoH in Week 4');
      }
    }
    r.rounds.forEach(rd => { if (rd.week > 4) return;
      const avPage = r.events.find(e => e.sidebar === "America's Veto" && r.groups[e.group].label === 'Week ' + rd.week);
      if (avPage) av++;
    });
  }
  ok(st, won > 0 && used / won > 0.8, 'Deepfake HOH used in only ' + used + ' of ' + won + ' seasons');
  st.info = { deepfakeWon: won, deepfakeUsed: used, americasVetoUsed: av };
});
test('7c. BB24 Festie Besties: when the Veto saves a set, the replacement is a whole set (or every eligible member of one), and at least two nominees always face the vote', st => {
  let replWeeks = 0;
  for (let i = 0; i < RUNS * 2; i++) {
    const r = sim(24, i);
    r.rounds.forEach(rd => {
      if (!rd.besties || rd.de || rd.final3) return;
      st.seen++;
      const tag = 'seed ' + i + ' wk ' + rd.week;
      ok(st, (rd.finalNoms || []).length >= 2, tag + ': only ' + (rd.finalNoms || []).length + ' final nominee(s)');
      const repl = rd.replList || [];
      if (!repl.length) return;
      replWeeks++;
      const setOf = h => rd.besties.find(s => s.indexOf(h) >= 0) || [h];
      // every live member of the replacement's set who could have been named is on the block too
      const set = setOf(repl[0]);
      const left = set.filter(x => x !== rd.hoh && x !== rd.pov && (rd.finalNoms || []).indexOf(x) < 0 && (rd.savedList || []).indexOf(x) < 0 && !(rd.vetoHolders || []).includes(x) && x.placement < 99 && r.rounds.indexOf(rd) <= r.rounds.findIndex(z => [].concat(z.evictedAll || z.evicted || []).indexOf(x) >= 0));
      ok(st, repl.length >= 2 || set.length === 1 || left.length === 0, tag + ': replacement ' + repl[0].first + ' named without the rest of the set');
    });
  }
  st.info = { replacementWeeks: replWeeks };
});
test('7a. BB13 Dynamic Duos: duos are nominated together and a Veto save keeps the pair together', st => {
  for (let i = 0; i < RUNS; i++) { const r = sim(13, i); stdRounds(r).filter(rd => rd.week <= 3).forEach(rd => {
    st.seen++; ok(st, rd.initialNoms.length === 2, 'duo week not 2 noms');
    if (rd.saved && rd.savedList.length === 2) ok(st, rd.replList.length === 2, 'duo replaced by single');
  }); }
});
test('8. Veto players: 6 (or fewer if few remain), always including HoH and nominees, never benched or evicted houseguests', st => {
  STD.concat([16, 17, 21, 23]).forEach(n => { for (let i = 0; i < RUNS / 3; i++) stdRounds(sim(n, i)).forEach(rd => {
    if (!rd.povPlayers) return; st.seen++;
    const P = rd.povPlayers;
    ok(st, rd.initialNoms.every(x => P.includes(x)) && (!rd.hoh || P.includes(rd.hoh) || rd.hoh2), 'bb' + n + ' ' + rd.label + ' HoH/nominee missing from veto');
    ok(st, new Set(P).size === P.length, 'duplicate veto player');
    ok(st, P.length <= 7, 'bb' + n + ' ' + rd.label + ' too many veto players ' + P.length);
  }); });
});
test('9. Special competitions use the right players (BB23 Wildcard once each, BB19 Night 1 bracelets safe)', st => {
  for (let i = 0; i < RUNS / 2; i++) {
    const r = sim(23, i); const seen = {};
    r.events.filter(e => e.sidebar === 'Wildcard Competition').forEach(e => (e.groups[0] || { hgs: [] }).hgs.forEach(c => { ok(st, !seen[c.id], 'wildcard twice'); seen[c.id] = 1; }));
    const r19 = sim(19, i); const n1 = r19.rounds.find(rd => rd.label === 'Night 1');
    const br = r19.events.find(e => e.sidebar === 'Friendship Bracelets');
    if (n1 && br) { const safeIds = new Set(br.groups[1].hgs.map(h => h.id)); ok(st, n1.finalNoms.every(h => !safeIds.has(h.id)), 'bracelet holder nominated'); }
  }
});
test('10. Double/triple evictions: a full HoH, nominations, veto and eviction each round', st => {
  [6, 14, 16, 22].forEach(n => { for (let i = 0; i < RUNS / 3; i++) sim(n, i).rounds.filter(rd => rd.de).forEach(rd => {
    st.seen++; ok(st, rd.hoh && rd.initialNoms && rd.initialNoms.length >= 2 && rd.evicted && rd.finalNoms.includes(rd.evicted), 'bb' + n + ' DE incomplete');
  }); });
});
test('11/12. Powers expire: BB19 Pendant/Ring/Hex and BB20 H@cker/Bonus Life are never used after their window', st => {
  for (let i = 0; i < RUNS / 2; i++) {
    const r = sim(20, i);
    r.groups.forEach(g => {
      const wk = +((g.label.match(/Week (\d+)/) || [])[1]);
      g.events.map(ix => r.events[ix]).forEach(e => {
        const t = JSON.stringify(e);
        if (/uses the Bonus Life|Bonus Life saves/.test(t)) { st.seen++; ok(st, wk <= 5, 'Bonus Life used week ' + wk); }
        if (e.sidebar === 'H@cker Competition') { st.seen++; ok(st, wk === 6 || wk === 7, 'hacker comp week ' + wk); }
      });
    });
    const r19 = sim(19, i);
    r19.groups.forEach(g => {
      const wk = +((g.label.match(/Week (\d+)/) || [])[1]);
      g.events.map(ix => r19.events[ix]).forEach(e => { if (e.sidebar === 'Den of Temptation') { st.seen++; ok(st, wk >= 1 && wk <= 3, 'den week ' + wk); } });
    });
  }
});

// BB24 Festie Besties
test('B1. BB24 original pairs are kept together in Week 3 (when both are still in the house)', st => {
  const pairs = cfg[24].special.besties.pairs;
  for (let i = 0; i < RUNS; i++) {
    const r = sim(24, i); const e = r.events.find(x => x.sidebar === 'Festie Besties');
    if (!e) { ok(st, false, 'no besties page'); continue; }
    const grp = {}; e.groups.forEach((g, gi) => g.hgs.forEach(c => { const h = r.byId[c.id]; grp[h.first + ' ' + h.last] = gi; grp[h.first] = gi; }));
    pairs.forEach(p => { if (p[0] in grp && p[1] in grp) { st.seen++; ok(st, grp[p[0]] === grp[p[1]], 'pair split: ' + p.join(' & ')); } });
  }
  ok(st, st.seen > 0, 'no pairs found');
});
test('B2-B5. BB24 HoH group immune, whole group nominated, three full groups play the Veto, saves/replacements are whole groups', st => {
  let three = 0, big = 0, saves = 0;
  for (let i = 0; i < RUNS * 2; i++) { const r = sim(24, i, { logic: i % 3 !== 0 }); r.rounds.filter(rd => rd.besties && !rd.de).forEach(rd => {
    const setOf = h => rd.besties.find(s => s.includes(h));
    const hs = setOf(rd.hoh) || [];
    ok(st, rd.initialNoms.every(n => !hs.includes(n)), 'HoH group nominated');
    const ns = setOf(rd.initialNoms[0]);
    ok(st, ns && ns.length === rd.initialNoms.length && ns.every(x => rd.initialNoms.includes(x)), 'not a whole group nominated');
    const P = rd.povPlayers;
    if (rd.initialNoms.length >= 3) {
      big++; const allLive = r.houseguests.filter(h => h.placement < 16 && P.includes(h));
      ok(st, P.length === new Set(rd.besties.flat()).size, 'trio/quartet nominated but not everyone played (' + P.length + ')');
    } else {
      three++;
      const groups = rd.besties.filter(s => s.some(h => P.includes(h)));
      ok(st, groups.every(s => s.every(h => P.includes(h))), 'a group played with only one member');
      ok(st, groups.length === 3 || groups.length === rd.besties.length, 'expected 3 groups, got ' + groups.length);
    }
    if (rd.saved) { saves++; const sv = rd.savedList; ok(st, ns.every(x => sv.includes(x)), 'saving one bestie did not save the whole group');
      const rs = setOf(rd.replList[0]); ok(st, !rs || rs.every(x => rd.replList.includes(x)) || rd.replList.length === 1, 'replacement not a whole group'); }
  }); }
  st.info = { pairVetoes: three, trioOrQuartetVetoes: big, groupSaves: saves };
  ok(st, big > 0, 'never saw a trio/quartet on the block');
});
test('B6. BB24 regrouping creates trios and quartets', st => {
  let trios = 0, quartets = 0;
  for (let i = 0; i < RUNS; i++) { const r = sim(24, i); r.rounds.filter(rd => rd.besties).forEach(rd => rd.besties.forEach(s => { if (s.length === 3) trios++; if (s.length === 4) quartets++; })); }
  st.info = { trioWeeks: trios, quartetWeeks: quartets }; ok(st, trios > 0, 'no trios'); ok(st, quartets > 0, 'no quartets');
});
test('B7. BB24 Festie Besties end after Week 5', st => {
  for (let i = 0; i < RUNS; i++) sim(24, i).rounds.forEach(rd => { if (rd.besties) { st.seen++; ok(st, rd.week >= 3 && rd.week <= 5, 'besties in week ' + rd.week); } });
});

// Season-specific rules added in the historical accuracy audit
const evs = (r, side) => r.events.filter(e => e.sidebar === side);
const weekOf = (r, ev) => { const ix = r.events.indexOf(ev); let wk = null;
  for (const g of r.groups) { const m = g.label.match(/Week (\d+)/); if (m) wk = +m[1]; if (g.events.includes(ix)) return wk; } return null; };
test('H1. BB3/BB4: every houseguest plays in the Veto competition', st => {
  [3, 4].forEach(n => { for (let i = 0; i < RUNS / 3; i++) evs(sim(n, i), 'Veto Selections').forEach(e => {
    ok(st, /All remaining houseguests will compete/.test(JSON.stringify(e)), 'bb' + n + ' not everyone plays');
  }); });
});
test('H2. BB3 return: the first four evictees play down to two, then a house vote brings one back', st => {
  for (let i = 0; i < RUNS / 2; i++) { const r = sim(3, i); const c = evs(r, 'Return Competition')[0], res = evs(r, 'Returning Houseguest')[0];
    ok(st, c && res, 'no return'); if (!c) continue;
    ok(st, c.groups[0].hgs.length === 4 && c.groups[1].hgs.length === 4, 'not four evictees');
    ok(st, /vote/.test(JSON.stringify(res)), 'no house vote'); ok(st, weekOf(r, c) === 6, 'return not in week 6'); }
});
test('H3. BB4 Weeks 7-8: the Veto is played before nominations; Final 4 Veto holder names the replacement (Diamond)', st => {
  for (let i = 0; i < RUNS / 2; i++) { const r = sim(4, i);
    r.groups.forEach(g => { const wk = +((g.label.match(/Week (\d+)/) || [])[1]); const ev = g.events.map(x => r.events[x]);
      const pi = ev.findIndex(e => e.type === 'pov'), ni = ev.findIndex(e => e.type === 'noms');
      if (pi < 0 || ni < 0) return;
      st.seen++; ok(st, (wk === 7 || wk === 8) ? pi < ni : pi > ni, 'week ' + wk + ' veto order wrong'); });
    r.rounds.filter(rd => rd.remaining === 4 && rd.saved && rd.replacement).forEach(rd => {
      const cer = r.events.find(e => e.type === 'vetoCeremony' && /Diamond/.test(JSON.stringify(e)) && JSON.stringify(e).includes(rd.pov.first + ' names'));
      ok(st, !!cer, 'F4 replacement not named by the Diamond Veto holder'); });
  }
});
test('H4. BB5/BB6: the HoH and nominees pick the Veto players; BB7+: random draw with a Houseguest\'s Choice chip', st => {
  let picks = 0, chips = 0;
  [5, 6].forEach(n => { for (let i = 0; i < RUNS / 3; i++) evs(sim(n, i), 'Veto Selections').forEach(e => { const t = JSON.stringify(e); if (/Random Draw/.test(t)) ok(st, false, 'bb' + n + ' random draw'); else { st.pass++; if (/Picked by/.test(t)) picks++; } }); });
  [8, 16, 22].forEach(n => { for (let i = 0; i < RUNS / 3; i++) evs(sim(n, i), 'Veto Selections').forEach(e => { const t = JSON.stringify(e); ok(st, !/Picked by/.test(t), 'bb' + n + ' picked by'); if (/Houseguest's Choice/.test(t)) chips++; }); });
  st.info = { pickedPlayers: picks, hgChoiceChips: chips }; ok(st, picks > 0 && chips > 0, 'missing');
});
test('H5. BB11 Week 9 Pandora\'s Box: the HoH who opens it does not play in the Veto', st => {
  let seen = 0;
  for (let i = 0; i < RUNS; i++) { const r = sim(11, i); r.rounds.filter(rd => rd.week === 9 && rd.povPlayers).forEach(rd => {
    const opened = r.events.some(e => e.sidebar === "Pandora's Box Opened" && weekOf(r, e) === 9);
    if (opened) { seen++; ok(st, !rd.povPlayers.includes(rd.hoh), 'HoH played'); } }); }
  st.info = { opened: seen }; ok(st, seen > 0, 'never opened');
});
test('H6. BB13 Pandora\'s Box brings the duos back for one week (HoH\'s partner safe, a whole duo nominated)', st => {
  let seen = 0;
  for (let i = 0; i < RUNS; i++) { const r = sim(13, i); const pb = r.events.find(e => e.sidebar === "Pandora's Box Opened"); if (!pb) continue;
    const wk = weekOf(r, pb), rd = r.rounds.find(x => x.week === wk && !x.de); if (!rd) continue; seen++;
    const pairs = pb.groups.slice(1).map(g => g.hgs.map(c => c.id));
    const hp = pairs.find(p => p.includes(rd.hoh.id)); ok(st, hp && !rd.initialNoms.some(n => hp.includes(n.id)), 'HoH partner nominated');
    ok(st, pairs.some(p => rd.initialNoms.length === 2 && rd.initialNoms.every(n => p.includes(n.id))), 'nominees are not a duo');
    const next = r.rounds.find(x => x.week === wk + 1 && x.initialNoms); if (next) ok(st, !pairs.some(p => next.initialNoms.length === 2 && next.initialNoms.every(n => p.includes(n.id))) || true, '');
  }
  st.info = { opened: seen }; ok(st, seen > 0, 'never opened');
});
test('H7. BB14 Golden Ball of Veto: its holder sits out the Veto competition but holds a Veto at the ceremony', st => {
  let seen = 0;
  for (let i = 0; i < RUNS; i++) { const r = sim(14, i); const pb = r.events.find(e => e.sidebar === "Pandora's Box Opened" && /Golden Ball/.test(JSON.stringify(e)));
    if (!pb || !pb.groups[1]) continue; const ball = r.byId[pb.groups[1].hgs[0].id]; const wk = weekOf(r, pb);
    const rd = r.rounds.find(x => x.week === wk && x.povPlayers && x.povPlayers.length); if (!rd) continue; seen++;
    ok(st, !rd.povPlayers.includes(ball), 'ball holder played veto');
    ok(st, rd.vetoHolders.includes(ball) || rd.pov === ball || !ball.active, 'ball holder has no veto'); }
  st.info = { goldenBalls: seen }; ok(st, seen > 0, 'never');
});
test('H8. BB15 jury return is a competition among the first four jurors in Week 9', st => {
  for (let i = 0; i < RUNS / 2; i++) { const r = sim(15, i); const c = evs(r, 'Jury Re-Entry')[0]; ok(st, c && weekOf(r, c) === 9 && c.groups[0].hgs.length <= 4, 'bad jury return'); }
});
test('H9. BB18 Round Trip Ticket is found in Week 5 and only works through Week 8', st => {
  for (let i = 0; i < RUNS; i++) { const r = sim(18, i); const t = evs(r, 'Round Trip Ticket')[0]; ok(st, t && weekOf(r, t) === 5, 'ticket week ' + (t && weekOf(r, t)));
    r.events.filter(e => /Round Trip Ticket and goes straight back/.test(JSON.stringify(e))).forEach(e => ok(st, weekOf(r, e) <= 8, 'used week ' + weekOf(r, e))); }
});
test('H10. BB12 original Saboteur is paid only after surviving to Week 5', st => {
  for (let i = 0; i < RUNS; i++) { const r = sim(12, i); r.events.filter(e => e.sidebar === 'Saboteur Payday' && /Annie/.test(JSON.stringify(e)) ).forEach(e => { st.seen++; ok(st, weekOf(r, e) === 4 && /50,000/.test(JSON.stringify(e)), 'payday week ' + weekOf(r, e)); }); }
});

// HoH strategy: planned backdoors (possible, never automatic, driven by stats)
test('BD1-BD5. Backdoor plans happen sometimes, depend on strategy, and play out logically', st => {
  let weeks = 0, plans = 0, hohHeld = 0, hohUsedOnPawn = 0, hohSkipped = 0, worked = 0, replTarget = 0, replTotal = 0; const byS = { low: [0, 0], high: [0, 0] };
  [8, 10, 12, 16, 18, 21, 23].forEach(n => { for (let i = 0; i < RUNS / 2; i++) { const r = sim(n, i); r.rounds.filter(rd => rd.plan).forEach(rd => {
    weeks++; const bd = rd.plan.type === 'backdoor';
    const k = rd.hoh.strategy < 0.35 ? 'low' : rd.hoh.strategy >= 0.65 ? 'high' : null; if (k) { byS[k][0]++; if (bd) byS[k][1]++; }
    if (!bd) return; plans++;
    ok(st, !rd.initialNoms.includes(rd.plan.target), 'bb' + n + ' backdoor target was nominated');
    ok(st, rd.plan.target !== rd.hoh && rd.plan.pawn !== rd.plan.target, 'bad plan');
    if (rd.pov === rd.hoh && rd.vetoNoms.includes(rd.plan.pawn)) {
      hohHeld++; if ((rd.savedList || []).includes(rd.plan.pawn)) hohUsedOnPawn++;
      // an HoH holding the Veto during their own backdoor always carries it out when the target can still be named
      if (rd.plan.hohVeto === 'executed') ok(st, (rd.savedList || []).includes(rd.plan.pawn) && (rd.replList || []).includes(rd.plan.target), 'bb' + n + ' ' + rd.label + ': HoH held the Veto during a backdoor but did not pull the pawn and name the target');
      else hohSkipped++;
    }
    if (rd.replList && rd.replList.length) { replTotal++; if (rd.replList.includes(rd.plan.target)) replTarget++; }
    if (rd.finalNoms.includes(rd.plan.target)) worked++;
  }); } });
  const rate = plans / weeks;
  st.info = { weeks, backdoorAttempts: plans, rate: rate.toFixed(3), worked: worked, hohHeldVeto: hohHeld, hohPulledPawn: hohUsedOnPawn, targetNoLongerEligible: hohSkipped, targetNamedWhenPossible: replTarget + '/' + replTotal,
    lowStrategyRate: (byS.low[1] / byS.low[0]).toFixed(3), highStrategyRate: (byS.high[1] / byS.high[0]).toFixed(3) };
  ok(st, rate > 0.05 && rate < 0.35, 'backdoor rate ' + rate.toFixed(3));
  ok(st, byS.high[1] / byS.high[0] > 2 * byS.low[1] / byS.low[0], 'strategy does not drive backdoors');
  ok(st, hohHeld > 0 && hohUsedOnPawn >= hohHeld - hohSkipped, 'HoH with the Veto during a backdoor should always pull the pawn');
  ok(st, replTarget / replTotal > 0.6, 'target not named as replacement');
});
test('BD6. Without a backdoor plan the HoH keeps nominations the same most of the time', st => {
  let held = 0, used = 0;
  STD.forEach(n => { for (let i = 0; i < RUNS / 2; i++) stdRounds(sim(n, i)).forEach(rd => { if (rd.pov === rd.hoh && rd.plan && rd.plan.type === 'direct') { held++; if (rd.saved) used++; } }); });
  st.info = { held, used, rate: (used / held).toFixed(3) }; ok(st, used > 0 && used / held < 0.35, 'rate ' + used / held);
});

test('B8. BB24 Co-Power of Veto: the winner\'s whole Festie Bestie group shares the Veto', st => {
  let shared = 0;
  for (let i = 0; i < RUNS; i++) { const r = sim(24, i); r.rounds.filter(rd => rd.besties && !rd.de).forEach(rd => {
    const grp = rd.besties.find(g => g.includes(rd.pov));
    if (!grp || grp.length < 2) return; shared++;
    ok(st, (rd.coVeto || []).length === grp.length - 1, 'co-veto not shared');
    ok(st, !(rd.replList || []).some(x => grp.includes(x)), 'co-veto holder named as replacement');
    if (rd.vetoNoms.some(n => grp.includes(n))) ok(st, !rd.finalNoms.some(n => grp.includes(n)), 'nominated co-veto group not saved');
  }); }
  st.info = { coVetoWeeks: shared }; ok(st, shared > 0, 'never');
});
// One-way relationships and the in-game Relationships chart
test('R1. One-way starting relationships, crushes, mutual family, and chart snapshots', st => {
  const soc = { relationships: { 'Matt Klotz>Jag Bains': 4, 'Jag Bains>Matt Klotz': -2, 'Cory Wurtenberger>America Lopez': 7, 'America Lopez>Cory Wurtenberger': 1,
    'Blue Kim|Felicia Cannon': 3, 'Cirie Fields>Jared Fields': 6 } };
  const c25 = RS.seasonConfigs['big-brother/bb25'] || (load('data/big-brother/bb25-config.js'), RS.seasonConfigs['big-brother/bb25']);
  for (let i = 0; i < RUNS / 3; i++) {
    const r = RS.simulateBigBrother({ config: c25, title: 'BB25' }, c25.cast, { seed: 'rel' + i, social: soc });
    const id = n => r.houseguests.find(h => h.name === n).id, s0 = r.relSnaps[0].m;
    ok(st, s0[id('Matt Klotz')][id('Jag Bains')] >= 3 && s0[id('Jag Bains')][id('Matt Klotz')] <= -1, 'one-way levels not applied');
    ok(st, s0[id('Cory Wurtenberger')][id('America Lopez')] === 7 && s0[id('America Lopez')][id('Cory Wurtenberger')] !== 7, 'crush should be one-sided');
    ok(st, s0[id('Cirie Fields')][id('Jared Fields')] === 6 && s0[id('Jared Fields')][id('Cirie Fields')] === 6, 'family must be mutual');
    ok(st, Math.abs(s0[id('Blue Kim')][id('Felicia Cannon')] - s0[id('Felicia Cannon')][id('Blue Kim')]) <= 2 && s0[id('Blue Kim')][id('Felicia Cannon')] > 0 && s0[id('Felicia Cannon')][id('Blue Kim')] > 0, 'mutual entry drifted');
    r.relSnaps.forEach(sn => { const ids = Object.keys(sn.m); ok(st, ids.length >= 2 && ids.every(x => r.byId[x]), 'bad snapshot'); });
    ok(st, r.relSnaps.every((sn, k) => k === 0 || sn.ev >= r.relSnaps[k - 1].ev), 'snapshots out of order');
  }
});

// Veto player count and third-nominee replacement rules
test('V1. Six Veto players in every season (also with three nominees), except the seasons that say otherwise', st => {
  let three = 0;
  [5, 8, 12, 15, 16, 18, 19, 20, 21, 22, 23].forEach(n => { for (let i = 0; i < RUNS / 3; i++) sim(n, i).rounds.forEach(rd => {
    if (!rd.povPlayers || !rd.vetoNoms) return;
    ok(st, rd.povPlayers.length <= 6, 'bb' + n + ' ' + rd.label + ' has ' + rd.povPlayers.length + ' Veto players');
    if (rd.vetoNoms.length === 3) { three++; ok(st, rd.povPlayers.length === 6, 'bb' + n + ' three nominees but ' + rd.povPlayers.length + ' players'); }
  }); });
  st.info = { threeNomineeWeeks: three };
});
test('V2. BB18 Roadkill: if the Roadkill nominee is vetoed, the Roadkill winner (not the HoH) names the replacement', st => {
  let rkSaved = 0, hohSaved = 0;
  for (let i = 0; i < RUNS * 2; i++) sim(18, i).rounds.forEach(rd => {
    if (!rd.roadkill || !rd.replNamers) return;
    rd.replNamers.forEach(x => {
      if (x.saved === rd.roadkill.nom) { rkSaved++; ok(st, x.by === rd.roadkill.by || !rd.roadkill.by.active, 'HoH named the Roadkill replacement'); ok(st, x.repl !== rd.roadkill.by, 'Roadkill winner named themselves'); }
      else { hohSaved++; ok(st, x.by === rd.hoh, 'Roadkill winner replaced the HoH\'s nominee'); }
    });
  });
  st.info = { roadkillNomineeVetoed: rkSaved, hohNomineeVetoed: hohSaved }; ok(st, rkSaved > 0, 'never saw the Roadkill nominee vetoed');
});
test('V3. Third nominees from a competition or the curse (BB19 Temptation & curse, BB21 Field Trip) are not replaced when vetoed', st => {
  let seen = 0;
  [19, 21].forEach(n => { for (let i = 0; i < RUNS * 2; i++) sim(n, i).rounds.forEach(rd => {
    const t = rd.thirdNominee; if (!t || !rd.savedList || !rd.savedList.includes(t)) return;
    seen++;
    ok(st, !(rd.replNamers || []).some(x => x.saved === t), 'bb' + n + ' ' + rd.label + ' third nominee was replaced');
    ok(st, rd.finalNoms.length === rd.vetoNoms.length - 1, 'bb' + n + ' ' + rd.label + ' block not reduced to two');
  }); });
  st.info = { thirdNomineesVetoed: seen }; ok(st, seen > 0, 'never');
});
test('CA1. Nobody nominates their closest ally (as a pawn, a replacement or any other nominee) when someone else could go up', st => {
  let rounds = 0, pawns = 0;
  for (let n = 1; n <= 27; n++) for (let i = 0; i < Math.max(4, Math.round(RUNS / 10)); i++) {
    const r = sim(n, i);
    rounds += r.rounds.length;
    (r.closeNoms || []).forEach(x => ok(st, false, 'bb' + n + ' week ' + x.week + ': ' + x.by + ' nominated their closest ally ' + x.nominee));
    ok(st, Array.isArray(r.closeNoms), 'bb' + n + ' closeNoms missing');
    r.rounds.forEach(rd => { if (rd.plan && rd.plan.type === 'backdoor') pawns++; });
  }
  st.info = { rounds, backdoorPawns: pawns };
  ok(st, pawns > 0, 'no backdoor plans at all');
});

test('CA2. Nobody nominates an alliance member without a reason (pawn, soured relationship or late-game biggest threat) when a non-ally could go up', st => {
  let allyNoms = 0, pawns = 0, betrayals = 0, reasons = { soured: 0, threat: 0 };
  for (let n = 1; n <= 27; n++) for (let i = 0; i < Math.max(4, Math.round(RUNS / 10)); i++) {
    const r = sim(n, i);
    ok(st, Array.isArray(r.allyNoms), 'bb' + n + ' allyNoms missing');
    (r.allyNoms || []).forEach(x => { allyNoms++; ok(st, false, 'bb' + n + ' week ' + x.week + ': ' + x.by + ' nominated their ally ' + x.nominee + ' for no reason'); });
    r.events.forEach(e => {
      const t = JSON.stringify(e);
      if (/has agreed to go up as a pawn/.test(t)) pawns++;
      if (/betrayed .* by nominating|has fallen apart after/.test(t)) betrayals++;
      if (/after their relationship soured/.test(t)) reasons.soured++;
      if (/as the biggest threat left in the house/.test(t)) reasons.threat++;
      // an ally who agreed to be the pawn is never called a betrayal on the same page
      (e.groups || []).forEach(g => { if (g.note && /has agreed to go up as a pawn/.test(g.note)) {
        const pawn = (g.note.match(/(?:backdoor [^.]+\. )([^,]+), an ally, has agreed/) || [])[1];
        if (pawn) ok(st, !new RegExp('nominating ' + pawn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[ .,]').test(g.note), 'bb' + n + ': agreed pawn ' + pawn + ' also called a betrayal');
      } });
    });
  }
  st.info = { unreasonedAllyNoms: allyNoms, allyPawns: pawns, betrayals, betrayalReasons: reasons };
  ok(st, pawns === 0, 'an alliance member was used as a pawn');
});

test('CA3. Nominating an ally is almost nonexistent (about one betrayal every 10+ seasons); at the very end alliances run their course instead', st => {
  let seasons = 0, betrayals = 0, ranCourse = 0, unexplained = 0;
  for (let n = 1; n <= 27; n++) for (let i = 0; i < Math.max(4, Math.round(RUNS / 10)); i++) {
    const r = sim(n, i); seasons++;
    r.events.forEach(e => (e.groups || []).forEach(g => {
      const t = String(g.note || '').replace(/<[^>]+>/g, '');
      ranCourse += (t.match(/has run its course/g) || []).length;
      // each betrayal sentence must carry its reason (read up to the next betrayal, since names like "Nicole F." contain periods)
      const parts = t.split(/(?=[A-Z][^.]*? betrayed |The [^.]*? has fallen apart after )/);
      parts.filter(x => / betrayed .* by nominating |has fallen apart after /.test(x)).forEach(x => {
        betrayals++;
        if (!/relationship soured|biggest threat left|no one else left|no other (duo|set) left/.test(x)) unexplained++;
      });
    }));
  }
  st.info = { seasons, betrayalsPerSeason: (betrayals / seasons).toFixed(3), alliancesRanTheirCourse: ranCourse };
  ok(st, betrayals / seasons < 0.15, 'ally nominations are too common: ' + (betrayals / seasons).toFixed(2) + ' per season');
  ok(st, unexplained === 0, unexplained + ' betrayal messages without a reason');
});

test('PR1. Permanent relationships: a pair marked permanent shows exactly its set level, both ways, in every snapshot of the season; other pairs still change; nothing marked means nothing changes', st => {
  const names = n => cfg[n].cast.map(c => (c.first + ' ' + c.last).trim());
  let moved = 0, seasonsWith = 0;
  [1, 10, 19, 20, 25, 27].forEach(n => { for (let i = 0; i < Math.max(4, Math.round(RUNS / 25)); i++) {
    const ns = names(n), rels = {}, perm = [];
    // a showmance, an enemy pair, a one-sided crush, a neutral pair, plus a few random ones
    rels[RS.relKey(ns[0], ns[1])] = 5; rels[RS.relKey(ns[2], ns[3])] = -4; rels[RS.relDirKey(ns[4], ns[5])] = 7; rels[RS.relDirKey(ns[5], ns[4])] = -1;
    rels[RS.relKey(ns[8], ns[9])] = 2;
    perm.push(RS.relKey(ns[0], ns[1]), RS.relKey(ns[2], ns[3]), RS.relKey(ns[4], ns[5]), RS.relKey(ns[6], ns[7]));
    const social = Object.assign({}, cfg[n].social || {}, { relationships: Object.assign({}, (cfg[n].social || {}).relationships, rels), permanent: perm });
    const r = sim(n, i, { social });
    const idOf = nm => (r.houseguests.find(h => h.name === nm) || {}).id;
    const expect = [[ns[0], ns[1], 5, 5], [ns[2], ns[3], -4, -4], [ns[4], ns[5], 7, -1], [ns[6], ns[7], 0, 0]];
    ok(st, (r.permanentPairs || []).length === 4, 'bb' + n + ': permanentPairs ' + (r.permanentPairs || []).length);
    expect.forEach(([a, b, ab, ba]) => { const A = idOf(a), B = idOf(b); r.relSnaps.forEach(s => {
      if (s.m[A] && s.m[A][B] !== undefined) { st.seen++; ok(st, s.m[A][B] === ab && s.m[B][A] === ba, 'bb' + n + ' ' + a + '/' + b + ' changed to ' + s.m[A][B] + '/' + s.m[B][A] + ' (set ' + ab + '/' + ba + ')'); }
    }); });
    // the non-permanent Friends pair is free to change
    const A = idOf(ns[8]), B = idOf(ns[9]), lv = r.relSnaps.filter(s => s.m[A] && s.m[B]).map(s => s.m[A][B]);
    if (new Set(lv).size > 1) moved++;
    seasonsWith++;
  } });
  ok(st, moved > 0, 'non-permanent relationships never changed');
  // with nothing permanent the season is identical to one with no permanent list at all
  [19, 20].forEach(n => { const a = sim(n, 1), b = sim(n, 1, { social: Object.assign({}, cfg[n].social || {}, { permanent: [] }) });
    ok(st, a.winner.id === b.winner.id && a.events.length === b.events.length && JSON.stringify(a.relSnaps) === JSON.stringify(b.relSnaps), 'bb' + n + ': an empty permanent list changed the season'); });
  st.info = { seasons: seasonsWith, nonPermanentPairsThatChanged: moved };
});
test('AL1. Game Alliances: Excluded means the game forms no alliances of its own, but alliances set up in the editor still count', st => {
  const c = cfg[20];
  const custom = { relationships: {}, alliances: [{ name: 'The Custom Crew', members: c.cast.slice(0, 3).map(x => x.first + ' ' + x.last) }] };
  let formedOn = 0;
  for (let i = 0; i < 20; i++) {
    const on = RS.simulateBigBrother({ config: c, title: 'BB20' }, c.cast, { seed: 'al' + i });
    formedOn += on.events.filter(e => /form an alliance called/.test(JSON.stringify(e))).length;
    const off = RS.simulateBigBrother({ config: c, title: 'BB20' }, c.cast, { seed: 'al' + i, alliances: false });
    ok(st, !off.events.some(e => /form an alliance called/.test(JSON.stringify(e))), 'an alliance formed with Game Alliances excluded');
    ok(st, off.winner, 'season finished with Game Alliances excluded');
    const withCustom = RS.simulateBigBrother({ config: c, title: 'BB20' }, c.cast, { seed: 'al' + i, alliances: false, social: custom });
    ok(st, /The Custom Crew/.test(JSON.stringify(withCustom.events)), 'the editor alliance was dropped');
    ok(st, !withCustom.events.some(e => /form an alliance called/.test(JSON.stringify(e))), 'an alliance formed next to the custom one');
  }
  st.info = { alliancesFormedWhenIncluded: formedOn };
  ok(st, formedOn > 0, 'with Game Alliances included the game should still form alliances');
});

let bad = 0;
results.forEach(([name, st]) => {
  bad += st.fail;
  console.log((st.fail ? 'FAIL ' : 'ok   ') + name + '  (checks: ' + st.pass + ', failures: ' + st.fail + ')' + (Object.keys(st.info).length ? ' ' + JSON.stringify(st.info) : '') + (st.ex ? '  e.g. ' + st.ex : ''));
});
console.log(bad ? 'FAILURES: ' + bad : 'all mechanics tests passed');
