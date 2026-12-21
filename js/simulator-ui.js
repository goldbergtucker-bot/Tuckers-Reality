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
    Store().set(key('progress'), { seed: S.seed, revealed: S.revealed, view: S.view, sig: castSig(), frozen: !!S.frozen });
    refreshSavedLine();
  }
  // A season opened from a season file is shown exactly as stored instead of being re-simulated. It stays that
  // way after a refresh, until the season is re-simulated (new cast, settings, Re-Simulate, another save...).
  function setFrozen(result, store, version) {
    S.frozen = true; S.frozenVersion = version || null; S.result = result; S.error = null;
    var last = result.events.length - 1;
    S.revealed = last; S.view = Math.max(0, Math.min(S.view || 0, last));
    if (store) Store().set(key('frozen'), { sig: castSig(), seed: S.seed, v: version || null, data: RS.SeasonShare.packResult(result) });
  }
  function unfreeze() {
    S.frozen = false; S.frozenVersion = null;
    Store().remove(key('frozen'));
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
    unfreeze();
    S.error = null;
    try {
      S.result = RS.simulateBigBrother({ config: S.config, title: S.entry.title }, S.cast,
        { seed: S.seed, format: S.options, social: S.social, logic: S.toggles.logic, events: S.toggles.events, alliances: S.toggles.alliances !== false });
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
        'House Events: <a data-sim-action="toggle" data-toggle="events">' + (S.toggles.events ? 'Included' : 'Excluded') + '</a><span class="sep">|</span>' +
        'Game Alliances: <a data-sim-action="toggle" data-toggle="alliances" title="When excluded, the game never forms alliances on its own; only the alliances you set up under Alliances are used.">' + (S.toggles.alliances !== false ? 'Included' : 'Excluded') + '</a>' +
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
    var perm = {};
    (R.permanentPairs || []).forEach(function (p) { perm[p[0] + '|' + p[1]] = perm[p[1] + '|' + p[0]] = 1; });
    var isPerm = function (a, b) { return !!perm[a + '|' + b]; };
    var focus = S.relFocus && snap.m[S.relFocus] ? S.relFocus : '';
    html += '<div class="se-pickrow rel-pick"><a class="se-pick' + (focus ? '' : ' selected') + '" data-sim-action="relfocus" data-focus-id="" title="Whole house"><span class="rel-all">All</span></a>' +
      ids.map(function (id) { return '<a class="se-pick' + (id === focus ? ' selected' : '') + '" data-sim-action="relfocus" data-focus-id="' + esc(id) + '">' + thumb(id) + '</a>'; }).join('') + '</div>';
    if (focus) {
      var cards = ids.filter(function (id) { return id !== focus; }).map(function (id) {
        var out = snap.m[focus][id], back = snap.m[id][focus], os = oneSided(out, back);
        return { id: id, lines: [{ t: 'Feels: ' + relLabel(out), cls: 'rel-line ' + relCls(out) }, { t: 'Back: ' + relLabel(back), cls: 'rel-line ' + relCls(back) }].concat(os ? [{ t: 'One-sided', cls: 'rel-line rc-onesided' }] : [])
          .concat(isPerm(focus, id) ? [{ t: 'Permanent', cls: 'rel-line rc-permanent' }] : []) };
      });
      html += '<div class="group-label">' + esc(nm(focus)) + '\'s Relationships</div>' + rowsHtml(cards);
      html += '<p class="help">"Feels" is how ' + esc(R.byId[focus].first) + ' feels about them. "Back" is how they feel about ' + esc(R.byId[focus].first) + '.</p>';
    } else {
      html += '<div class="rel-chart-wrap"><table class="rel-chart"><tr><th class="rc-corner">Feels &darr; about &rarr;</th>' + ids.map(function (id) { return '<th>' + thumb(id) + '</th>'; }).join('') + '</tr>' +
        ids.map(function (a) {
          return '<tr><th class="rc-row"><a data-sim-action="relfocus" data-focus-id="' + esc(a) + '">' + thumb(a) + '<span>' + esc(R.byId[a].first) + '</span></a></th>' + ids.map(function (b) {
            if (a === b) return '<td class="rc rc-self"></td>';
            var v = snap.m[a][b], os = oneSided(v, snap.m[b][a]), pm = isPerm(a, b);
            return '<td class="rc ' + relCls(v) + (os ? ' rc-one' : '') + (pm ? ' rc-perm' : '') + '" title="' + esc(nm(a) + ' → ' + nm(b) + ': ' + relLabel(v) + (os ? ' (one-sided: ' + nm(b) + ' → ' + nm(a) + ': ' + relLabel(snap.m[b][a]) + ')' : '') + (pm ? ' (permanent)' : '')) + '">' + REL_CODE[String(v)] + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</table></div>';
      html += '<p class="help rel-legend">' + RS.REL_LEVELS.map(function (l) { return '<span class="rc ' + relCls(l.v) + '">' + (REL_CODE[String(l.v)] || '&nbsp;') + '</span> ' + esc(l.label); }).join(' &nbsp; ') +
        ' &nbsp; <span class="rc rc-neutral rc-one">&nbsp;</span> One-sided' +
        ((R.permanentPairs || []).length ? ' &nbsp; <span class="rc rc-neutral rc-perm">&nbsp;</span> Permanent' : '') + '</p>';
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
      var n = s.cast && s.cast.length ? s.cast.length + ' houseguests' : '';
      return '<div class="save"><div><div>' + esc(s.title) + '</div><div class="meta">' + esc(d.toLocaleString()) + ' · ' + where + (n ? ' · ' + esc(n) : '') +
        (s.exact ? ' · Exact copy' : '') + '</div></div>' +
        '<div class="save-actions"><a data-load-save="' + esc(s.id) + '">Load</a> | <a data-share-save="' + esc(s.id) + '">Code &amp; File</a> | <a data-delete-save="' + esc(s.id) + '" style="color:var(--danger)">Delete</a></div></div>';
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
    } else if (S.mode === 'share') {
      heading = S.share && S.share.justSaved ? 'Season Saved' : 'Code & File'; body = shareHtml();
    } else if (S.mode === 'load') {
      heading = 'Load Season'; body = loadHtml();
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
      (S.flash ? '<div class="flash' + (S.flashError ? ' flash-error' : '') + '">' + esc(S.flash) + '</div>' : '') +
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
    if (S.mode === 'share') fillShareCode();
    if (S.mode === 'load') {
      var fi = doc.getElementById('load-file');
      if (fi) fi.addEventListener('change', function () { if (fi.files && fi.files[0]) openFile(fi.files[0]); });
    }
    refreshSavedLine();
    S.flashError = false;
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
  /* ---------------- saving, codes and files ---------------- */
  function say(msg, isError) { S.flash = msg; S.flashError = !!isError; }
  function saveSeason() {
    if (!Store().available) {
      say('This browser isn\'t letting the site store anything (a private window, maybe), so the save would be lost when you close the page. Use the season code or season file below instead.', true);
      S.share = { save: currentRecipe(), current: true, justSaved: false }; S.mode = 'share'; render(); return;
    }
    var existing = matchingSave(), saves = Store().listSaves(), rec = null, ok;
    var exact = S.frozen ? RS.SeasonShare.packResult(S.result) : null;   // a season opened from a file is kept exactly
    var version = S.frozen ? S.frozenVersion : RS.ENGINE_VERSION;
    if (existing) {
      saves.forEach(function (sv) {
        if (sv.id !== existing.id) return;
        sv.revealed = S.revealed; sv.totalEvents = S.result.events.length; sv.view = S.view; sv.savedAt = new Date().toISOString();
        sv.engineVersion = version; if (exact) sv.exact = exact;
        rec = sv;
      });
      ok = Store().set('saves', saves);
      if (!ok && exact) { delete rec.exact; ok = Store().set('saves', saves); if (ok) exact = 'dropped'; }
    } else {
      var fields = currentRecipe();
      fields.engineVersion = version;
      if (exact) fields.exact = exact;
      rec = Store().addSave(fields);
      if (!rec && exact) { delete fields.exact; rec = Store().addSave(fields); if (rec) exact = 'dropped'; }
      ok = !!rec;
    }
    if (!ok) {
      say('The season couldn\'t be saved because this browser\'s storage for the site is full. Delete some saves in Your Seasons, or keep this one with the season code or file below.', true);
      S.share = { save: currentRecipe(), current: true, justSaved: false };
    } else {
      var notes = [];
      if (exact === 'dropped') notes.push('Browser storage is too full to keep an exact copy, so download the season file to keep it exactly.');
      if (Store().lastDropped) notes.push('You had more than ' + Store().MAX_SAVES + ' saves, so the oldest ' + (Store().lastDropped === 1 ? 'one was' : Store().lastDropped + ' were') + ' removed.');
      Store().lastDropped = 0;
      say(notes.join(' '), exact === 'dropped');
      S.share = { save: rec, current: true, justSaved: true };
    }
    S.mode = 'share'; render(); global.scrollTo(0, 0);
  }
  // everything needed to rebuild the season on view right now
  function currentRecipe() {
    return {
      show: S.show.id, season: S.seasonId, title: S.entry.title, seed: S.seed, sig: castSig(),
      cast: S.cast, castSource: S.castSource, options: S.options, social: S.social, socialSource: S.socialSource, toggles: S.toggles,
      revealed: S.revealed, view: S.view, totalEvents: S.result.events.length,
      engineVersion: S.frozen ? S.frozenVersion : RS.ENGINE_VERSION, savedAt: new Date().toISOString()
    };
  }
  function shareHtml() {
    var sh = S.share || {}, sv = sh.save || {};
    var where = sh.justSaved ? '<p class="event-text share-lead">This season is saved in <a data-sim-action="saves">Your Seasons</a> on this device. To open it on another device or send it to a friend, use the code or the file.</p>'
      : '<p class="event-text share-lead">' + esc(sv.title || S.entry.title) + (sv.savedAt && !sh.current ? ', saved ' + esc(new Date(sv.savedAt).toLocaleString()) : '') + '</p>';
    return '<div class="share-box">' + where +
      '<h4>Season Code</h4>' +
      '<textarea id="share-code" class="share-code" readonly rows="3">Making code…</textarea>' +
      '<div class="sim-links"><a data-sim-action="copycode">Copy Code</a><span id="share-status" class="share-status"></span></div>' +
      '<p class="help">Paste this code into <b>Load Season</b> on any device to rebuild the season. If the simulator gets updated, a code made before the update may play out a little differently.</p>' +
      '<h4>Season File</h4>' +
      '<div class="sim-links"><a data-sim-action="downloadfile">Download Season File</a></div>' +
      '<p class="help">A season file keeps the whole season exactly as it is, even after simulator updates. Open it with <b>Load Season</b>.</p>' +
      '</div><div class="sim-links"><a data-sim-action="back">Back to the Season</a><span class="sep">|</span><a data-sim-action="saves">Your Seasons</a></div>';
  }
  function fillShareCode() {
    var sh = S.share; if (!sh || !sh.save) return;
    RS.SeasonShare.encodeCode(sh.save).then(function (code) {
      var ta = doc.getElementById('share-code');
      if (ta && S.share === sh) { ta.value = code; ta.addEventListener('focus', function () { ta.select(); }); }
    }, function () {
      var ta = doc.getElementById('share-code');
      if (ta) ta.value = 'A code couldn\'t be made in this browser. Use the season file instead.';
    });
  }
  function copyCode() {
    var ta = doc.getElementById('share-code'), st = doc.getElementById('share-status');
    if (!ta || ta.value.indexOf('TR') !== 0) return;
    RS.SeasonShare.copy(ta.value, ta).then(function (ok) {
      if (st) st.textContent = ok ? ' Copied!' : ' Select the code and copy it.';
      if (!ok) { ta.focus(); ta.select(); }
    });
  }
  function downloadFile() {
    var sh = S.share; if (!sh || !sh.save) return;
    var st = doc.getElementById('share-status');
    seasonFileFor(sh).then(function (text) {
      RS.SeasonShare.download(RS.SeasonShare.fileName(sh.save.title, sh.save.savedAt), text);
      if (st) st.textContent = '';
    }, function (e) { say('The season file couldn\'t be made: ' + e.message, true); render(); });
  }
  // the season file for a save: the season on screen, a stored exact copy, or the save rebuilt from its recipe
  function seasonFileFor(sh) {
    var SS = RS.SeasonShare, sv = sh.save;
    if (sh.current && S.result) return Promise.resolve(SS.fileText(sv, S.result));
    if (sv.exact) return Promise.resolve(SS.fileText(sv, SS.unpackResult(sv.exact)));
    return configFor(sv.season).then(function (cfg) {
      var cast = sv.cast && sv.cast.length ? sv.cast : (cfg.cast || []).filter(function (x) { return x && x.first; });
      var social = sv.socialSource === 'custom' && sv.social ? sv.social : JSON.parse(JSON.stringify(cfg.social || {}));
      var tg = sv.toggles || { logic: true, events: true };
      var r = RS.simulateBigBrother({ config: cfg, title: sv.title }, cast, { seed: sv.seed, format: sv.options || {}, social: social, logic: tg.logic, events: tg.events, alliances: tg.alliances !== false });
      return SS.fileText(sv, r);
    });
  }
  function configFor(seasonId) {
    if (seasonId === S.seasonId) return Promise.resolve(S.config);
    var entry = S.index.seasons.filter(function (x) { return x.id === seasonId; })[0];
    if (!entry) return Promise.reject(new Error('that season isn\'t on this site any more.'));
    return RS.loadScript(entry.config).then(function () { return RS.seasonConfigs[S.show.id + '/' + entry.id]; });
  }
  function loadHtml() {
    var mine = Store().listSaves().filter(function (sv) { return sv.season === S.seasonId && sv.show === S.show.id; });
    return '<div class="share-box">' +
      '<h4>Paste a Season Code</h4>' +
      '<textarea id="load-code" class="share-code" rows="3" placeholder="TR1-…"></textarea>' +
      '<div class="sim-links"><a data-sim-action="loadcode">Load Code</a></div>' +
      '<h4>Or Open a Season File</h4>' +
      '<div class="sim-links"><label class="file-pick">Choose Season File<input type="file" id="load-file" accept=".json,application/json"></label></div>' +
      '<h4>Or Pick a Saved Season</h4>' +
      (mine.length ? '<div class="saves-list">' + mine.slice(0, 5).map(function (sv) {
        return '<div class="save"><div><div>' + esc(sv.title) + '</div><div class="meta">' + esc(new Date(sv.savedAt).toLocaleString()) + (sv.exact ? ' · Exact copy' : '') + '</div></div><div><a data-load-save="' + esc(sv.id) + '">Load</a></div></div>';
      }).join('') + '</div>' : '<p class="help">You have no saved ' + esc(S.entry.title) + ' seasons on this device yet.</p>') +
      '<div class="sim-links"><a data-sim-action="saves">All of Your Seasons</a></div>' +
      '</div><div class="sim-links"><a data-sim-action="back">Back to the Season</a></div>';
  }
  function openCode() {
    var ta = doc.getElementById('load-code'), code = ta ? ta.value.trim() : '';
    if (!code) { say('Paste a season code first.', true); render(); return; }
    RS.SeasonShare.decodeCode(code).then(function (sv) {
      if (sv.show !== S.show.id) throw new Error('That code is for a different simulator.');
      if (sv.season !== S.seasonId) return goImport({ kind: 'code', save: sv }, sv.season);
      applySave(sv, 'code');
    }).catch(function (e) { say(e.message, true); render(); var t2 = doc.getElementById('load-code'); if (t2) t2.value = code; });
  }
  function openFile(file) {
    var reader = new global.FileReader();
    reader.onload = function () {
      var f;
      try { f = RS.SeasonShare.readFile(String(reader.result)); } catch (e) { say(e.message, true); render(); return; }
      if (f.save.show !== S.show.id) { say('That file is for a different simulator.', true); render(); return; }
      if (f.save.season !== S.seasonId) return goImport({ kind: 'file', text: String(reader.result) }, f.save.season);
      applyFile(f);
    };
    reader.onerror = function () { say('That file couldn\'t be read.', true); render(); };
    reader.readAsText(file);
  }
  // a code or file for another season: hand it to that season's page
  function goImport(pending, seasonId) {
    if (!S.index.seasons.some(function (x) { return x.id === seasonId; })) { say('That season isn\'t on this site.', true); render(); return; }
    if (!Store().set('pendingImport', pending)) { say('This browser couldn\'t hand the season to its page. Open ' + seasonId.toUpperCase() + ' first, then load it there.', true); render(); return; }
    global.location.href = 'simulator.html?show=' + encodeURIComponent(S.show.id) + '&season=' + encodeURIComponent(seasonId) + '&import=1';
  }
  function applyRecipe(save) {
    if (save.castSource === 'custom' && save.cast && save.cast.length) Store().set(key('cast'), save.cast); else Store().remove(key('cast'));
    Store().set(key('options'), save.options || {});
    S.cast = currentCast();
    if ((save.castSource === 'placeholder' || save.castSource === 'default') && save.cast && save.cast.length) S.cast = save.cast; // keep saved names even if defaults changed
    S.options = save.options || {};
    if (save.socialSource === 'custom' && save.social) Store().set(key('social'), save.social); else Store().remove(key('social'));
    Store().set(key('toggles'), save.toggles || { logic: true, events: true });
    loadSocial();
    S.seed = save.seed; S.revealed = save.revealed || 0; S.view = save.view || 0; S.mode = 'event';
  }
  function versionNote(save) {
    if (save.engineVersion === RS.ENGINE_VERSION) return '';
    return ' It was made with an older version of the simulator, so it may play out a little differently than it did before. (Season files always show a season exactly as it was.)';
  }
  function applySave(save, how) {
    applyRecipe(save);
    var exact = false;
    if (save.exact) { try { setFrozen(RS.SeasonShare.unpackResult(save.exact), true, save.engineVersion); exact = true; } catch (e) { exact = false; } }
    if (!exact) simulate();
    saveProgress();
    say((how === 'code' ? 'Season loaded from the code.' : 'Loaded saved season from ' + new Date(save.savedAt).toLocaleString() + '.') + (exact ? '' : versionNote(save)));
    render(); global.scrollTo(0, 0);
  }
  function applyFile(f) {
    applyRecipe(f.save);
    setFrozen(f.result, true, f.save.engineVersion);
    saveProgress();
    say('Season opened from the file, exactly as it was saved.');
    render(); global.scrollTo(0, 0);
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
    var t = e.target.closest ? e.target.closest('[data-sim-action],[data-go],[data-load-save],[data-delete-save],[data-share-save]') : null;
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-share-save')) {
      var shs = Store().getSave(t.getAttribute('data-share-save'));
      if (!shs) return;
      S.share = { save: shs, current: false, justSaved: false }; S.mode = 'share'; S.flash = ''; render(); global.scrollTo(0, 0); return;
    }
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
        var tg = t.getAttribute('data-toggle'); S.toggles[tg] = S.toggles[tg] === false;   // a setting that's never been changed counts as Included
        Store().set(key('toggles'), S.toggles);
        if (tg === 'alliances') return restart(true, S.toggles[tg] ? 'The game will form its own alliances again. The season has been re-simulated.' :
          'The game will no longer form alliances on its own; only the alliances you set up under Alliances are used. The season has been re-simulated.');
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
      case 'load': S.mode = 'load'; S.flash = ''; render(); global.scrollTo(0, 0); return;
      case 'loadcode': return openCode();
      case 'copycode': return copyCode();
      case 'downloadfile': return downloadFile();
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

        // ?import=1: a season code or file loaded on another season's page
        if (p.import) {
          var pend = Store().get('pendingImport', null);
          Store().remove('pendingImport');
          if (global.history && global.history.replaceState) global.history.replaceState(null, '', 'simulator.html?show=' + encodeURIComponent(show.id) + '&season=' + encodeURIComponent(entry.id));
          if (pend && pend.kind === 'code' && pend.save && pend.save.season === entry.id) return applySave(pend.save, 'code');
          if (pend && pend.kind === 'file') {
            try { var pf = RS.SeasonShare.readFile(pend.text); if (pf.save.season === entry.id) return applyFile(pf); } catch (e) { /* fall through to a normal start */ }
          }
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
        // a season opened from a file stays exactly as it was across refreshes
        var fz = prog && prog.frozen && prog.sig === castSig() ? Store().get(key('frozen'), null) : null;
        var thawed = false;
        if (fz && fz.seed === S.seed && fz.sig === castSig()) {
          try { setFrozen(RS.SeasonShare.unpackResult(fz.data), false, fz.v); thawed = true; } catch (e) { thawed = false; }
        }
        if (!thawed) simulate();
        saveProgress();
        render();
      });
    });
  };
})(window);
