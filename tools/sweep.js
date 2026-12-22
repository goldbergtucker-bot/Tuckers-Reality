// Full rules sweep for every Big Brother season: node tools/sweep.js [runsPerSeason] [lo-hi]
global.window = global;
global.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} } };
const fs = require('fs'), path = require('path');
const load = f => eval(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
load('js/app.js'); load('js/simulator-engine.js'); load('data/big-brother/defaults.js');
const RS = global.RealitySim;
const N = +process.argv[2] || 200;
const [lo, hi] = (process.argv[3] || '1-24').split('-').map(Number);
const found = {};
function bad(n, k, ex) { const key = 'bb' + n + ' ' + k; found[key] = found[key] || { count: 0, ex }; found[key].count++; }

for (let n = lo; n <= hi; n++) {
  load('data/big-brother/bb' + n + '-config.js');
  const c = RS.seasonConfigs['big-brother/bb' + n];
  for (let i = 0; i < N; i++) {
    const opts = [{ seed: 'a' + i }, { seed: 'b' + i, logic: false }, { seed: 'c' + i, events: false }][i % 3];
    let r;
    try { r = RS.simulateBigBrother({ config: c, title: 'Big Brother ' + n }, c.cast, opts); }
    catch (e) { bad(n, 'CRASH ' + e.message, opts.seed); continue; }
    const hs = r.houseguests, byId = r.byId, nm = h => h ? h.first + ' ' + h.last : '-';
    const blob = JSON.stringify(r.events);
    // ---- text quality
    const textBits = [];
    r.events.forEach(e => { (e.text || []).forEach(t => textBits.push(t)); (e.groups || []).forEach(g => [].concat(g.note || []).forEach(t => textBits.push(t)));
      ['title', 'sidebar', 'subtitle', 'desc'].forEach(k => e[k] && textBits.push(String(e[k]))); });
    textBits.forEach(t => {
      if (/undefined|NaN|\[object|\bnull\b/.test(t)) bad(n, 'bad token in text', t.slice(0, 140));
      if (/\b1 votes\b|\b1 nominees\b|\b1 houseguests\b|\b1 apples are\b/.test(t)) bad(n, 'plural with 1', t.slice(0, 140));
      if (/ ,|[^.]\.\.(?!\.)| \.(?!\.)|  /.test(t.replace(/<[^>]+>/g, ''))) bad(n, 'punctuation/spacing', t.slice(0, 140));
      if (/\b(\w+) \1\b/i.test(t.replace(/<[^>]+>/g, '')) && !/\b(that that|had had|is is)\b/.test(t)) { const m = t.match(/\b(\w+) \1\b/i); if (!/^\d+$/.test(m[1]) && !/^(ha|bye|no|so|very|knock|go|ho)$/i.test(m[1])) bad(n, 'repeated word "' + m[0] + '"', t.slice(0, 140)); }
    });
    r.events.forEach((e, ix) => {
      if (!e.sidebar) bad(n, 'event missing title/sidebar', e.type + '#' + ix);
      (e.groups || []).forEach(g => (g.hgs || []).forEach(cd => { if (!cd || (cd.id && !byId[cd.id])) bad(n, 'card with unknown houseguest', e.sidebar); }));
    });
    // ---- placements / jury / finale
    const size = hs.length;
    const pl = hs.map(h => h.placement).sort((a, b) => a - b).join();
    if (pl !== Array.from({ length: size }, (_, k) => k + 1).join()) bad(n, 'placements not 1..' + size, pl);
    if (hs.filter(h => h.active).length !== 0 && !c.format?.style) { /* fine: finalists may remain active */ }
    if (r.winner && r.winner.placement !== 1) bad(n, 'winner placement', r.winner.placement);
    if (r.runnerUp && r.runnerUp.placement !== 2) bad(n, 'runner-up placement', r.runnerUp.placement);
    const jurors = hs.filter(h => h.juror);
    if (jurors.length !== r.jurySize) bad(n, 'juror count', jurors.length + ' vs ' + r.jurySize);
    if (c.format?.style !== 'bb1') {
      const jv = jurors.filter(j => j.juryVote);
      if (jv.length && jv.length !== jurors.length) bad(n, 'some jurors missing a vote', jv.length + '/' + jurors.length);
      jv.forEach(j => { if (j.juryVote !== r.winner && j.juryVote !== r.runnerUp) bad(n, 'juror voted for a non-finalist', nm(j) + '->' + nm(j.juryVote)); });
      const wv = jv.filter(j => j.juryVote === r.winner).length, lv = jv.filter(j => j.juryVote === r.runnerUp).length;
      if (jv.length && wv <= lv && !/America(?:'s)? (?:vote|Vote)|America casts the deciding vote/.test(blob)) bad(n, 'winner did not get more jury votes', wv + '-' + lv);
      jurors.forEach(j => { if (j.placement <= 2) bad(n, 'finalist marked as juror', nm(j)); });
      // jurors are the most recent evictees
      const nonFinal = hs.filter(h => h.placement > 2).sort((a, b) => a.placement - b.placement);
      const expected = nonFinal.slice(0, r.jurySize).map(h => h.id).sort().join();
      if (r.jurySize && expected !== jurors.map(h => h.id).sort().join() && !/void|Void|walk|Walk|expelled|America's Favorite/.test(blob) && !c.special?.juryVoid)
        bad(n, 'jury is not the last ' + r.jurySize + ' evictees', jurors.map(nm).join(', '));
    }
    // ---- rounds
    let prev = null;
    const evictedSoFar = new Set();
    const out = new Set();   // evicted and not (yet) returned, as of the current round
    r.rounds.forEach((rd, ri) => {
      const tag = (rd.label || ('Wk ' + rd.week));
      (rd.returned || []).forEach(h => h && out.delete(h.id));
      if (rd.cancelled || rd.bb1 || c.format?.style === 'bb1') { prev = rd; [].concat(rd.evictedAll || rd.evicted || []).forEach(e => e && out.add(e.id)); return; }
      const noms = rd.finalNoms || [];
      const ev = [].concat(rd.evictedAll || rd.evicted || []);
      // ---- nominee counts and eligibility
      const normal = !rd.final3 && !rd.couple && !rd.headToHead && !rd.evictedLabel && rd.label !== 'Night 1' && rd.label !== 'Accomplice' && rd.tallyLabel !== 'Competition';
      if (normal && rd.hoh && noms.length < 2 && ev.length) bad(n, 'fewer than 2 final nominees', tag + ': ' + noms.map(nm).join(', '));
      if (noms.length !== new Set(noms.map(h => h && h.id)).size) bad(n, 'same houseguest on the block twice', tag);
      [['HoH', [rd.hoh]], ['nominee', noms], ['initial nominee', rd.initialNoms || []], ['Veto player', rd.povPlayers || []], ['replacement', rd.replList || []], ['Veto winner', [rd.pov]]].forEach(([what, list]) =>
        (list || []).forEach(h => { if (h && out.has(h.id)) bad(n, 'evicted houseguest is a ' + what, tag + ' ' + nm(h)); }));
      if (rd.pov && (rd.initialNoms || []).indexOf(rd.pov) >= 0 && noms.indexOf(rd.pov) >= 0 && rd.saved && rd.saved !== rd.pov && !rd.coVeto && !((c.twists || []).some(t => /Golden Power of Veto/.test(t.title || '') && rd.week < t.week)))   // BB3: the Silver Veto can't be used on its holder bad(n, 'nominated Veto holder saved someone else instead', tag + ' ' + nm(rd.pov));
      if (rd.votes) { const vs = Object.keys(rd.votes); vs.forEach(v => { if (out.has(v)) bad(n, 'evicted houseguest voted (timeline)', tag + ' ' + nm(byId[v])); }); }
      if (rd.besties && normal) {
        // BB24: the HoH nominates whole sets, and a replacement after a set is saved is a whole set too (or every eligible member of one)
        const setOf = h => rd.besties.find(s => s.indexOf(h) >= 0);
        const repl = rd.replList || [];
        if (repl.length === 1 && (setOf(repl[0]) || []).filter(x => x !== rd.hoh && noms.indexOf(x) < 0 && x !== rd.pov).length > 0 && setOf(repl[0]).every(x => x === repl[0] || !out.has(x.id)))
          bad(n, 'Festie Bestie replacement is only part of a set', tag + ' ' + nm(repl[0]));
      }
      ev.forEach(e => e && out.add(e.id));
      if (rd.hoh && !rd.final3 && !rd.couple && noms.indexOf(rd.hoh) >= 0) bad(n, 'HoH on the block', tag);
      if (rd.hoh2 && noms.indexOf(rd.hoh2) >= 0 && !rd.dethroned) bad(n, 'second HoH on the block', tag);
      if (rd.saved && noms.indexOf(rd.saved) >= 0 && !(rd.savedList && rd.savedList.length > 1) && !rd.coup && !/uses the Coup/.test(blob)) bad(n, 'vetoed nominee still on the block', tag + ' ' + nm(rd.saved));
      if (rd.replacement && rd.pov && rd.replacement === rd.pov) bad(n, 'veto holder named as replacement', tag + ' ' + nm(rd.pov));
      if (rd.replacement && rd.replacement === rd.hoh) bad(n, 'HoH named as replacement', tag);
      ev.forEach(e => {
        if (!e) return;
        if (evictedSoFar.has(e.id) && !(rd.returned && rd.returned.length) && !/re-enters|returns|Battle Back|back in the game|back into the house/i.test(blob)) bad(n, 'houseguest evicted twice', tag + ' ' + nm(e));
        evictedSoFar.add(e.id);
        if (e === rd.hoh && !rd.final3) bad(n, 'HoH evicted', tag + ' ' + nm(e));
      });
      if (rd.votes && !rd.final3 && !rd.couple) {
        const special = rd.evictedLabel || rd.headToHead || rd.label === 'Night 1' && rd.tallyLabel === 'Competition';
        Object.keys(rd.votes).forEach(vid => {
          const v = byId[vid], t = rd.votes[vid];
          if (!v) { bad(n, 'vote from unknown id', vid); return; }
          if (noms.indexOf(v) >= 0 && rd.label !== 'Accomplice') bad(n, 'nominee voted', tag + ' ' + nm(v));   // BB27: both Accomplice suspects vote
          if (v === rd.hoh && !rd.tie && !rd.houseVoteIncludesHoh) bad(n, 'HoH cast a regular vote', tag + ' ' + nm(v));
          if (t && noms.indexOf(t) < 0 && !special) bad(n, 'vote for a non-nominee', tag + ' ' + nm(v) + '->' + nm(t));
          if (ev[0] && v.placement > ev[0].placement && !(rd.returned && rd.returned.indexOf(v) >= 0)) {
            // voter left the game before this evictee - only allowed if voter came back later
            if (!/re-enters|returns|Battle Back|back in the game|back into the house/i.test(blob)) bad(n, 'evicted houseguest voted', tag + ' ' + nm(v));
          }
        });
        if (!special && ev.length === 1 && noms.length > 1 && !/nullif|eliminates this vote|Halting|Ring of|Identity Theft|Nightmare|Chaos|Panic|Hex|vote is void/i.test(blob)) {
          const cnt = {}; Object.values(rd.votes).forEach(t => t && (cnt[t.id] = (cnt[t.id] || 0) + 1));
          const max = Math.max(0, ...noms.map(x => cnt[x.id] || 0));
          if ((cnt[ev[0].id] || 0) < max && !rd.tie) bad(n, 'evictee did not have the most votes', tag + ' ' + nm(ev[0]));
          if (noms.indexOf(ev[0]) < 0) bad(n, 'evictee was not a final nominee', tag + ' ' + nm(ev[0]));
        }
      }
      // outgoing HoH can't win the next HoH (BB26: after a Deepfake HOH week, both the Deepfake HOH and the dethroned HoH may play)
      if (prev && rd.hoh && !rd.final3 && !prev.final3 && prev.hoh && rd.hoh === prev.hoh && prev.label !== 'Night 1' && !prev.deepfake && !rd.deepfake && !(rd.interrogation && !rd.interrogation.caught) && !prev.cancelled && !prev.couple && !/Coin of Destiny/.test(blob))
        bad(n, 'outgoing HoH won again', tag + ' ' + nm(rd.hoh));
      if (prev && rd.hoh && prev.hoh2 && rd.hoh === prev.hoh2 && !rd.final3) bad(n, 'outgoing co-HoH won again', tag + ' ' + nm(rd.hoh));
      prev = rd;
    });
    // ---- week pages: Have-Nots never include the HoH of that week
    r.groups.forEach(g => {
      const evs = g.events.map(ix => r.events[ix]);
      const hohIds = new Set();
      evs.forEach(e => { if (e.type === 'hoh' || /HoH Competition|Head of Household/.test(e.sidebar)) (e.groups || []).forEach(gr => (gr.hgs || []).forEach(cd => { if ((cd.lines || []).some(l => /^HoH$|Head of Household/.test(l.t || ''))) hohIds.add(cd.id); })); });
      const wk = +((g.label || '').match(/^Week (\d+)$/) || [])[1];
      r.rounds.filter(rd => rd.week === wk && !rd.de).forEach(rd => { rd.hoh && hohIds.add((rd.deepfake || (rd.interrogation && !rd.interrogation.caught) ? rd.dethroned : rd.hoh).id); rd.hoh2 && hohIds.add(rd.hoh2.id); });
      evs.filter(e => e.type === 'haveNots').forEach(e => (e.groups || []).forEach(gr => (gr.hgs || []).forEach(cd => {
        if (hohIds.has(cd.id) && !/Coin of Destiny/.test(blob) && (cd.lines || []).some(l => /Have-Not/.test(l.t || ''))) bad(n, 'HoH is a Have-Not', g.label + ' ' + nm(byId[cd.id]));
      })));
      // duplicate sidebar entries inside one week
      const seen = {};
      evs.forEach(e => { seen[e.sidebar] = (seen[e.sidebar] || 0) + 1; });
      Object.keys(seen).forEach(s => { if (seen[s] > 1 && !/^(House Status|House Events)$/.test(s)) bad(n, 'duplicate page "' + s + '" in one week', g.label); });
    });
  }
}
const keys = Object.keys(found).sort();
keys.forEach(k => console.log(k.padEnd(60), String(found[k].count).padStart(5), ' e.g.', String(found[k].ex).slice(0, 150)));
console.log('issue types:', keys.length);
