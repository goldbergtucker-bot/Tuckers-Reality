/* ==========================================================================
   social-editor.js — the Alliances, Relationships, Popularity and Profiles
   screens reached from the cast page. They edit a draft copy of the season's
   social settings; "Save & Re-Simulate" hands it back to the simulator.

   social = {
     profiles:      { "First Last": { physical, mental, endurance, social, strategy, loyalty } },  // 1-10
     popularity:    { "First Last": 1-10 },
     relationships: { "A Name|B Name": -4..6,          // mutual (key from RealitySim.relKey)
                      "A Name>B Name": -4..7 },        // one-way: how A feels about B (RealitySim.relDirKey)
     permanent:     [ "A Name|B Name", ... ],          // pairs (RealitySim.relKey) whose relationship never changes
     alliances:     [ { name, members: ["First Last", ...], loyalty: 1-10 } ]
   }
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};
  var esc = function (s) { return RS.esc(s); };

  function relClass(v) {
    v = Number(v) || 0;
    return v === 7 ? 'rel-crush' : v === 5 ? 'rel-sm' : v === 6 ? 'rel-fam' : v <= -3 ? 'rel-bad2' : v < 0 ? 'rel-bad' : v >= 3 ? 'rel-good2' : v > 0 ? 'rel-good' : '';
  }
  function clone(o) { return JSON.parse(JSON.stringify(o || {})); }
  function nameOf(c) { return (String(c.first || '').trim() + ' ' + String(c.last || '').trim()).trim(); }
  function photo(c, cls) {
    var fb = RS.placeholderPhoto(c.first, c.last);
    var src = (RS.CastEditor && RS.CastEditor.cleanPhoto(c.photo)) || fb;
    return '<img class="' + (cls || 'photo') + '" src="' + esc(src) + '" data-fallback="' + esc(fb) + '" alt="' + esc(nameOf(c)) + '">';
  }
  function options(list, current) {
    return list.map(function (o) {
      var v = typeof o === 'object' ? o.v : o, l = typeof o === 'object' ? o.label : o;
      return '<option value="' + v + '"' + (String(v) === String(current) ? ' selected' : '') + '>' + esc(l) + '</option>';
    }).join('');
  }
  function rows(cardsHtml) {
    var sizes = RS.rowSizes(cardsHtml.length, 6), i = 0, h = '<div class="hg-rows">';
    sizes.forEach(function (n) { h += '<div class="hg-row">' + cardsHtml.slice(i, i + n).join('') + '</div>'; i += n; });
    return h + '</div>';
  }
  /* keep only entries for houseguests that are in the current cast */
  function prune(social, names) {
    var ok = {}; names.forEach(function (n) { ok[n] = 1; });
    var out = { profiles: {}, popularity: {}, relationships: {}, alliances: [], permanent: [] };
    Object.keys(social.profiles || {}).forEach(function (n) { if (ok[n]) out.profiles[n] = social.profiles[n]; });
    Object.keys(social.popularity || {}).forEach(function (n) { if (ok[n]) out.popularity[n] = Number(social.popularity[n]); });
    Object.keys(social.relationships || {}).forEach(function (k) {
      var p = k.indexOf('>') >= 0 ? k.split('>') : k.split('|');
      if (ok[p[0]] && ok[p[1]] && (Number(social.relationships[k]) || k.indexOf('>') >= 0)) out.relationships[k] = Number(social.relationships[k]) || 0;
    });
    var seenPerm = {};
    (social.permanent || []).forEach(function (k) {
      var p = String(k).split('|');
      if (p.length === 2 && ok[p[0]] && ok[p[1]] && p[0] !== p[1] && !seenPerm[k]) { seenPerm[k] = 1; out.permanent.push(k); }
    });
    if (!out.permanent.length) delete out.permanent;
    (social.alliances || []).forEach(function (al) {
      var m = (al.members || []).filter(function (n) { return ok[n]; });
      if (m.length >= 2) out.alliances.push({ name: al.name, members: m, loyalty: Number(al.loyalty) || 6 });
    });
    return out;
  }

  var HELP = {
    profiles: 'Each houseguest has six stats from 1 to 10. Physical, Mental and Endurance decide who wins those kinds of competitions. Social drives house events and jury appeal. Strategy makes a houseguest target bigger threats. Loyalty makes them stick to their alliances. Reset All to Neutral sets every stat to 5 for everyone; Reset to Defaults brings back each houseguest\'s own stats.',
    popularity: 'Popularity (1–10) is how well the audience and house see each houseguest. Unpopular houseguests are nominated more often and have a harder time with the jury. Popularity rises and falls with house events, and very unpopular houseguests trigger their own events.',
    relationships: 'Click a houseguest to see their relationships. "Feels" is how they feel about each person. There are 9 levels from Enemies to Best Friends, plus Showmance and Family. Leave "Mutual" ticked for a relationship that goes both ways, or untick it to set how the other person feels back, for one-sided relationships like a Crush or a friendship that isn\'t returned. Friends protect each other and enemies target each other. Showmances and family almost always stick together. Relationships keep changing during the season unless you tick "Permanent": a permanent relationship stays exactly as set, both ways, for the whole season, and nothing in the house can change it. Open Relationships in the right-hand menu during a season to see the chart.',
    alliances: 'Alliances protect their members in nominations, Veto decisions and votes. Loyalty (1–10) is how reliably members stick together. Nominating an ally lowers an alliance\'s loyalty, and it can fall apart. New alliances can also form during the season.'
  };

  var SocialEditor = {
    prune: prune,
    /* opts: { mode, cast, social, onSave(social), onCancel(), onReset() } */
    render: function (el, opts) {
      var cast = opts.cast.slice().sort(function (a, b) { return nameOf(a).localeCompare(nameOf(b), undefined, { numeric: true }); });
      var names = cast.map(nameOf);
      var byName = {}; cast.forEach(function (c) { byName[nameOf(c)] = c; });
      var draft = prune(clone(opts.social), names);
      draft.permanent = draft.permanent || [];
      function isPerm(a, b) { return draft.permanent.indexOf(RS.relKey(a, b)) >= 0; }
      function setPerm(a, b, on) {
        var k = RS.relKey(a, b), i = draft.permanent.indexOf(k);
        if (on && i < 0) draft.permanent.push(k);
        if (!on && i >= 0) draft.permanent.splice(i, 1);
      }
      var mode = opts.mode;
      var focus = names[0];
      var newAl = { name: '', loyalty: 6, members: {} };
      var msg = '';

      function footer(extra) {
        return '<div class="actions">' + (extra || '') + '<a data-se="save">Save &amp; Re-Simulate</a> | <a data-se="cancel">Cancel</a></div>';
      }

      function viewProfiles() {
        var h = '<div class="sim-table-wrap"><table class="sim-table se-table"><tr><th></th><th>Houseguest</th>' +
          RS.BB_STATS.map(function (s) { return '<th>' + s.label + '</th>'; }).join('') + '</tr>';
        cast.forEach(function (c) {
          var n = nameOf(c), p = RS.bbProfile(n, draft.profiles[n]);
          h += '<tr><td>' + photo(c, 'thumb') + '</td><td class="left">' + esc(n) + '</td>' + RS.BB_STATS.map(function (s) {
            return '<td><select data-prof="' + esc(n) + '" data-stat="' + s.key + '">' + options(RS.POP_LEVELS, p[s.key]) + '</select></td>';
          }).join('') + '</tr>';
        });
        return h + '</table></div>' + footer('<a data-se="randomize">Randomize All</a> | <a data-se="neutral">Reset All to Neutral</a> | <a data-se="reset">Reset to Defaults</a><br>');
      }

      function viewPopularity() {
        var cards = cast.map(function (c) {
          var n = nameOf(c), v = draft.popularity[n] != null ? draft.popularity[n] : 5;
          return '<div class="hg">' + photo(c) + '<div class="name">' + esc(n) + '</div>' +
            '<select data-pop="' + esc(n) + '">' + options(RS.POP_LEVELS, v) + '</select></div>';
        });
        return rows(cards) + footer('<a data-se="randomize">Randomize All</a> | <a data-se="reset">Reset All to 5</a><br>');
      }

      function relCountText() {
        var keys = Object.keys(draft.relationships), one = {};
        keys.forEach(function (k) { if (k.indexOf('>') >= 0) { var p = k.split('>'); one[RS.relKey(p[0], p[1])] = 1; } });
        var mutual = keys.filter(function (k) { return k.indexOf('|') >= 0 && !one[k]; }).length, ones = Object.keys(one).length;
        var np = draft.permanent.length, total = names.length * (names.length - 1) / 2;
        return (mutual + ones) + ' relationship' + (mutual + ones === 1 ? '' : 's') + ' set across the house' + (ones ? ' (' + ones + ' one-sided)' : '') + '. Everything else is Neutral. ' +
          (np === 0 ? 'No relationships are permanent.' : np >= total ? 'Every relationship is permanent.' : np + ' relationship' + (np === 1 ? ' is' : 's are') + ' permanent.');
      }
      var MUTUAL_LEVELS = RS.REL_LEVELS.filter(function (l) { return !l.oneWay; });
      var ONEWAY_LEVELS = RS.REL_LEVELS.filter(function (l) { return l.v !== 5; });
      function isMutual(a, b) { var r = draft.relationships; return !(RS.relDirKey(a, b) in r) && !(RS.relDirKey(b, a) in r); }
      function setMutual(a, b, v) {
        var r = draft.relationships; delete r[RS.relDirKey(a, b)]; delete r[RS.relDirKey(b, a)];
        if (v === 7) v = 5;
        if (v) r[RS.relKey(a, b)] = v; else delete r[RS.relKey(a, b)];
      }
      function setOneWay(a, b, out, back) {
        var r = draft.relationships; delete r[RS.relKey(a, b)];
        if (out === 6 || back === 6) return setMutual(a, b, 6);   // family is always mutual
        r[RS.relDirKey(a, b)] = out; r[RS.relDirKey(b, a)] = back;
      }
      function viewRelationships() {
        var pick = cast.map(function (c) {
          var n = nameOf(c);
          return '<a class="se-pick' + (n === focus ? ' selected' : '') + '" data-focus="' + esc(n) + '" title="' + esc(n) + '">' + photo(c, 'thumb') + '</a>';
        }).join('');
        var cards = cast.filter(function (c) { return nameOf(c) !== focus; }).map(function (c) {
          var n = nameOf(c), mutual = isMutual(focus, n);
          var v = RS.relLevelFor(draft.relationships, focus, n), back = RS.relLevelFor(draft.relationships, n, focus);
          return '<div class="hg se-rel">' + photo(c) + '<div class="name">' + esc(n) + '</div>' +
            '<div class="se-rel-lbl">Feels</div><select class="' + relClass(v) + '" data-rel="' + esc(n) + '">' + options(mutual ? MUTUAL_LEVELS : ONEWAY_LEVELS, v) + '</select>' +
            '<label class="se-mutual"><input type="checkbox" data-rel-mutual="' + esc(n) + '"' + (mutual ? ' checked' : '') + '> Mutual</label>' +
            '<label class="se-mutual se-perm"><input type="checkbox" data-rel-perm="' + esc(n) + '"' + (isPerm(focus, n) ? ' checked' : '') + '> Permanent</label>' +
            (mutual ? '' : '<div class="se-rel-lbl">Back</div><select class="' + relClass(back) + '" data-rel-back="' + esc(n) + '">' + options(ONEWAY_LEVELS, back) + '</select>') +
            '</div>';
        });
        return '<div class="se-pickrow">' + pick + '</div>' +
          '<div class="group-label">' + esc(focus) + '\'s Relationships</div>' + rows(cards) +
          '<p class="help" id="se-rel-count">' + relCountText() + '</p>' +
          footer('<a data-se="randomize">Randomize All</a> | <a data-se="reset">Reset All to Neutral</a><br>' +
            '<a data-se="perm-all">Make All Permanent</a> | <a data-se="perm-none">Make None Permanent</a><br>');
      }

      function viewAlliances() {
        var h = '';
        if (!draft.alliances.length) h += '<p class="help">No pre-season alliances yet. Alliances can still form during the season.</p>';
        draft.alliances.forEach(function (al, i) {
          h += '<div class="se-alliance"><div class="se-al-head">' + esc(al.name) + ' <span class="se-dim">· Loyalty ' +
            '<select data-al-loyalty="' + i + '">' + options(RS.POP_LEVELS, al.loyalty) + '</select></span> · <a class="row-btn" data-al-remove="' + i + '">Remove</a></div>' +
            '<div class="se-al-members">' + al.members.map(function (n) {
              return '<span class="se-mini">' + photo(byName[n], 'thumb') + '<span>' + esc(n) + '</span></span>';
            }).join('') + '</div></div>';
        });
        h += '<div class="se-new"><div class="group-label">Create an Alliance</div>' +
          '<div class="form-grid"><label>Alliance name</label><input type="text" id="se-al-name" maxlength="40" value="' + esc(newAl.name) + '" placeholder="e.g. The Six Shooters">' +
          '<label>Loyalty</label><select id="se-al-loyalty">' + options(RS.POP_LEVELS, newAl.loyalty) + '</select></div>' +
          '<p class="help">Click houseguests to add them (at least 2).</p>' +
          rows(cast.map(function (c) {
            var n = nameOf(c);
            return '<a class="hg se-toggle' + (newAl.members[n] ? ' selected' : '') + '" data-al-member="' + esc(n) + '">' + photo(c) + '<div class="name">' + esc(n) + '</div></a>';
          })) +
          '<div class="actions"><a data-se="add-alliance">Add Alliance</a></div></div>';
        return h + footer(draft.alliances.length ? '<a data-se="reset">Remove All Alliances</a><br>' : '');
      }

      function draw() {
        var body = mode === 'profiles' ? viewProfiles() : mode === 'popularity' ? viewPopularity() :
          mode === 'relationships' ? viewRelationships() : viewAlliances();
        el.innerHTML = '<div class="editor se-' + mode + '">' +
          '<div class="sim-links se-tabs">' + ['alliances', 'relationships', 'popularity', 'profiles'].map(function (m) {
            var label = m.charAt(0).toUpperCase() + m.slice(1);
            return m === mode ? '<span class="se-current">' + label + '</span>' : '<a data-se-mode="' + m + '">' + label + '</a>';
          }).join('<span class="sep">|</span>') + '</div>' +
          '<p class="help">' + HELP[mode] + '</p>' + (msg ? '<p class="error">' + esc(msg) + '</p>' : '') + body + '</div>';
        msg = '';
        if (opts.onMode) opts.onMode(mode);
      }

      function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

      el.onchange = function (e) {
        var t = e.target;
        if (t.hasAttribute('data-prof')) {
          var n = t.getAttribute('data-prof');
          draft.profiles[n] = RS.bbProfile(n, draft.profiles[n]);
          draft.profiles[n][t.getAttribute('data-stat')] = Number(t.value);
        } else if (t.hasAttribute('data-pop')) {
          draft.popularity[t.getAttribute('data-pop')] = Number(t.value);
        } else if (t.hasAttribute('data-rel-perm')) {
          setPerm(focus, t.getAttribute('data-rel-perm'), t.checked);
          var pc = el.querySelector('#se-rel-count'); if (pc) pc.textContent = relCountText();
        } else if (t.hasAttribute('data-rel') || t.hasAttribute('data-rel-back') || t.hasAttribute('data-rel-mutual')) {
          var other = t.getAttribute('data-rel') || t.getAttribute('data-rel-back') || t.getAttribute('data-rel-mutual');
          var outV = RS.relLevelFor(draft.relationships, focus, other), backV = RS.relLevelFor(draft.relationships, other, focus);
          if (t.hasAttribute('data-rel-mutual')) {
            if (t.checked) setMutual(focus, other, outV);
            else setOneWay(focus, other, outV === 5 ? 7 : outV, backV === 5 ? 7 : backV);
            return draw();
          }
          var v = Number(t.value);
          if (isMutual(focus, other)) setMutual(focus, other, v);
          else if (t.hasAttribute('data-rel')) setOneWay(focus, other, v, backV);
          else setOneWay(focus, other, outV, v);
          if (v === 6) return draw();
          t.className = relClass(v);
          var rc = el.querySelector('#se-rel-count'); if (rc) rc.textContent = relCountText();
        } else if (t.hasAttribute('data-al-loyalty')) {
          draft.alliances[Number(t.getAttribute('data-al-loyalty'))].loyalty = Number(t.value);
        } else if (t.id === 'se-al-loyalty') {
          newAl.loyalty = Number(t.value);
        }
      };
      el.oninput = function (e) { if (e.target.id === 'se-al-name') newAl.name = e.target.value; };
      el.onclick = function (e) {
        var t = e.target.closest ? e.target.closest('[data-se],[data-se-mode],[data-focus],[data-al-member],[data-al-remove]') : null;
        if (!t) return;
        e.preventDefault();
        if (t.hasAttribute('data-se-mode')) { mode = t.getAttribute('data-se-mode'); return draw(); }
        if (t.hasAttribute('data-focus')) { focus = t.getAttribute('data-focus'); return draw(); }
        if (t.hasAttribute('data-al-member')) { var m = t.getAttribute('data-al-member'); newAl.members[m] = !newAl.members[m]; return draw(); }
        if (t.hasAttribute('data-al-remove')) { draft.alliances.splice(Number(t.getAttribute('data-al-remove')), 1); return draw(); }
        var act = t.getAttribute('data-se');
        if (act === 'cancel') return opts.onCancel();
        if (act === 'save') return opts.onSave(prune(draft, names));
        if (act === 'add-alliance') {
          var members = names.filter(function (n) { return newAl.members[n]; });
          if (members.length < 2) { msg = 'Pick at least 2 houseguests for the alliance.'; return draw(); }
          draft.alliances.push({ name: newAl.name.trim() || ('Alliance ' + (draft.alliances.length + 1)), members: members, loyalty: newAl.loyalty });
          newAl = { name: '', loyalty: 6, members: {} };
          return draw();
        }
        if (act === 'perm-all' || act === 'perm-none') {
          draft.permanent = [];
          if (act === 'perm-all') names.forEach(function (a, i) { names.slice(i + 1).forEach(function (b) { draft.permanent.push(RS.relKey(a, b)); }); });
          return draw();
        }
        if (act === 'neutral' && mode === 'profiles') {
          // every stat at 5, so no houseguest starts stronger or weaker than another
          names.forEach(function (n) { var p = {}; RS.BB_STATS.forEach(function (s) { p[s.key] = 5; }); draft.profiles[n] = p; });
          return draw();
        }
        if (act === 'reset') {
          if (mode === 'profiles') draft.profiles = {};
          if (mode === 'popularity') draft.popularity = {};
          if (mode === 'relationships') { draft.relationships = {}; draft.permanent = []; }
          if (mode === 'alliances') draft.alliances = [];
          return draw();
        }
        if (act === 'randomize') {
          if (mode === 'profiles') names.forEach(function (n) {
            var p = {}; RS.BB_STATS.forEach(function (s) { p[s.key] = rnd(2, 9); }); draft.profiles[n] = p;
          });
          if (mode === 'popularity') names.forEach(function (n) { draft.popularity[n] = rnd(2, 9); });
          if (mode === 'relationships') {
            draft.relationships = {};
            names.forEach(function (a, i) { names.slice(i + 1).forEach(function (b) {
              var r = Math.random();
              var v = r < 0.03 ? -4 : r < 0.06 ? -3 : r < 0.11 ? -2 : r < 0.2 ? -1 : r < 0.62 ? 0 : r < 0.78 ? 1 : r < 0.9 ? 2 : r < 0.96 ? 3 : r < 0.985 ? 4 : 5;
              if (v && v !== 5 && Math.random() < 0.15) {
                // one-sided: the other houseguest feels differently
                var back = Math.max(-4, Math.min(4, v + (Math.random() < 0.5 ? -1 : 1) * rnd(2, 4)));
                draft.relationships[RS.relDirKey(a, b)] = v; draft.relationships[RS.relDirKey(b, a)] = back;
              } else if (v === 5 && Math.random() < 0.3) {
                draft.relationships[RS.relDirKey(a, b)] = 7; draft.relationships[RS.relDirKey(b, a)] = rnd(-1, 2);   // a crush
              } else if (v) draft.relationships[RS.relKey(a, b)] = v;
            }); });
          }
          return draw();
        }
      };
      draw();
    }
  };

  RS.SocialEditor = SocialEditor;
})(window);
