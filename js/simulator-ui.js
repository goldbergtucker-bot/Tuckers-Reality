/* ==========================================================================
   simulator-ui.js — the Big Brother simulator page.
   Left: season logo + week/event sidebar.  Centre: houseguests and results,
   PROCEED.  Right: site logo, news, save/load and menus.
   Progress (seed + position) is saved per season, so a refresh resumes.
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};
  var doc = global.document;
  var esc = function (s) { return RS.esc(s); };
  var Store = function () { return RS.Storage; };

  var S = {};   // page state

  /* ---------------- keys / persistence ---------------- */
  function key(k) { return 'bb.' + S.seasonId + '.' + k; }
  function castSig() {
    return RS.hashString(JSON.stringify(S.cast.map(function (c) { return [c.first, c.last, c.photo || '']; })) + '|' + JSON.stringify(S.options || {}) + '|' + JSON.stringify(S.social || {}) + '|' + JSON.stringify(S.toggles || {})).toString(36);
  }
  function saveProgress() {
    Store().set(key('progress'), { seed: S.seed, revealed: S.revealed, view: S.view, sig: castSig() });
    refreshSavedLine();
  }

  /* ---------------- cast resolution ---------------- */
  function placeholderCast(n) {
    var out = [];
    for (var i = 1; i <= n; i++) out.push({ first: 'Houseguest', last: String(i), photo: '' });
    return out;
  }
  function defaultCast() {
    var c = (S.config.cast || []).filter(function (x) { return x && x.first; });
    if (c.length >= 4) return c.map(function (x) { var o = { first: x.first, last: x.last || '', photo: x.photo || '', gender: x.gender || '' }; if (x.nick) o.nick = x.nick; return o; });
    return placeholderCast(Number(S.config.castSize) || 16);
  }
  function currentCast() {
    var custom = Store().get(key('cast'), null);
    if (custom && custom.length >= 4) { S.castSource = 'custom'; return custom; }
    S.castSource = (S.config.cast || []).length >= 4 ? 'default' : 'placeholder';
    return defaultCast();
  }

  /* ---------------- social settings ---------------- */
  function loadSocial() {
    var stored = Store().get(key('social'), null);
    S.socialSource = stored ? 'custom' : (S.config.social ? 'season' : 'none');
    S.social = stored || JSON.parse(JSON.stringify(S.config.social || {}));
    S.toggles = Store().get(key('toggles'), null) || { logic: true, events: true };
  }

  /* ---------------- simulate ---------------- */
  function simulate() {
    S.error = null;
    try {
      S.result = RS.simulateBigBrother({ config: S.config, title: S.entry.title }, S.cast,
        { seed: S.seed, format: S.options, social: S.social, logic: S.toggles.logic, events: S.toggles.events });
    } catch (e) {
      S.result = null;
      S.error = e.message;
    }
    if (S.result) {
      // like BrantSteele, the whole season is simulated up front and every page can be opened
      var last = S.result.events.length - 1;
      S.revealed = last;
      S.view = Math.max(0, Math.min(S.view || 0, last));
    }
  }
  function restart(newSeed, msg) {
    S.cast = currentCast();
    loadSocial();
    S.options = Store().get(key('options'), {}) || {};
    S.seed = newSeed ? RS.newSeed() : S.seed;
    S.view = 0; S.mode = 'event';
    simulate();
    saveProgress();
    S.flash = msg || '';
    render();
  }

  /* ---------------- rendering helpers ---------------- */
  function photoOf(h) {
    var fb = RS.placeholderPhoto(h.first, h.last);
    var src = RS.CastEditor.cleanPhoto(h.photo) || fb;
    return '<img class="photo" src="' + esc(src) + '" data-fallback="' + esc(fb) + '" alt="' + esc(h.name) + '" loading="lazy">';
  }
  function cardHtml(c) {
    var h = S.result.byId[c.id];
    return '<div class="hg' + (c.gray ? ' gray' : '') + (c.noName ? ' bare' : '') + '">' + photoOf(h) +
      (c.noName ? '' : '<div class="name">' + esc(h.name) + '</div>') +
      c.lines.map(function (l) { return '<div class="line ' + (l.cls || '') + '">' + esc(l.t) + '</div>'; }).join('') +
      '</div>';
  }
  function tieStr(r) {
    if (r.tallyLabel) return r.tallyLabel;
    return r.tie ? (r.tally[0] + 1) + '-*' + r.tally.slice(1).join('-') : r.tally.join('-');
  }
  function outIn(r, h) { return r.evicted === h || (r.evictedAll || []).indexOf(h) >= 0; }
  function evLabel(r, short) { return r.evictedLabel || (short ? shortName(r.evicted) : r.evicted.name); }

  function rowsHtml(cards) {
    var sizes = RS.rowSizes(cards.length, 6), i = 0, html = '<div class="hg-rows">';
    sizes.forEach(function (n) {
      html += '<div class="hg-row">' + cards.slice(i, i + n).map(cardHtml).join('') + '</div>';
      i += n;
    });
    return html + '</div>';
  }

  function tableOtherStats() {
    var hs = S.result.houseguests.slice().sort(function (a, b) { return a.placement - b.placement; });
    var html = '<div class="sim-table-wrap"><table class="sim-table"><tr><th>Houseguest</th><th>Place</th><th>HoH Wins</th><th>PoV Wins</th>' +
      '<th>Times Nominated</th><th>Saved by Veto</th><th>Eviction Votes Against</th><th>Veto Comps Played</th><th>Jury Votes</th></tr>';
    hs.forEach(function (h) {
      html += '<tr><td class="left">' + esc(h.name) + '</td><td>' + (h.placement === 1 ? 'Winner' : RS.ordinal(h.placement)) + '</td><td>' + h.stats.hoh +
        '</td><td>' + h.stats.pov + '</td><td>' + h.stats.noms + '</td><td>' + h.stats.saved + '</td><td>' + h.stats.votesAgainst +
        '</td><td>' + h.stats.vetoPlayed + '</td><td>' + (h.placement <= 2 && S.result.jurySize ? h.stats.juryVotes : '—') + '</td></tr>';
    });
    return html + '</table></div>';
  }
  // first names in the chart, unless two houseguests share one
  function shortName(h) {
    if (h.nick) return h.nick;
    var dup = S.result.houseguests.filter(function (x) { return x.first === h.first; }).length > 1;
    return dup ? h.name : h.first;
  }
  function tableVotingChart() {
    var R = S.result, rounds = R.rounds;
    var hs = R.houseguests.slice().sort(function (a, b) { return a.placement - b.placement; });
    var html = '<div class="sim-table-wrap"><table class="sim-table"><tr><th></th>' +
      rounds.map(function (r) { return '<th>' + esc(r.label) + '</th>'; }).join('') + '<th>Finale</th></tr>';
    hs.forEach(function (h) {
      html += '<tr><td class="left">' + esc(h.name) + '</td>';
      var out = false;
      rounds.forEach(function (r) {
        var cls = '', txt = '';
        if ((r.returned || []).indexOf(h) >= 0) out = false;
        if (out) { cls = 'out'; }
        else if (r.deepfake && r.dethroned === h) { cls = 'hoh'; txt = 'Dethroned HoH'; }
        else if (r.hoh === h || (r.hohs || []).indexOf(h) >= 0) { cls = 'hoh'; txt = r.final3 ? esc(shortName(r.evicted)) : r.deepfake === h ? 'Deepfake HOH' : (r.tallyLabel || 'Head of Household'); }
        else if (r.bb1 && r.voteLabels && r.voteLabels[h.id]) { txt = esc(r.voteLabels[h.id]); if (r.finalNoms.indexOf(h) >= 0) cls = 'nom'; }
        else if (r.finalNoms.indexOf(h) >= 0) { cls = 'nom'; txt = 'Nominated'; }
        else if (r.voteLabels && r.voteLabels[h.id]) txt = esc(r.voteLabels[h.id]);
        else if (r.votes[h.id]) txt = esc(shortName(r.votes[h.id]));
        if (outIn(r, h)) { out = true; cls = 'nom'; txt = 'Evicted'; }
        html += '<td class="' + cls + '">' + txt + '</td>';
      });
      var fin = h.placement <= 2 ? (h === R.winner ? 'Winner' : 'Runner Up') : (h.juror && h.juryVote ? esc(shortName(h.juryVote)) : '');
      html += '<td class="' + (h === R.winner ? 'win' : (!h.juror && h.placement > 2 ? 'out' : '')) + '">' + fin + '</td></tr>';
    });
    html += '<tr><td class="left">Evicted</td>' + rounds.map(function (r) {
      return '<td>' + esc(evLabel(r, true)) + '<br>' + tieStr(r) + '</td>';
    }).join('') + '<td>' + esc(shortName(R.winner)) + '<br>' + (R.jurySize ? R.winner.stats.juryVotes + '-' + R.runnerUp.stats.juryVotes : '') + '</td></tr>';
    if (rounds.some(function (r) { return r.bb1; })) return html + '</table></div><p class="event-text" style="font-weight:normal">Each cell shows the two houseguests nominated. Red cells were marked for banishment; the bottom row shows America\'s vote to banish.</p>';
    return html + '</table></div><p class="event-text" style="font-weight:normal">* = tie broken by the Head of Household' + (rounds.some(function (r) { return r.coup; }) ? ' (or the Coup d\'État holder)' : '') + '</p>';
  }
  function tableWeekSummary() {
    var html = '<div class="sim-table-wrap"><table class="sim-table"><tr><th>Week</th><th>Head of Household</th><th>Nominations</th><th>Veto Winner</th><th>Veto Used On</th><th>Final Nominees</th><th>Evicted</th></tr>';
    S.result.rounds.forEach(function (r) {
      if (r.final3) {
        html += '<tr><td>Final 3</td><td>' + esc(r.hoh.name) + '</td><td colspan="4">' + esc(r.finalNoms.map(function (x) { return x.name; }).join(', ')) +
          '</td><td>' + esc(r.evicted.name) + ' (1-0)</td></tr>';
        return;
      }
      html += '<tr><td>' + esc(r.label === 'DE' ? 'Double Eviction' : r.label.replace('Wk', 'Week')) + '</td><td>' + (r.deepfake ? esc(r.dethroned.name) + ' (Deepfake HOH: ' + esc(r.deepfake.name) + ')' : esc(r.hohLabel || r.hoh.name) + (r.dethroned ? ' (dethroned ' + esc(r.dethroned.name) + ')' : '')) + (r.coup ? ' (Coup d\'État: ' + esc(r.coup.name) + ')' : '') + '</td><td>' +
        esc((r.initialNoms || []).map(function (x) { return x.name; }).join(', ') || '—') + '</td><td>' + esc(r.povLabel || (r.pov ? r.pov.name : 'No Veto')) + '</td><td>' +
        ((r.savedList || (r.saved ? [r.saved] : [])).length ? esc((r.savedList || [r.saved]).map(function (x) { return x.name; }).join(', ')) : 'Not used') +
        '</td><td>' + esc(r.finalNoms.map(function (x) { return x.name; }).join(', ')) +
        '</td><td>' + esc(evLabel(r, false)) + ' (' + tieStr(r) + ')</td></tr>';
    });
    return html + '</table></div>';
  }

  /* Title box text: the page name (e.g. "Nomination Ceremony"); House Status pages show the week */
  function evHeading(ev) {
    if (ev.title) return ev.title;
    if (ev.type === 'houseStatus') return ev.heading;
    if (ev.type === 'twist') return 'The Twist';
    return ev.subtitle || ev.heading;
  }
  function eventHtml(idx) {
    var ev = S.result.events[idx];
    var html = '';
    if (idx === 0) {
      // Week 1 opening screen: "The Cast"
      html += '<div class="group-label">The Cast</div>';
      html += rowsHtml(S.result.houseguests.map(function (h) { return { id: h.id, lines: [] }; }));
      html += '<div class="sim-links">' +
        (S.castSource === 'custom' ? '<a data-sim-action="defaultcast">Use Default Cast</a><span class="sep">|</span>' : '') +
        '<a data-sim-action="editcast">Edit Cast</a><span class="sep">|</span><a data-sim-action="randomcast">Random Cast</a><span class="sep">|</span><a data-sim-action="advanced">Advanced Options</a><br>' +
        '<span class="note">Cast: ' + (S.castSource === 'custom' ? 'Custom' : S.castSource === 'default' ? 'Season Cast' : 'Placeholder Houseguests') +
        ' (' + S.cast.length + ')  ·  Jury: ' + (S.result.jurySize || 'None') + '  ·  Style: The simulator decides all outcomes.</span><br>' +
        '<a data-sim-action="social" data-mode="alliances">Alliances</a><span class="sep">|</span>' +
        '<a data-sim-action="social" data-mode="relationships">Relationships</a><span class="sep">|</span>' +
        '<a data-sim-action="social" data-mode="popularity">Popularity</a><span class="sep">|</span>' +
        '<a data-sim-action="social" data-mode="profiles">Profiles</a><br>' +
        'Logic: <a data-sim-action="toggle" data-toggle="logic">' + (S.toggles.logic ? 'Included' : 'Excluded') + '</a><span class="sep">|</span>' +
        'House Events: <a data-sim-action="toggle" data-toggle="events">' + (S.toggles.events ? 'Included' : 'Excluded') + '</a>' +
        (S.socialSource === 'custom' ? '<span class="sep">|</span><a data-sim-action="socialreset">Use Default Social Settings</a>' : '') +
        '</div>';
      if (S.castSource === 'placeholder') html += '<p class="event-text" style="font-weight:normal">This season\'s cast hasn\'t been added yet, so numbered placeholder houseguests are being used. Use Edit Cast or Random Cast to play with names now.</p>';
      return html;
    }
    if (ev.subtitle && ev.type !== 'houseStatus' && ev.subtitle !== evHeading(ev)) html += '<div class="group-label">' + esc(ev.subtitle) + '</div>';
    if (ev.compType) html += '<div class="comp-type">' + esc(ev.compType) + '</div>';
    if (ev.desc) html += '<div class="comp-desc">' + esc(ev.desc) + '</div>';
    ev.groups.forEach(function (g) {
      if (g.label) html += '<div class="group-label">' + esc(g.label) + '</div>';
      html += rowsHtml(g.hgs);
      if (g.note) html += '<div class="event-text event-note">' + [].concat(g.note).map(function (n) { return '<p>' + n + '</p>'; }).join('') + '</div>';
    });
    if (ev.type === 'otherStats') html += tableOtherStats();
    if (ev.type === 'votingChart') html += tableVotingChart();
    if (ev.type === 'weekSummary') html += tableWeekSummary();
    if (ev.text && ev.text.length) html += '<div class="event-text">' + ev.text.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>';
    return html;
  }

  /* ---------------- sidebar ---------------- */
  function weekNavHtml() {
    var R = S.result;
    if (!R) return '';
    var viewGroup = R.events[S.view].group;
    return R.groups.map(function (g, gi) {
      var first = g.events[0];
      var unlocked = first <= S.revealed;
      var isCurrent = S.mode === 'event' && gi === viewGroup;
      var expand = isCurrent || (g.kind === 'stats' && unlocked);
      var label = unlocked
        ? '<a class="wk' + (isCurrent ? ' current' : '') + '" data-go="' + first + '">' + esc(g.label) + '</a>'
        : '<span class="wk locked">' + esc(g.label) + '</span>';
      var evs = '';
      if (expand) {
        evs = '<div class="events">' + g.events.map(function (ei) {
          var ev = R.events[ei];
          var lbl = ei === 0 ? 'House Status' : ev.sidebar;
          if (ei > S.revealed) return '<span class="ev locked">' + esc(lbl) + '</span>';
          return '<a class="ev' + (S.mode === 'event' && ei === S.view ? ' current' : '') + '" data-go="' + ei + '">' + esc(lbl) + '</a>';
        }).join('') + '</div>';
      }
      return '<div class="wk-block">' + label + evs + '</div>';
    }).join('');
  }

  function savePanelHtml() {
    return '<div class="panel menu-panel" id="save-panel">' +
      '<div class="menu-text"><span class="saved-line">Saved: </span><span id="saved-flag" class="saved-no">No</span></div>' +
      '<a data-sim-action="save">Save Season</a>' +
      '<a data-sim-action="load">Load Season</a>' +
      '<a data-sim-action="saves">Your Seasons</a>' +
      '<a data-sim-action="relchart">Relationships</a>' +
      '<a data-sim-action="advanced">Advanced Options</a></div>';
  }
  function matchingSave() {
    var sig = castSig();
    return Store().listSaves().filter(function (s) { return s.season === S.seasonId && s.seed === S.seed && s.sig === sig; })[0] || null;
  }
  function refreshSavedLine() {
    var el = doc.getElementById('saved-flag');
    if (!el) return;
    var m = S.result && matchingSave();
    var yes = !!(m && m.view === S.view);
    el.textContent = yes ? 'Yes' : 'No';
    el.className = yes ? 'saved-yes' : 'saved-no';
  }

  /* ---------------- in-game Relationships chart (BrantSteele-style) ---------------- */
  var REL_CODE = { '-4': 'E', '-3': 'R', '-2': 'D', '-1': 'W', '0': '', '1': 'Fr', '2': 'F', '3': 'CF', '4': 'BF', '5': 'SM', '6': 'Fam', '7': 'Cr' };
  function relCls(v) {
    v = Number(v);
    return v === 5 ? 'rc-sm' : v === 6 ? 'rc-fam' : v === 7 ? 'rc-crush' : v <= -3 ? 'rc-bad2' : v < 0 ? 'rc-bad' : v >= 3 ? 'rc-good2' : v > 0 ? 'rc-good' : 'rc-neutral';
  }
  function relLabel(v) { return RS.relLevel(v).label; }
  function oneSided(a, b) {   // how a feels about b vs. how b feels about a
    if (a === 7 || b === 7) return true;
    if (a === 5 || a === 6 || b === 5 || b === 6) return false;
    return (a > 0 && b < 0) || (a < 0 && b > 0) || Math.abs(a - b) >= 2;
  }
  function relChartHtml() {
    var R = S.result, at = Math.min(S.view, S.revealed), snap = null;
    (R.relSnaps || []).forEach(function (s) { if (s.ev <= at) snap = s; });
    if (!snap) snap = (R.relSnaps || [])[0];
    if (!snap) return '<p class="event-text">No relationship data for this season.</p>';
    var ev = R.events[at], when = R.groups[ev.group].label + (at === 0 ? '' : ' — ' + (ev.sidebar || ''));
    var ids = R.houseguests.filter(function (h) { return snap.m[h.id]; }).map(function (h) { return h.id; });
    var nm = function (id) { return R.byId[id].name; };
    var thumb = function (id) {
      var h = R.byId[id], fb = RS.placeholderPhoto(h.first, h.last), src = RS.CastEditor.cleanPhoto(h.photo) || fb;
      return '<img class="thumb" src="' + esc(src) + '" data-fallback="' + esc(fb) + '" alt="' + esc(h.name) + '" title="' + esc(h.name) + '">';
    };
    var html = '<p class="help rel-when">How each houseguest feels about everyone else as of <b>' + esc(when) + '</b>. Relationships can be one-sided: a row shows how that houseguest feels about each person in the columns.' +
      (R.logic === false ? ' Logic is Excluded this season, so relationships don\'t affect any decisions.' : '') + '</p>';
    var pairs = [];
    ids.forEach(function (a, i) { ids.slice(i + 1).forEach(function (b) { if (oneSided(snap.m[a][b], snap.m[b][a])) pairs.push([a, b]); }); });
    var focus = S.relFocus && snap.m[S.relFocus] ? S.relFocus : '';
    html += '<div class="se-pickrow rel-pick"><a class="se-pick' + (focus ? '' : ' selected') + '" data-sim-action="relfocus" data-focus-id="" title="Whole house"><span class="rel-all">All</span></a>' +
      ids.map(function (id) { return '<a class="se-pick' + (id === focus ? ' selected' : '') + '" data-sim-action="relfocus" data-focus-id="' + esc(id) + '">' + thumb(id) + '</a>'; }).join('') + '</div>';
    if (focus) {
      var cards = ids.filter(function (id) { return id !== focus; }).map(function (id) {
        var out = snap.m[focus][id], back = snap.m[id][focus], os = oneSided(out, back);
        return { id: id, lines: [{ t: 'Feels: ' + relLabel(out), cls: 'rel-line ' + relCls(out) }, { t: 'Back: ' + relLabel(back), cls: 'rel-line ' + relCls(back) }].concat(os ? [{ t: 'One-sided', cls: 'rel-line rc-onesided' }] : []) };
      });
      html += '<div class="group-label">' + esc(nm(focus)) + '\'s Relationships</div>' + rowsHtml(cards);
      html += '<p class="help">"Feels" is how ' + esc(R.byId[focus].first) + ' feels about them. "Back" is how they feel about ' + esc(R.byId[focus].first) + '.</p>';
    } else {
      html += '<div class="rel-chart-wrap"><table class="rel-chart"><tr><th class="rc-corner">Feels &darr; about &rarr;</th>' + ids.map(function (id) { return '<th>' + thumb(id) + '</th>'; }).join('') + '</tr>' +
        ids.map(function (a) {
          return '<tr><th class="rc-row"><a data-sim-action="relfocus" data-focus-id="' + esc(a) + '">' + thumb(a) + '<span>' + esc(R.byId[a].first) + '</span></a></th>' + ids.map(function (b) {
            if (a === b) return '<td class="rc rc-self"></td>';
            var v = snap.m[a][b], os = oneSided(v, snap.m[b][a]);
            return '<td class="rc ' + relCls(v) + (os ? ' rc-one' : '') + '" title="' + esc(nm(a) + ' → ' + nm(b) + ': ' + relLabel(v) + (os ? ' (one-sided: ' + nm(b) + ' → ' + nm(a) + ': ' + relLabel(snap.m[b][a]) + ')' : '')) + '">' + REL_CODE[String(v)] + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</table></div>';
      html += '<p class="help rel-legend">' + RS.REL_LEVELS.map(function (l) { return '<span class="rc ' + relCls(l.v) + '">' + (REL_CODE[String(l.v)] || '&nbsp;') + '</span> ' + esc(l.label); }).join(' &nbsp; ') +
        ' &nbsp; <span class="rc rc-neutral rc-one">&nbsp;</span> One-sided</p>';
    }
    html += '<div class="group-label">One-Sided Relationships</div>';
    html += pairs.length ? '<div class="event-text rel-list">' + pairs.map(function (p) {
      return '<p>' + esc(nm(p[0])) + ' → ' + esc(nm(p[1])) + ': <span class="' + relCls(snap.m[p[0]][p[1]]) + '-t">' + esc(relLabel(snap.m[p[0]][p[1]])) + '</span> &nbsp;·&nbsp; ' +
        esc(nm(p[1])) + ' → ' + esc(nm(p[0])) + ': <span class="' + relCls(snap.m[p[1]][p[0]]) + '-t">' + esc(relLabel(snap.m[p[1]][p[0]])) + '</span></p>';
    }).join('') + '</div>' : '<p class="help">Right now every relationship in the house is mutual.</p>';
    return html + '<div class="sim-links"><a data-sim-action="back">Back to the Season</a></div>';
  }

  /* ---------------- other centre views ---------------- */
  function advancedHtml() {
    var f = RS.resolveBBFormat(S.config, S.options);
    var o = S.options || {};
    return '<div class="editor"><p class="help">These options override this season\'s rules in your browser only. ' +
      'Applying them starts the season over. Leave a box empty to use the season\'s own setting.</p>' +
      '<div class="form-grid">' +
      '<label>Simulation seed</label><input type="text" id="adv-seed" value="' + esc(S.seed) + '">' +
      '<label>Jury size</label><input type="number" id="adv-jury" min="0" max="' + (S.cast.length - 2) + '" value="' + esc(o.jurySize != null ? o.jurySize : '') + '" placeholder="' + esc(f.jurySize == null ? 'auto' : f.jurySize) + '">' +
      '<label>Veto players</label><input type="number" id="adv-veto" min="3" max="12" value="' + esc(o.vetoPlayers != null ? o.vetoPlayers : '') + '" placeholder="' + esc(f.vetoPlayers) + '">' +
      '<label>Double Eviction after week(s)</label><input type="text" id="adv-de" value="' + esc(o.doubleEvictions ? o.doubleEvictions.join(', ') : '') + '" placeholder="' + esc((f.doubleEvictions || []).join(', ') || 'none') + '">' +
      '<label>Luxury Comp week(s)</label><input type="text" id="adv-lux" value="' + esc(o.luxuryCompWeeks ? o.luxuryCompWeeks.join(', ') : '') + '" placeholder="' + esc((f.luxuryCompWeeks || []).join(', ') || 'none') + '">' +
      '<label>Final HoH parts (1 or 3)</label><input type="number" id="adv-fhoh" min="1" max="3" step="2" value="' + esc(o.finalHohParts != null ? o.finalHohParts : '') + '" placeholder="' + esc(f.finalHohParts) + '">' +
      '</div><div class="actions"><a data-sim-action="advapply">Apply &amp; Re-Simulate</a> | <a data-sim-action="advreset">Use Season Rules</a> | <a data-sim-action="back">Cancel</a></div></div>';
  }
  function savesHtml() {
    var saves = Store().listSaves();
    if (!saves.length) return '<p class="event-text" style="font-weight:normal">You haven\'t saved any seasons yet. Use <b>Save Season</b> to keep one.</p><div class="sim-links"><a data-sim-action="back">Back</a></div>';
    return '<div class="saves-list">' + saves.map(function (s) {
      var d = new Date(s.savedAt);
      var where = s.view >= (s.totalEvents || 1) - 1 ? 'Finished' : 'In progress';
      return '<div class="save"><div><div>' + esc(s.title) + '</div><div class="meta">' + esc(d.toLocaleString()) + ' · ' + where + ' · ' + esc(s.cast.length) + ' houseguests</div></div>' +
        '<div><a data-load-save="' + esc(s.id) + '">Load</a> | <a data-delete-save="' + esc(s.id) + '" style="color:var(--danger)">Delete</a></div></div>';
    }).join('') + '</div><div class="sim-links"><a data-sim-action="back">Back</a></div>';
  }

  /* ---------------- main render ---------------- */
  function render() {
    var left = doc.getElementById('left-col'), main = doc.getElementById('main');
    left.innerHTML = '<a class="panel logo-panel" href="show.html?show=' + encodeURIComponent(S.show.id) + '"><img src="' + esc(S.entry.logo) + '" alt="' + esc(S.entry.title) + '" data-fallback="' + esc(S.entry.logoFallback || S.index.sidebarLogo || 'assets/logos/coming-soon.svg') + '"></a>' +
      '<nav class="panel week-nav">' + weekNavHtml() + '</nav>';

    var heading = '', body = '';
    if (!S.result) {
      heading = 'Error';
      body = '<p class="event-text">This season could not be simulated: ' + esc(S.error || 'unknown error') + '</p><div class="sim-links"><a data-sim-action="editcast">Edit Cast</a><span class="sep">|</span><a data-sim-action="defaultcast">Use Default Cast</a></div>';
    } else if (S.mode === 'editCast') {
      heading = 'Edit Cast';
    } else if (S.mode === 'advanced') {
      heading = 'Advanced Options'; body = advancedHtml();
    } else if (S.mode === 'saves') {
      heading = 'Your Seasons'; body = savesHtml();
    } else if (S.mode === 'relchart') {
      heading = 'Relationships'; body = relChartHtml();
    } else if (S.mode === 'social') {
      heading = { alliances: 'Alliances', relationships: 'Relationships', popularity: 'Popularity', profiles: 'Profiles' }[S.socialMode];
    } else {
      heading = evHeading(S.result.events[S.view]);
      body = eventHtml(S.view);
    }
    var last = S.result ? S.result.events.length - 1 : 0;
    var proceed = '';
    if (S.result && S.mode === 'event') {
      proceed = S.view < last ? '<a class="proceed" data-sim-action="proceed">Proceed.</a>'
        : '<span class="proceed disabled">End of Season.</span><div class="sim-links"><a data-sim-action="resim">Re-Simulate</a></div>';
    }
    main.innerHTML = '<div class="title-stack"><div class="title-box">' + esc(S.entry.title) + '</div><div class="title-box">' + esc(heading) + '</div></div>' +
      (S.flash ? '<div class="flash">' + esc(S.flash) + '</div>' : '') +
      '<div id="view">' + body + '</div>' + proceed +
      '<div class="bottom-nav">' + RS.Nav.topNavHtml('sim', { seasonsHref: seasonsHref() }) + '</div>';
    if (S.result && S.mode === 'social') {
      RS.SocialEditor.render(doc.getElementById('view'), {
        mode: S.socialMode, cast: S.cast, social: S.social,
        onMode: function (m) {
          S.socialMode = m;
          var tb = doc.querySelectorAll('#main .title-stack .title-box')[1];
          if (tb) tb.textContent = { alliances: 'Alliances', relationships: 'Relationships', popularity: 'Popularity', profiles: 'Profiles' }[m];
        },
        onSave: function (social) { Store().set(key('social'), social); restart(true, 'Settings saved. The season has been re-simulated.'); },
        onCancel: function () { S.mode = 'event'; S.flash = ''; render(); }
      });
    }
    if (S.result && S.mode === 'editCast') {
      RS.CastEditor.render(doc.getElementById('view'), {
        cast: S.cast, min: 4, max: 24,
        specials: ((S.config && S.config.cast) || []).map(function (c) { return c.special || ''; }),
        onSave: function (cast) { Store().set(key('cast'), cast); restart(true, 'New cast saved. The season has been re-simulated.'); },
        onCancel: function () { S.mode = 'event'; S.flash = ''; render(); },
        onDefault: function () { Store().remove(key('cast')); restart(true, 'Default cast restored.'); }
      });
    }
    refreshSavedLine();
  }
  function seasonsHref() { return 'show.html?show=' + encodeURIComponent(S.show.id); }

  /* ---------------- actions ---------------- */
  function go(idx) {
    if (!S.result || idx > S.revealed || idx < 0) return;
    S.mode = 'event'; S.view = idx; S.flash = '';
    saveProgress(); render();
    global.scrollTo(0, 0);
  }
  function proceed() {
    if (!S.result) return;
    var last = S.result.events.length - 1;
    if (S.mode !== 'event') { S.mode = 'event'; render(); return; }
    if (S.view < last) S.view++;
    S.flash = '';
    saveProgress(); render();
    global.scrollTo(0, 0);
  }
  function randomCast() {
    var size = S.cast.length;
    var pool = (RS.BB_CAST_POOL || []).concat(S.config.cast || []);
    var seen = {}, uniq = [];
    pool.forEach(function (p) { var k = (p.first + ' ' + (p.last || '')).toLowerCase(); if (!seen[k] && p.first) { seen[k] = 1; uniq.push(p); } });
    var picks = RS.makeRng(RS.newSeed()).shuffle(uniq).slice(0, size).map(function (p) { return { first: p.first, last: p.last || '', photo: p.photo || '' }; });
    var n = picks.length;
    while (picks.length < size) picks.push({ first: 'Houseguest', last: String(++n), photo: '' });
    Store().set(key('cast'), picks);
    restart(true, 'Random cast generated from the cast pool.');
  }
  function saveSeason() {
    var existing = matchingSave(), saves = Store().listSaves();
    if (existing) {
      saves.forEach(function (s) { if (s.id === existing.id) { s.revealed = S.revealed; s.totalEvents = S.result.events.length; s.view = S.view; s.savedAt = new Date().toISOString(); } });
      Store().set('saves', saves);
    } else {
      Store().addSave({
        show: S.show.id, season: S.seasonId, title: S.entry.title, seed: S.seed, sig: castSig(),
        cast: S.cast, castSource: S.castSource, options: S.options, social: S.social, socialSource: S.socialSource, toggles: S.toggles,
        revealed: S.revealed, view: S.view,
        totalEvents: S.result.events.length
      });
    }
    S.flash = 'Season saved.'; render();
  }
  function applySave(save) {
    if (save.castSource === 'custom') Store().set(key('cast'), save.cast); else Store().remove(key('cast'));
    Store().set(key('options'), save.options || {});
    S.cast = currentCast();
    if (save.castSource === 'placeholder' || save.castSource === 'default') S.cast = save.cast; // keep saved names even if defaults changed
    S.options = save.options || {};
    if (save.socialSource === 'custom') Store().set(key('social'), save.social); else Store().remove(key('social'));
    Store().set(key('toggles'), save.toggles || { logic: true, events: true });
    loadSocial();
    S.seed = save.seed; S.revealed = save.revealed; S.view = save.view; S.mode = 'event';
    simulate(); saveProgress();
    S.flash = 'Loaded saved season from ' + new Date(save.savedAt).toLocaleString() + '.';
    render();
  }
  function parseWeeks(v) {
    return String(v || '').split(/[\s,]+/).map(Number).filter(function (n) { return n > 0 && n < 40; });
  }
  function applyAdvanced() {
    var o = {};
    var jury = doc.getElementById('adv-jury').value, veto = doc.getElementById('adv-veto').value;
    var de = doc.getElementById('adv-de').value, lux = doc.getElementById('adv-lux').value, fh = doc.getElementById('adv-fhoh').value;
    if (jury !== '') o.jurySize = Math.max(0, Math.min(S.cast.length - 2, parseInt(jury, 10) || 0));
    if (veto !== '') o.vetoPlayers = Math.max(3, Math.min(12, parseInt(veto, 10) || 6));
    if (de.trim() !== '') o.doubleEvictions = parseWeeks(de);
    if (lux.trim() !== '') o.luxuryCompWeeks = parseWeeks(lux);
    if (fh !== '') o.finalHohParts = Number(fh) === 1 ? 1 : 3;
    Store().set(key('options'), o);
    var seed = doc.getElementById('adv-seed').value.trim();
    S.options = o;
    S.cast = currentCast();
    loadSocial();
    S.seed = seed || RS.newSeed();
    S.revealed = 0; S.view = 0; S.mode = 'event';
    simulate(); saveProgress();
    S.flash = 'Advanced options applied.'; render();
  }

  function onClick(e) {
    var t = e.target.closest ? e.target.closest('[data-sim-action],[data-go],[data-load-save],[data-delete-save]') : null;
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-go')) return go(Number(t.getAttribute('data-go')));
    if (t.hasAttribute('data-load-save')) {
      var sv = Store().getSave(t.getAttribute('data-load-save'));
      if (!sv) return;
      if (sv.season === S.seasonId && sv.show === S.show.id) return applySave(sv);
      global.location.href = 'simulator.html?show=' + encodeURIComponent(sv.show) + '&season=' + encodeURIComponent(sv.season) + '&load=' + encodeURIComponent(sv.id);
      return;
    }
    if (t.hasAttribute('data-delete-save')) { Store().deleteSave(t.getAttribute('data-delete-save')); render(); return; }
    var a = t.getAttribute('data-sim-action');
    switch (a) {
      case 'proceed': return proceed();
      case 'resim': return restart(true, 'Season re-simulated.');
      case 'editcast': S.mode = 'editCast'; S.flash = ''; render(); global.scrollTo(0, 0); return;
      case 'randomcast': return randomCast();
      case 'defaultcast': Store().remove(key('cast')); return restart(true, 'Default cast restored.');
      case 'advanced': S.mode = 'advanced'; S.flash = ''; render(); global.scrollTo(0, 0); return;
      case 'social': S.mode = 'social'; S.socialMode = t.getAttribute('data-mode'); S.flash = ''; render(); global.scrollTo(0, 0); return;
      case 'toggle': {
        var tg = t.getAttribute('data-toggle'); S.toggles[tg] = !S.toggles[tg];
        Store().set(key('toggles'), S.toggles);
        return restart(true, (tg === 'logic' ? 'Logic ' : 'House events ') + (S.toggles[tg] ? 'included.' : 'excluded.') + ' The season has been re-simulated.');
      }
      case 'socialreset': Store().remove(key('social')); return restart(true, 'Default social settings restored.');
      case 'advapply': return applyAdvanced();
      case 'advreset': Store().remove(key('options')); return restart(false, 'Season rules restored.');
      case 'saves': S.mode = 'saves'; S.flash = ''; render(); global.scrollTo(0, 0); return;
      case 'relchart': if (!S.result) return; S.mode = 'relchart'; S.relFocus = ''; S.flash = ''; render(); global.scrollTo(0, 0); return;
      case 'relfocus': S.mode = 'relchart'; S.relFocus = t.getAttribute('data-focus-id') || ''; render(); return;
      case 'back': S.mode = 'event'; S.flash = ''; render(); return;
      case 'save': if (S.result) saveSeason(); return;
      case 'load': {
        var mine = Store().listSaves().filter(function (s) { return s.season === S.seasonId && s.show === S.show.id; });
        if (!mine.length) { S.flash = 'You have no saved ' + S.entry.title + ' seasons yet.'; render(); return; }
        return applySave(mine[0]);
      }
    }
  }

  /* ---------------- boot ---------------- */
  RS.pages = RS.pages || {};
  RS.pages.simulator = function () {
    var p = RS.params();
    var show = RS.findShow(p.show || 'big-brother');
    var main = doc.getElementById('main');
    function fail(msg) {
      RS.Nav.renderChrome({ variant: 'home' });
      main.innerHTML = '<div class="title-box">Simulator</div><p class="notice" style="text-align:center">' + msg + '</p>';
    }
    if (!show) return fail('Unknown show. <a href="index.html">Choose a simulator</a>.');
    if (show.simulator !== 'big-brother') return fail(esc(show.label || show.name + ' Simulator') + ' is coming soon. <a href="show.html?show=' + encodeURIComponent(show.id) + '">Back to seasons</a>.');

    RS.loadScript(show.seasonIndex).then(function () {
      var index = RS.seasonIndexes[show.id];
      var entry = index && index.seasons.filter(function (s) { return s.id === p.season; })[0];
      if (!entry) return fail('Season not found. <a href="show.html?show=' + encodeURIComponent(show.id) + '">Choose a season</a>.');
      return Promise.all([
        RS.loadScript('data/big-brother/defaults.js'),
        RS.loadScript('data/big-brother/cast-pool.js'),
        RS.loadScript(entry.config)
      ]).then(function () {
        var config = RS.seasonConfigs[show.id + '/' + entry.id];
        if (!config) return fail('This season\'s configuration file (' + esc(entry.config) + ') could not be loaded.');
        S = { show: show, index: index, entry: entry, seasonId: entry.id, config: config, mode: 'event', flash: '' };
        doc.title = entry.title + ' — ' + RS.Nav.siteName();

        RS.Nav.renderChrome({ variant: 'sim', rightExtra: savePanelHtml(), seasonsHref: seasonsHref() });
        doc.addEventListener('click', onClick);

        // ?load=<saveId> from "Your Seasons" on another season's page
        if (p.load) {
          var sv = Store().getSave(p.load);
          if (global.history && global.history.replaceState) global.history.replaceState(null, '', 'simulator.html?show=' + encodeURIComponent(show.id) + '&season=' + encodeURIComponent(entry.id));
          if (sv && sv.season === entry.id) return applySave(sv);
        }

        S.cast = currentCast();
        S.options = Store().get(key('options'), {}) || {};
        loadSocial();
        var prog = Store().get(key('progress'), null);
        if (prog && prog.sig === castSig()) {
          S.seed = prog.seed; S.revealed = prog.revealed; S.view = prog.view;
        } else {
          S.seed = RS.newSeed(); S.revealed = 0; S.view = 0;
        }
        simulate();
        saveProgress();
        render();
      });
    });
  };
})(window);
