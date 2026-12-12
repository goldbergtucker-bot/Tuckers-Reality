// BB23 twist stress test: node tools/test-bb23.js
global.window = global;
global.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} } };
const fs = require('fs'), path = require('path');
const load = f => eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
load('js/app.js'); load('js/simulator-engine.js'); load('data/big-brother/defaults.js'); load('data/big-brother/bb23-config.js');
const RS = global.RealitySim, c = RS.seasonConfigs['big-brother/bb23'];
let fails = 0; const cnt = {}; const inc = k => cnt[k] = (cnt[k] || 0) + 1;
function check(ok, m) { if (!ok) { fails++; if (fails < 15) console.log('FAIL', m); } }
const N = 400;
for (let i = 0; i < N; i++) {
  for (const opts of [{ seed: 's' + i }, { seed: 'l' + i, logic: false }, { seed: 'e' + i, events: false }]) {
    let r;
    try { r = RS.simulateBigBrother({ config: c, title: 'Big Brother 23' }, c.cast, opts); } catch (e) { check(false, e.stack); continue; }
    const pl = r.houseguests.map(h => h.placement).sort((a, b) => a - b).join();
    check(pl === Array.from({ length: 16 }, (_, k) => k + 1).join(), 'placements ' + pl);
    check(r.houseguests.filter(h => h.juror).length === 9, 'jury 9');
    check(r.groups.filter(g => g.kind === 'de').length === 2, 'two DEs');
    check(r.rounds.length === 14, 'rounds ' + r.rounds.length);
    r.rounds.forEach(rd => {
      if (rd.final3) return;
      check(!rd.finalNoms.includes(rd.hoh), 'hoh nominated wk' + rd.week);
      Object.keys(rd.votes).forEach(v => check(v !== rd.hoh.id && !rd.finalNoms.some(n => n.id === v), 'bad voter'));
      check(rd.finalNoms.length >= 2, 'noms count');
      if (rd.finalNoms.length === 3) inc('threeNomsFinal');
      if (rd.thirdNominee) inc('thirdNominee');
      if (rd.dethroned) inc('coinDethrone');
      if (rd.savedList && rd.savedList.length > 1) inc('twoVetoesUsed');
    });
    const ev = t => r.events.filter(e => e.type === t);
    const allText = JSON.stringify(r.events.map(e => [e.text, e.groups.map(g => [g.label, g.note])]));
    check(!/undefined|NaN/.test(allText), 'undefined/NaN in text');
    ev('pov').forEach(e => { const d = e.groups.find(g => g.label === 'Veto Derby Winners'); check(!d || d.hgs.length <= 1, 'more than one derby veto'); });
    r.rounds.forEach(rd => { if (!rd.final3 && rd.pov) {
      if (rd.initialNoms.includes(rd.pov) ) check((rd.savedList || []).includes(rd.pov) || rd.finalNoms.includes(rd.pov) === false, 'nominee winner did not save self');
      else if (rd.pov !== rd.hoh) { inc('nonNomVetoHolder'); if ((rd.savedList || []).length) inc('nonNomVetoUsed'); }
    } });
    ev('doubleOrNothing').forEach(e => inc(/accepts and wins/.test(e.text.join()) ? 'DoN won' : /accepts and loses/.test(e.text.join()) ? 'DoN lost' : 'DoN rejected'));
    if (ev('vetoDerby').some(e => /bets on/.test(e.text.join()))) inc('derby bets');
    if (ev('pov').some(e => /also earn a Power of Veto/.test(e.text.join()))) inc('derby veto earned');
    if (ev('choppingBlock').some(e => /new nominee/.test(e.text.join()))) inc('roulette used');
    if (ev('coinOfDestiny').some(e => /calls/.test(e.text.join()))) inc('coin played');
    ev('wildcard').forEach(e => check(e.groups[0].hgs.length >= 1, 'wildcard competitors'));
    { const seenW = {}; ev('wildcard').forEach(e => e.groups[0].hgs.forEach(h => { check(!seenW[h.id], 'wildcard played twice'); seenW[h.id] = 1; })); }
    // four Wildcards, unless no vulnerable team has anyone left who hasn't played one (each houseguest plays once)
    check(ev('wildcard').length >= 3 && ev('wildcard').length <= 4, 'four wildcards');
    // team draft: 4 teams of 4 with 2 men 2 women
    const t = ev('teams')[0];
    check(t && t.groups.length === 4 && t.groups.every(g => g.hgs.length === 4), 'teams 4x4');
    const caps = ev('captains')[0].groups.map(g => g.hgs.find(x => x.lines.length)).map(x => r.byId[x.id].gender);
    check(caps.filter(x => x === 'm').length === 2 && caps.filter(x => x === 'f').length === 2, 'captains 2m/2f ' + caps);
    t.groups.forEach(g => { const m = g.hgs.filter(x => r.byId[x.id].gender === 'm').length; check(m === 2, 'gender split ' + m); });
  }
}
console.log('fails', fails); console.log(Object.fromEntries(Object.entries(cnt).map(([k, v]) => [k, (100 * v / (3 * N)).toFixed(0) + '%'])));
process.exit(fails ? 1 : 0);
