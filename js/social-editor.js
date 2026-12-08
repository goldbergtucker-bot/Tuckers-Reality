/* ==========================================================================
   social-editor.js — the Alliances, Relationships, Popularity and Profiles
   screens reached from the cast page. They edit a draft copy of the season's
   social settings; "Save & Re-Simulate" hands it back to the simulator.

   social = {
     profiles:      { "First Last": { physical, mental, endurance, social, strategy, loyalty } },  // 1-10
     popularity:    { "First Last": 1-10 },
     relationships: { "A Name|B Name": -2..2 },        // key from RealitySim.relKey
     alliances:     [ { name, members: ["First Last", ...], loyalty: 1-10 } ]
   }
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};
  var esc = function (s) { return RS.esc(s); };

  function relClass(v) {
    v = Number(v) || 0;
    return v === 5 ? 'rel-sm' : v === 6 ? 'rel-fam' : v <= -3 ? 'rel-bad2' : v < 0 ? 'rel-bad' : v >= 3 ? 'rel-good2' : v > 0 ? 'rel-good' : '';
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
    var out = { profiles: {}, popularity: {}, relationships: {}, alliances: [] };
    Object.keys(social.profiles || {}).forEach(function (n) { if (ok[n]) out.profiles[n] = social.profiles[n]; });
    Object.keys(social.popularity || {}).forEach(function (n) { if (ok[n]) out.popularity[n] = Number(social.popularity[n]); });
    Object.keys(social.relationships || {}).forEach(function (k) {
      var p = k.split('|'); if (ok[p[0]] && ok[p[1]] && Number(social.relationships[k])) out.relationships[k] = Number(social.relationships[k]);
    });
    (social.alliances || []).forEach(function (al) {
      var m = (al.members || []).filter(function (n) { return ok[n]; });
      if (m.length >= 2) out.alliances.push({ name: al.name, members: m, loyalty: Number(al.loyalty) || 6 });
    });
    return out;
  }

  var HELP = {
    profiles: 'Each houseguest has six stats from 1 to 10. Physical, Mental and Endurance decide who wins those kinds of competitions. Social drives house events and jury appeal. Strategy makes a houseguest target bigger threats. Loyalty makes them stick to their alliances.',
    popularity: 'Popularity (1–10) is how well the audience and house see each houseguest. Unpopular houseguests are nominated more often and have a harder time with the jury. Popularity rises and falls with house events, and very unpopular houseguests trigger their own events.',
    relationships: 'Click a houseguest to see their relationships. There are 9 levels from Enemies to Best Friends, plus Showmance and Family. Relationships go both ways and set where the season starts. Friends protect each other and enemies target each other. Showmances and family almost always stick together. House events change relationships as the season goes on.',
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
        return h + '</table></div>' + footer('<a data-se="randomize">Randomize All</a> | <a data-se="reset">Reset to Defaults</a><br>');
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
        var count = Object.keys(draft.relationships).length;
        return count + ' relationship' + (count === 1 ? '' : 's') + ' set across the house (everything else is Neutral).';
      }
      function viewRelationships() {
        var pick = cast.map(function (c) {
          var n = nameOf(c);
          return '<a class="se-pick' + (n === focus ? ' selected' : '') + '" data-focus="' + esc(n) + '" title="' + esc(n) + '">' + photo(c, 'thumb') + '</a>';
        }).join('');
        var cards = cast.filter(function (c) { return nameOf(c) !== focus; }).map(function (c) {
          var n = nameOf(c), v = draft.relationships[RS.relKey(focus, n)] || 0;
          return '<div class="hg">' + photo(c) + '<div class="name">' + esc(n) + '</div>' +
            '<select class="' + relClass(v) + '" data-rel="' + esc(n) + '">' + options(RS.REL_LEVELS, v) + '</select></div>';
        });
        return '<div class="se-pickrow">' + pick + '</div>' +
          '<div class="group-label">' + esc(focus) + '\'s Relationships</div>' + rows(cards) +
          '<p class="help" id="se-rel-count">' + relCountText() + '</p>' +
          footer('<a data-se="randomize">Randomize All</a> | <a data-se="reset">Reset All to Neutral</a><br>');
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
        } else if (t.hasAttribute('data-rel')) {
          var k = RS.relKey(focus, t.getAttribute('data-rel')), v = Number(t.value);
          if (v) draft.relationships[k] = v; else delete draft.relationships[k];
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
        if (act === 'reset') {
          if (mode === 'profiles') draft.profiles = {};
          if (mode === 'popularity') draft.popularity = {};
          if (mode === 'relationships') draft.relationships = {};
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
              if (v) draft.relationships[RS.relKey(a, b)] = v;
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
