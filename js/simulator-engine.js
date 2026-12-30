/* ==========================================================================
   simulator-engine.js — the Big Brother simulation engine.

   The engine is pure: given a season config, a cast and a seed it simulates
   the WHOLE season up front and returns an ordered list of events grouped
   into sidebar sections (Week 1, Week 2, Double Eviction, Final HoH, ...).
   The UI then reveals events one at a time with PROCEED. Because the same
   seed + cast + options always produce the same season, saving only needs
   the seed and the current position — a refresh never restarts a season.

   Season-specific behaviour comes from the season config (format,
   competitions, twists). Nothing here is specific to one season.
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};

  /* ---------------- seeded random numbers ---------------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeRng(seedStr) {
    var r = mulberry32(RS.hashString(String(seedStr)));
    var api = function () { return r(); };
    api.int = function (n) { return Math.floor(r() * n); };
    api.pick = function (arr) { return arr[Math.floor(r() * arr.length)]; };
    api.shuffle = function (arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    };
    return api;
  }
  RS.makeRng = makeRng;
  RS.newSeed = function () { return Math.random().toString(36).slice(2, 10); };

  /* ---------------- social helpers shared with the editors ---------------- */
  RS.BB_STATS = [
    { key: 'physical', label: 'Physical' }, { key: 'mental', label: 'Mental' },
    { key: 'endurance', label: 'Endurance' }, { key: 'social', label: 'Social' },
    { key: 'strategy', label: 'Strategy' }, { key: 'loyalty', label: 'Loyalty' }
  ];
  RS.REL_LEVELS = [
    { v: -4, label: 'Enemies', w: -0.75 }, { v: -3, label: 'Rivals', w: -0.55 },
    { v: -2, label: 'Dislike', w: -0.38 }, { v: -1, label: 'Wary', w: -0.18 },
    { v: 0, label: 'Neutral', w: 0 },
    { v: 1, label: 'Friendly', w: 0.18 }, { v: 2, label: 'Friends', w: 0.38 },
    { v: 3, label: 'Close Friends', w: 0.55 }, { v: 4, label: 'Best Friends', w: 0.7 },
    { v: 5, label: 'Showmance', w: 0.75, bond: true }, { v: 6, label: 'Family', w: 0.8, bond: true },
    { v: 7, label: 'Crush', w: 0.62, bond: true, oneWay: true }   // one-sided only
  ];
  RS.relLevel = function (v) {
    v = Number(v) || 0;
    return RS.REL_LEVELS.filter(function (l) { return l.v === v; })[0] || RS.REL_LEVELS[4];
  };
  RS.POP_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  /* Default profile is derived from the name, so it is the same every time. */
  RS.bbProfile = function (name, override) {
    var h = RS.hashString('profile|' + name), out = {};
    RS.BB_STATS.forEach(function (st, i) {
      var v = 3 + (((h >>> (i * 5)) & 31) % 6);   // 3..8
      if (override && override[st.key] != null) v = Number(override[st.key]);
      out[st.key] = Math.max(1, Math.min(10, Math.round(v) || 5));
    });
    return out;
  };
  RS.relKey = function (a, b) { return a < b ? a + '|' + b : b + '|' + a; };
  /* One-way relationship key: how A feels about B (overrides the mutual "A|B" entry in that direction). */
  RS.relDirKey = function (a, b) { return a + '>' + b; };
  /* Level of how `a` feels about `b` from a social.relationships table (mutual or one-way entries). */
  RS.relLevelFor = function (table, a, b) {
    table = table || {};
    var d = table[RS.relDirKey(a, b)];
    if (d != null) return Number(d) || 0;
    return Number(table[RS.relKey(a, b)]) || 0;
  };

  /* ---------------- config merging ---------------- */
  function merge(base, over) {
    var out = {}, k;
    for (k in base) out[k] = base[k];
    for (k in (over || {})) if (over[k] !== undefined && over[k] !== null) out[k] = over[k];
    return out;
  }
  RS.resolveBBFormat = function (config, overrides) {
    var D = RS.BB_DEFAULTS || { format: {}, competitions: {} };
    var f = merge(merge(D.format, config && config.format), overrides || {});
    return f;
  };
  function defaultJury(castSize) {
    return castSize >= 16 ? 9 : 7;
  }

  /* ---------------- the simulation ---------------- */
  /*
   * season:  { config, title }
   * cast:    [{ first, last, photo }]
   * options: { seed, format overrides }
   */
  /* Simulator version, stored in saves and season codes. BUMP THIS whenever a change makes the same seed and
     cast play out differently, so older saves and codes can warn that they may replay a little differently. */
  RS.ENGINE_VERSION = 8;   // 2: allies only nominate each other for a reason; 3: ally nominations almost never happen; 4: BB19 Temptation Competition before nominations, BB8 America's pick isn't a betrayal; 5: BB24 whole-set replacements, BB7 Coup timing; 6: BB19 Den of Temptation after the HoH; 7: BB26 Deepfake HOH forced in Week 4, America's Veto used strategically; 8: BB26 JANKIE Veto counts as a Veto win

  RS.simulateBigBrother = function (season, cast, options) {
    options = options || {};
    var config = season.config || {};
    var fmt = RS.resolveBBFormat(config, options.format);
    var comps = merge((RS.BB_DEFAULTS || {}).competitions || {}, {});
    var cc = config.competitions || {};
    var rng = makeRng(options.seed + '|' + JSON.stringify(cast.map(function (c) { return [c.first, c.last]; })) + '|' + JSON.stringify(fmt));

    var N = cast.length;
    if (N < 4) throw new Error('A season needs at least 4 houseguests.');
    var jurySize = fmt.jurySize == null ? defaultJury(N) : Number(fmt.jurySize);
    jurySize = Math.max(0, Math.min(jurySize, N - 2));
    var finalHohParts = Number(fmt.finalHohParts) === 1 ? 1 : 3;
    var vetoPlayers = Math.max(3, Number(fmt.vetoPlayers) || 6);
    var deWeeks = (fmt.doubleEvictions || []).map(Number);
    var teWeeks = (fmt.tripleEvictions || []).map(Number), deSuffix = 'de';
    var luxWeeks = (fmt.luxuryCompWeeks || []).map(Number);
    var twists = (config.twists || []).slice();

    /* ---------------- social settings (Profiles / Popularity / Relationships / Alliances) ---------------- */
    var social = options.social || {};
    var logic = options.logic !== false;     // "Logic: Included" -> decisions follow relationships/alliances
    var eventsOn = options.events !== false; // "Events: Included" -> weekly house events
    var autoAlliances = options.alliances !== false;   // "Game Alliances: Excluded" -> only the alliances set up in the editor
    var profiles = social.profiles || {}, popularity = social.popularity || {};

    /* houseguests, sorted alphabetically like the reference */
    var hgs = cast.map(function (c, i) {
      var first = String(c.first || '').trim() || 'Houseguest', last = String(c.last || '').trim();
      var name = (first + ' ' + last).trim();
      var p = RS.bbProfile(name, profiles[name]);
      function sk(v) { return Math.max(0, Math.min(1, (v - 1) / 9 * 0.85 + rng() * 0.15)); }
      return {
        id: 'hg' + i, first: first, last: last, name: name, gender: c.gender || '', slot: i, nick: String(c.nick || '').trim(),
        special: ((config.cast || [])[i] || {}).special || '',
        photo: c.photo || '',
        profile: p,
        skill: { physical: sk(p.physical), mental: sk(p.mental), endurance: sk(p.endurance), luck: 0.5 },
        social: p.social / 10, strategy: p.strategy / 10, loyalty: p.loyalty / 10,
        pop: (popularity[name] != null ? Number(popularity[name]) : 5) / 10,
        active: true,
        placement: null, evictedIn: null, juror: false, voteRecord: '',
        stats: { hoh: 0, pov: 0, noms: 0, saved: 0, votesAgainst: 0, juryVotes: 0, luxury: 0, vetoPlayed: 0 }
      };
    });
    hgs.sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { numeric: true }); });
    var byId = {}, byName = {}, firstCount = {};
    hgs.forEach(function (h) { byId[h.id] = h; byName[h.name] = h; firstCount[h.first] = (firstCount[h.first] || 0) + 1; });
    // Twists name houseguests from the default cast. If the cast was edited, the twist follows that slot instead.
    var slotOf = {};
    (config.cast || []).forEach(function (c, i) { slotOf[(String(c.first || '') + ' ' + String(c.last || '')).trim()] = i; });
    function who(n) {
      if (n == null) return null;
      if (byName[n]) return byName[n];
      var i = slotOf[n];
      return i == null ? null : hgs.filter(function (h) { return h.slot === i; })[0] || null;
    }
    /* Display name used in story text: first name, plus last initial when two houseguests share it */
    function dn(h) { return h.nick ? h.nick : firstCount[h.first] > 1 && h.last ? h.first + ' ' + h.last.charAt(0) + '.' : h.first; }
    hgs.forEach(function (h) { h.display = dn(h); });
    /* pronouns from the cast's gender: m = he, f = she, anything else = they */
    var PRON = { m: ['he', 'him', 'his', 'himself'], f: ['she', 'her', 'her', 'herself'], x: ['they', 'them', 'their', 'themselves'] };
    function pr(h, i) { return (PRON[h.gender] || PRON.x)[i]; }   // 0 subject, 1 object, 2 possessive, 3 reflexive

    /* relationships: rel[a][b] = how much a likes b (-1..1).
       Set levels (-2 Enemies .. +2 Close Friends) give the starting point; the rest is noise. */
    var rel = {}, bonds = {};   // bonds: showmances and family pairs
    var relLevels = social.relationships || {};
    // Permanent relationships (BrantSteele-style): pairs listed in social.permanent ("A|B" keys) start exactly at
    // their set level and never change during the season, in either direction
    var permKeys = {}, locked = {}, permanentPairs = [];
    (social.permanent || []).forEach(function (k) { permKeys[k] = 1; });
    hgs.forEach(function (a) {
      rel[a.id] = {};
      hgs.forEach(function (b) { if (a !== b) rel[a.id][b.id] = (rng() - 0.5) * 0.5; });
    });
    hgs.forEach(function (a) { hgs.forEach(function (b) {
      if (a.id >= b.id) return;
      var m = (rel[a.id][b.id] + rel[b.id][a.id]) / 2;
      // each direction can be set on its own ("A>B" entries); otherwise the mutual "A|B" entry applies both ways
      var vab = RS.relLevelFor(relLevels, a.name, b.name), vba = RS.relLevelFor(relLevels, b.name, a.name);
      if (vab === 6 || vba === 6) vab = vba = 6;   // family is always mutual
      if (vab === 5 && vba !== 5) vab = 7;         // a one-sided showmance is a crush
      if (vba === 5 && vab !== 5) vba = 7;
      var lab = RS.relLevel(vab), lba = RS.relLevel(vba);
      // first impressions are not always mutual; a relationship set in the editor stays close to what was set
      var own = (vab || vba) ? 0.4 : 0.6;
      rel[a.id][b.id] = rel[a.id][b.id] * own + m * (1 - own) + lab.w;
      rel[b.id][a.id] = rel[b.id][a.id] * own + m * (1 - own) + lba.w;
      if (lab.bond) bonds[a.id + '|' + b.id] = lab.label;
      if (lba.bond) bonds[b.id + '|' + a.id] = lba.label;
      if (permKeys[RS.relKey(a.name, b.name)]) {
        rel[a.id][b.id] = lab.w; rel[b.id][a.id] = lba.w;
        locked[a.id + '|' + b.id] = locked[b.id + '|' + a.id] = 1;
        permanentPairs.push([a.id, b.id]);
      }
    }); });
    function clamp(v) { return Math.max(-1, Math.min(1, v)); }
    function bump(a, b, d) { if (a && b && a !== b && !locked[a.id + '|' + b.id]) rel[a.id][b.id] = clamp(rel[a.id][b.id] + d * (logic ? 1 : 0.5)); }
    function like(a, b) { return logic ? rel[a.id][b.id] : 0; }
    function threat(h) { return h.stats.hoh * 0.08 + h.stats.pov * 0.1 + h.social * 0.1; }
    function popAdj(h, d) { h.pop = Math.max(0, Math.min(1, h.pop + d)); }

    /* alliances: { name, members[], loyalty 1-10 } */
    var alliances = (social.alliances || []).map(function (al) {
      var mem = (al.members || []).map(function (n) { return who(n); }).filter(Boolean);
      return { name: al.name || 'Alliance', members: mem, loyalty: Math.max(1, Math.min(10, Number(al.loyalty) || 6)), formedWeek: 0, preset: true };
    }).filter(function (al) { return al.members.length >= 2; });
    alliances.forEach(function (al) {
      al.members.forEach(function (a) { al.members.forEach(function (b) { if (a !== b) bump(a, b, 0.2 + al.loyalty * 0.03); }); });
    });
    /* is b someone a will protect this time? (shared alliance, loyalty roll) */
    function protects(a, b) {
      if (!logic) return false;
      if (bonds[a.id + '|' + b.id] && rng() < 0.85) return true;   // showmance / family
      for (var i = 0; i < alliances.length; i++) {
        var al = alliances[i];
        if (al.broken || al.members.indexOf(a) < 0 || al.members.indexOf(b) < 0) continue;
        var chance = 0.35 + al.loyalty * 0.06 + (a.loyalty - 0.5) * 0.2;
        if (rng() < chance) return true;
      }
      return false;
    }
    function allied(a, b) {
      if (bonds[a.id + '|' + b.id]) return true;
      return alliances.some(function (al) { return !al.broken && al.members.indexOf(a) >= 0 && al.members.indexOf(b) >= 0; });
    }
    /* b is one of a's closest allies: a showmance or family partner, a partner in a tight alliance (three or fewer
       members left), or the houseguest a likes the most when that is a real friendship. Nobody nominates their
       closest ally on purpose: as a pawn, a replacement or anything else, unless there's no one else to name. */
    function closeAlly(a, b) {
      if (!logic || !a || !b || a === b) return false;
      if (bonds[a.id + '|' + b.id]) return true;
      if (alliances.some(function (al) {
        if (al.broken || al.members.indexOf(a) < 0 || al.members.indexOf(b) < 0) return false;
        return al.members.filter(function (m) { return m.active; }).length <= 3;
      })) return true;
      var lb = like(a, b);
      if (lb < 0.35) return false;
      return hgs.every(function (x) { return x === a || x === b || !x.active || like(a, x) <= lb; });
    }
    /* Nominating an ally is rare on the show, so it takes a real reason: a genuine falling-out, or the very end of
       the game (six or fewer left), where a highly strategic player turns on an ally who is clearly the biggest
       threat left. Otherwise allies only go up when there's literally no one else to nominate. */
    function allyReason(by, h) {
      if (!allied(by, h)) return null;
      if (like(by, h) < -0.3) return 'soured';
      var act0 = active();
      if (by.strategy >= 0.7 && act0.length <= 6) {
        var ranked = act0.filter(function (x) { return x !== by; }).sort(function (a, b) { return threat(b) - threat(a); });
        if (ranked[0] === h && (!ranked[1] || threat(h) - threat(ranked[1]) >= 0.08)) return 'threat';
      }
      return null;
    }
    function unreasonedAlly(by, h) { return logic && !!by && allied(by, h) && !closeAlly(by, h) && !allyReason(by, h); }
    // drop the nominator's closest allies, then any other allies they have no reason to nominate, from a pool of
    // possible nominees (each step only if it still leaves `need` people to choose from)
    function noClose(by, pool, need) {
      if (!logic || !by) return pool;
      need = need || 1;
      var f = pool.filter(function (h) { return !closeAlly(by, h); });
      if (f.length < need) return pool;
      var g = f.filter(function (h) { return !unreasonedAlly(by, h); });
      return g.length >= need ? g : f;
    }
    // test hooks: a close ally, or an ally with no reason, nominated although someone else could have been named
    var closeNoms = [], allyNoms = [];
    function auditNom(by, chosen, pool, pawnX) {
      if (!logic || !by) return;
      var spare = pool.filter(function (h) { return h !== by && !closeAlly(by, h) && chosen.indexOf(h) < 0; }).length;
      chosen.forEach(function (h) { if (closeAlly(by, h) && spare > 0) closeNoms.push({ week: weekNo, by: by.name, nominee: h.name }); });
      var spareNon = pool.filter(function (h) { return h !== by && !allied(by, h) && !closeAlly(by, h) && chosen.indexOf(h) < 0; }).length;
      chosen.forEach(function (h) { if (h !== pawnX && unreasonedAlly(by, h) && spareNon > 0) allyNoms.push({ week: weekNo, by: by.name, nominee: h.name }); });
    }

    var active = function () { return hgs.filter(function (h) { return h.active; }); };
    // houseguests still in the game, including anyone not yet revealed (e.g. a twin waiting to enter)
    function remaining() { return hgs.filter(function (h) { return h.active || h.hidden; }).length; }

    /* ---------------- output structures ---------------- */
    var groups = [];      // sidebar sections
    var events = [];      // flat ordered list
    var rounds = [];      // one per eviction (for voting chart / week summary)
    var curGroup = null;

    function newGroup(label, kind) {
      curGroup = { label: label, kind: kind || 'week', events: [] };
      groups.push(curGroup);
    }
    function tidy(t) { return typeof t === 'string' ? t.replace(/([^.])\.\.(?!\.)/g, '$1.') : t; } // "Derek F.." -> "Derek F."
    function push(ev) {
      ev.text = (ev.text || []).map(tidy);
      (ev.groups || []).forEach(function (g) { if (g.note) g.note = Array.isArray(g.note) ? g.note.map(tidy) : tidy(g.note); });
      ev.group = groups.length - 1;
      ev.heading = curGroup.label;
      events.push(ev);
      curGroup.events.push(events.length - 1);
      snapRelationships(events.length - 1);
      return ev;
    }
    /* Relationship chart snapshots: how every houseguest in the game feels about every other one,
       saved whenever something changes, so the in-game chart can show any point of the season. */
    var relSnaps = [], lastSnapKey = '';
    var SNAP_LEVELS = RS.REL_LEVELS.filter(function (l) { return !l.bond; });
    function levelOf(v) {
      var best = SNAP_LEVELS[0], bd = 9;
      SNAP_LEVELS.forEach(function (l) { var d = Math.abs(l.w - v); if (d < bd) { bd = d; best = l; } });
      return best.v;
    }
    function snapRelationships(evIdx) {
      var ids = hgs.filter(function (h) { return h.active; }).map(function (h) { return h.id; });
      if (ids.length < 2) return;   // after the finale the chart keeps showing the final houseguests
      var m = {};
      ids.forEach(function (a) {
        m[a] = {};
        ids.forEach(function (b) {
          if (a === b) return;
          var bd = bonds[a + '|' + b];
          m[a][b] = bd === 'Family' ? 6 : bd === 'Showmance' ? 5 : bd === 'Crush' ? 7 : levelOf(rel[a][b]);
        });
      });
      var k = JSON.stringify(m);
      if (k === lastSnapKey) return;
      lastSnapKey = k;
      relSnaps.push({ ev: evIdx, m: m });
    }
    function statLines(h) {
      var out = [];
      if (h.stats.hoh) out.push({ t: 'HoH Wins: ' + h.stats.hoh });
      if (h.stats.pov) out.push({ t: 'PoV Wins: ' + h.stats.pov });
      return out;
    }
    function card(h, extra, opts) {
      opts = opts || {};
      var lines = (extra || []).slice();
      if (opts.stats) lines = lines.concat(statLines(h));
      return { id: h.id, lines: opts.bare ? [] : lines, gray: !!opts.gray, noName: !!opts.bare };
    }
    function nm(h) { return dn(h); }
    function list(arr) {
      var n = arr.map(nm);
      if (n.length <= 1) return n.join('');
      return n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1];
    }

    /* competitions */
    var compCounter = { hoh: 0, pov: 0, luxury: 0, finalHoh: 0 };
    function nextComp(kind) {
      var own = (cc[kind] || []);
      var i = compCounter[kind]++;
      var c = own.length ? own[i % own.length] : null;
      if (!c) { var d = comps[kind] || comps.hoh; c = d[i % d.length]; }
      if (typeof c === 'string') c = { name: c, type: rng.pick(['physical', 'mental', 'endurance', 'luck']) };
      return { name: c.name, type: c.type || 'mental', type2: c.type2 || null, desc: c.desc || '' };
    }
    function compete(players, comp) {
      var t = comp.type in { physical: 1, mental: 1, endurance: 1 } ? comp.type : null;
      // hybrid competitions: the primary skill counts for 65%, the secondary skill for 35%
      var t2 = t && comp.type2 && comp.type2 !== t && comp.type2 in { physical: 1, mental: 1, endurance: 1 } ? comp.type2 : null;
      var scored = players.map(function (h) {
        var s = t ? (t2 ? h.skill[t] * 0.65 + h.skill[t2] * 0.35 : h.skill[t]) * 0.7 + rng() * 0.75 : rng();
        return { h: h, s: s };
      });
      scored.sort(function (a, b) { return b.s - a.s; });
      return scored.map(function (x) { return x.h; });
    }

    /* status snapshot for house status pages */
    function houseStatus(sidebarLabel, statusMap) {
      var rows = [hgs.filter(function (h) { return !h.hidden; }).map(function (h) {
        var lines = [];
        if (!h.active) lines.push({ t: h.juror ? 'Juror' : 'Evicted', cls: 'status-out' });
        else if (statusMap && statusMap[h.id]) lines.push(statusMap[h.id]);
        if (h.active && typeof teamPhase === 'function' && teamPhase() && teamOf(h)) lines.push({ t: teamOf(h).name, cls: 'status-team' });
        if (h.active && couplePhase() && partnerOf(h)) lines.push({ t: 'Partner: ' + dn(partnerOf(h)), cls: 'status-team' });
        if (h.active && duoPhase() && duoPartner(h) && duoPartner(h).active) lines.push({ t: 'Duo: ' + dn(duoPartner(h)), cls: 'status-team' });
        if (h.active && keyActive(h)) lines.push({ t: 'Golden Key', cls: 'status-pov' });
        if (h.active && coachPhase() && coachTeamOf(h)) lines.push({ t: 'Team ' + who(coachTeamOf(h).coach).first, cls: 'status-team' });
        return card(h, lines, { stats: true, gray: !h.active });
      })];
      return push({ type: 'houseStatus', sidebar: sidebarLabel || 'House Status', groups: [{ hgs: rows[0] }], text: [] });
    }

    /* twist hook: inserts narrative events / lets configs change the game */
    var weekNo = 0;
    function runTwists(when, ctx) {
      twists.forEach(function (tw) {
        if (Number(tw.week) !== weekNo || (tw.after || 'start') !== when) return;
        var ev = { type: 'twist', sidebar: tw.sidebar || tw.title || 'The Twist', subtitle: tw.title || 'The Twist', groups: [], text: [] };
        // {hoh} / {pov} in a twist's text name this week's Head of Household / Veto winner
        if (tw.text) ev.text.push(RS.esc(tw.text).replace(/\{hoh\}/g, ctx && ctx.hoh ? RS.esc(dn(ctx.hoh)) : 'the Head of Household').replace(/\{pov\}/g, ctx && ctx.pov ? RS.esc(dn(ctx.pov)) : 'the Veto winner'));
        if (ctx && (tw.feature === 'hoh' || tw.feature === 'pov') && ctx[tw.feature]) ev.groups.push({ hgs: [card(ctx[tw.feature], [], { bare: true })] });
        if (typeof tw.run === 'function') {
          try {
            var res = tw.run({
              rng: rng, week: weekNo, houseguests: hgs, active: active(),
              byName: function (n) { return hgs.filter(function (h) { return h.name === n || h.first === n; })[0]; },
              like: like, adjust: bump
            }) || {};
            if (res.text) ev.text = ev.text.concat(res.text);
            if (res.featured) ev.groups.push({ hgs: res.featured.map(function (h) { return card(h, [], { stats: true }); }) });
          } catch (e) { ev.text.push('(This twist\'s script had an error: ' + e.message + ')'); }
        }
        push(ev);
      });
    }

    /* ---------------- weekly house events ---------------- */
    var AL_ADJ = ['Silent', 'Golden', 'Hidden', 'Royal', 'Late Night', 'Backyard', 'Midnight', 'Secret', 'Final', 'Lucky'];
    var AL_NOUN = ['Six', 'Crew', 'Squad', 'Circle', 'Union', 'Pact', 'Order', 'Council', 'Club', 'Syndicate'];
    function other(a, pool) { var o = pool.filter(function (x) { return x !== a; }); return rng.pick(o); }
    function pickSocial(pool) { // more social houseguests drive more events
      var tot = 0; pool.forEach(function (h) { tot += 0.3 + h.social; });
      var r = rng() * tot;
      for (var i = 0; i < pool.length; i++) { r -= 0.3 + pool[i].social; if (r <= 0) return pool[i]; }
      return pool[pool.length - 1];
    }
    function formAlliance(a, act, threshold) {
      if (!autoAlliances) return null;   // the player turned off the game making its own alliances
      var t = threshold == null ? 0.25 : threshold;
      var partners = act.filter(function (x) { return x !== a && like(a, x) > t && like(x, a) > t; })
        .sort(function (x, y) { return like(a, y) - like(a, x); }).slice(0, 1 + rng.int(3));
      if (!partners.length) return null;
      var members = [a].concat(partners);
      var dup = alliances.some(function (al) { return !al.broken && members.every(function (m) { return al.members.indexOf(m) >= 0; }); });
      if (dup) return null;
      var al = { name: 'The ' + rng.pick(AL_ADJ) + ' ' + rng.pick(AL_NOUN), members: members, loyalty: 4 + rng.int(5), formedWeek: weekNo };
      alliances.push(al);
      members.forEach(function (x) { members.forEach(function (y) { if (x !== y) bump(x, y, 0.15); }); });
      return { hgs: members, note: list(members) + ' form an alliance called "' + al.name + '".' };
    }
    function houseEvents() {
      var act = active();
      if (act.length < 4) return;
      var out = [], count = 2 + rng.int(3);
      if (logic && weekNo <= 3) { // most alliances form early in the season
        var tries = weekNo === 1 ? 2 + rng.int(2) : rng.int(2);
        for (var k = 0; k < tries; k++) { var fa = formAlliance(pickSocial(act), act, 0.05); if (fa) out.push(fa); }
      }
      for (var i = 0; i < count; i++) {
        var a = pickSocial(act), b = other(a, act), r = rng(), ev = null;
        if (r < 0.2) { bump(a, b, 0.2); bump(b, a, 0.2);
          ev = { hgs: [a, b], note: rng.pick(['{A} and {B} bond while cooking dinner together.', '{A} and {B} spend the afternoon talking by the pool.', '{A} and {B} stay up late laughing in the kitchen.']) };
        } else if (r < 0.32) { bump(a, b, 0.3); bump(b, a, 0.3);
          ev = { hgs: [a, b], note: '{A} opens up to {B} about life back home. They grow much closer.' };
        } else if (r < 0.46) { bump(a, b, -0.25); bump(b, a, -0.25);
          ev = { hgs: [a, b], note: rng.pick(['{A} and {B} argue over the dishes.', '{A} and {B} have a disagreement about game talk.', '{A} snaps at {B} for being too loud.']) };
        } else if (r < 0.53) { bump(a, b, -0.45); bump(b, a, -0.45); popAdj(a, -0.06); popAdj(b, -0.06);
          ev = { hgs: [a, b], note: '{A} and {B} get into a screaming match in front of the whole house.' };
        } else if (r < 0.61 && like(a, b) > 0.2 && like(b, a) > 0.2) { bump(a, b, 0.4); bump(b, a, 0.4); popAdj(a, 0.04); popAdj(b, 0.04);
          ev = { hgs: [a, b], note: '{A} and {B} share a kiss. A showmance is born!' };
        } else if (r < 0.69) { act.forEach(function (x) { bump(x, a, 0.08); }); popAdj(a, 0.04);
          ev = { hgs: [a], note: rng.pick(['{A} cooks a big breakfast for the whole house.', '{A} wins extra food money for the house.', '{A} invents a game the whole house enjoys.']) };
        } else if (r < 0.76) { act.forEach(function (x) { bump(x, a, -0.12); }); popAdj(a, -0.07);
          ev = { hgs: [a], note: '{A} is caught telling different stories to different people.' };
        } else if (r < 0.83) { bump(b, a, -0.15); popAdj(a, 0.04);
          ev = { hgs: [a, b], note: '{A} pranks {B} by flipping {Bpos} bed.' };
        } else if (r < 0.9) { popAdj(a, 0.05);
          ev = { hgs: [a], note: '{A} breaks down in the diary room, missing {Apos} family.' };
        } else ev = formAlliance(a, act);
        if (ev) out.push(ev);
      }
      // low popularity reactions
      act.forEach(function (h) {
        if (h.pop >= 0.25 || rng() > 0.4) return;
        if (rng() < 0.5) { act.forEach(function (x) { bump(x, h, -0.06); });
          out.push({ hgs: [h], note: '{A} feels isolated and withdraws from the house. Their relationships suffer.' });
        } else { popAdj(h, 0.1);
          out.push({ hgs: [h], note: '{A} takes desperate measures to win over the audience.' });
        }
      });
      if (!out.length) return;
      push({ type: 'houseEvents', sidebar: 'House Events', subtitle: 'House Events', text: [],
        groups: out.map(function (e) {
          return { hgs: e.hgs.map(function (h) { return card(h, []); }),
            note: RS.esc(e.note).replace('{A}', RS.esc(dn(e.hgs[0]))).replace('{B}', e.hgs[1] ? RS.esc(dn(e.hgs[1])) : '')
              .replace('{Apos}', pr(e.hgs[0], 2)).replace('{Bpos}', e.hgs[1] ? pr(e.hgs[1], 2) : '') };
        }) });
    }

    /* ---------------- season twists (from config.special / config.weeks) ---------------- */
    var sp = config.special || {};
    var weekSpecs = config.weeks || {};
    function specFor(isDE) {
      var stage = weekSpecs['F' + remaining()];
      return stage || weekSpecs[isDE ? weekNo + (deSuffix || 'de') : String(weekNo)] || {};
    }
    function compFrom(s, kind) {
      if (s && s.name) return { name: s.name, type: s.type || 'mental', type2: s.type2 || null, desc: s.desc || '' };
      return nextComp(kind);
    }
    function compCategory(c) { // e.g. "Physical" or "Mental / Physical"
      var cap = function (x) { return x ? x.charAt(0).toUpperCase() + x.slice(1) : ''; };
      if (!c || !c.type) return '';
      return cap(c.type) + (c.type2 && c.type2 !== c.type ? ' / ' + cap(c.type2) : '');
    }
    function compEvent(o) { // BrantSteele-style competition page
      return push({ type: o.type, sidebar: o.sidebar, title: o.title, subtitle: o.comp.name, desc: o.comp.desc || '', compType: compCategory(o.comp),
        groups: o.groups, text: o.text || [] });
    }
    if (sp.lateEntry && who(sp.lateEntry.name) && who(sp.lateEntry.partner)) {
      who(sp.lateEntry.name).hidden = true; who(sp.lateEntry.name).active = false;
    }
    if (sp.coaches) sp.coaches.list.forEach(function (t) { var ch = who(t.coach); if (ch) { ch.hidden = true; ch.active = false; ch.isCoach = true; } });
    var teams = [];                  // { name, captain, members[] }
    var wildcardPlayed = {};         // houseguests who have already played a Wildcard Competition
    var teamWeeks = sp.teams ? (sp.teams.weeks || 4) : 0;
    function teamPhase() { return teams.length && weekNo <= teamWeeks; }
    function teamOf(h) { return teams.filter(function (t) { return t.members.indexOf(h) >= 0; })[0] || null; }
    var bucks = {};                  // High Roller's Room money by houseguest id
    var thirdNomPending = null;      // "Third Nominee" punishment carried into next week
    var donSafeTeam = null, donSafeWeek = 0;
    var hrPlayed = {};

    function draftTeams(act) {
      if (sp.teams.fixed) return fixedTeams(act);
      var count = sp.teams.count || 4;
      var names = sp.teams.names || ['Team 1', 'Team 2', 'Team 3', 'Team 4'];
      var pool = rng.shuffle(act);
      var size = Math.ceil(pool.length / count);
      var capGroups = [], captains = [];
      var men = pool.filter(function (h) { return h.gender === 'm'; }), women = pool.filter(function (h) { return h.gender === 'f'; });
      if (count % 2 === 0 && men.length + women.length === pool.length && men.length === women.length && men.length % (count / 2) === 0) {
        // move-in groups are all men or all women, so half the captains are men and half are women
        var per = men.length / (count / 2);
        for (var gm = 0; gm < count / 2; gm++) capGroups.push(men.slice(gm * per, (gm + 1) * per));
        for (var gw = 0; gw < count / 2; gw++) capGroups.push(women.slice(gw * per, (gw + 1) * per));
        capGroups = rng.shuffle(capGroups);
      } else {
        for (var g = 0; g < count; g++) capGroups.push(pool.slice(g * size, (g + 1) * size));
      }
      var capComp = compFrom(sp.teams.captainsComp, 'hoh');
      capGroups.forEach(function (grp) { if (grp.length) captains.push(compete(grp, capComp)[0]); });
      compEvent({ type: 'captains', sidebar: 'Team Captains', title: 'Team Captains', comp: capComp,
        groups: capGroups.map(function (grp, i) {
          return { label: 'Group ' + (i + 1), hgs: grp.map(function (h) { return card(h, h === captains[i] ? [{ t: 'Team Captain', cls: 'status-hoh' }] : []); }) };
        }),
        text: [RS.esc(list(captains)) + ' win their groups and become the Team Captains.'] });
      // snake draft, keeping two men and two women per team when genders are known
      var gendered = act.every(function (h) { return h.gender; });
      teams = captains.map(function (c, i) { return { name: names[i] || 'Team ' + (i + 1), captain: c, members: [c] }; });
      var left = act.filter(function (h) { return captains.indexOf(h) < 0; });
      var order = [], round = 0;
      while (left.length && round < 20) {
        var seq = teams.slice(); if (round % 2) seq.reverse();
        seq.forEach(function (t) {
          if (!left.length || t.members.length >= size) return;
          var choices = left;
          if (gendered) {
            var need = function (gn) { return t.members.filter(function (m) { return m.gender === gn; }).length < Math.ceil(size / 2); };
            var ok = left.filter(function (h) { return need(h.gender); });
            if (ok.length) choices = ok;
          }
          var pick = choices.slice().sort(function (a, b) {
            return (like(t.captain, b) + (b.skill.physical + b.skill.mental) * 0.25) - (like(t.captain, a) + (a.skill.physical + a.skill.mental) * 0.25);
          })[logic ? 0 : rng.int(choices.length)];
          t.members.push(pick); left.splice(left.indexOf(pick), 1); order.push(pick);
        });
        round++;
      }
      teams.forEach(function (t) { t.members.forEach(function (a) { t.members.forEach(function (b) { if (a !== b) bump(a, b, 0.15); }); }); });
      push({ type: 'teams', sidebar: 'Team Selection', subtitle: 'Team Selection', text: ['The teams will last for the first ' + teamWeeks + ' weeks. Each week, the Head of Household\'s whole team is safe.'],
        groups: teams.map(function (t) {
          return { label: t.name + ' (Captain: ' + t.captain.name + ')', hgs: t.members.map(function (m) { return card(m, [{ t: m === t.captain ? 'Captain' : t.name }]); }) };
        }) });
    }

    /* Pre-set groups (e.g. Big Brother 11's cliques). Houseguests not listed join the smallest group. */
    function fixedTeams(act) {
      teams = sp.teams.fixed.map(function (t) {
        var mem = (t.members || []).map(function (n) { return who(n); }).filter(function (h) { return h && act.indexOf(h) >= 0; });
        return { name: t.name, captain: mem[0] || null, members: mem };
      });
      act.forEach(function (h) {
        if (teamOf(h)) return;
        var small = teams.slice().sort(function (a, b) { return a.members.length - b.members.length; })[0];
        small.members.push(h);
      });
      teams = teams.filter(function (t) { return t.members.length; });
      teams.forEach(function (t) { t.captain = t.captain || t.members[0]; t.members.forEach(function (a) { t.members.forEach(function (b) { if (a !== b) bump(a, b, 0.2); }); }); });
      push({ type: 'teams', sidebar: sp.teams.sidebar || 'The Twist', subtitle: sp.teams.title || 'The Groups',
        text: [sp.teams.text || ('The groups last for the first ' + teamWeeks + ' weeks. Each week, the Head of Household\'s whole group is safe.')],
        groups: teams.map(function (t) { return { label: t.name, hgs: t.members.map(function (m) { return card(m, [{ t: t.name, cls: 'status-team' }]); }) }; }) });
    }

    /* ---------------- extra season twists ---------------- */
    // Weekly food competition: the losers are Have-Nots for the week (slop / PB&J)
    var lastHaveNots = [];
    // The Head of Household always keeps food privileges, so HoHs are never Have-Nots
    function weeklyHaveNots(act, hohRank, hohs) {
      var w = sp.haveNots && sp.haveNots.weekly;
      if (forcedHaveNots && forcedHaveNots.week === weekNo) {
        var fh = forcedHaveNots.members.filter(function (h) { return h.active && (hohs || []).indexOf(h) < 0; });
        forcedHaveNots = null;
        if (fh.length) {
          lastHaveNots = fh;
          push({ type: 'haveNots', sidebar: (w && w.sidebar) || 'Have-Nots', subtitle: (w && w.title) || 'Have-Nots',
            groups: [{ hgs: fh.map(function (h) { return card(h, [{ t: (w && w.label) || 'Have-Not' }]); }) }],
            text: [RS.esc(list(fh)) + (fh.length === 1 ? ' is' : ' are') + ' this week\'s Have-Nots after falling first in the immunity competition.'].concat(w && w.punishmentText ? [w.punishmentText] : []) });
          return;
        }
      }
      if (!w || act.length <= (w.untilFinal || 5)) return;
      if (w.weeks && w.weeks.indexOf(weekNo) < 0) return;
      hohs = (hohs || []).filter(Boolean);
      var pool = act.filter(function (h) { return hohs.indexOf(h) < 0 && !neverNot[h.id]; });
      var count = Math.min((w.counts && w.counts[weekNo]) || w.count || 3, pool.length - 2);
      if (w.allWeeks && w.allWeeks.indexOf(weekNo) >= 0) {
        // BB25 Humili-week: every houseguest except the HoH is a Have-Not
        lastHaveNots = pool.slice();
        push({ type: 'haveNots', sidebar: w.sidebar || 'Have-Nots', subtitle: w.title || 'Have-Nots',
          groups: [{ hgs: pool.map(function (h) { return card(h, [{ t: w.label || 'Have-Not' }]); }) }],
          text: [w.allText || 'Every houseguest except the Head of Household is a Have-Not this week.'].concat(w.punishmentText ? [w.punishmentText] : []) });
        return;
      }
      if (count < 1) return;
      // Team seasons: the last team in the HoH competition are the Have-Nots
      if (w.teamLast && typeof teamPhase === 'function' && teamPhase() && hohRank && hohRank.length) {
        var lastTeam = teamOf(hohRank[hohRank.length - 1]);
        var tl = lastTeam ? lastTeam.members.filter(function (m) { return m.active && hohs.indexOf(m) < 0 && !neverNot[m.id]; }) : [];
        if (tl.length) {
          lastHaveNots = tl;
          push({ type: 'haveNots', sidebar: w.sidebar || 'Have-Nots', subtitle: w.title || 'Have-Nots',
            groups: [{ hgs: tl.map(function (h) { return card(h, [{ t: w.label || 'Have-Not' }]); }) }],
            text: [RS.esc(lastTeam.name) + ' finished last in the Head of Household competition, so ' + RS.esc(list(tl)) + (tl.length === 1 ? ' is' : ' are') + ' the Have-Nots this week.'] });
          return;
        }
      }
      if (w.method === 'outgoingPick' && (w.compWeeks || []).indexOf(weekNo) < 0) {
        // BB22: the first Have-Nots come from the HoH competition; after that the outgoing Have-Nots pick their replacements
        var outgoing = lastHaveNots.filter(function (h) { return h.active && hohs.indexOf(h) < 0; });
        var picked0, txt0;
        if (outgoing.length && weekNo > 1) {
          var cand0 = pool.filter(function (h) { return lastHaveNots.indexOf(h) < 0; });
          var n0 = Math.min(outgoing.length, cand0.length);
          picked0 = cand0.sort(function (a, b) {
            var la = 0, lb = 0; outgoing.forEach(function (o) { la += like(o, a); lb += like(o, b); });
            return !logic ? rng() - 0.5 : la - lb + (rng() - 0.5) * 0.3; }).slice(0, n0);
          picked0.forEach(function (h) { outgoing.forEach(function (o) { bump(h, o, -0.06); }); });
          txt0 = ['The outgoing Have-Nots, ' + RS.esc(list(outgoing)) + ', choose ' + RS.esc(list(picked0)) + ' as the new Have-Nots. They can\'t pick themselves or each other.'];
        } else if (hohRank && hohRank.length) {
          picked0 = hohRank.filter(function (h) { return pool.indexOf(h) >= 0; }).slice(-count);
          txt0 = [RS.esc(list(picked0)) + (picked0.length === 1 ? ' finishes' : ' finish') + ' last in the Head of Household competition and ' + (picked0.length === 1 ? 'is' : 'are') + ' this week\'s Have-Nots.'];
        }
        if (picked0 && picked0.length) {
          lastHaveNots = picked0;
          push({ type: 'haveNots', sidebar: w.sidebar || 'Have-Nots', subtitle: w.title || 'Have-Nots',
            groups: [{ hgs: picked0.map(function (h) { return card(h, [{ t: w.label || 'Have-Not' }]); }) }],
            text: txt0.concat(w.punishmentText ? [w.punishmentText] : []) });
          return;
        }
      }
      if (w.method === 'outgoingPick') w = Object.assign({}, w, { method: 'comp' });
      if (w.method === 'hohPicks') {
        var picker = hohs[0];
        var cand = pool.filter(function (h) { return !(w.noRepeat && lastHaveNots.indexOf(h) >= 0); });
        if (cand.length < count) cand = pool.slice();
        var vols = cand.filter(function (h) { return rng() < 0.12; }).slice(0, count);
        var rest = cand.filter(function (h) { return vols.indexOf(h) < 0; })
          .sort(function (a, b) { return (!logic || !picker ? rng() - 0.5 : like(picker, a) - like(picker, b) + (rng() - 0.5) * 0.3); });
        var picked = vols.concat(rest.slice(0, count - vols.length));
        picked.forEach(function (h) { if (picker && vols.indexOf(h) < 0) bump(h, picker, -0.08); });
        lastHaveNots = picked;
        var txt = [];
        if (vols.length) txt.push(RS.esc(list(vols)) + (vols.length === 1 ? ' volunteers to be a Have-Not.' : ' volunteer to be Have-Nots.'));
        txt.push((picker ? 'As Head of Household, ' + RS.esc(dn(picker)) + ' names ' : 'The Have-Nots this week are ') + RS.esc(list(picked)) + (picker ? ' as this week\'s Have-Nots.' : '.'));
        push({ type: 'haveNots', sidebar: w.sidebar || 'Have-Nots', subtitle: w.title || 'Have-Nots',
          groups: [{ hgs: picked.map(function (h) { return card(h, [{ t: w.label || 'Have-Not' }]); }) }],
          text: txt.concat(w.punishmentText ? [w.punishmentText] : []) });
        return;
      }
      var wkName = (w.names || {})[weekNo];   // the real food competition for this week, when known
      var comp = { name: (wkName && wkName.name) || w.compName || 'Food Competition', type: (wkName && wkName.type) || 'luck', desc: (wkName && wkName.desc) || w.desc || '' };
      var losers = compete(pool, comp).slice(-count);
      lastHaveNots = losers;
      push({ type: 'haveNots', sidebar: w.sidebar || 'Have-Nots', subtitle: wkName ? wkName.name : (w.title || 'Have-Nots'), desc: comp.desc, compType: wkName ? compCategory(comp) : '',
        groups: [{ hgs: losers.map(function (h) { return card(h, [{ t: w.label || 'Have-Not' }]); }) }],
        text: [RS.esc(list(losers)) + (losers.length === 1 ? ' loses' : ' lose') + ' the food competition' + (w.punishment ? ' and ' + (losers.length === 1 ? 'is ' : 'are ') + w.punishment : '') + ' this week.'] });
    }

    // A previously evicted houseguest returns to the game
    var returnDone = {};
    /* BB18 Battle Back ladder: each new evictee (of the first N) duels the reigning Battle Back winner; the last duel's winner re-enters */
    var ladder = null;   // { champ, next, out: [] }
    function ladderEvictees(rt) {
      return hgs.filter(function (h) { return h.placement != null && !h.hidden && (!h.active || h === (ladder && ladder.champ)); })
        .sort(function (a, b) { return b.placement - a.placement; }).slice(0, rt.first || 5);   // eviction order
    }
    function ladderDuels(rt, finalWeek) {
      ladder = ladder || { champ: null, next: 1, out: [] };
      var ev = ladderEvictees(rt);
      if (!ladder.champ && ev.length) ladder.champ = ev[0];
      var back = null;
      while (ladder.champ && ladder.next < ev.length) {
        var chal = ev[ladder.next]; ladder.next++;
        if (chal.active || chal === ladder.champ) continue;
        var isFinal = finalWeek && ladder.next >= Math.min(rt.first || 5, ev.length);
        var dc = isFinal ? compFrom(rt.comp, 'hoh') : compFrom(((rt.duels || {})[weekNo]) || specFor(false).hoh || rt.comp, 'hoh');
        var res = compete([ladder.champ, chal], dc), w = res[0], l = res[1];
        ladder.out.push(l); l.noReturn = true;
        compEvent({ type: 'returnComp', sidebar: rt.compSidebar || 'Battle Back', title: (rt.title || 'Battle Back') + (isFinal ? ': Final Duel' : ': Duel'), comp: dc,
          groups: [{ hgs: [card(ladder.champ, [], {}), card(chal, [], {})], note: RS.esc(dn(ladder.champ)) + ' (the reigning Battle Back winner) faces ' + RS.esc(dn(chal)) + ', the latest evictee.' },
            { hgs: [card(w, [{ t: isFinal ? 'Returns' : 'Advances', cls: 'status-pov' }]), card(l, [{ t: 'Eliminated', cls: 'status-out' }], { gray: true })],
              note: RS.esc(dn(w)) + ' wins the duel' + (isFinal ? ' and earns a spot back in the house!' : ' and stays alive in the Battle Back.') + ' ' + RS.esc(dn(l)) + ' is out of the game for good.' }] });
        ladder.champ = w;
        if (isFinal) { back = w; break; }
      }
      return back;
    }
    function returnTwist() {
      var rtList = [].concat(sp.returnTwist || []);
      // ladder duels in the weeks before its final week
      rtList.forEach(function (x) { if (x.method === 'ladder' && weekNo < x.week && weekNo >= 2 && !returnDone[x.week]) ladderDuels(x, false); });
      var rt = rtList.filter(function (x) { return x.week === weekNo && !returnDone[x.week]; })[0];
      if (!rt) return null;
      returnDone[rt.week] = true;
      var out = hgs.filter(function (h) { return !h.active && !h.hidden && h.placement != null && !h.noReturn; })
        .sort(function (a, b) { return b.placement - a.placement; });  // eviction order
      if (rt.pool === 'jurors') out = out.filter(function (h) { return h.juror; });
      if (rt.first) out = out.slice(0, rt.first);
      out = out.filter(function (h) { return (rt.exclude || []).indexOf(h.name) < 0; });
      if (!out.length) return null;
      var back, groups = [], text = [];
      if (rt.method === 'ladder') {
        back = ladderDuels(rt, true);
        if (!back) return null;
      } else if (rt.method === 'america') {
        back = out.slice().sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0];
        groups.push({ label: 'Eligible to Return', hgs: out.map(function (h) { return card(h, [], { gray: h !== back }); }) });
        text.push('America voted for one of ' + RS.esc(list(out)) + ' to return to the game.');
      } else if (rt.method === 'houseVote' && out.length > 1) {
        var recent = out[out.length - 1];
        var pick = out.filter(function (h) { return h !== recent; }).sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0];
        var cands = [recent, pick], votes = {}, act0 = active();
        cands.forEach(function (c) { votes[c.id] = 0; });
        act0.forEach(function (v) { var c = !logic ? rng.pick(cands) : (like(v, cands[0]) + (rng() - 0.5) * 0.3 >= like(v, cands[1]) + (rng() - 0.5) * 0.3 ? cands[0] : cands[1]); votes[c.id]++; });
        back = votes[cands[0].id] === votes[cands[1].id] ? rng.pick(cands) : (votes[cands[0].id] > votes[cands[1].id] ? cands[0] : cands[1]);
        var lost = back === cands[0] ? cands[1] : cands[0];
        groups.push({ hgs: cands.map(function (h) { return card(h, []); }), note: 'America chose ' + RS.esc(dn(pick)) + ' to face ' + RS.esc(dn(recent)) + ' in a house vote to return.' });
        text.push('By a vote of ' + votes[back.id] + ' to ' + votes[lost.id] + ', the houseguests vote ' + RS.esc(dn(back)) + ' back into the game.');
      } else if (rt.method === 'compVote' && out.length > 1) {
        // BB3: the evictees play competitions down to two, then the houseguests vote one of them back in
        var cvc = compFrom(rt.comp, 'hoh'), cvOrder = compete(out, cvc), cvTop = cvOrder.slice(0, 2), cvOut = cvOrder.slice(2);
        compEvent({ type: 'returnComp', sidebar: rt.compSidebar || 'Return Competition', title: rt.title || 'Return Competition', comp: cvc,
          groups: [{ label: 'Competitors', hgs: out.map(function (h) { return card(h, []); }) },
            { hgs: cvTop.map(function (h) { return card(h, [{ t: 'Advances', cls: 'status-pov' }]); }).concat(cvOut.map(function (h) { return card(h, [{ t: 'Eliminated', cls: 'status-out' }], { gray: true }); })) }],
          text: [RS.esc(list(cvTop)) + ' win their way into the final house vote.' + (cvOut.length ? ' ' + RS.esc(list(cvOut)) + (cvOut.length === 1 ? ' is' : ' are') + ' out of the game for good.' : '')] });
        var cvVotes = {}, cvAct = active(), cvLines = [];
        cvTop.forEach(function (c) { cvVotes[c.id] = 0; });
        cvAct.forEach(function (v) {
          var c = !logic ? rng.pick(cvTop) : (like(v, cvTop[0]) - threat(cvTop[0]) * 0.2 + (rng() - 0.5) * 0.3 >= like(v, cvTop[1]) - threat(cvTop[1]) * 0.2 + (rng() - 0.5) * 0.3 ? cvTop[0] : cvTop[1]);
          cvVotes[c.id]++; cvLines.push(RS.esc(dn(v)) + ' votes for ' + RS.esc(dn(c)) + ' to return.');
        });
        back = cvVotes[cvTop[0].id] === cvVotes[cvTop[1].id] ? rng.pick(cvTop) : (cvVotes[cvTop[0].id] > cvVotes[cvTop[1].id] ? cvTop[0] : cvTop[1]);
        var cvLost = back === cvTop[0] ? cvTop[1] : cvTop[0];
        groups.push({ hgs: cvTop.map(function (h) { return card(h, [{ t: 'Votes: ' + cvVotes[h.id] }], { gray: h !== back }); }), note: cvLines });
        text.push('By a vote of ' + cvVotes[back.id] + ' to ' + cvVotes[cvLost.id] + (cvVotes[back.id] === cvVotes[cvLost.id] ? ' (the tie is broken at random)' : '') + ', the houseguests vote ' + RS.esc(dn(back)) + ' back into the game.');
      } else if (rt.method === 'americaComp' && out.length > 1) {
        var latest = out[out.length - 1];
        var amPick = out.filter(function (h) { return h !== latest; }).sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0];
        var ac = compFrom(rt.comp, 'hoh');
        back = compete([latest, amPick], ac)[0];
        compEvent({ type: 'returnComp', sidebar: rt.compSidebar || 'Return Competition', title: rt.title || 'Return Competition', comp: ac,
          groups: [{ hgs: [card(amPick, []), card(latest, [])], note: 'America voted for ' + RS.esc(dn(amPick)) + ' to battle ' + RS.esc(dn(latest)) + ' for a spot back in the house.' },
            { hgs: [card(back, [], { bare: true })] }],
          text: [RS.esc(dn(back)) + ' wins the competition!'] });
      } else if (rt.method === 'showdown' && out.length > 1) {
        // BB19 Battle Back: playoff rounds among the evictees, then a duel with a houseguest the house votes in
        var rds = rt.rounds || [], alive = out.slice(), ri;
        for (ri = 0; ri < rds.length && alive.length > 1; ri++) {
          var rc = compFrom(rds[ri], 'hoh'), adv = rds[ri].advance || 1;
          var order = compete(alive, rc), ahead = order.slice(0, adv), gone = order.slice(adv);
          compEvent({ type: 'returnComp', sidebar: 'Battle Back Round ' + (ri + 1), title: (rt.title || 'Battle Back') + ' - Round ' + (ri + 1), comp: rc,
            groups: [{ label: 'Competitors', hgs: alive.map(function (h) { return card(h, []); }) },
              { hgs: ahead.map(function (h) { return card(h, [{ t: 'Advances', cls: 'status-pov' }]); }).concat(gone.map(function (h) { return card(h, [{ t: 'Eliminated', cls: 'status-out' }], { gray: true }); })) }],
            text: [RS.esc(list(ahead)) + (ahead.length === 1 ? ' advances.' : ' advance.') + ' ' + RS.esc(list(gone)) + (gone.length === 1 ? ' is' : ' are') + ' out of the game for good.'] });
          alive = ahead;
        }
        var champ = alive[0], hv = active(), cv = {}, vt = [];
        hv.forEach(function (v) {
          var opts = hv.filter(function (x) { return x !== v; });
          var pickC = !logic ? rng.pick(opts) : opts.slice().sort(function (a, b) {
            var sa = (a.skill.physical + a.skill.mental + a.skill.endurance) / 3 + like(v, a) * 0.25 + rng() * 0.35;
            var sb = (b.skill.physical + b.skill.mental + b.skill.endurance) / 3 + like(v, b) * 0.25 + rng() * 0.35;
            return sb - sa; })[0];
          cv[pickC.id] = (cv[pickC.id] || 0) + 1; vt.push(RS.esc(dn(v)) + ' votes for ' + RS.esc(dn(pickC)) + '.');
        });
        var top = Math.max.apply(null, hv.map(function (h) { return cv[h.id] || 0; }));
        var challenger = rng.pick(hv.filter(function (h) { return (cv[h.id] || 0) === top; }));
        push({ type: 'twist', sidebar: 'Houseguest Challenger', title: 'Houseguest Challenger',
          groups: [{ hgs: [], note: 'The houseguests don\'t know which evictee is waiting for them. Each one votes for a houseguest, other than themselves, to face the evictee in the final round.' },
            { hgs: [], note: vt },
            { hgs: hv.map(function (h) { return card(h, [{ t: 'Votes: ' + (cv[h.id] || 0) }], { gray: h !== challenger }); }) },
            { hgs: [card(challenger, [], { bare: true })], note: 'With ' + top + (top === 1 ? ' vote' : ' votes') + ', ' + RS.esc(dn(challenger)) + ' is the houseguest challenger.' }],
          text: [] });
        var ch = rt.finalChoices || [], fc;
        if (ch.length) {
          fc = ch.slice().sort(function (a, b) { var t1 = a.type in champ.skill ? champ.skill[a.type] : 0.5, t2 = b.type in champ.skill ? champ.skill[b.type] : 0.5; return (t2 + rng() * 0.3) - (t1 + rng() * 0.3); })[0];
        }
        var fcomp = compFrom(fc || rt.comp, 'hoh');
        var fin = compete([champ, challenger], fcomp)[0];
        compEvent({ type: 'returnComp', sidebar: 'Battle Back Final', title: (rt.title || 'Battle Back') + ' - Final Round', comp: fcomp,
          groups: [{ hgs: [card(champ, [{ t: 'Evictee' }]), card(challenger, [{ t: 'Houseguest Challenger' }])],
            note: RS.esc(dn(champ)) + ' gets to choose the final competition and picks ' + RS.esc(fcomp.name) + '.' },
            { hgs: [card(fin, [], { bare: true })] }],
          text: [RS.esc(dn(fin)) + ' wins the final round!'] });
        if (fin === challenger) {
          push({ type: 'twist', sidebar: rt.resultSidebar || 'Returning Houseguest', title: rt.pageTitle || 'Battle Back Result',
            groups: [{ hgs: [card(champ, [], { gray: true })], note: RS.esc(dn(challenger)) + ' blocks the Battle Back. ' + RS.esc(dn(champ)) + ' stays evicted, and nobody returns to the house.' }],
            text: rt.text ? [rt.text] : [] });
          return null;
        }
        back = champ;
      } else {
        var comp = compFrom(rt.comp, 'hoh');
        back = compete(out, comp)[0];
        compEvent({ type: 'returnComp', sidebar: rt.compSidebar || 'Return Competition', title: rt.title || 'Return Competition', comp: comp,
          groups: [{ label: 'Competitors', hgs: out.map(function (h) { return card(h, []); }) }, { hgs: [card(back, [], { bare: true })] }],
          text: [RS.esc(dn(back)) + ' wins the competition!'] });
      }
      // everyone evicted before the returnee moves up one place, so placements stay 1..N
      var oldPlace = back.placement;
      hgs.forEach(function (h) {
        if (h !== back && !h.active && h.placement != null && h.placement < oldPlace) {
          h.placement++; h.juror = jurySize > 0 && h.placement <= jurySize + 2;
        }
      });
      back.active = true; back.placement = null; back.juror = false; back.returned = (back.returned || 0) + 1;
      popAdj(back, 0.03);
      groups.push({ hgs: [card(back, [], { bare: true })], note: RS.esc(dn(back)) + ' re-enters the Big Brother house!' });
      push({ type: 'twist', sidebar: rt.resultSidebar || 'Returning Houseguest', title: rt.pageTitle || 'Returning Houseguest', groups: groups, text: (rt.text ? [rt.text] : []).concat(text) });
      return back;
    }

    // A hidden houseguest (e.g. a twin) enters the game partway through
    function lateEntry() {
      var le = sp.lateEntry, h = le && who(le.name);
      if (!h || !h.hidden || weekNo !== le.week) return;
      h.hidden = false; h.active = true;
      var partner = who(le.partner);
      if (partner) { bump(h, partner, 0.3); bump(partner, h, 0.3); }
      push({ type: 'twist', sidebar: le.sidebar || 'The Twist', title: le.title || 'The Twist',
        groups: [{ hgs: [partner, h].filter(Boolean).map(function (x) { return card(x, []); }), note: le.text || (RS.esc(dn(h)) + ' enters the game!') }], text: [] });
    }

    // America's Player: one houseguest acts on America's instructions
    var apHg = null;
    function apOn() { var ap = sp.americasPlayer; return apHg && apHg.active && (!ap.lastWeek || weekNo <= ap.lastWeek); }
    function setupAmericasPlayer() {
      var ap = sp.americasPlayer;
      if (!ap || apHg || weekNo !== 1) return;
      apHg = (ap.name && who(ap.name) && who(ap.name).active) ? who(ap.name) : rng.pick(active());
      push({ type: 'twist', sidebar: ap.sidebar || 'America\'s Player', title: ap.title || 'America\'s Player',
        groups: [{ hgs: [card(apHg, [], { bare: true })], note: ap.text ? ap.text.replace(/\{name\}/g, RS.esc(dn(apHg))) : RS.esc(dn(apHg)) + ' is America\'s Player.' }], text: [] });
    }
    function leastPopular(pool) { return pool.slice().sort(function (a, b) { return (a.pop + rng() * 0.08) - (b.pop + rng() * 0.08); })[0]; }

    // Saboteur(s)
    var sabs = [];   // { h, weeksLeft, prize, fromWeek }
    function setupSaboteur() {
      var sb = sp.saboteur;
      if (!sb || weekNo !== 1 || sabs.length) return;
      var pick = (sb.name && who(sb.name) && who(sb.name).active) ? who(sb.name) : rng.pick(active());
      sabs.push({ h: pick, weeksLeft: sb.weeks || 99, prize: sb.prize || '', fromWeek: 1 });
      push({ type: 'twist', sidebar: 'The Saboteur', title: 'The Saboteur', groups: [{ hgs: [card(pick, [], { bare: true })], note: (sb.text || '{name} is secretly the Saboteur.').replace(/\{name\}/g, RS.esc(dn(pick))) }], text: [] });
    }
    function saboteurWeek(act) {
      var acts = (sp.saboteur && sp.saboteur.acts) || ['A mysterious message on the TV accuses {a} and {b} of working together.'];
      sabs.forEach(function (sb) {
        if (!sb.h.active || sb.weeksLeft <= 0 || sb.done) return;
        if (sb.fromWeek === weekNo && sb.skipFirst) return;
        var pool = act.filter(function (h) { return h !== sb.h; });
        if (pool.length < 2) return;
        var a = rng.pick(pool), b = other(a, pool);
        bump(a, b, -0.2); bump(b, a, -0.2);
        pool.forEach(function (h) { bump(h, sb.h, -0.03); });
        push({ type: 'twist', sidebar: 'Saboteur Strikes', title: 'The Saboteur Strikes',
          text: [rng.pick(acts).replace(/\{a\}/g, RS.esc(dn(a))).replace(/\{b\}/g, RS.esc(dn(b)))], groups: [] });
        sb.weeksLeft--;
        if (sb.weeksLeft <= 0 && sb.prize) {
          sb.done = true;
          push({ type: 'twist', sidebar: 'Saboteur Payday', title: 'The Saboteur', groups: [{ hgs: [card(sb.h, [], { bare: true })],
            note: RS.esc(dn(sb.h)) + ' completes ' + pr(sb.h, 2) + ' run as the Saboteur and earns ' + RS.esc(sb.prize) + '.' }], text: [] });
        }
      });
    }

    // Pandora's Box: the HoH is tempted with a box that brings a reward and a consequence
    var diamond = null;   // { h, used }
    var pandoraFlags = {};   // this week's Pandora's Box effects (forfeitPov, goldenBall)
    function pandoraBox(hoh, act) {
      var pb = sp.pandora && (sp.pandora[weekNo] || sp.pandora['F' + remaining()]);
      if (!pb) return;
      var opens = !logic ? rng() < 0.7 : rng() < 0.55 + hoh.strategy * 0.2 + (1 - hoh.loyalty) * 0.1;
      var name = RS.esc(dn(hoh)), text = [], groups = [{ hgs: [card(hoh, [], { bare: true })] }];
      if (!opens) { text.push(name + ' is offered Pandora\'s Box but leaves it closed.'); }
      else {
        var evicted = hgs.filter(function (h) { return !h.active && !h.hidden && h.placement != null; });
        var guest = evicted.length ? rng.pick(evicted) : null;
        var t = (pb.text || '{hoh} opens Pandora\'s Box.').replace(/\{hoh\}/g, name).replace(/\{evictee\}/g, guest ? RS.esc(dn(guest)) : 'a former houseguest');
        text.push(t);
        if (pb.kind === 'diamondVeto') {
          diamond = { h: hoh, used: false };
          groups[0] = { hgs: [card(hoh, [{ t: 'Diamond Power of Veto', cls: 'status-pov' }])] };
        }
        if (pb.kind === 'forfeitPov') {
          // BB11: the HoH who opened the box gives up their spot in this week's Veto competition
          pandoraFlags.forfeitPov = hoh;
          groups[0] = { hgs: [card(hoh, [{ t: 'Out of the Veto' }])] };
        }
        if (pb.kind === 'goldenBall') {
          // BB14: a claw game hides the Golden Ball of Veto; its winner holds a Veto for this week's ceremony and can't play in the Veto competition
          var clawPool = act.filter(function (h) { return h !== hoh; });
          var ballWin = compete(clawPool, { name: 'Claw Game', type: 'luck' })[0];
          if (ballWin) {
            pandoraFlags.goldenBall = ballWin;
            text.push(RS.esc(dn(ballWin)) + ' wins the Golden Ball of Veto in the claw game. ' + RS.esc(dn(ballWin)) + ' holds a Power of Veto for this week\'s ceremony, but can\'t play in the Veto competition.');
            groups.push({ label: 'Golden Ball of Veto', hgs: [card(ballWin, [{ t: 'Golden Ball of Veto', cls: 'status-pov' }])] });
          }
        }
        if (pb.kind === 'duoWeek' && sp.duos) {
          // BB13: the HoH picks a partner, and the duos twist comes back for one week
          var dPool = act.filter(function (h) { return h !== hoh; });
          var mate = dPool.slice().sort(function (a, b) { return !logic ? rng() - 0.5 : (like(hoh, b) + (allied(hoh, b) ? 0.5 : 0)) - (like(hoh, a) + (allied(hoh, a) ? 0.5 : 0)); })[0];
          if (mate) {
            duoMap = {}; duoMap[hoh.id] = mate.id; duoMap[mate.id] = hoh.id;
            var dRest = rng.shuffle(dPool.filter(function (h) { return h !== mate; })), dPairs = [[hoh, mate]];
            while (dRest.length >= 2) {
              var da = dRest.shift();
              dRest.sort(function (x, y) { return !logic ? 0 : like(da, y) - like(da, x); });
              var db = dRest.shift(); duoMap[da.id] = db.id; duoMap[db.id] = da.id; dPairs.push([da, db]);
            }
            tempDuoWeek = weekNo;
            text.push(RS.esc(dn(hoh)) + ' picks ' + RS.esc(dn(mate)) + ' as a partner, and the duos are back for one week.');
            dPairs.forEach(function (pp) { groups.push({ label: dn(pp[0]) + ' & ' + dn(pp[1]), hgs: [card(pp[0], []), card(pp[1], [])] }); });
          }
        }
        if (pb.houseCost) act.forEach(function (h) { if (h !== hoh) bump(h, hoh, -pb.houseCost); });
        if (pb.newSaboteur) {
          var cand = act.filter(function (h) { return h !== hoh && !sabs.some(function (s) { return s.h === h; }); });   // a past Saboteur can't be chosen again
          var ns = cand.slice().sort(function (a, b) { return (b.pop + rng() * 0.2) - (a.pop + rng() * 0.2); })[0];
          if (ns) {
            sabs.push({ h: ns, weeksLeft: pb.newSaboteur.weeks || 2, prize: pb.newSaboteur.prize || '', fromWeek: weekNo });
            text.push('Opening the box also lets America choose a new Saboteur: ' + RS.esc(dn(ns)) + '.');
            groups.push({ label: 'The New Saboteur', hgs: [card(ns, [{ t: 'Saboteur', cls: 'status-nom' }])] });
          }
        }
      }
      push({ type: 'pandora', sidebar: opens ? 'Pandora\'s Box Opened' : 'Pandora\'s Box Offer', title: 'Pandora\'s Box', groups: groups, text: text });
    }

    // Coup d'État: a secret power to overturn the nominations
    var coup = null;   // { h, left }
    function awardCoup(act) {
      var c = sp.coup;
      if (!c || coup || weekNo !== c.week) return;
      var h, how;
      var cn = c.name || 'the Coup d\'État';
      if (c.method === 'america') { h = act.slice().sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0]; how = (c.howText || 'America has voted to give {name} ' + cn + '.').replace(/\{name\}/g, RS.esc(dn(h))); }
      else { h = compete(act, { type: c.compType || 'mental' })[0]; how = (c.howText || '{name} is the first to solve the clues and wins ' + cn + '.').replace(/\{name\}/g, RS.esc(dn(h))); }
      coup = { h: h, left: c.evictions || 2 };
      push({ type: 'twist', sidebar: c.name || 'Coup d\'État', title: c.name || 'Coup d\'État',
        groups: [{ hgs: [card(h, [], { bare: true })], note: [how, c.text || ''].filter(Boolean) }], text: [] });
    }
    // returns { noms, holder } if the Coup is used this round
    function maybeCoup(act, hoh, finalNoms, pov) {
      if (!coup || coup.used || coup.left <= 0) return null;
      coup.left--;
      var h = coup.h;
      if (!h.active || h === hoh || act.length < 5) return null;
      var onBlock = finalNoms.indexOf(h) >= 0;
      var friend = finalNoms.some(function (n) { return n !== h && (allied(h, n) || like(h, n) > 0.45); });
      var chance = !logic ? 0.25 : onBlock ? 0.8 : friend ? 0.25 : 0.03;
      if (coup.left === 0) chance += 0.1;
      if (rng() >= chance) return null;
      var pool = noClose(h, act.filter(function (x) { return x !== h && x !== hoh && x !== pov; }), 2);
      pool.sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(h, a) + (allied(h, a) ? 1 : 0) - threat(a) * 0.3) - (like(h, b) + (allied(h, b) ? 1 : 0) - threat(b) * 0.3)); });
      if (pool.length < 2) return null;
      coup.used = true;
      return { noms: pool.slice(0, 2), holder: h };
    }

    // Diamond Power of Veto: the holder saves a nominee and names the replacement
    function maybeDiamond(act, hoh, finalNoms, safe, savedThisWeek) {
      if (!diamond || diamond.used || !diamond.h.active || act.length <= 4) return null;
      var h = diamond.h, target = null;
      if (finalNoms.indexOf(h) >= 0) target = h;
      else {
        var fav = finalNoms.slice().sort(function (a, b) { return (like(h, b) + (allied(h, b) ? 0.5 : 0)) - (like(h, a) + (allied(h, a) ? 0.5 : 0)); })[0];
        if (fav && rng() < (logic ? (allied(h, fav) ? 0.35 : 0.05) : 0.2)) target = fav;
      }
      if (!target) return null;
      var pool = noClose(h, act.filter(function (x) { return x !== hoh && x !== h && x !== target && finalNoms.indexOf(x) < 0 && !safe[x.id] && (savedThisWeek || []).indexOf(x) < 0; }));
      if (!pool.length) return null;
      pool.sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(h, a) - threat(a) * 0.3) - (like(h, b) - threat(b) * 0.3)); });
      diamond.used = true;
      return { holder: h, target: target, repl: pool[0] };
    }

    /* ---------------- Dynamic Duos (BB13) ---------------- */
    var duoMap = null;   // id -> partner
    var tempDuoWeek = null;   // BB13: Pandora's Box brought the duos back for one week
    function duoPhase() { return !!duoMap && sp.duos && (weekNo <= sp.duos.weeks || tempDuoWeek === weekNo); }
    function duoPartner(h) { return duoMap && duoMap[h.id] ? byId[duoMap[h.id]] : null; }
    function keyActive(h) { return !!h.goldenKey && active().length > (sp.duos && sp.duos.keyUntil || 10); }
    function setupDuos() {
      if (!sp.duos || duoMap || weekNo !== 1) return;
      duoMap = {};
      var pairs = [];
      (sp.duos.pairs || []).forEach(function (pp) {
        var a = who(pp[0]), b = who(pp[1]);
        if (a && b && a.active && b.active && !duoMap[a.id] && !duoMap[b.id]) { duoMap[a.id] = b.id; duoMap[b.id] = a.id; pairs.push([a, b]); }
      });
      var rest = rng.shuffle(active().filter(function (h) { return !duoMap[h.id]; }));
      while (rest.length >= 2) { var a = rest.shift(), b = rest.shift(); duoMap[a.id] = b.id; duoMap[b.id] = a.id; pairs.push([a, b]); }
      pairs.forEach(function (pp) { bump(pp[0], pp[1], 0.3); bump(pp[1], pp[0], 0.3); });
      push({ type: 'twist', sidebar: sp.duos.sidebar || 'The Twist', title: sp.duos.title || 'The Twist', text: sp.duos.text ? [sp.duos.text] : [],
        groups: pairs.map(function (pp) { return { label: dn(pp[0]) + ' & ' + dn(pp[1]), hgs: [card(pp[0], []), card(pp[1], [])] }; }) });
    }
    // HoH nominates a whole duo
    function pickDuoNoms(hoh, safe, act) {
      var seen = {}, opts = [];
      act.forEach(function (h) {
        var p = duoPartner(h);
        if (!p || !p.active || seen[h.id] || h === hoh || p === hoh || safe[h.id] || safe[p.id]) return;
        seen[h.id] = seen[p.id] = 1;
        opts.push([h, p]);
      });
      if (!opts.length) return null;
      var okDuos = opts.filter(function (pp) { return !closeAlly(hoh, pp[0]) && !closeAlly(hoh, pp[1]); });
      if (okDuos.length) opts = okDuos;   // never a duo with the HoH's closest ally in it, if there's another choice
      var noAllyDuos = opts.filter(function (pp) { return !unreasonedAlly(hoh, pp[0]) && !unreasonedAlly(hoh, pp[1]); });
      if (noAllyDuos.length) opts = noAllyDuos;   // nor one with an ally they have no reason to nominate
      function sc(pp) { return !logic ? rng() : (like(hoh, pp[0]) + like(hoh, pp[1])) / 2 - (threat(pp[0]) + threat(pp[1])) * 0.2 + (rng() - 0.5) * 0.25; }
      opts.forEach(function (pp) { pp.s = sc(pp); });
      opts.sort(function (x, y) { return x.s - y.s; });
      return [opts[0][0], opts[0][1]];
    }

    /* ---------------- Coaches (BB14) ---------------- */
    function coachTeamOf(h) { return sp.coaches ? sp.coaches.list.filter(function (t) { return who(t.coach) === h || (t.players || []).some(function (n) { return who(n) === h; }); })[0] : null; }
    function coachPhase() { return sp.coaches && weekNo < sp.coaches.resetWeek; }
    function coachesIntro() {
      if (!sp.coaches || weekNo !== 1) return;
      push({ type: 'twist', sidebar: sp.coaches.sidebar || 'The Coaches', title: sp.coaches.title || 'The Coaches', text: sp.coaches.text ? [sp.coaches.text] : [],
        groups: sp.coaches.list.filter(function (t) { return who(t.coach); }).map(function (t) {
          return { label: 'Team ' + who(t.coach).first, hgs: [card(who(t.coach), [{ t: 'Coach', cls: 'status-hoh' }])].concat((t.players || []).map(function (n) { return who(n); }).filter(Boolean).map(function (h) { return card(h, [{ t: 'Team ' + who(t.coach).first, cls: 'status-team' }]); })) };
        }) });
    }
    function coachesEnter() {
      if (!sp.coaches || weekNo !== sp.coaches.resetWeek) return;
      var entering = hgs.filter(function (h) { return h.isCoach && h.hidden; });
      if (!entering.length) return;
      entering.forEach(function (h) { h.hidden = false; h.active = true; });
      push({ type: 'twist', sidebar: sp.coaches.resetSidebar || 'The Reset', title: sp.coaches.resetTitle || 'The Reset',
        groups: [{ hgs: entering.map(function (h) { return card(h, []); }), note: sp.coaches.resetText || 'The coaches join the game as houseguests!' }], text: [] });
    }
    function coachesComp(hoh, makeSafe, act) {
      if (!coachPhase()) return;
      var coaches = hgs.filter(function (h) { return h.isCoach && h.hidden; });
      if (coaches.length < 2) return;
      var comp = compFrom((sp.coaches.compsByWeek || {})[weekNo] || sp.coaches.comp, 'hoh');
      var w = compete(coaches, comp)[0];
      var team = coachTeamOf(w), players = (team.players || []).map(function (n) { return who(n); }).filter(function (h) { return h && h.active && h !== hoh; });
      var text = [RS.esc(dn(w)) + ' wins the Coaches\' Competition!'], groups = [{ hgs: [card(w, [], { bare: true })] }];
      if (players.length) {
        var pick = players.slice().sort(function (a, b) { return (like(hoh, a) - threat(a) * 0.3) - (like(hoh, b) - threat(b) * 0.3); })[0];
        makeSafe(pick, 'Coach Immunity');
        groups.push({ hgs: [card(pick, [{ t: 'Immune', cls: 'status-pov' }])] });
        text.push(RS.esc(dn(w)) + ' gives immunity to ' + RS.esc(dn(pick)) + ' for the week.');
      }
      compEvent({ type: 'coachComp', sidebar: 'Coaches\' Competition', title: 'Coaches\' Competition', comp: comp, groups: groups, text: text });
    }

    /* ---------------- Team America (BB16) ---------------- */
    var taMembers = null;
    function teamAmericaWeek() {
      var ta = sp.teamAmerica;
      if (!ta || weekNo > (ta.weeks || 8)) return;
      if (!taMembers) {
        taMembers = (ta.names || []).map(function (n) { return who(n); }).filter(function (h) { return h && h.active; });
        var rest = rng.shuffle(active().filter(function (h) { return taMembers.indexOf(h) < 0; }));
        while (taMembers.length < (ta.size || 3) && rest.length) taMembers.push(rest.shift());
        taMembers.forEach(function (a) { taMembers.forEach(function (b) { if (a !== b) bump(a, b, 0.2); }); });
        push({ type: 'twist', sidebar: 'Team America', title: 'Team America', groups: [{ hgs: taMembers.map(function (h) { return card(h, []); }) }],
          text: [ta.text || 'America has chosen a secret team. Each week they work together on tasks from America, and every completed task pays each of them money.'] });
        return;
      }
      var live = taMembers.filter(function (h) { return h.active; });
      if (!live.length) return;
      var tasks = ta.tasks || ['start a rumor in the house', 'get a houseguest to say a secret phrase', 'convince the house to throw a party'];
      var ok = rng() < 0.65;
      push({ type: 'twist', sidebar: 'Team America', title: 'Team America', groups: [{ hgs: live.map(function (h) { return card(h, []); }) }],
        text: ['This week, Team America must ' + rng.pick(tasks) + '. ' + (ok ? 'They complete the task, and each member earns ' + (ta.prize || '$5,000') + '.' : 'They fail the task this time.')] });
    }

    /* ---------------- MVP (BB15) ---------------- */
    var mvpNoRepl = false, thirdNamer = null;   // thirdNamer: { nom, by } — BB18 Roadkill: its winner names the replacement if their nominee is vetoed
    function mvpNominee(hoh, noms, safe, act, makeSafe) {
      var mode = sp.mvp && sp.mvp.weeks && sp.mvp.weeks[weekNo];
      mvpNoRepl = false; thirdNamer = null;
      if (!mode) return null;
      var pool = act.filter(function (h) { return h !== hoh && !safe[h.id] && noms.indexOf(h) < 0; });
      if (!pool.length) return null;
      var nom, groups = [], text = [];
      var spec = specFor(false);
      if (mode === 'roadkill') {
        var rkComp = compFrom(spec.roadkill || sp.mvp.comp, 'hoh');
        var rk = compete(act.filter(function (h) { return h !== hoh && noms.indexOf(h) < 0; }), rkComp)[0];
        var rpool = noClose(rk, pool.filter(function (h) { return h !== rk; }));
        if (!rk || !rpool.length) return null;
        rpool.sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(rk, a) - threat(a) * 0.3) - (like(rk, b) - threat(b) * 0.3)); });
        nom = rpool[0]; bump(nom, rk, -0.25);
        compEvent({ type: 'mvp', sidebar: 'BB Roadkill', title: 'BB Roadkill', comp: rkComp,
          groups: [{ hgs: [card(rk, [], { bare: true })], note: RS.esc(dn(rk)) + ' wins BB Roadkill.' },
            { hgs: [card(nom, [], { bare: true })], note: RS.esc(dn(rk)) + ' secretly names ' + RS.esc(dn(nom)) + ' as the third nominee. If the Veto is used on ' + RS.esc(dn(nom)) + ', ' + RS.esc(dn(rk)) + ' secretly names the replacement.' }], text: [] });
        thirdNamer = { nom: nom, by: rk };
        return nom;
      }
      if (mode === 'temptation' || mode === 'fieldTrip') {
        var tComp = compFrom(spec.temptation || sp.mvp.comp, 'hoh');
        var tp = mode === 'fieldTrip'
          ? act.filter(function (h) { return h !== hoh && noms.indexOf(h) < 0; }).sort(function () { return rng() - 0.5; }).slice(0, 3)
          : act.filter(function (h) { return h !== hoh && noms.indexOf(h) < 0 && rng() < (logic ? 0.25 + (h.skill.physical + h.skill.mental) * 0.25 : 0.5); });
        if (mode === 'temptation' && tp.length < 2) {
          // BB19 always had players (four opted in each week): if too few volunteer, the most confident competitors step up
          act.filter(function (h) { return h !== hoh && noms.indexOf(h) < 0 && tp.indexOf(h) < 0; })
            .sort(function (a, b) { return (b.skill.physical + b.skill.mental) - (a.skill.physical + a.skill.mental); })
            .slice(0, 2 - tp.length).forEach(function (h) { tp.push(h); });
        }
        if (tp.length < 2) return null;
        var tOrder = compete(tp, tComp), tw = tOrder[0], tl = tOrder[tOrder.length - 1];
        if (makeSafe) makeSafe(tw, mode === 'fieldTrip' ? 'Field Trip Winner' : 'Temptation Winner');
        nom = safe[tl.id] ? null : tl;
        var tgroups = [{ label: 'Players', hgs: tp.map(function (h) { return card(h, []); }) },
          { hgs: [card(tw, [], { bare: true })], note: RS.esc(dn(tw)) + ' wins and is safe this week.' }];
        if (nom) tgroups.push({ hgs: [card(nom, [], { bare: true })], note: RS.esc(dn(nom)) + ' finishes last and becomes the third nominee. If the Veto is used on ' + pr(nom, 1) + ', there is no replacement.' });
        if (mode === 'fieldTrip' && tOrder.length > 2) tgroups.push({ hgs: [card(tOrder[1], [], { bare: true })], note: RS.esc(dn(tOrder[1])) + ' finishes second and takes a punishment.' });
        compEvent({ type: 'mvp', sidebar: mode === 'fieldTrip' ? 'America\'s Field Trip' : 'Temptation Competition', title: mode === 'fieldTrip' ? 'America\'s Field Trip' : 'Temptation Competition', comp: tComp, groups: tgroups, text: [] });
        mvpNoRepl = true;   // a third nominee who lost a competition isn't replaced if they're vetoed
        return nom;
      }
      if (mode === 'america') {
        nom = leastPopular(pool);
        text.push('America has nominated a third houseguest: ' + RS.esc(dn(nom)) + '.');
      } else {
        var mvp = act.filter(function (h) { return h !== hoh && noms.indexOf(h) < 0; }).sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0];
        var mpool = noClose(mvp, pool.filter(function (h) { return h !== mvp; }));
        if (!mvp || !mpool.length) return null;
        mpool.sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(mvp, a) - threat(a) * 0.3) - (like(mvp, b) - threat(b) * 0.3)); });
        nom = mpool[0];
        bump(nom, mvp, -0.2);
        groups.push({ hgs: [card(mvp, [], { bare: true })], note: 'America has chosen ' + RS.esc(dn(mvp)) + ' as this week\'s MVP.' });
        text.push('The MVP secretly nominates ' + RS.esc(dn(nom)) + ' as the third nominee.');
      }
      groups.push({ hgs: [card(nom, [], { bare: true })], note: text.join(' ') });
      push({ type: 'mvp', sidebar: 'MVP', title: mode === 'america' ? 'America\'s Nominee' : 'The MVP', groups: groups, text: [] });
      return nom;
    }

    /* ---------------- BB18-BB22 twists ---------------- */
    // Round Trip Ticket: a secret ticket that sends its holder straight back if evicted
    var rtt = null;   // { h }
    function roundTripWeek(act) {
      var t = sp.roundTrip;
      if (!t || rtt || weekNo !== t.week) return;
      rtt = { h: rng.pick(act) };
      push({ type: 'twist', sidebar: 'Round Trip Ticket', title: 'Round Trip Ticket', groups: [{ hgs: [card(rtt.h, [], { bare: true })],
        note: (t.text || '{name} finds the Round Trip Ticket.').replace(/\{name\}/g, RS.esc(dn(rtt.h))) }], text: [] });
    }
    function roundTripValid() { return rtt && !rtt.used && weekNo <= sp.roundTrip.lastWeek; }

    // Weekly gifts from America (BB18 care packages, BB20 app store, BB22 basement powers...)
    var gifted = {}, neverNot = {};
    var giftSafe = null, giftCoHoh = null, selfSavers = [], giftOrder = [];   // selfSavers: { h, until, name, anyNominee }
    function weeklyGift(act, hoh, makeSafe) {
      var g = sp.gifts && sp.gifts[weekNo];
      giftCoHoh = null;
      if (!g) return;
      [].concat(g).forEach(function (gift) {
        var pool = act.filter(function (h) { return !gifted[h.id] && h !== hoh; });
        if (!pool.length) return;
        var who, gcomp = null, gplayers = null;
        if (gift.pick === 'americaTop') {
          // America votes the houseguests who get to play (the most popular ones)
          gplayers = act.slice().sort(function (a, b) { return (b.pop + rng() * 0.2) - (a.pop + rng() * 0.2); }).slice(0, gift.players || 4);
          gcomp = compFrom(gift.comp, 'hoh');
          giftOrder = compete(gplayers, gcomp);
          who = giftOrder[0];
        }
        else if (gift.pick === 'comp') {
          gplayers = gift.players ? rng.shuffle(act.filter(function (h) { return h !== hoh; })).slice(0, gift.players) : pool;
          gcomp = compFrom(specFor(false).whack || gift.comp, 'hoh');
          giftOrder = compete(gplayers, gcomp);
          who = giftOrder[0];
        }
        else if (gift.pick === 'nextPlace') {
          // another winner of the same competition (BB22's BB Basement had three winners)
          who = giftOrder.filter(function (h) { return !gifted[h.id]; })[0];
          if (!who) return;
        }
        else if (gift.pick === 'least') who = leastPopular(pool);
        else who = pool.slice().sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0];
        gifted[who.id] = true;
        var note = (gift.text || '{name} receives ' + gift.name + '.').replace(/\{name\}/g, RS.esc(dn(who)));
        if (gift.kind === 'safety') makeSafe(who, gift.name);
        if (gift.kind === 'neverNot') neverNot[who.id] = true;   // can't be a Have-Not for the rest of the season
        if (gift.kind === 'coHoh') giftCoHoh = who;
        if (gift.kind === 'selfSave') selfSavers.push({ h: who, until: weekNo + (gift.weeks || 3) - 1, name: gift.name, anyNominee: !!gift.anyNominee });
        if (gift.kind === 'coup' && !coup) coup = { h: who, left: gift.evictions || 1, cfg: { name: gift.name } };
        if (['bonusLife', 'cloud', 'identityTheft', 'nightmare', 'chaos', 'panic', 'replay', 'blocker', 'invincibility', 'blockVotes'].indexOf(gift.kind) >= 0)
          powers.push({ kind: gift.kind, name: gift.name, h: who, untilWeek: gift.untilWeek, minActive: gift.minActive, left: gift.left, evictions: gift.evictions, comp: gift.reentry, count: gift.count });
        var ggroups = [{ hgs: [card(who, [], { bare: true })], note: note }];
        if (gplayers && (gift.players || gift.pick === 'americaTop')) ggroups.unshift({ label: 'Players', hgs: gplayers.map(function (h) { return card(h, []); }) });
        if (gift.pick === 'nextPlace') ggroups[0].note = note;
        if (gcomp) compEvent({ type: 'twist', sidebar: gift.sidebar || gift.name, title: gift.title || gift.name, comp: gcomp, groups: ggroups, text: [] });
        else push({ type: 'twist', sidebar: gift.sidebar || gift.name, title: gift.title || gift.name, groups: ggroups, text: [] });
      });
    }

    // Friendship bracelets (BB19): one houseguest gives immunity for the first eviction
    function bracelets(act, makeSafe) {
      var b = sp.bracelets;
      if (!b || weekNo !== 1) return;
      var giver = (b.name && who(b.name) && who(b.name).active) ? who(b.name) : rng.pick(act);
      var pool = act.filter(function (h) { return h !== giver; }).sort(function (x, y) { return (!logic ? rng() - 0.5 : like(giver, y) - like(giver, x)); });
      var got = pool.slice(0, Math.min(b.count || 8, pool.length - 2));
      got.forEach(function (h) { makeSafe(h, 'Friendship Bracelet'); bump(h, giver, 0.25); });
      push({ type: 'twist', sidebar: 'Friendship Bracelets', title: 'Friendship Bracelets',
        groups: [{ hgs: [card(giver, [], { bare: true })], note: RS.esc(dn(giver)) + ' hands out friendship bracelets. Anyone wearing one is safe from the first eviction.' },
          { hgs: got.map(function (h) { return card(h, [{ t: 'Bracelet', cls: 'status-pov' }]); }) }], text: [] });
    }

    // Pendant of Protection (BB19): immunity for a number of evictions
    var pendant = null;   // { h, until }
    function pendantWeek(act) {
      var pp = sp.pendant;
      if (!pp || pendant || weekNo !== pp.week) return;
      var h = act.slice().sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0];
      pendant = { h: h, until: weekNo + (pp.weeks || 3) - 1 };
      push({ type: 'twist', sidebar: 'Den of Temptation', title: 'Den of Temptation', groups: [{ hgs: [card(h, [], { bare: true })],
        note: (pp.text || '{name} accepts the Pendant of Protection.').replace(/\{name\}/g, RS.esc(dn(h))) }], text: [] });
    }

    // H@cker (BB20): an anonymous winner can swap a nominee
    function hackerWeek(act, hoh, noms, safe) {
      var hk = sp.hacker;
      if (!hk || (hk.weeks || []).indexOf(weekNo) < 0) return null;
      var pool = act.filter(function (h) { return h !== hoh; });
      var w = compete(pool, compFrom(specFor(false).hacker || hk.comp, 'hoh'))[0];
      var groups = [{ hgs: [card(w, [], { bare: true })], note: RS.esc(dn(w)) + ' wins the H@cker Competition. The house doesn\'t know who won.' }];
      var saveT = null;
      if (noms.indexOf(w) >= 0) saveT = w;
      else {
        var fav = noms.slice().sort(function (a, b) { return like(w, b) - like(w, a); })[0];
        if (fav && rng() < (logic ? (allied(w, fav) || like(w, fav) > 0.4 ? 0.7 : 0.25) : 0.5)) saveT = fav;
      }
      var repl = null;
      if (saveT) {
        var rp = noClose(w, act.filter(function (h) { return h !== hoh && h !== w && noms.indexOf(h) < 0 && !safe[h.id]; }));
        rp.sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(w, a) - threat(a) * 0.3) - (like(w, b) - threat(b) * 0.3)); });
        repl = rp[0] || null;
      }
      if (saveT && repl) {
        noms.splice(noms.indexOf(saveT), 1, repl);
        saveT.stats.saved++; repl.stats.noms++;
        groups.push({ hgs: [card(saveT, [], { bare: true }), card(repl, [], { bare: true })], note: 'The H@cker removes ' + RS.esc(dn(saveT)) + ' from the block and nominates ' + RS.esc(dn(repl)) + ' in their place.' });
        groups.push({ hgs: noms.map(function (n) { return card(n, []); }), note: 'The nominations are now ' + RS.esc(list(noms)) + '.' });
      } else {
        groups.push({ hgs: [], note: 'The H@cker leaves the nominations as they are.' });
      }
      push({ type: 'hacker', sidebar: 'H@cker Competition', title: 'H@cker Competition', groups: groups, text: [] });
      return { h: w, saved: saveT && repl ? saveT : null, repl: saveT && repl ? repl : null };
    }

    // Safety Suite (BB22): optional competition for safety plus a +1
    function safetySuite(act, hoh, makeSafe) {
      var ss = sp.safetySuite;
      if (!ss || (ss.weeks || []).indexOf(weekNo) < 0) return;
      var spec = specFor(false);
      var players = act.filter(function (h) { return h !== hoh && rng() < (logic ? 0.3 + (h.skill.physical + h.skill.mental) * 0.25 : 0.5); });
      if (players.length < 2) return;
      var comp = compFrom(spec.safety, 'hoh');
      var w = compete(players, comp)[0];
      var plus = act.filter(function (h) { return h !== w && h !== hoh; }).sort(function (a, b) { return (!logic ? rng() - 0.5 : like(w, b) - like(w, a)); })[0];
      makeSafe(w, 'Safety Suite');
      if (plus) { makeSafe(plus, 'Safety Suite +1'); bump(plus, w, 0.25); }
      compEvent({ type: 'safetySuite', sidebar: 'Safety Suite', title: 'Safety Suite', comp: comp,
        groups: [{ label: 'Players', hgs: players.map(function (h) { return card(h, []); }) }, { hgs: [card(w, [], { bare: true })].concat(plus ? [card(plus, [], { bare: true })] : []) }],
        text: [RS.esc(dn(w)) + ' wins the Safety Suite' + (plus ? ' and chooses ' + RS.esc(dn(plus)) + ' as ' + pr(w, 2) + ' +1. Both are safe this week, and ' + RS.esc(dn(plus)) + ' takes a punishment.' : ' and is safe this week.')] });
    }

    // Camp Director (BB21): four houseguests are banished and one is eliminated before Week 1
    /* ---------------- BB18 premiere: team immunity, Hit The Road (Night 1 eviction) and the first HoH ---------------- */
    var premiereHoh = null, teamImmune = null, forcedHaveNots = null;
    function teamScoreOrder(teamList, comp) {   // teams ranked by their members' average finish (best first)
      var order = compete(teamList.reduce(function (a, t) { return a.concat(t.members.filter(function (m) { return m.active; })); }, []), comp), idx = {};
      order.forEach(function (h, i) { idx[h.id] = i; });
      var score = function (t) { var ms = t.members.filter(function (m) { return m.active; }); return ms.reduce(function (s, m) { return s + idx[m.id]; }, 0) / Math.max(1, ms.length); };
      return teamList.slice().sort(function (a, b) { return score(a) - score(b); });
    }
    function teamPremiere() {
      var tp = sp.teamPremiere;
      if (!tp || weekNo !== 1 || teams.length < 2) return false;
      /* 1. Immunity: the team that holds on longest is safe for the next two evictions */
      var ic = compFrom(tp.immunity, 'hoh');
      var ranked = teamScoreOrder(teams, ic), fall = ranked.slice().reverse();   // fall[0] = first team to fall
      var outcomes = tp.outcomes || [];
      var igroups = fall.map(function (t, i) {
        var o = outcomes[Math.min(i, outcomes.length - 1)] || {};
        if (o.kind === 'haveNots') forcedHaveNots = { week: 1, members: t.members.filter(function (m) { return m.active; }), team: t };
        if (o.kind === 'immunity') teamImmune = { team: t, until: 1 };
        return { label: t.name + (o.label ? ' — ' + o.label : ''), hgs: t.members.filter(function (m) { return m.active; }).map(function (m) { return card(m, []); }), note: o.text ? RS.esc(o.text.replace(/\{team\}/g, t.name)) : '' };
      });
      if (!teamImmune) teamImmune = { team: ranked[0], until: 1 };
      compEvent({ type: 'premiere', sidebar: tp.immunitySidebar || 'Immunity Competition', title: tp.immunityTitle || 'Team Immunity Competition', comp: ic, groups: igroups,
        text: [RS.esc(teamImmune.team.name) + ' hold on the longest and are safe from the next two evictions.'] });
      /* 2. Hit The Road: the other teams race; each part's winning team is safe, and the last team plays the final part */
      var road = teams.filter(function (t) { return t !== teamImmune.team && t.members.some(function (m) { return m.active; }); });
      var parts = tp.hitTheRoad || [];
      for (var p = 0; road.length > 1 && p < parts.length - 1; p++) {
        var pc = compFrom(parts[p], 'hoh'), pr0 = teamScoreOrder(road, pc), safeT = pr0[0];
        compEvent({ type: 'premiere', sidebar: 'Hit The Road ' + (p + 1), title: 'Hit The Road: Part ' + (p + 1), comp: pc,
          groups: road.map(function (t) { return { label: t.name, hgs: t.members.filter(function (m) { return m.active; }).map(function (m) { return card(m, t === safeT ? [{ t: 'Safe', cls: 'status-pov' }] : [], { gray: t !== safeT }); }) }; }),
          text: [RS.esc(safeT.name) + ' win Part ' + (p + 1) + ' and are safe from the Night 1 eviction.'] });
        road = road.filter(function (t) { return t !== safeT; });
      }
      var lastTeam = road[0];
      var lc = compFrom(parts[parts.length - 1], 'hoh');
      var racers = lastTeam.members.filter(function (m) { return m.active; });
      var ro = compete(racers, lc), out = ro[ro.length - 1];
      var R = remaining();
      out.active = false; out.placement = R; out.evictedIn = 'Night 1'; out.placeNote = tp.placeNote || 'Lost Hit The Road';
      out.voteRecord = 'Hit The Road';
      compEvent({ type: 'premiere', sidebar: 'Night 1 Eviction', title: 'Hit The Road: Part ' + parts.length, comp: lc,
        groups: [{ label: lastTeam.name, hgs: ro.map(function (h) { return card(h, h === out ? [{ t: 'Evicted', cls: 'status-out' }] : [{ t: 'Safe', cls: 'status-pov' }], { gray: h === out }); }) }],
        text: [RS.esc(lastTeam.name) + ' race one at a time, and the last to finish is evicted.', RS.esc(dn(out)) + ', you have been evicted from the Big Brother house.'] });
      rounds.push({ label: 'Night 1', week: 1, de: false, votes: {}, returned: [], hoh: null, hohLabel: '—', initialNoms: racers, finalNoms: racers.filter(function (h) { return h !== out; }).concat([out]),
        pov: null, povLabel: '—', evicted: out, tally: [], tallyLabel: 'Hit The Road' });
      /* 3. The first Head of Household: the losing team's survivors choose one of their own */
      var left = racers.filter(function (h) { return h !== out; });
      if (left.length && tp.hohChosenByTeam) {
        premiereHoh = left.slice().sort(function (a, b) {
          var sc = function (h) { return !logic ? rng() : left.reduce(function (s, x) { return x === h ? s : s + like(x, h); }, 0) + h.social * 0.2 + rng() * 0.25; };
          return sc(b) - sc(a);
        })[0];
        premiereHoh.firstHohTeam = lastTeam.name;
      }
      return true;
    }

    function campDirector() {
      var cd = sp.campDirector;
      if (!cd || weekNo !== 1) return null;
      var act = active();
      var dir = act.slice().sort(function (a, b) { return (b.social + rng() * 0.4) - (a.social + rng() * 0.4); })[0];
      var pool = act.filter(function (h) { return h !== dir; }).sort(function (a, b) { return (!logic ? rng() - 0.5 : like(dir, a) - like(dir, b)); });
      var ban = pool.slice(0, cd.banish || 4);
      ban.forEach(function (h) { bump(h, dir, -0.3); });
      var comp = compFrom(cd.comp, 'hoh');
      var order = compete(ban, comp), out = order[order.length - 1];
      var R = remaining();
      out.active = false; out.placement = R; out.evictedIn = 'Camp'; out.placeNote = cd.placeNote || 'Camp Director';
      push({ type: 'twist', sidebar: 'Camp Director', title: 'Camp Director',
        groups: [{ hgs: [card(dir, [], { bare: true })], note: RS.esc(dn(dir)) + ' is elected Camp Director and is safe from the first eviction.' },
          { hgs: ban.map(function (h) { return card(h, [], { bare: true }); }), note: RS.esc(dn(dir)) + ' banishes ' + RS.esc(list(ban)) + '.' }], text: [] });
      compEvent({ type: 'campComp', sidebar: cd.compSidebar || 'Banished', title: cd.compTitle || 'Banished Houseguests\' Competition', comp: comp,
        groups: [{ hgs: [card(out, [], { bare: true, gray: true })], note: RS.esc(dn(out)) + ' loses and is the first houseguest out of the game. The other banished houseguests are back in.' }], text: [] });
      rounds.push({ label: 'Camp', week: 1, de: false, votes: {}, returned: [], hoh: dir, hohLabel: dn(dir) + ' (Camp Director)', initialNoms: ban, finalNoms: ban.filter(function (h) { return h !== out; }).concat([out]),
        pov: null, povLabel: '—', evicted: out, tally: [], tallyLabel: 'Banished' });
      return dir;
    }

    /* ---------------- Held powers (BB19 Den of Temptation, BB20 apps, BB21 Whacktivities) ---------------- */
    var powers = [];   // { kind, name, h, used, untilWeek, minActive, left }
    function power(kind) {
      return powers.filter(function (pw) {
        return pw.kind === kind && !pw.used && pw.h.active &&
          (pw.untilWeek == null || weekNo <= pw.untilWeek) && (pw.minActive == null || active().length > pw.minActive) && (pw.left == null || pw.left > 0);
      })[0] || null;
    }
    function tick(kind) { powers.forEach(function (pw) { if (pw.kind === kind && pw.left != null && pw.left > 0) pw.left--; }); }
    function friendOn(h, list) { return list.some(function (n) { return n !== h && (allied(h, n) || like(h, n) > 0.45); }); }
    var noWinHoh = [];   // houseguests who can't win this week's HoH (e.g. took the $25,000)
    var cursedThird = null;   // { h, until }

    // Garden of Temptation: someone takes the money and must throw the first HoH
    function gardenOfTemptation(act) {
      var g = sp.garden;
      if (!g || weekNo !== 1) return;
      var taker = act.slice().sort(function (a, b) { return ((1 - b.loyalty) + b.strategy * 0.5 + rng() * 0.6) - ((1 - a.loyalty) + a.strategy * 0.5 + rng() * 0.6); })[0];
      noWinHoh.push(taker);
      push({ type: 'twist', sidebar: 'Garden of Temptation', title: 'Garden of Temptation',
        groups: [{ hgs: [card(taker, [], { bare: true })], note: (g.text || '{name} gives in to temptation and takes {prize}, but now has to throw the first Head of Household competition.').replace(/\{name\}/g, RS.esc(dn(taker))).replace(/\{prize\}/g, RS.esc(g.prize || '$25,000')) }], text: [] });
    }

    // Den of Temptation: America sends one houseguest in each week; each temptation has a curse
    var denUsed = {};
    function denOfTemptation(act, hoh) {
      var d = sp.den && sp.den[weekNo];
      if (!d) return;
      var pool = act.filter(function (h) { return !denUsed[h.id]; });
      if (!pool.length) return;
      var h = pool.slice().sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0];
      denUsed[h.id] = true;
      var groups = [{ hgs: [card(h, [], { bare: true })], note: (d.text || '').replace(/\{name\}/g, RS.esc(dn(h))) }];
      var others = act.filter(function (x) { return x !== h; });
      var curseable = others.filter(function (x) { return x !== hoh; });   // the sitting HoH can't nominate themselves
      if (d.kind === 'pendant') {
        powers.push({ kind: 'pendant', name: 'Pendant of Protection', h: h, left: d.evictions || 3 });
        var cursed = rng.pick(curseable.length ? curseable : others);
        var by = d.curseBy || weekNo + 2;
        if (cursed) { cursedThird = { h: cursed, from: weekNo, until: by }; groups.push({ hgs: [card(cursed, [{ t: 'Cursed', cls: 'status-nom' }])], note: 'The curse: ' + RS.esc(dn(cursed)) + ' must nominate ' + pr(cursed, 3) + ' as a third nominee by Week ' + by + '.' }); }
      } else if (d.kind === 'ring') {
        powers.push({ kind: 'ring', name: 'Ring of Replacement', h: h });
        var toads = rng.shuffle(others).slice(0, 3);
        groups.push({ hgs: toads.map(function (x) { return card(x, [{ t: 'Ve-Toad', cls: 'status-nom' }]); }), note: 'The curse: ' + RS.esc(list(toads)) + ' have to wear toad costumes all week.' });
      } else if (d.kind === 'hex') {
        powers.push({ kind: 'hex', name: 'Halting Hex', h: h, left: d.evictions || 4 });
        groups.push({ hgs: [], note: 'The curse: the Temptation Competition is unleashed on the house for the next three weeks.' });
      }
      push({ type: 'twist', sidebar: 'Den of Temptation', title: 'Den of Temptation', groups: groups, text: [] });
    }

    // Bonus Life (BB20): lets an evictee try to re-enter; the 4th evictee gets the chance automatically if it goes unused
    function bonusLifeCheck(evicted) {
      var pw = powers.filter(function (x) { return x.kind === 'bonusLife' && !x.used; })[0];
      if (!pw) return null;
      pw.count = (pw.count || 0) + 1;
      var auto = pw.count >= (pw.evictions || 3) + 1;
      var holderIn = pw.h.active || pw.h === evicted;
      var use = auto || (holderIn && pw.count <= (pw.evictions || 3) && (evicted === pw.h ? rng() < 0.9 : rng() < (logic ? (like(pw.h, evicted) > 0.45 ? 0.45 : 0.05) : 0.25)));
      if (!use) return null;
      pw.used = true;
      var ok = rng() < 0.2 + evicted.skill.mental * 0.4;
      var c = compFrom(pw.comp, 'hoh');
      compEvent({ type: 'twist', sidebar: 'Bonus Life', title: 'Bonus Life', comp: c,
        groups: [{ hgs: [card(evicted, [], { bare: true, gray: !ok })], note: (auto ? 'Nobody used the Bonus Life during the first three evictions, so ' + RS.esc(dn(evicted)) + ' automatically gets the chance to return.' : RS.esc(dn(pw.h)) + ' uses the Bonus Life to give ' + RS.esc(dn(evicted)) + ' a chance to return.') +
          ' ' + (ok ? RS.esc(dn(evicted)) + ' completes the puzzle in time and re-enters the house!' : RS.esc(dn(evicted)) + ' doesn\'t finish the puzzle in time and stays evicted.') }], text: [] });
      return ok;
    }

    // Power of Invincibility (BB25): its holder may save one of the next N evictees (themselves included), who goes straight back into the house
    var hohFreeNext = false;   // the outgoing HoH may play in the next HoH competition
    function invincibilityCheck(evicted) {
      var pw = powers.filter(function (x) { return x.kind === 'invincibility' && !x.used && !x.expired; })[0];
      if (!pw) return false;
      pw.count = (pw.count || 0) + 1;
      var holderIn = pw.h.active || pw.h === evicted;
      var chance = !holderIn ? 0 : evicted === pw.h ? 0.95 : !logic ? 0.3 :
        (allied(pw.h, evicted) ? 0.65 : like(pw.h, evicted) > 0.45 ? 0.45 : like(pw.h, evicted) > 0.15 ? 0.12 : 0.02) + (pw.count >= (pw.evictions || 2) ? 0.15 : 0);
      var use = rng() < chance;
      if (!use) {
        if (pw.count >= (pw.evictions || 2)) {
          pw.expired = true;
          push({ type: 'twist', sidebar: (pw.name + ' Expires'), title: pw.name, groups: [{ hgs: [card(pw.h, [], { bare: true, gray: !pw.h.active })], note: RS.esc(dn(pw.h)) + ' lets the ' + RS.esc(pw.name) + ' expire without using it.' }], text: [] });
        }
        return false;
      }
      pw.used = true;
      hohFreeNext = true;
      push({ type: 'twist', sidebar: pw.name + ' Used', title: pw.name,
        groups: [{ hgs: [card(pw.h, [], { bare: true })], note: evicted === pw.h ? RS.esc(dn(pw.h)) + ' secretly uses the ' + RS.esc(pw.name) + ' on ' + pr(pw.h, 3) + '!' : RS.esc(dn(pw.h)) + ' secretly uses the ' + RS.esc(pw.name) + ' to save ' + RS.esc(dn(evicted)) + '!' },
          { hgs: [card(evicted, [{ t: 'Saved', cls: 'status-pov' }])], note: RS.esc(dn(evicted)) + ' goes straight back into the house. Since nobody was evicted this week, the outgoing Head of Household can play in the next HoH competition.' }], text: [] });
      if (evicted !== pw.h) bump(evicted, pw.h, 0.6);
      return true;
    }

    /* ---------------- Premiere night (BB20): two safety competitions, a final, and immunity for two move-in groups ---------------- */
    var premiereSafe = [];
    function premiereNight(act) {
      var pm = sp.premiere;
      if (!pm || weekNo !== 1) return;
      // move-in groups (follow the slot if the cast was edited); anyone left over joins the smallest group
      var groups = (pm.groups || []).map(function (g) { return { name: g.name, members: (g.members || []).map(who).filter(function (h) { return h && act.indexOf(h) >= 0; }) }; });
      act.forEach(function (h) {
        if (groups.some(function (g) { return g.members.indexOf(h) >= 0; })) return;
        groups.slice().sort(function (a, b) { return a.members.length - b.members.length; })[0].members.push(h);
      });
      // two competitions, each with half the house
      var shuffled = rng.shuffle(act.slice()), half = Math.ceil(shuffled.length / 2);
      var sideA = shuffled.slice(0, half), sideB = shuffled.slice(half);
      var c1 = compFrom(pm.comps[0], 'hoh'), c2 = compFrom(pm.comps[1], 'hoh'), c3 = compFrom(pm.comps[2], 'hoh');
      var r1 = compete(sideA, c1), r2 = compete(sideB, c2);
      var w1 = r1[0], l1 = r1[r1.length - 1], w2 = r2[0], l2 = r2[r2.length - 1];
      var pun = pm.punishments || [];
      compEvent({ type: 'premiere', sidebar: 'Premiere: Part 1', title: 'Premiere Competition: Part 1', comp: c1,
        groups: [{ label: 'Players', hgs: sideA.map(function (h) { return card(h, []); }) },
          { hgs: [card(w1, [], { bare: true })], note: RS.esc(dn(w1)) + ' wins and advances to the final Immunity Competition.' },
          { hgs: [card(l1, [], { bare: true, gray: true })], note: RS.esc(dn(l1)) + ' comes in last. ' + (pun[0] || '').replace(/\{name\}/g, RS.esc(dn(l1))) }], text: [] });
      compEvent({ type: 'premiere', sidebar: 'Premiere: Part 2', title: 'Premiere Competition: Part 2', comp: c2,
        groups: [{ label: 'Players', hgs: sideB.map(function (h) { return card(h, []); }) },
          { hgs: [card(w2, [], { bare: true })], note: RS.esc(dn(w2)) + ' wins and advances to the final Immunity Competition.' },
          { hgs: [card(l2, [], { bare: true, gray: true })], note: RS.esc(dn(l2)) + ' comes in last. ' + (pun[1] || '').replace(/\{name\}/g, RS.esc(dn(l2))) }], text: [] });
      var champ = compete([w1, w2], c3)[0];
      var own = groups.filter(function (g) { return g.members.indexOf(champ) >= 0; })[0];
      var others = groups.filter(function (g) { return g !== own; });
      function gLike(g) { return g.members.reduce(function (t, m) { return t + (!logic ? rng() : like(champ, m)); }, 0) / Math.max(1, g.members.length); }
      others.sort(function (a, b) { return gLike(b) - gLike(a); });
      var keep = [own].concat(others.slice(0, Math.max(0, (pm.safeGroups || 2) - 1)));
      premiereSafe = [].concat.apply([], keep.map(function (g) { return g.members; }));
      premiereSafe.forEach(function (h) { if (h !== champ) bump(h, champ, 0.2); });
      others.slice((pm.safeGroups || 2) - 1).forEach(function (g) { g.members.forEach(function (h) { bump(h, champ, -0.1); }); });
      compEvent({ type: 'premiere', sidebar: 'Immunity Competition', title: 'Immunity Competition', comp: c3,
        groups: [{ hgs: [card(w1, []), card(w2, [])], note: RS.esc(dn(w1)) + ' and ' + RS.esc(dn(w2)) + ' face off for the power.' },
          { hgs: [card(champ, [], { bare: true })], note: RS.esc(dn(champ)) + ' wins and must give immunity to two of the four move-in groups.' }], text: [] });
      push({ type: 'twist', sidebar: 'House Division', title: 'House Division',
        groups: groups.map(function (g) {
          var safeG = keep.indexOf(g) >= 0;
          return { label: g.name + (safeG ? ' (Immune)' : ''), hgs: g.members.map(function (h) { return card(h, [safeG ? { t: 'Immune', cls: 'status-pov' } : { t: 'Not Immune', cls: 'status-nom' }]); }) };
        }),
        text: [RS.esc(dn(champ)) + ' keeps ' + RS.esc(keep.map(function (g) { return g.name; }).join(' and ')) + ' safe. Only the other ' + (act.length - premiereSafe.length) + ' houseguests play in the first Head of Household competition, and only they can be nominated this week.'] });
    }

    /* ---------------- BB26: AINSLEY's premiere test, Upgrades, Downgrades, AI Instigator ---------------- */
    var ains = null;   // { americasVeto: {h, used}, deepfake: {h, used}, mascots: [] }
    function mascotOn(h) { return !!ains && weekNo === ((sp.ainsley && sp.ainsley.week) || 1) && ains.mascots.indexOf(h) >= 0; }
    function ainsleyPower(kind) {
      var p = ains && ains[kind];
      return p && !p.used && p.h.active && weekNo <= (sp.ainsley.powerWeeks || 4) ? p : null;
    }
    function ainsleyPremiere(act) {
      var cfg = sp.ainsley;
      if (!cfg || ains || weekNo !== (cfg.week || 1) || act.length < 8) return;
      ains = { mascots: [] };
      // the two move-in groups: the first half of the cast moved in on the first night, the second half on the second
      var order = hgs.filter(function (h) { return act.indexOf(h) >= 0; }).sort(function (a, b) { return a.slot - b.slot; });
      var half = Math.ceil(order.length / 2), mg = [order.slice(0, half), order.slice(half)];
      var yes = {};
      order.forEach(function (h) { yes[h.id] = rng() < (cfg.yesChance || 0.4); });
      push({ type: 'twist', sidebar: 'The 17th Houseguest?', title: 'The 17th Houseguest?',
        groups: mg.map(function (g, i) { return { label: 'Move-In Group ' + (i + 1), hgs: g.map(function (h) { return card(h, [yes[h.id] ? { t: 'Voted Yes', cls: 'status-pov' } : { t: 'Voted No', cls: 'status-nom' }]); }) }; }),
        text: [RS.esc(cfg.voteText || 'The houseguests vote on whether AINSLEY should join the game.'), RS.esc(cfg.revealText || 'It was a test, and there is no 17th houseguest.')] });
      mg.forEach(function (g, i) {
        var up = (cfg.upgrades || [])[i], downC = (cfg.downgrades || [])[i];
        var ys = g.filter(function (h) { return yes[h.id]; }), ns = g.filter(function (h) { return !yes[h.id]; });
        if (up) {
          var uc = compFrom(up.comp, 'hoh');
          var label = 'Upgrade ' + (i + 1), title = 'Upgrade Competition: ' + up.name;
          if (!ys.length) push({ type: 'twist', sidebar: label, title: title, groups: [], text: ['Nobody in Move-In Group ' + (i + 1) + ' voted yes, so nobody plays for the ' + RS.esc(up.name) + ' and it goes unclaimed.'] });
          else {
            var ur = ys.length > 1 ? compete(ys, uc) : ys, uw = ur[0];
            ains[up.kind] = { h: uw, used: false, name: up.name };
            compEvent({ type: 'upgrade', sidebar: label, title: title, comp: uc,
              groups: [{ hgs: ur.map(function (h) { return card(h, h === uw ? [{ t: up.name, cls: 'status-pov' }] : [], { gray: h !== uw }); }) }],
              text: [(ys.length === 1 ? RS.esc(dn(uw)) + ' is the only houseguest in the group who voted yes, so ' + pr(uw, 0) + ' plays alone. ' : '') +
                RS.esc((up.text || '{name} wins the ' + up.name + '.').replace(/\{name\}/g, dn(uw)))] });
          }
        }
        if (downC) {
          var dc = compFrom(downC, 'hoh');
          if (ns.length < 2) push({ type: 'twist', sidebar: 'Downgrade ' + (i + 1), title: 'Downgrade Competition', groups: [],
            text: [(ns.length ? RS.esc(dn(ns[0])) + ' is the only houseguest in the group who voted no' : 'Nobody in the group voted no') + ', so there is no Downgrade Competition for Move-In Group ' + (i + 1) + '.'] });
          else {
            var dr = compete(ns, dc), dl = dr[dr.length - 1];
            ains.mascots.push(dl);
            compEvent({ type: 'upgrade', sidebar: 'Downgrade ' + (i + 1), title: 'Downgrade Competition', comp: dc,
              groups: [{ hgs: dr.map(function (h) { return card(h, h === dl ? [{ t: 'Downgraded', cls: 'status-nom' }] : [], { gray: h === dl }); }) }],
              text: [RS.esc(dn(dl)) + ' comes in last and is downgraded.'] });
          }
        }
      });
      if (ains.mascots.length) push({ type: 'twist', sidebar: 'BB Mascots', title: 'BB Mascots',
        groups: [{ hgs: ains.mascots.map(function (h) { return card(h, [{ t: 'Mascot', cls: 'status-nom' }]); }) }],
        text: [RS.esc((cfg.mascotText || '{names} {verb} downgraded to mascots for the week.').replace(/\{names\}/g, list(ains.mascots)).replace(/\{verb\}/g, ains.mascots.length === 1 ? 'is' : 'are'))] });
    }
    // Deepfake HOH: the holder secretly takes over the nominations for a week (any of the first four weeks)
    function deepfakeCheck(hoh, act) {
      var df = ainsleyPower('deepfake');
      if (!df || df.h === hoh || act.length < 8) return null;
      var h = df.h, last = weekNo >= (sp.ainsley.powerWeeks || 4);
      // last chance (Week 4): the power would expire unused, so the holder always uses it (BB26: Quinn used it in Week 4)
      if (!last) {
        var hostile = like(hoh, h) < 0 || hohWantOf(hoh, h) > 0.3;   // the HoH may well put the holder up
        // the holder's own allies are in danger if the HoH would rather nominate one of them than leave them alone
        var alliesAtRisk = act.some(function (x) { return x !== h && x !== hoh && (allied(h, x) || like(h, x) > 0.5) && hohWantOf(hoh, x) > 0.4; });
        var p = !logic ? 0.2 :
          allied(h, hoh) || like(h, hoh) > 0.5 ? 0.03 :
          hostile ? 0.3 + h.strategy * 0.3 : alliesAtRisk ? 0.18 + h.strategy * 0.2 : 0.06 + h.strategy * 0.08;
        if (rng() >= p) return null;
      }
      df.used = true;
      return h;
    }
    function hohWantOf(byHoh, h) {
      return -like(byHoh, h) + threat(h) * (0.3 + byHoh.strategy * 0.6) - (allied(byHoh, h) ? 1.2 : 0) - (protects(byHoh, h) ? 2 : 0);
    }
    // America's Power of Veto: after the Veto meeting, the holder can take one nominee down; America names the replacement
    function americasVeto(act, hoh, finalNoms, safe, keepOff) {
      var av = ainsleyPower('americasVeto');
      if (!av || act.length < 8) return null;
      var h = av.h, target = null, last = weekNo >= (sp.ainsley.powerWeeks || 4);
      // a nominated holder saves themselves (BB26: Makensy used it on herself after being named the replacement nominee)
      if (finalNoms.indexOf(h) >= 0) target = !logic && rng() >= 0.8 ? null : h;
      else {
        var care = function (x) { return like(h, x) + (allied(h, x) ? 0.5 : 0) + (bonds[h.id + '|' + x.id] ? 1 : 0); };
        var fav = finalNoms.slice().sort(function (a, b) { return care(b) - care(a); })[0];
        // in the last week before it expires, the holder saves whichever nominee they like at all; earlier, they keep it for an ally or a close friend
        var p = !fav ? 0 : !logic ? (last ? 0.6 : 0.2) :
          last ? (care(fav) > 0.15 ? 0.9 : care(fav) > 0 ? 0.5 : 0.05) :
          allied(h, fav) || bonds[h.id + '|' + fav.id] ? 0.45 : like(h, fav) > 0.4 ? 0.18 : 0.02;
        if (rng() < p) target = fav;
      }
      if (!target) return null;
      var pool = act.filter(function (x) { return x !== hoh && x !== target && finalNoms.indexOf(x) < 0 && !safe[x.id] && keepOff.indexOf(x) < 0; });
      if (!pool.length) return null;
      av.used = true;
      return { holder: h, target: target, repl: leastPopular(pool) };
    }
    // AI Instigator: America picks a houseguest to stir up chaos for a week, then decides how much to pay them
    var instig = null;   // { h, chaos }
    function instigatorWeek(act) {
      var cfg = sp.instigator;
      if (!cfg || weekNo !== cfg.week || instig || act.length < 6) return;
      var pick = act.slice().sort(function (a, b) { return (b.pop + rng() * 0.25) - (a.pop + rng() * 0.25); })[0];
      instig = { h: pick, chaos: 0 };
      push({ type: 'twist', sidebar: cfg.name || 'AI Instigator', title: cfg.name || 'AI Instigator',
        groups: [{ hgs: [card(pick, [{ t: cfg.name || 'AI Instigator', cls: 'status-pov' }])] }],
        text: [RS.esc((cfg.text || '{name} is the AI Instigator.').replace(/\{name\}/g, dn(pick)))] });
      var acts = cfg.acts || ['A Deepfake Clone of {a} turns the house against {b}.'];
      var n = 1 + (rng() < 0.5 + pick.strategy * 0.3 ? 1 : 0), lines = [];
      for (var i = 0; i < n; i++) {
        var pool = act.filter(function (x) { return x !== pick; });
        if (pool.length < 2) break;
        var a = rng.pick(pool), b = other(a, pool);
        bump(a, b, -0.2); bump(b, a, -0.2);
        if (rng() < 0.25 - pick.social * 0.15) pool.forEach(function (x) { bump(x, pick, -0.05); });   // a sloppy Instigator draws suspicion
        instig.chaos++;
        lines.push(rng.pick(acts).replace(/\{a\}/g, RS.esc(dn(a))).replace(/\{b\}/g, RS.esc(dn(b))));
      }
      push({ type: 'twist', sidebar: 'Instigator Strikes', title: 'The AI Instigator Strikes', groups: [], text: lines });
    }
    function instigatorPayday() {
      var cfg = sp.instigator;
      if (!instig || instig.paid || weekNo !== cfg.week) return;
      instig.paid = true;
      var prizes = cfg.prizes || ['$0', '$5,000', '$10,000', '$20,000'];
      var score = instig.h.pop * 2 + instig.chaos * 0.5 + rng() * 2 - 0.6;   // a popular Instigator who stirred things up is paid more
      var idx = Math.max(0, Math.min(prizes.length - 1, Math.floor(score)));
      instig.prize = prizes[idx];
      push({ type: 'twist', sidebar: 'Instigator Payday', title: cfg.name || 'AI Instigator',
        groups: [{ hgs: [card(instig.h, [], { bare: true })], note: 'America has voted on how well ' + RS.esc(dn(instig.h)) + ' did as the ' + RS.esc(cfg.name || 'AI Instigator') + '. ' +
          (idx === 0 ? 'America decides ' + pr(instig.h, 0) + ' earns nothing.' : RS.esc(dn(instig.h)) + ' earns ' + RS.esc(prizes[idx]) + '!') }], text: [] });
    }

    /* ---------------- BB27: The Mastermind (premiere, Accomplice, Buy-Off, secret powers, White Locust) ---------------- */
    var mm = null;          // { four: [], powers: { buyOff|interrogation|competitor|mysteryVeto: { h, used, name } } }
    var locustHoh = null;
    function bySlot(i) { return hgs.filter(function (h) { return h.slot === i; })[0] || null; }
    function mmPower(kind) {
      var p = mm && mm.powers[kind];
      return p && !p.used && p.h.active && weekNo <= (sp.mastermind.powersUntil || 8) ? p : null;
    }
    function mastermindPremiere(act) {
      var cfg = sp.mastermind;
      if (!cfg || mm || weekNo !== 1 || act.length < 8) return false;
      mm = { four: null, powers: {} };
      var mystery = bySlot(cfg.mysterySlot), accomplice = bySlot(cfg.accompliceSlot);
      if (mystery && !mystery.active) mystery = null;
      if (accomplice === mystery || (accomplice && !accomplice.active)) accomplice = null;
      // the new houseguests split into two groups of eight (cast-list order); the Mystery Houseguest isn't in the house yet
      var news = act.filter(function (h) { return h !== mystery; }).sort(function (a, b) { return a.slot - b.slot; });
      var half = Math.ceil(news.length / 2), groups = [news.slice(0, half), news.slice(half)];
      push({ type: 'twist', sidebar: 'The Mastermind', title: 'The Mastermind',
        groups: groups.map(function (g, i) { return { label: (cfg.groups[i] || {}).comp ? (cfg.groups[i].comp.name) : 'Group ' + (i + 1), hgs: g.map(function (h) { return card(h, []); }) }; }),
        text: [RS.esc(cfg.introText || 'The Mastermind strikes!')] });
      var relicWinner = null;
      groups.forEach(function (g, i) {
        var gc = (cfg.groups || [])[i];
        if (!gc || !g.length) return;
        var comp = compFrom(gc.comp, 'hoh'), rank = g.length > 1 ? compete(g, comp) : g, w = rank[0];
        if (gc.kind === 'buyOff') mm.powers.buyOff = { h: w, used: false, name: gc.name };
        if (gc.kind === 'relic') relicWinner = w;
        compEvent({ type: 'upgrade', sidebar: gc.name, title: gc.comp.name, comp: comp,
          groups: [{ hgs: rank.map(function (h) { return card(h, h === w ? [{ t: gc.kind === 'buyOff' ? '$10,000' : 'HoH Relic', cls: 'status-pov' }] : [], { gray: h !== w }); }) }],
          text: [RS.esc((gc.text || '{name} wins.').replace(/\{name\}/g, dn(w)))] });
      });
      // the Relic winner chooses the four players for the first HoH competition (themselves included or not)
      if (relicWinner) {
        var pool = news.filter(function (h) { return h.active; });
        var self = !logic ? rng() < 0.6 : rng() < 0.4 + relicWinner.strategy * 0.2 + (relicWinner.skill.physical - 0.5) * 0.4;
        var others = pool.filter(function (h) { return h !== relicWinner; }).sort(function (a, b) {
          return !logic ? rng() - 0.5 : (like(relicWinner, b) + (allied(relicWinner, b) ? 0.5 : 0) + rng() * 0.25) - (like(relicWinner, a) + (allied(relicWinner, a) ? 0.5 : 0) + rng() * 0.25);
        });
        mm.four = (self ? [relicWinner] : []).concat(others.slice(0, self ? 3 : 4));
        push({ type: 'twist', sidebar: 'First HoH Players', title: 'The First Head of Household',
          groups: [{ hgs: [card(relicWinner, [], { bare: true })], note: RS.esc(dn(relicWinner)) + ' chooses ' + RS.esc(list(mm.four.filter(function (h) { return h !== relicWinner; }))) +
            (self ? ', and ' + pr(relicWinner, 3) + ',' : '') + ' to play in the first Head of Household competition' + (self ? '.' : ', leaving ' + pr(relicWinner, 3) + ' out.') },
            { hgs: mm.four.map(function (h) { return card(h, [{ t: 'HoH Player' }]); }) }], text: [] });
      }
      if (mystery) push({ type: 'twist', sidebar: 'Mystery Houseguest', title: 'The Mystery Houseguest',
        groups: [{ hgs: [card(mystery, [{ t: 'Mystery Houseguest', cls: 'status-hoh' }])] }],
        text: [RS.esc((cfg.mysteryText || '{name} joins the game!').replace(/\{name\}/g, dn(mystery)))] });
      return accomplice ? accompliceVote(accomplice, mystery) : false;
    }
    // the house tries to unmask the Secret Accomplice; a correct majority evicts them on the spot
    function accompliceVote(acc, mystery) {
      var cfg = sp.mastermind;
      var voters = active().filter(function (h) { return h !== acc; });
      var suspects = active().filter(function (h) { return h !== mystery; });
      // the house talks it over and settles on two main suspects
      var sharp = voters.reduce(function (s, v) { return s + v.strategy; }, 0) / Math.max(1, voters.length);
      var sus = {};
      suspects.forEach(function (s) {
        sus[s.id] = !logic ? rng() : voters.reduce(function (t, v) { return v === s ? t : t - like(v, s); }, 0) / Math.max(1, voters.length) + rng() * 0.6 +
          (s === acc ? sharp * 0.5 - acc.social * 0.35 : 0);
      });
      var top = suspects.slice().sort(function (a, b) { return sus[b.id] - sus[a.id]; }).slice(0, 2);
      var votes = {}, tally = {};
      top.forEach(function (t) { tally[t.id] = 0; });
      voters.forEach(function (v) {
        var opts = top.filter(function (t) { return t !== v; });
        var t = opts.length === 1 ? opts[0] : !logic ? rng.pick(opts) : opts.slice().sort(function (a, b) { return (sus[b.id] - like(v, b) * 0.5 + rng() * 0.4) - (sus[a.id] - like(v, a) * 0.5 + rng() * 0.4); })[0];
        votes[v.id] = t; tally[t.id]++;
      });
      var lead = top.slice().sort(function (a, b) { return tally[b.id] - tally[a.id]; })[0];
      var caught = lead === acc && tally[acc.id] * 2 > voters.length;
      var rec = top.map(function (t) { return tally[t.id]; }).sort(function (a, b) { return b - a; }).join('-');
      push({ type: 'twist', sidebar: 'The Accomplice', title: 'The Secret Accomplice', groups: [], text: [RS.esc(cfg.accompliceText || 'One houseguest is the Accomplice.')] });
      push({ type: 'voting', sidebar: 'Accomplice Vote', title: 'Unmask the Accomplice',
        groups: [{ hgs: voters.map(function (v) { return card(v, [{ t: 'Votes ' + dn(votes[v.id]) }]); }) },
          { hgs: top.map(function (t) { return card(t, [{ t: tally[t.id] + ' vote' + (tally[t.id] === 1 ? '' : 's') }]); }), note: 'The house votes between ' + RS.esc(list(top)) + '.' }], text: [] });
      if (caught) {
        var R = remaining();
        top.forEach(function (t) { t.stats.votesAgainst += tally[t.id]; });   // an Accomplice vote that evicts counts like an eviction vote
        acc.active = false; acc.placement = R; acc.evictedIn = 'Day 1'; acc.placeNote = 'Caught as the Accomplice'; acc.voteRecord = rec;
        acc.juror = jurySize > 0 && acc.placement <= jurySize + 2;
        if (mm.four) mm.four = mm.four.filter(function (h) { return h !== acc; });
        if (mm.powers.buyOff && mm.powers.buyOff.h === acc) mm.powers.buyOff.used = true;
        push({ type: 'eviction', sidebar: 'Accomplice Caught', title: 'The Accomplice Is Caught',
          groups: [{ hgs: [card(acc, [], { bare: true, gray: true })], note: 'The house is right: ' + RS.esc(dn(acc)) + ' is The Mastermind\'s Accomplice and is evicted on the spot.' }], text: [] });
        rounds.push({ label: 'Accomplice', week: 1, de: false, votes: votes, returned: [], hoh: null, hohLabel: '—', initialNoms: top, finalNoms: top.filter(function (t) { return t !== acc; }).concat([acc]),
          pov: null, povLabel: '—', evicted: acc, tally: [tally[acc.id]], tallyLabel: 'Accomplice Vote' });
        return true;
      }
      push({ type: 'twist', sidebar: 'Accomplice Safe', title: 'The Accomplice Stays Hidden',
        groups: [{ hgs: [card(acc, [{ t: 'Accomplice' }])], note: (lead === acc ? 'The house names ' + RS.esc(dn(acc)) + ', but not by a majority' : 'The house names ' + RS.esc(dn(lead)) + ', but ' + pr(lead, 0) + ' isn\'t the Accomplice') +
          '. The Accomplice joins the game as the 17th houseguest, and only the viewers know it was ' + RS.esc(dn(acc)) + '.' }], text: [] });
      return false;
    }
    // Week 2: who goes for a secret power instead of HoH (the outgoing HoH can only go for a power)
    function secretSeekers(eligible) {
      var cfg = sp.secretPowers;
      if (!cfg || !mm || weekNo !== cfg.week) return null;
      var kinds = cfg.powers.map(function (p) { return p.kind; }), seek = {};
      eligible.forEach(function (h) { if (rng() < (logic ? 0.12 + (1 - h.skill.physical) * 0.15 + h.strategy * 0.12 : 0.3)) seek[h.id] = rng.pick(kinds); });
      if (lastHoh && lastHoh.active) seek[lastHoh.id] = rng.pick(kinds);
      kinds.forEach(function (k) {
        if (Object.keys(seek).some(function (id) { return seek[id] === k; })) return;
        var c = rng.shuffle(eligible.filter(function (h) { return !seek[h.id]; }))[0];
        if (c) seek[c.id] = k;
      });
      if (eligible.filter(function (h) { return !seek[h.id]; }).length < 2) return null;
      return seek;
    }
    function secretPowerComp(seek, comp) {
      var cfg = sp.secretPowers, groups = [], text = [RS.esc(cfg.introText || '')];
      cfg.powers.forEach(function (pw) {
        var pl = hgs.filter(function (h) { return h.active && seek[h.id] === pw.kind; });
        if (!pl.length) { text.push('Nobody goes for the ' + RS.esc(pw.name) + ', so it goes unclaimed.'); return; }
        var rank = pl.length > 1 ? compete(pl, comp) : pl, w = rank[0];
        mm.powers[pw.kind] = { h: w, used: false, name: pw.name };
        groups.push({ label: pw.name, hgs: rank.map(function (h) { return card(h, h === w ? [{ t: 'Power', cls: 'status-pov' }] : [], { gray: h !== w }); }) });
        text.push(RS.esc(pw.text.replace(/\{name\}/g, dn(w))));
      });
      push({ type: 'twist', sidebar: 'Secret Powers', title: 'Secret Power Competition', groups: groups, text: text });
    }
    // HOH Interrogation Power: before nominations; the HoH must name the usurper or lose the HoH
    function interrogationCheck(hoh, act) {
      var p = mmPower('interrogation');
      if (!p || p.h === hoh || weekNo <= sp.secretPowers.week || act.length < 8) return null;
      var h = p.h, last = weekNo >= (sp.mastermind.powersUntil || 8);
      var hostile = like(hoh, h) < 0 || hohWantOf(hoh, h) > 0.3;
      var pr0 = !logic ? (last ? 0.5 : 0.15) : last ? (allied(h, hoh) ? 0.2 : 0.6) :
        (allied(h, hoh) || like(h, hoh) > 0.5 ? 0.02 : hostile ? 0.25 + h.strategy * 0.25 : 0.05 + h.strategy * 0.08);
      if (rng() >= pr0) return null;
      p.used = true;
      var caught = rng() < (logic ? 0.15 + hoh.strategy * 0.25 - h.social * 0.1 : 0.25);
      var others = act.filter(function (x) { return x !== hoh && x !== h; });
      var guess = caught ? h : (!logic ? rng.pick(others) : others.slice().sort(function (a, b) { return (like(hoh, a) - threat(a) + rng() * 0.4) - (like(hoh, b) - threat(b) + rng() * 0.4); })[0]);
      return { h: h, caught: caught, guess: guess, name: p.name };
    }
    // Mystery Competitor Power: a nominated holder brings in a former houseguest for one of the random Veto spots
    function mysteryCompetitor(noms, players, drawn) {
      var p = mmPower('competitor');
      if (!p || noms.indexOf(p.h) < 0 || players.indexOf(p.h) < 0) return null;
      var dl = players.filter(function (pl) { return drawn[pl.id]; });
      if (!dl.length || rng() >= (logic ? 0.85 : 0.5)) return null;
      p.used = true;
      var g = sp.secretPowers.guest || { name: 'A former houseguest', skill: {} };
      return { h: p.h, name: p.name, bumped: rng.pick(dl), gname: g.name, gdesc: g.desc || '',
        guest: { id: 'guest', name: g.name, skill: { physical: g.skill.physical || 0.7, mental: g.skill.mental || 0.7, endurance: g.skill.endurance || 0.7, luck: 0.5 } } };
    }
    function competeWithGuest(cp, comp, mc) {
      var r = compete(cp.concat([mc.guest]), comp);
      mc.won = r[0] === mc.guest;
      return mc.won ? [mc.h].concat(r.filter(function (x) { return x !== mc.guest && x !== mc.h; })) : r.filter(function (x) { return x !== mc.guest; });
    }
    // BB Buy-Off: a final nominee pays the HoH to come off the block (pre-jury, once)
    function buyOffCheck(hoh, finalNoms, act) {
      var p = mmPower('buyOff');
      if (!p || finalNoms.indexOf(p.h) < 0 || p.h === hoh) return null;
      var h = p.h, others = finalNoms.filter(function (n) { return n !== h; });
      var voters = act.filter(function (v) { return v !== hoh && finalNoms.indexOf(v) < 0; });
      var risk = voters.length ? voters.filter(function (v) { return others.every(function (o) { return like(v, h) < like(v, o); }); }).length / voters.length : 0.5;
      var last = weekNo >= (sp.mastermind.powersUntil || 8);
      var pr0 = !logic ? 0.4 : Math.min(0.9, 0.08 + risk * 0.75 + (last ? 0.15 : 0));
      if (rng() >= pr0) return null;
      p.used = true;
      return { h: h, name: p.name };
    }
    // Mystery Veto Power: at the end of the Veto meeting the holder plays a solo Veto competition
    function mysteryVetoCheck(finalNoms) {
      var p = mmPower('mysteryVeto');
      if (!p || p.h.active === false) return null;
      var h = p.h, target = null, last = weekNo >= (sp.mastermind.powersUntil || 8);
      if (finalNoms.indexOf(h) >= 0) target = rng() < (logic ? 0.9 : 0.6) ? h : null;
      else {
        var fav = finalNoms.filter(function (n) { return closeAlly(h, n) || allied(h, n); }).sort(function (a, b) { return like(h, b) - like(h, a); })[0];
        if (fav && rng() < (logic ? (last ? 0.5 : 0.2) : 0.15)) target = fav;
      }
      if (!target) return null;
      p.used = true;
      var comp = compFrom(sp.secretPowers.mysteryVetoComp || { name: 'Mystery Veto', type: 'mental' }, 'pov');
      var won = rng() < 0.35 + (comp.type in h.skill ? h.skill[comp.type] : 0.5) * 0.45;
      return { h: h, target: target, won: won, comp: comp, name: p.name };
    }
    // at the start of the jury phase, unused Mastermind powers expire
    function mastermindExpire() {
      if (!mm || mm.expired || weekNo !== (sp.mastermind.powersUntil || 8) + 1) return;
      mm.expired = true;
      var left = Object.keys(mm.powers).map(function (k) { return mm.powers[k]; }).filter(function (p) { return !p.used && p.h.active; });
      if (!left.length) return;
      push({ type: 'twist', sidebar: 'Powers Expire', title: 'Powers Expire', groups: [{ hgs: left.map(function (p) { return card(p.h, [{ t: p.name }]); }) }],
        text: [RS.esc((sp.mastermind.expireText || 'The unused powers expire: {list}.').replace(/\{list\}/g, (function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; })(left.map(function (p) { return dn(p.h) + '\'s ' + p.name; }))))] });
    }
    // Week 9 White Locust Resort: a safety competition, then a call-out chain where a failed run means eviction
    function whiteLocust(act) {
      var cfg = sp.whiteLocust;
      if (!cfg || weekNo !== cfg.week || act.length < 5) return false;
      push({ type: 'twist', sidebar: 'White Locust Resort', title: 'The White Locust Resort', groups: [], text: [RS.esc(cfg.introText || ''), RS.esc(cfg.chainText || '')] });
      var ic = compFrom(cfg.immunity, 'hoh'), ir = compete(act, ic), safeW = ir[0];
      compEvent({ type: 'upgrade', sidebar: 'Safety', title: ic.name, comp: ic,
        groups: [{ hgs: ir.map(function (h) { return card(h, h === safeW ? [{ t: 'Safe', cls: 'status-pov' }] : [], { gray: h !== safeW }); }) }],
        text: [RS.esc(dn(safeW)) + ' wins safety and starts the call-out chain.'] });
      var cc = compFrom(cfg.chain, 'hoh'), sk = function (h) { return cc.type in h.skill ? h.skill[cc.type] : 0.5; };
      var caller = safeW, left = act.filter(function (h) { return h !== safeW; }), steps = [], out = null, k = 0;
      var fmtT = function (t) { var s = Math.round(t * 120); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); };
      while (left.length) {
        var c0 = caller;
        var callee = !logic ? rng.pick(left) : left.slice().sort(function (a, b) {
          return (like(c0, a) - threat(a) * 0.6 + rng() * 0.3) - (like(c0, b) - threat(b) * 0.6 + rng() * 0.3);
        })[0];
        left.splice(left.indexOf(callee), 1);
        var time = (1.2 - sk(callee) * 0.6) * (0.75 + rng() * 0.5), allowed = 1.25 - k * 0.11;
        k++;
        steps.push({ by: c0, h: callee, t: time, limit: allowed, ok: time <= allowed });
        if (time > allowed) { out = callee; break; }
        caller = callee;
      }
      var done = steps.filter(function (s) { return s.ok; });
      if (!out && done.length) { var slow = done.slice().sort(function (a, b) { return b.t - a.t; })[0]; out = slow.h; slow.ok = false; slow.last = true; done = done.filter(function (s) { return s !== slow; }); }
      if (!out) return false;
      var R = remaining();
      out.active = false; out.placement = R; out.evictedIn = 'Wk ' + weekNo; out.placeNote = 'White Locust'; out.voteRecord = 'Call-Out Chain';
      out.juror = jurySize > 0 && out.placement <= jurySize + 2;
      var fastest = done.slice().sort(function (a, b) { return a.t - b.t; })[0];
      locustHoh = fastest ? fastest.h : null;
      compEvent({ type: 'upgrade', sidebar: 'Call-Out Chain', title: cc.name, comp: cc,
        groups: steps.map(function (s) {
          return { hgs: [card(s.by, [], { bare: true }), card(s.h, s.ok ? [{ t: fmtT(s.t), cls: 'status-pov' }] : [{ t: 'Evicted', cls: 'status-out' }], { gray: !s.ok })],
            note: RS.esc(dn(s.by)) + ' calls out ' + RS.esc(dn(s.h)) + '. Time limit: ' + fmtT(s.limit) + '. ' +
              (s.ok ? RS.esc(dn(s.h)) + ' makes it in ' + fmtT(s.t) + '.' : s.last ? 'Everyone made it, so the slowest player, ' + RS.esc(dn(s.h)) + ', doesn\'t check out.' : RS.esc(dn(s.h)) + ' runs out of time.') };
        }),
        text: [RS.esc(dn(out)) + ' doesn\'t check out of the White Locust Resort and is evicted' + (out.juror ? ', becoming the first member of the jury.' : '.'),
          locustHoh ? RS.esc(dn(locustHoh)) + ' had the fastest time and becomes the new Head of Household.' : 'Nobody finished, so the Head of Household competition is played as normal.'] });
      rounds.push({ label: 'White Locust', week: weekNo, de: false, votes: {}, returned: [], hoh: null, hohLabel: '—', initialNoms: steps.map(function (s) { return s.h; }),
        finalNoms: [out], pov: null, povLabel: '—', evicted: out, tally: [], tallyLabel: 'Call-Out Chain' });
      return true;
    }

    /* ---------------- BB24: Backstage Boss ---------------- */
    var bs = null;   // { boss, backstage[], week }
    function backstageWeek(act) {
      var b = sp.backstage;
      if (!b || bs || weekNo !== (b.week || 1)) return;
      var boss = rng.pick(act);
      var pool = act.filter(function (h) { return h !== boss; }).sort(function (x, y) { return (!logic ? rng() - 0.5 : like(boss, x) - like(boss, y) + (rng() - 0.5) * 0.3); });
      bs = { boss: boss, backstage: pool.slice(0, b.count || 3), week: weekNo };
      bs.backstage.forEach(function (h) { bump(h, boss, -0.25); });
      push({ type: 'twist', sidebar: 'Backstage Boss', title: 'Backstage Boss',
        groups: [{ hgs: [card(boss, [{ t: 'Backstage Boss', cls: 'status-hoh' }])], note: RS.esc(dn(boss)) + ' draws the golden ticket and becomes the Backstage Boss: immune this week, but unable to compete or vote.' },
          { hgs: bs.backstage.map(function (h) { return card(h, [{ t: 'Backstage', cls: 'status-nom' }]); }), note: RS.esc(dn(boss)) + ' sends ' + RS.esc(list(bs.backstage)) + ' backstage. They can\'t be nominated, compete or vote, but one of them could still be evicted.' }], text: [] });
    }
    function backstageOn() { return bs && weekNo === bs.week; }
    function benched(h) { return (backstageOn() && (h === bs.boss || bs.backstage.indexOf(h) >= 0)) || mascotOn(h); }   // BB26 mascots sit out the Week 1 competitions and vote

    /* ---------------- BB24: Festie Besties (sets of 2-3 that are nominated and saved together) ---------------- */
    var bestieSets = null;   // arrays of houseguests
    function bestiePhase() { return !!bestieSets && sp.besties && (sp.besties.weeks || []).indexOf(weekNo) >= 0; }
    function setOf(h) { return bestieSets ? bestieSets.filter(function (st) { return st.indexOf(h) >= 0; })[0] || null : null; }
    function liveSet(st) { return st.filter(function (h) { return h.active; }); }
    function setupBesties(act) {
      var b = sp.besties;
      if (!b || bestieSets || weekNo !== b.weeks[0]) return;
      var used = {}; bestieSets = [];
      (b.pairs || []).forEach(function (pp) {
        var a = who(pp[0]), c2 = who(pp[1]);
        if (a && c2 && a.active && c2.active && !used[a.id] && !used[c2.id]) { bestieSets.push([a, c2]); used[a.id] = used[c2.id] = 1; }
      });
      var rest = rng.shuffle(act.filter(function (h) { return !used[h.id]; }));
      while (rest.length >= 2) bestieSets.push([rest.shift(), rest.shift()]);
      if (rest.length) bestieSets[bestieSets.length - 1].push(rest.shift());
      bestieSets.forEach(function (st) { st.forEach(function (x) { st.forEach(function (y) { if (x !== y) bump(x, y, 0.25); }); }); });
      push({ type: 'twist', sidebar: b.sidebar || 'Festie Besties', title: b.title || 'Festie Besties', text: b.text ? [b.text] : [],
        groups: bestieSets.map(function (st) { return { label: st.map(dn).join(' & '), hgs: st.map(function (h) { return card(h, []); }) }; }) });
    }
    function pickSetNoms(hoh, safe) {
      var opts = bestieSets.map(liveSet).filter(function (st) { return st.length && st.indexOf(hoh) < 0 && !st.some(function (h) { return safe[h.id]; }); });
      if (!opts.length) return null;
      var okSets = opts.filter(function (st) { return !st.some(function (h) { return closeAlly(hoh, h); }); });
      if (okSets.length) opts = okSets;
      var noAllySets = opts.filter(function (st) { return !st.some(function (h) { return unreasonedAlly(hoh, h); }); });
      if (noAllySets.length) opts = noAllySets;
      function sc(st) { return !logic ? rng() : st.reduce(function (t, h) { return t + like(hoh, h) - threat(h) * 0.2; }, 0) / st.length + (rng() - 0.5) * 0.25; }
      opts.forEach(function (st) { st._s = sc(st); });
      opts.sort(function (a, b) { return a._s - b._s; });
      return opts[0].slice();
    }
    // after an eviction, a lone Bestie joins the set they like most
    function regroupBesties(evicted) {
      var st = setOf(evicted);
      if (!st) return '';
      var left = liveSet(st);
      if (left.length !== 1) return '';
      var lone = left[0];
      var others = bestieSets.filter(function (x) { return x !== st && liveSet(x).length; });
      if (!others.length) return '';
      others.sort(function (a, b) {
        return liveSet(b).reduce(function (t, h) { return t + like(lone, h); }, 0) / liveSet(b).length - liveSet(a).reduce(function (t, h) { return t + like(lone, h); }, 0) / liveSet(a).length;
      });
      var join = others[0];
      bestieSets.splice(bestieSets.indexOf(st), 1);
      join.push(lone);
      return ' With ' + pr(evicted, 2) + ' Bestie gone, ' + RS.esc(dn(lone)) + ' joins ' + RS.esc(list(liveSet(join).filter(function (h) { return h !== lone; }))) + '.';
    }

    /* ---------------- BB19 Night 1: bracelets, Hit The Road, poisonous apples, a Night 1 eviction ---------------- */
    var goldenApple = null;
    /* BB19 Tree of Temptation: once a week before nominations, a houseguest may pick a mystery apple */
    var tree = sp.tree ? { apples: (sp.tree.apples || []).slice(), noHoh: null, second: null, elim: null, bounty: null } : null;
    var treeText = {
      saveFriend: function (h, f) { return RS.esc(dn(h)) + '\'s apple is Save a Friend. ' + RS.esc(dn(h)) + ' gives ' + RS.esc(dn(f)) + ' safety from this week\'s nominations.'; },
      elimVotes: function (h) { return RS.esc(dn(h)) + '\'s apple is Eliminate Two Eviction Votes. If ' + RS.esc(dn(h)) + ' is on the block at this week\'s eviction, two votes against ' + pr(h, 1) + ' won\'t count.'; },
      secondVeto: function (h) { return RS.esc(dn(h)) + '\'s apple is the Second Veto. ' + RS.esc(dn(h)) + ' can save a nominee after this week\'s Veto ceremony.'; },
      bounty: function (h) { return RS.esc(dn(h)) + '\'s apple is Bounty on Your Head. Whoever is Head of Household when ' + RS.esc(dn(h)) + ' is evicted collects ' + RS.esc((sp.tree && sp.tree.bounty) || '$5,000') + '.'; },
      noHoh: function (h) { return RS.esc(dn(h)) + '\'s apple is Can\'t Play in Next HoH. ' + RS.esc(dn(h)) + ' sits out the next Head of Household competition.'; }
    };
    function treeWeek(act, hoh, hoh2, makeSafe) {
      if (!tree || (sp.tree.weeks || []).indexOf(weekNo) < 0 || !tree.apples.length) return;
      var pool = act.filter(function (h) { return h !== hoh && h !== hoh2; });
      var first = weekNo === sp.tree.weeks[0];
      var takes = pool.length && rng() < (logic ? (first ? 0.55 : 0.3) : 0.45);
      var intro = { hgs: [], note: 'The Tree of Temptation lights up. The first houseguest to reach the Diary Room can pick an apple, without knowing whether it holds a power or a punishment.' }, tx = [];
      if (!takes) {
        push({ type: 'twist', sidebar: 'Tree of Temptation', title: 'Tree of Temptation', groups: [intro, { hgs: [], note: 'Nobody wants to risk it, and no apple is picked this week.' }], text: [] });
        return;
      }
      var h = rng.pick(pool), apple = rng.pick(tree.apples), groups = [intro, { hgs: [card(h, [], { bare: true })], note: RS.esc(dn(h)) + ' runs to the Diary Room and picks an apple.' }];
      tree.apples.splice(tree.apples.indexOf(apple), 1);
      if (apple === 'saveFriend') {
        var f = act.filter(function (x) { return x !== h && x !== hoh && x !== hoh2; }).sort(function (a, b) { return (like(h, b) + rng() * 0.1) - (like(h, a) + rng() * 0.1); })[0];
        if (f) { makeSafe(f, 'Save a Friend'); groups.push({ hgs: [card(f, [{ t: 'Safe', cls: 'status-pov' }])], note: treeText.saveFriend(h, f) }); }
      } else {
        if (apple === 'elimVotes') tree.elim = { h: h, week: weekNo };
        if (apple === 'secondVeto') tree.second = { h: h, week: weekNo };
        if (apple === 'bounty') { tree.bounty = h; act.forEach(function (x) { if (x !== h) bump(x, h, -0.05); }); }
        if (apple === 'noHoh') tree.noHoh = h;
        groups.push({ hgs: [], note: treeText[apple](h) });
      }
      tx.push(tree.apples.length + (tree.apples.length === 1 ? ' apple is' : ' apples are') + ' left on the tree.');
      push({ type: 'twist', sidebar: 'Tree of Temptation', title: 'Tree of Temptation', groups: groups, text: tx });
    }
    function night1() {
      var n1 = sp.night1;
      if (!n1 || weekNo !== 1) return false;
      var act = active();
      var giver = who(n1.giver);
      if (!giver || !giver.active) giver = null;
      // Friendship bracelets
      var others = act.filter(function (h) { return h !== giver; });
      var braced = giver ? others.slice().sort(function (x, y) { return (!logic ? rng() - 0.5 : like(giver, y) - like(giver, x) + (rng() - 0.5) * 0.3); }).slice(0, n1.bracelets || 8) : [];
      braced.forEach(function (h) { bump(h, giver, 0.25); });
      if (giver) push({ type: 'twist', sidebar: 'Friendship Bracelets', title: 'Friendship Bracelets',
        groups: [{ hgs: [card(giver, [], { bare: true })], note: RS.esc(dn(giver)) + ' is the 17th houseguest, and ' + pr(giver, 0) + '\'s taking someone\'s spot tonight. ' + RS.esc(dn(giver)) + ' offers friendship bracelets, and anyone who accepts one is safe tonight.' },
          { hgs: braced.map(function (h) { return card(h, [{ t: 'Bracelet', cls: 'status-pov' }]); }), note: RS.esc(list(braced)) + ' accept the bracelets and are safe.' }], text: [] });
      // Hit The Road: everyone without a bracelet competes; the winner is safe and three pick poisonous apples
      var players = others.filter(function (h) { return braced.indexOf(h) < 0; });
      if (players.length < 4) return false;
      var comp = compFrom(n1.comp, 'hoh');
      var order = compete(players, comp), safeOne = order[0];
      var rest = rng.shuffle(players.filter(function (h) { return h !== safeOne; }));
      var noms = rest.slice(0, 3);
      noms.forEach(function (h) { h.stats.noms++; });
      compEvent({ type: 'hitTheRoad', sidebar: 'Hit The Road', title: 'Hit The Road', comp: comp,
        groups: [{ label: 'Players', hgs: players.map(function (h) { return card(h, []); }) },
          { hgs: [card(safeOne, [], { bare: true })], note: RS.esc(dn(safeOne)) + ' wins safety.' },
          { hgs: noms.map(function (h) { return card(h, [], { bare: true }); }), note: RS.esc(list(noms)) + ' pick poisonous apples and are nominated.' }], text: [] });
      // The nominees choose how the elimination is decided
      var pick = {}, wantComp = 0;
      noms.forEach(function (h) {
        var popular = act.filter(function (x) { return noms.indexOf(x) < 0; }).reduce(function (t, x) { return t + like(x, h); }, 0);
        var c2 = !logic ? rng() < 0.5 : (h.skill.physical + h.skill.mental) / 2 + (rng() - 0.5) * 0.4 > 0.55 + popular * 0.02;
        pick[h.id] = c2; if (c2) wantComp++;
      });
      var useComp = wantComp >= 2;
      var groups = [{ hgs: noms.map(function (h) { return card(h, [{ t: pick[h.id] ? 'Wants: Competition' : 'Wants: House Vote', cls: 'status-team' }]); }),
        note: 'The nominees choose how tonight\'s elimination is decided. By a vote of ' + (useComp ? wantComp + '-' + (3 - wantComp) : (3 - wantComp) + '-' + wantComp) + ', they vote ' + (useComp ? 'for a competition.' : 'against a competition, so the house will vote.') }];
      var out, rec, round = { label: 'Night 1', week: 1, de: false, votes: {}, returned: [], hoh: null, hohLabel: '— (Night 1)', initialNoms: noms.slice(), finalNoms: noms.slice(), pov: null, povLabel: '—' };
      if (useComp) {
        var ec = compFrom(n1.elimComp, 'hoh');
        var eo = compete(noms, ec); out = eo[eo.length - 1]; rec = 'Comp';
        compEvent({ type: 'night1Elim', sidebar: 'Night 1 Elimination', title: 'Night 1 Elimination', comp: ec, groups: groups.concat([{ hgs: [card(out, [], { bare: true, gray: true })], note: RS.esc(dn(out)) + ' finishes last.' }]), text: [] });
        round.tally = []; round.tallyLabel = 'Competition';
      } else {
        var voters = act.filter(function (h) { return noms.indexOf(h) < 0 && h !== giver; });
        var tl = {}; noms.forEach(function (h) { tl[h.id] = 0; });
        voters.forEach(function (v) {
          var t = !logic ? rng.pick(noms) : noms.slice().sort(function (a, b) { return (like(v, a) + (rng() - 0.5) * 0.3) - (like(v, b) + (rng() - 0.5) * 0.3); })[0];
          tl[t.id]++; round.votes[v.id] = t;
          groups.push({ hgs: [card(v, [], { bare: true }), card(t, [], { bare: true })], note: [RS.esc(dn(v)) + ' votes to evict ' + RS.esc(dn(t)) + '.', noms.map(function (n) { return RS.esc(dn(n)) + ': <span class="tally-num">' + tl[n.id] + '</span>'; }).join(' | ')] });
        });
        var srt = noms.slice().sort(function (a, b) { return tl[b.id] - tl[a.id] || (like(giver || voters[0], a) - like(giver || voters[0], b)); });
        out = srt[0];
        var cnt = [tl[out.id]].concat(noms.filter(function (n) { return n !== out; }).map(function (n) { return tl[n.id]; }).sort(function (a, b) { return b - a; }));
        rec = cnt.join('-'); round.tally = cnt;
        noms.forEach(function (n) { n.stats.votesAgainst += tl[n.id]; });   // the Night 1 house vote counts toward each nominee's votes against
        push({ type: 'voting', sidebar: 'Night 1 Vote', title: 'Night 1 Eviction Vote', groups: groups, text: [] });
      }
      out.active = false; out.placement = remaining() + 1; out.evictedIn = 'Night 1'; out.voteRecord = rec;
      if (useComp) out.placeNote = 'Night 1 Elimination';
      out.juror = jurySize > 0 && out.placement <= jurySize + 2;
      round.evicted = out;
      push({ type: 'eviction', sidebar: 'Night 1 Eviction', title: 'Night 1 Eviction',
        groups: [{ hgs: [card(out, [], { bare: true, gray: true })], note: RS.esc(dn(out)) + ', you have been evicted from the Big Brother house.' + (giver ? ' ' + RS.esc(dn(giver)) + ' takes ' + pr(out, 2) + ' place, bringing the house back to ' + active().length + '.' : '') }], text: [] });
      rounds.push(round);
      goldenApple = n1.goldenApple ? true : null;
      return true;
    }

    /* ---------------- one eviction round ---------------- */
    var lastHoh = null, lastHoh2 = null, pendingReturned = [];
    function evictionRound(isDE) {
      var round = { label: isDE ? (deSuffix === 'te' ? 'TE' : 'DE') : 'Wk ' + weekNo, week: weekNo, de: isDE, votes: {}, returned: pendingReturned.splice(0) };
      var campSafe = null;
      if (!isDE) {
        lateEntry();
        coachesEnter();
        var back = returnTwist();
        if (back) round.returned.push(back);
      }
      var act = active();
      var spec = specFor(isDE);
      var safe = {};                // id -> reason (cannot be nominated)
      function makeSafe(h, why) { if (h && !safe[h.id]) safe[h.id] = why; }

      if (!isDE) {
        houseStatus('House Status');
        if (eventsOn) houseEvents();
        runTwists('start');
        if (sp.teams && weekNo === 1 && !teams.length) draftTeams(act);
        if (teamPremiere()) act = active();
        if (teams.length && weekNo === teamWeeks + 1) {
          push({ type: 'twist', sidebar: sp.teams.endSidebar || 'Teams Disbanded', subtitle: sp.teams.endTitle || 'The Teams Are Over', groups: [],
            text: [sp.teams.endText || 'The team phase has ended. From now on it is every houseguest for themselves.'] });
        }
        premiereNight(act);
        ainsleyPremiere(act);
        if (mastermindPremiere(act)) act = active();
        if (sp.mastermind) mastermindExpire();
        if (whiteLocust(act)) act = active();
        instigatorWeek(act);
        campSafe = campDirector();
        if (campSafe) act = active();
        setupDuos();
        coachesIntro();
        teamAmericaWeek();
        setupAmericasPlayer();
        setupSaboteur();
        awardCoup(act);
        saboteurWeek(act);
        roundTripWeek(act);
        pendantWeek(act);
        gardenOfTemptation(act);
        if (night1()) act = active();
        backstageWeek(act);
        if (bestiePhase() || (sp.besties && weekNo === sp.besties.weeks[0])) setupBesties(act);
      }

      /* BB25 premiere: Nomination Competitions (the last-place finisher in each group is nominated before an HoH is crowned) */
      var ncNoms = null;
      if (!isDE && sp.nomComps && weekNo === sp.nomComps.week && act.length >= 8) {
        var ncfg = sp.nomComps, ncEx = (ncfg.exclude || []).map(who).filter(Boolean);
        var ncPool = rng.shuffle(act.filter(function (h) { return ncEx.indexOf(h) < 0; }));
        var nG = (ncfg.comps || []).length || 4;
        // split into groups; `genders` gives each competition's group (e.g. ["f", "m", "f", "m"]).
        // Anyone who doesn't fit a gendered group (or a custom cast with other genders) fills the smallest group.
        var ncGroups = []; for (var gk = 0; gk < nG; gk++) ncGroups.push([]);
        var smallest = function (list) { return list.slice().sort(function (a, b) { return ncGroups[a].length - ncGroups[b].length; })[0]; };
        var allG = ncGroups.map(function (x, i) { return i; });
        ncPool.forEach(function (h) {
          var gs = (ncfg.genders || []).map(function (g, i) { return g === h.gender ? i : -1; }).filter(function (i) { return i >= 0; });
          ncGroups[smallest(gs.length ? gs : allG)].push(h);
        });
        // a custom cast whose genders don't fit the split: mix the groups evenly instead
        var even = ncPool.length / nG;
        if (ncGroups.some(function (g) { return Math.abs(g.length - even) > 1; })) {
          ncGroups = ncGroups.map(function () { return []; });
          ncPool.forEach(function (h, i) { ncGroups[i % nG].push(h); });
        }
        ncNoms = [];
        for (var gi = 0; gi < nG; gi++) {
          var gm = ncGroups[gi];
          if (gm.length < 2) continue;
          var gc = compFrom(ncfg.comps[gi], 'hoh');
          var gr = compete(gm, gc), gl = gr[gr.length - 1];
          ncNoms.push(gl); gl.stats.noms++;
          compEvent({ type: 'nomComp', sidebar: 'Nomination Comp ' + (gi + 1), title: 'Nomination Competition' + (ncfg.comps[gi].verse ? ': ' + ncfg.comps[gi].verse : ''), comp: gc,
            groups: [{ hgs: gr.map(function (h) { return card(h, h === gl ? [{ t: 'Nominated', cls: 'status-nom' }] : [], { gray: h === gl }); }) }],
            text: [RS.esc(dn(gl)) + ' finishes last and is automatically nominated for eviction.' + (ncfg.comps[gi].loserText ? ' ' + RS.esc(ncfg.comps[gi].loserText.replace(/\{name\}/g, dn(gl))) : '')] });
        }
        if (ncEx.length) push({ type: 'twist', sidebar: ncfg.lateSidebar || 'Surprise Houseguest', title: ncfg.lateTitle || 'Surprise Houseguest',
          groups: [{ hgs: ncEx.map(function (h) { return card(h, [], { bare: true }); }) }], text: [ncfg.lateText ? RS.esc(ncfg.lateText) : RS.esc(list(ncEx)) + ' joins the game after the Nomination Competitions.'] });
      }

      /* HoH */
      var hohComp = compFrom(spec.hoh, 'hoh');
      // The Replay (BB22): lets the outgoing HoH play in this HoH competition
      var replayed = null, rpw = !isDE && power('replay');
      if (rpw && lastHoh && lastHoh.active && (rpw.h === lastHoh ? rng() < 0.6 : (allied(rpw.h, lastHoh) && rng() < 0.3))) {
        rpw.used = true; replayed = lastHoh;
        push({ type: 'twist', sidebar: rpw.name, title: rpw.name, groups: [{ hgs: [card(rpw.h, [], { bare: true })], note: RS.esc(dn(rpw.h)) + ' uses the Replay' + (rpw.h === lastHoh ? '' : ' on ' + RS.esc(dn(lastHoh))) + ', so ' + (rpw.h === lastHoh ? pr(rpw.h, 0) : RS.esc(dn(lastHoh))) + ' can play in this Head of Household competition as the outgoing HoH.' }], text: [] });
      }
      var hohFree = hohFreeNext; hohFreeNext = false;
      var eligible = act.filter(function (h) { return (fmt.outgoingHohCanPlay || hohFree || h === replayed || (h !== lastHoh && h !== lastHoh2)) && !keyActive(h) && !(campSafe && h === campSafe && sp.campDirector.noFirstHoh) && !(weekNo === 1 && !isDE && premiereSafe.indexOf(h) >= 0) && !(!isDE && benched(h)) && !(tree && tree.noHoh === h); });
      if (tree && tree.noHoh && eligible.indexOf(tree.noHoh) < 0 && tree.noHoh.active) push({ type: 'twist', sidebar: 'Sitting Out', title: 'Tree of Temptation', groups: [{ hgs: [card(tree.noHoh, [], { bare: true })], note: 'Because of the Tree of Temptation, ' + RS.esc(dn(tree.noHoh)) + ' can\'t play in this Head of Household competition.' }], text: [] });
      if (tree) tree.noHoh = null;
      // BB25: the Nomination Competition losers are already on the block, so they can't play for HoH
      if (ncNoms && ncNoms.length) eligible = eligible.filter(function (h) { return ncNoms.indexOf(h) < 0; });
      // BB27: only the four houseguests chosen by the Relic winner play the first HoH
      if (!isDE && weekNo === 1 && mm && mm.four) { var four = mm.four.filter(function (h) { return h.active; }); if (four.length >= 2) eligible = four; }
      // BB27 Week 2: players going for a secret power aren't playing for HoH
      var spSeek = !isDE ? secretSeekers(eligible) : null;
      if (spSeek) eligible = eligible.filter(function (h) { return !spSeek[h.id]; });
      if (sp.teams && sp.teams.captainsHoh && weekNo === 1 && !isDE && teams.length) eligible = teams.map(function (t) { return t.captain; });
      if (eligible.length < 2) eligible = act.slice();
      var hohRank = compete(eligible, hohComp);
      var chosenHoh = !isDE && premiereHoh && premiereHoh.active && weekNo === 1 ? premiereHoh :
        !isDE && locustHoh && locustHoh.active && sp.whiteLocust && weekNo === sp.whiteLocust.week ? locustHoh : null;   // BB27: the call-out chain's fastest finisher
      if (chosenHoh) hohRank = [chosenHoh].concat(hohRank.filter(function (h) { return h !== chosenHoh; }));
      // Two groups, two Head of Household competitions (BB16/BB17 premieres): each group's winner is a Head of Household
      var hohGroupPages = null;
      if (!isDE && spec.hohGroups && spec.hohGroups.length === 2 && sp.botb && weekNo <= sp.botb.weeks && eligible.length >= 4) {
        var gPool = rng.shuffle(eligible.slice());
        var half = Math.ceil(gPool.length / 2), gA = gPool.slice(0, half), gB = gPool.slice(half);
        var cA = compFrom(spec.hohGroups[0], 'hoh'), cB = compFrom(spec.hohGroups[1], 'hoh');
        var rA = compete(gA, cA), rB = compete(gB, cB);
        hohRank = [rA[0], rB[0]].concat(rA.slice(1), rB.slice(1));
        hohGroupPages = [[cA, gA, rA[0]], [cB, gB, rB[0]]];
      }
      var appleHolder = null;
      if (goldenApple && !isDE && weekNo === 1) {
        appleHolder = rng.pick(eligible.filter(function (h) { return noWinHoh.indexOf(h) < 0; }));
        if (appleHolder) noWinHoh.push(appleHolder);
        goldenApple = null;
      }
      if (noWinHoh.length && !isDE) {
        hohRank = hohRank.filter(function (h) { return noWinHoh.indexOf(h) < 0; }).concat(hohRank.filter(function (h) { return noWinHoh.indexOf(h) >= 0; }));
        noWinHoh = [];
      }
      var hoh = hohRank[0];
      hoh.stats.hoh++;
      var botbOn = !isDE && sp.botb && weekNo <= sp.botb.weeks && hohRank.length >= 2 && act.length >= 8;
      var hoh2 = botbOn ? hohRank[1] : null;
      if (hoh2) hoh2.stats.hoh++;
      if (hohGroupPages && hoh2) hohGroupPages.forEach(function (gp, gi) {
        compEvent({ type: 'hoh', sidebar: 'HoH Competition ' + (gi + 1), title: 'Head of Household Competition (Group ' + (gi + 1) + ')', comp: gp[0],
          groups: [{ label: 'Group ' + (gi + 1), hgs: gp[1].map(function (h) { return card(h, [], { gray: h !== gp[2] }); }) }, { hgs: [card(gp[2], [], { bare: true })] }],
          text: [RS.esc(dn(gp[2])) + ' wins and becomes one of this week\'s Heads of Household!'] });
      });
      else if (chosenHoh && chosenHoh === locustHoh) push({ type: 'hoh', sidebar: 'HoH', title: 'Head of Household',
        groups: [{ hgs: [card(chosenHoh, [{ t: 'Head of Household', cls: 'status-hoh' }])] }],
        text: [RS.esc(dn(chosenHoh)) + ' had the fastest time in the call-out chain and is the new Head of Household!'] });
      else if (chosenHoh) push({ type: 'hoh', sidebar: 'First HoH', title: 'The First Head of Household',
        groups: [{ hgs: [card(chosenHoh, [{ t: 'Head of Household', cls: 'status-hoh' }])] }],
        text: ['The remaining ' + RS.esc(chosenHoh.firstHohTeam || 'team') + ' choose one of their own to be the first Head of Household: ' + RS.esc(dn(chosenHoh)) + '!'] });
      else compEvent({ type: 'hoh', sidebar: 'HoH Competition', title: 'Head of Household Competition', comp: hohComp,
        groups: [{ hgs: [card(hoh, [], { bare: true })].concat(hoh2 ? [card(hoh2, [], { bare: true })] : []) }],
        text: [hoh2 ? RS.esc(dn(hoh)) + ' and ' + RS.esc(dn(hoh2)) + ' are this week\'s Heads of Household!' : RS.esc(dn(hoh)) + ' wins the Head of Household competition!'] });
      if (chosenHoh && chosenHoh === locustHoh) locustHoh = null;
      if (!isDE) runTwists('hoh', { hoh: hoh });
      if (spSeek) secretPowerComp(spSeek, hohComp);
      pandoraFlags = {};
      if (!isDE) pandoraBox(hoh, act);

      /* Double or Nothing */
      if (!isDE && sp.doubleOrNothing && sp.doubleOrNothing.week === weekNo && teamPhase() && hohRank[1]) {
        var second = hohRank[1];
        var accept = !logic ? rng() < 0.5 : rng() < 0.2 + hoh.strategy * 0.25 + hoh.skill.physical * 0.15;
        var dtext = [RS.esc(dn(hoh)) + ' is offered Double or Nothing: risk the HoH and the team\'s safety in one more competition against ' + RS.esc(dn(second)) + '.'];
        var dgroups = [{ hgs: [card(hoh, [{ t: 'Head of Household', cls: 'status-hoh' }]), card(second, [{ t: 'Second Place' }])] }];
        if (!accept) {
          dtext.push(RS.esc(dn(hoh)) + ' rejects the offer. ' + RS.esc(dn(hoh)) + ' stays Head of Household, but the ' + RS.esc(teamOf(hoh).name) + ' are only safe for this week.');
        } else {
          var duel = compete([hoh, second], { name: 'Double or Nothing', type: 'luck' })[0];
          if (duel === hoh) {
            donSafeTeam = teamOf(hoh); donSafeWeek = weekNo + 1;
            dtext.push(RS.esc(dn(hoh)) + ' accepts and wins! The ' + RS.esc(donSafeTeam.name) + ' are safe this week and next week.');
          } else {
            hoh.stats.hoh--; second.stats.hoh++;
            dtext.push(RS.esc(dn(hoh)) + ' accepts and loses! ' + RS.esc(dn(hoh)) + ' is dethroned, and ' + RS.esc(dn(second)) + ' becomes Head of Household. The ' + RS.esc(teamOf(hoh).name) + ' are now vulnerable.');
            hoh = second;
            dgroups.push({ label: 'New Head of Household', hgs: [card(hoh, [{ t: 'Head of Household', cls: 'status-hoh' }])] });
          }
        }
        push({ type: 'doubleOrNothing', sidebar: 'Double or Nothing', subtitle: 'Double or Nothing', groups: dgroups, text: dtext });
      }
      lastHoh = hoh; lastHoh2 = hoh2;
      round.hoh = hoh;
      // BB25 Comic-Week: Power of Invisibility (secret HoH) and Power of Multiplicity (two Vetoes)
      var comicWk = !isDE && sp.comicWeek && sp.comicWeek.week === weekNo && act.length >= 5 ? sp.comicWeek : null;
      var invisibleHoh = !!(comicWk && comicWk.invisible);
      if (invisibleHoh) {
        round.invisibleHoh = true;
        hohFreeNext = true;   // the Invisible HoH may play in the next HoH competition, to keep the secret
        push({ type: 'twist', sidebar: comicWk.invisibleName || 'Power of Invisibility', title: comicWk.invisibleName || 'Power of Invisibility',
          groups: [{ hgs: [card(hoh, [{ t: 'Invisible HoH', cls: 'status-hoh' }])] }],
          text: [RS.esc(dn(hoh)) + ' is the Invisible Head of Household. Nobody in the house knows who the HoH is, and ' + RS.esc(dn(hoh)) + ' can play in next week\'s HoH competition to keep the secret.'] });
      }
      makeSafe(hoh, 'Head of Household');
      if (hoh2) makeSafe(hoh2, 'Head of Household');
      if (duoPhase() && duoPartner(hoh) && duoPartner(hoh).active) makeSafe(duoPartner(hoh), 'Duo Partner');
      act.forEach(function (h) { if (keyActive(h)) makeSafe(h, 'Golden Key'); });
      if (!isDE) coachesComp(hoh, makeSafe, act);
      if (campSafe && campSafe.active) makeSafe(campSafe, 'Camp Director');
      if (weekNo === 1 && !isDE) premiereSafe.forEach(function (h) { if (h.active && h !== hoh) makeSafe(h, 'Premiere Immunity'); });
      if (!isDE && backstageOn()) { makeSafe(bs.boss, 'Backstage Boss'); bs.backstage.forEach(function (h) { makeSafe(h, 'Backstage'); }); }
      if (!isDE && bestiePhase() && setOf(hoh)) liveSet(setOf(hoh)).forEach(function (h) { if (h !== hoh) makeSafe(h, 'Festie Bestie'); });
      if (!isDE && !sp.night1) bracelets(act, makeSafe);
      if (appleHolder && appleHolder.active && appleHolder !== hoh) {
        makeSafe(appleHolder, 'Golden Apple');
        push({ type: 'twist', sidebar: 'Golden Apple', title: 'Golden Apple', groups: [{ hgs: [card(appleHolder, [{ t: 'Safe', cls: 'status-pov' }])],
          note: 'During the Head of Household competition, ' + RS.esc(dn(appleHolder)) + ' picked up the Golden Apple and is safe for the week, but it knocked ' + pr(appleHolder, 1) + ' out of the competition.' }], text: [] });
      }
      // BB19 Den of Temptation: held right after the HoH competition, before the Have-Nots (Weeks 1-3)
      if (!isDE) denOfTemptation(act.filter(function (h) { return h.active; }), hoh);
      if (pendant && pendant.h.active && weekNo <= pendant.until && pendant.h !== hoh) makeSafe(pendant.h, 'Pendant of Protection');
      var pend = power('pendant');
      if (pend && pend.h !== hoh) makeSafe(pend.h, 'Pendant of Protection');
      if (!isDE) treeWeek(act, hoh, hoh2, makeSafe);
      var cloud = !isDE && power('cloud');
      if (cloud && cloud.h !== hoh && !safe[cloud.h.id] && rng() < (logic ? (like(hoh, cloud.h) < 0.2 ? 0.35 : 0.02) : 0.15)) {
        cloud.used = true; makeSafe(cloud.h, 'The Cloud');
        push({ type: 'twist', sidebar: 'The Cloud', title: 'The Cloud', groups: [{ hgs: [card(cloud.h, [], { bare: true })], note: RS.esc(dn(cloud.h)) + ' uses The Cloud and can\'t be nominated at this week\'s nomination ceremony.' }], text: [] });
      }
      if (!isDE) { weeklyGift(act, hoh, makeSafe); safetySuite(act, hoh, makeSafe); }
      /* BB25 Nether Region: the HoH runner-up sends someone (who is safe); later that houseguest sends someone who can't be picked for the Veto */
      var netherSafe = null, netherOut = null;
      if (!isDE && sp.nether && weekNo === sp.nether.week && hohRank[1] && hohRank[1] !== hoh && hohRank[1].active) {
        var nSender = hohRank[1];
        netherSafe = act.filter(function (h) { return h !== hoh && h !== nSender && !safe[h.id]; })
          .sort(function (a, b) { return !logic ? rng() - 0.5 : (like(nSender, b) + (allied(nSender, b) ? 0.5 : 0)) - (like(nSender, a) + (allied(nSender, a) ? 0.5 : 0)); })[0];
        if (netherSafe) {
          makeSafe(netherSafe, 'Nether Region');
          bump(netherSafe, nSender, 0.25);
          push({ type: 'twist', sidebar: sp.nether.sidebar || 'Nether Region', title: sp.nether.title || 'The Nether Region',
            groups: [{ hgs: [card(nSender, [{ t: 'HoH Runner-Up' }]), card(netherSafe, [{ t: 'Safe', cls: 'status-pov' }])] }],
            text: [RS.esc(dn(nSender)) + ' finished second in the Head of Household competition and sends ' + RS.esc(dn(netherSafe)) + ' to the Nether Region. ' + RS.esc(dn(netherSafe)) + ' comes back safe for the week, but will have to send someone else in.'] });
        }
      }
      if (teamPhase()) teamOf(hoh).members.forEach(function (m) { makeSafe(m, 'Team Safety'); });
      if (!isDE && teamImmune && weekNo <= teamImmune.until) teamImmune.team.members.forEach(function (m) { if (m.active && m !== hoh) makeSafe(m, (sp.teamPremiere && sp.teamPremiere.immunityLabel) || 'Team Immunity'); });
      if (donSafeTeam && donSafeWeek === weekNo && !isDE) donSafeTeam.members.forEach(function (m) { makeSafe(m, 'Double or Nothing Safety'); });
      act.forEach(function (h) { if (h.juryImmune && act.length > jurySize + 2) makeSafe(h, 'Immune Until Jury'); });

      /* Have-Nots */
      var hn = !isDE && sp.haveNots && sp.haveNots[weekNo];
      if (hn) {
        var haveNots = [];
        if (hn === 'losingTeam' && teamPhase()) haveNots = teamOf(hohRank[hohRank.length - 1]).members.slice();
        else if (hn === 'firstThreeOut') haveNots = hohRank.slice(-3);
        haveNots = haveNots.filter(function (h) { return h !== hoh && h !== hoh2 && h.active; });
        lastHaveNots = haveNots;
        if (haveNots.length) push({ type: 'haveNots', sidebar: 'Have-Nots', subtitle: 'Have-Nots',
          groups: [{ hgs: haveNots.map(function (h) { return card(h, [{ t: 'Have-Not' }]); }) }],
          text: [RS.esc(list(haveNots)) + (haveNots.length === 1 ? ' is' : ' are') + ' the Have-Nots this week.'] });
      }

      if (!isDE && !hn) weeklyHaveNots(act, hohRank, [hoh, hoh2]);

      /* Luxury competition */
      if (!isDE && luxWeeks.indexOf(weekNo) >= 0) {
        var lux = compFrom(spec.luxury, 'luxury');
        var luxWin = compete(act, lux)[0];
        luxWin.stats.luxury++;
        compEvent({ type: 'luxury', sidebar: 'Luxury Competition', title: 'Luxury Competition', comp: lux,
          groups: [{ hgs: [card(luxWin, [], { bare: true })] }], text: [RS.esc(dn(luxWin)) + ' wins the Luxury Competition!'] });
      }

      /* Wildcard Competition */
      if (!isDE && sp.wildcard && (sp.wildcard.weeks || []).indexOf(weekNo) >= 0 && teamPhase()) wildcardRound(spec, hoh, makeSafe, safe);

      /* High Roller's Room: BB Bucks from America's vote */
      var hrGame = !isDE && sp.highRollers && sp.highRollers.games && sp.highRollers.games[weekNo];
      if (hrGame) {
        var amounts = sp.highRollers.amounts || [100, 75, 50];
        var ranked = act.slice().sort(function (a, b) { return (b.pop + rng() * 0.05) - (a.pop + rng() * 0.05); });
        ranked.forEach(function (h, i) { bucks[h.id] = (bucks[h.id] || 0) + (i < 3 ? amounts[0] : i < 6 ? amounts[1] : amounts[2]); });
        push({ type: 'highRollers', sidebar: 'High Roller\'s Room', subtitle: 'High Roller\'s Room',
          text: ['America has voted! The top three houseguests receive $' + amounts[0] + ' in BB Bucks, the next three $' + amounts[1] + ', and everyone else $' + amounts[2] + '.',
            'This week the room offers: ' + RS.esc(sp.highRollers.gameNames[hrGame] || hrGame) + ' (BB$' + sp.highRollers.costs[hrGame] + ').'],
          groups: [{ hgs: ranked.map(function (h) { return card(h, [{ t: 'BB Bucks: $' + bucks[h.id] }]); }) }] });
      }

      /* BB4 Weeks 7-8: the Power of Veto is played before the nominations */
      var preVeto = null, preVetoComp = null, preVetoPlayers = null, hohPlan = null;
      if (!isDE && (fmt.vetoFirst || []).indexOf(weekNo) >= 0 && fmt.veto !== false && spec.pov !== false) {
        preVetoPlayers = act.length <= vetoPlayers ? act.slice() : [hoh].concat(rng.shuffle(act.filter(function (h) { return h !== hoh; })).slice(0, vetoPlayers - 1));
        preVetoComp = compFrom(spec.pov || {}, 'pov');
        preVeto = compete(preVetoPlayers, preVetoComp)[0];
        preVeto.stats.pov++; preVetoPlayers.forEach(function (pl) { pl.stats.vetoPlayed++; });
        compEvent({ type: 'pov', sidebar: 'PoV Competition', title: 'Power of Veto Competition', comp: preVetoComp,
          groups: [{ hgs: [card(preVeto, [], { bare: true })] }],
          text: ['This week the Power of Veto is played before the nominations. ' + (preVetoPlayers.length === act.length ? 'Every houseguest plays.' : RS.esc(list(preVetoPlayers)) + ' play.'), RS.esc(dn(preVeto)) + ' wins the Power of Veto!'] });
      }

      /* Nominations */
      function pickNoms(byHoh, count, exclude) {
        var candidates = act.filter(function (h) { return h !== byHoh && !safe[h.id] && exclude.indexOf(h) < 0; });
        if (candidates.length < count) candidates = act.filter(function (h) { return h !== byHoh && exclude.indexOf(h) < 0; });
        var shielded = {}, nsc = {};
        candidates.forEach(function (h) { if (protects(byHoh, h)) shielded[h.id] = 1; });
        candidates.forEach(function (h) {
          nsc[h.id] = !logic ? rng() :
            like(byHoh, h) - threat(h) * (0.3 + byHoh.strategy * 0.6) + (h.pop - 0.5) * 0.35 + (shielded[h.id] ? 2 : 0) + (rng() - 0.5) * 0.25 +
            (preVeto === h && byHoh === hoh ? 0.6 : 0) +   // nominating the Veto holder is usually wasted, since they can save themselves
            (closeAlly(byHoh, h) ? 20 : 0) +   // never the HoH's closest ally, if anyone else can go up (ranks below even a protected ally)
            (unreasonedAlly(byHoh, h) ? 8 : 0);   // nor an alliance member they have no reason to nominate
        });
        candidates.sort(function (a, b) { return nsc[a.id] - nsc[b.id]; });
        return candidates.slice(0, count);
      }
      /* The HoH's game plan for the week. Like BrantSteele, a backdoor is possible but never automatic:
         it depends on the HoH's strategy stat, how dangerous the target is in a Veto competition,
         the odds the target gets drawn to play anyway, and whether the HoH has a trusted pawn. */
      function hohWant(byHoh, h) {
        return -like(byHoh, h) + threat(h) * (0.3 + byHoh.strategy * 0.6) - (allied(byHoh, h) ? 1.2 : 0) - (protects(byHoh, h) ? 2 : 0);
      }
      function planNoms(byHoh, thirdX) {
        var base = pickNoms(byHoh, 2, thirdX ? [thirdX] : []);
        hohPlan = null;
        if (!logic || isDE || base.length < 2) return base;
        var cands = act.filter(function (h) { return h !== byHoh && !safe[h.id] && h !== thirdX && !keyActive(h) && !closeAlly(byHoh, h); });
        // targets: never an ally without a reason (an ally can still agree to be the pawn, below)
        var ranked = cands.filter(function (h) { return !unreasonedAlly(byHoh, h); }).sort(function (a, b) { return hohWant(byHoh, b) - hohWant(byHoh, a); });
        if (!ranked.length) return base;
        var target = ranked[0];
        hohPlan = { type: 'direct', target: base.indexOf(target) >= 0 ? target : base[0] };
        if (act.length < 7 || cands.length < 4 || fmt.veto === false || spec.pov === false || preVeto) return base;
        // a pawn: someone friendly enough to go along with it and unlikely to be voted out over the secondary target,
        // but never the HoH's closest ally (cands already leaves them out). Trust is capped so the pawn isn't simply
        // the HoH's best friend; how safe they'd be on the block matters as much.
        var pawnScore = function (h) { return Math.min(like(byHoh, h), 0.5) + h.pop * 0.35 - threat(h) * 0.5; };
        // (never an alliance member: putting an ally on the block, even as a pawn, is rare on the show)
        var pawn = cands.filter(function (h) { return h !== target && !allied(byHoh, h) && like(byHoh, h) > 0.15; })
          .sort(function (a, b) { return pawnScore(b) - pawnScore(a); })[0];
        var secondary = ranked.filter(function (h) { return h !== target && h !== pawn; })[0];
        if (!pawn || !secondary) return base;
        var compSkill = (target.skill.physical + target.skill.mental + target.skill.endurance) / 3 + target.stats.pov * 0.05 + target.stats.hoh * 0.03;
        var drawRisk = Math.min(0.9, Math.max(0, vetoPlayers - 3) / Math.max(1, act.length - 3));   // chance the target is drawn to play anyway
        var hatred = hohWant(byHoh, target) - hohWant(byHoh, secondary);   // how much more the HoH wants the target gone
        var p = 0.14 + (byHoh.strategy - 0.4) * 0.5 + (compSkill - 0.5) * 0.9 + Math.min(0.2, hatred * 0.12) - drawRisk * 0.2;
        p = Math.max(0, Math.min(0.55, p));
        if (rng() < p) {
          hohPlan = { type: 'backdoor', target: target, pawn: pawn, secondary: secondary };
          return [pawn, secondary];
        }
        return base;
      }
      var third = (thirdNomPending && thirdNomPending.active && thirdNomPending !== hoh) ? thirdNomPending : null;
      var arenaOn = !isDE && sp.aiArena && (sp.aiArena.weeks || []).indexOf(weekNo) >= 0 && act.length >= 6;
      thirdNomPending = null;
      var noms, apNom = null, botbDethroned = null, temptEarly = false, temptThird = null;
      if (botbOn) {
        var n1 = pickNoms(hoh, 2, [hoh2]);
        var n2 = pickNoms(hoh2, 2, [hoh].concat(n1));
        [n1, n2].forEach(function (pair, i) { var by = i ? hoh2 : hoh; pair.forEach(function (n) { n.stats.noms++; bump(n, by, -0.35); }); });
        push({ type: 'noms', sidebar: 'Nomination Ceremony', title: 'Nomination Ceremony',
          groups: [{ hgs: [card(hoh, [], { bare: true })], note: RS.esc(dn(hoh)) + ' nominates ' + RS.esc(list(n1)) + '.' },
            { hgs: n1.map(function (n) { return card(n, [], { bare: true }); }) },
            { hgs: [card(hoh2, [], { bare: true })], note: RS.esc(dn(hoh2)) + ' nominates ' + RS.esc(list(n2)) + '.' },
            { hgs: n2.map(function (n) { return card(n, [], { bare: true }); }) }], text: [] });
        var bComp = compFrom(spec.botb, 'hoh');
        var bOrder = compete(n1.concat(n2), bComp), bIdx = {};
        bOrder.forEach(function (h, i) { bIdx[h.id] = i; });
        var s1 = bIdx[n1[0].id] + bIdx[n1[1].id], s2 = bIdx[n2[0].id] + bIdx[n2[1].id];
        var winPair = s1 <= s2 ? n1 : n2, losePair = winPair === n1 ? n2 : n1;
        botbDethroned = winPair === n1 ? hoh : hoh2;
        var keeper = botbDethroned === hoh ? hoh2 : hoh;
        winPair.forEach(function (h) { h.stats.saved++; makeSafe(h, 'Won Battle of the Block'); });
        delete safe[botbDethroned.id];
        compEvent({ type: 'botb', sidebar: 'Battle of the Block', title: 'Battle of the Block', comp: bComp,
          groups: [{ hgs: winPair.map(function (h) { return card(h, [], { bare: true }); }), note: RS.esc(list(winPair)) + ' win the Battle of the Block and are safe this week.' },
            { hgs: [card(botbDethroned, [], { bare: true, gray: true })], note: RS.esc(dn(botbDethroned)) + ' is dethroned as Head of Household.' },
            { hgs: [card(keeper, [], { bare: true })], note: RS.esc(dn(keeper)) + ' remains the Head of Household, and ' + RS.esc(list(losePair)) + ' stay on the block.' }],
          text: [] });
        hoh = keeper; round.hoh = hoh; round.dethroned = botbDethroned;
        noms = losePair.slice();
        round.initialNoms = n1.concat(n2);
      } else if (ncNoms && ncNoms.length >= 2) {
        // BB25: the HoH saves houseguests from the Nomination Competition losers until two are left on the block
        var ncLeft = ncNoms.filter(function (h) { return h !== hoh && h.active; });
        var ncSaved = ncNoms.filter(function (h) { return ncLeft.indexOf(h) < 0; });
        var keepN = Math.min(2, ncLeft.length);
        var ncRank = ncLeft.slice().sort(function (a, b) { return !logic ? rng() - 0.5 : hohWant(hoh, b) - hohWant(hoh, a); });
        noms = ncRank.slice(0, keepN);
        var hohPicks = ncRank.slice(keepN);
        if (!hohPicks.length) hohPicks = [];
        hohPicks.forEach(function (h) { h.stats.saved++; h.stats.noms--; bump(h, hoh, 0.3); });
        noms.forEach(function (n) { bump(n, hoh, -0.3); });
        ncSaved.forEach(function (h) { h.stats.noms--; });
        hohPlan = { type: 'direct', target: noms[0] };
        round.initialNoms = noms.slice();
        push({ type: 'noms', sidebar: 'Nomination Ceremony', title: 'Nomination Ceremony',
          groups: [{ hgs: ncNoms.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(list(ncNoms)) + ' lost the Nomination Competitions. Instead of nominating, the Head of Household saves houseguests until two are left on the block.' },
            { hgs: [card(hoh, [], { bare: true })], note: (ncSaved.length ? RS.esc(dn(hoh)) + ' won Head of Household and comes off the block. ' : '') + (hohPicks.length ? RS.esc(dn(hoh)) + ' saves ' + RS.esc(list(hohPicks)) + '.' : 'Nobody else needs to be saved.') },
            { hgs: noms.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(list(noms)) + ' stay nominated.' }], text: [] });
      } else {
      // BB27 HOH Interrogation Power: the usurper tries to take over; the HoH must name them to stay in power
      var itr = !isDE && sp.secretPowers ? interrogationCheck(hoh, act) : null;
      if (itr) {
        var itGroups = [{ hgs: [card(hoh, [{ t: 'Head of Household', cls: 'status-hoh' }])], note: 'Someone has activated the ' + RS.esc(itr.name) + ' to take over ' + RS.esc(dn(hoh)) + '\'s HoH. ' + RS.esc(dn(hoh)) + ' interrogates the house and names ' + RS.esc(dn(itr.guess)) + ' as the culprit.' }];
        round.interrogation = { by: itr.h, hoh: hoh, guess: itr.guess, caught: itr.caught };
        if (itr.caught) itGroups.push({ hgs: [card(itr.h, [{ t: 'Caught' }])], note: 'Correct! ' + RS.esc(dn(itr.h)) + ' was the usurper, and ' + RS.esc(dn(hoh)) + ' stays Head of Household.' });
        else {
          var oldHoh = hoh;
          itGroups.push({ hgs: [card(itr.h, [{ t: 'New HoH', cls: 'status-hoh' }]), card(oldHoh, [{ t: 'Dethroned' }], { gray: true })],
            note: 'Wrong! ' + RS.esc(dn(itr.h)) + ' reveals ' + pr(itr.h, 3) + ' as the usurper and takes over as Head of Household. ' + RS.esc(dn(oldHoh)) + ' is dethroned and, having had the chance to stop it, isn\'t immune.' });
          delete safe[oldHoh.id];
          round.dethroned = oldHoh;
          hoh = itr.h; round.hoh = hoh; lastHoh = hoh;   // the dethroned HoH can play the next HoH; the usurper sits it out
          if (third === hoh) third = null;
          delete safe[hoh.id]; makeSafe(hoh, 'Head of Household');
        }
        push({ type: 'twist', sidebar: 'Interrogation', title: itr.name, groups: itGroups, text: [] });
      }
      // BB26 Deepfake HOH: the holder dethrones the HoH before nominations and secretly takes over the week
      var dfBy = !isDE && sp.ainsley ? deepfakeCheck(hoh, act) : null;
      if (dfBy) {
        round.dethroned = hoh; round.deepfake = dfBy; safe[hoh.id] = 'Dethroned HoH';
        if (third === dfBy) third = null;
        hoh = dfBy; round.hoh = hoh; lastHoh = null;   // both of them can play in the next HoH competition
        delete safe[hoh.id];
      }
      // BB19 Temptation Competition: held after the HoH competition and before the nomination ceremony,
      // so its winner is already safe and its last-place finisher goes up as the third nominee
      if (!isDE && !botbOn && !third && sp.mvp && sp.mvp.weeks && sp.mvp.weeks[weekNo] === 'temptation') {
        temptEarly = true;
        temptThird = mvpNominee(hoh, [], safe, act, makeSafe);
        if (temptThird) { third = temptThird; round.compNominee = temptThird; }
      }
      noms = (duoPhase() && pickDuoNoms(hoh, safe, act)) || (!isDE && bestiePhase() && pickSetNoms(hoh, safe)) || planNoms(hoh, third);
      // BB26 AI Arena: the HoH names a third nominee
      if (arenaOn && noms.length === 2) { var arenaThird = pickNoms(hoh, 1, noms.concat(third ? [third] : []))[0]; if (arenaThird) noms.push(arenaThird); }
      if (!duoPhase() && !(!isDE && bestiePhase())) auditNom(hoh, noms.filter(function (n) { return n !== third; }), act.filter(function (h) { return h !== hoh && !safe[h.id] && h !== third && !keyActive(h); }), hohPlan && hohPlan.pawn);
      if (apOn() && hoh === apHg) {
        var apPool = act.filter(function (h) { return h !== hoh && !safe[h.id] && h !== third; });
        apNom = apPool.length ? leastPopular(apPool) : null;
        if (apNom && noms.indexOf(apNom) < 0) noms[1] = apNom;
      }
      if (third) noms.push(third);
      var pawnAgreed = hohPlan && hohPlan.type === 'backdoor' && noms.indexOf(hohPlan.pawn) >= 0 && allied(hoh, hohPlan.pawn) ? hohPlan.pawn : null;
      noms.forEach(function (n) { n.stats.noms++; if (n !== third) bump(n, hoh, invisibleHoh ? -0.08 : n === pawnAgreed ? -0.08 : -0.35); });
      round.initialNoms = noms.slice();
      var duoNomNote = (duoPhase() && noms.length === 2 && duoPartner(noms[0]) === noms[1]) || (!isDE && bestiePhase() && setOf(noms[0]) && noms.every(function (n) { return setOf(n) === setOf(noms[0]); }));
      round.thirdNominee = third;
      var betrayal = [];
      // who else the HoH could have nominated (worked out before any alliance ends below)
      var nonAllyLeft = act.filter(function (x) { return x !== hoh && noms.indexOf(x) < 0 && !safe[x.id] && !allied(hoh, x) && !closeAlly(hoh, x); }).length;
      noms.forEach(function (n) {
        if (n === third || invisibleHoh) return;   // nobody knows who the Invisible HoH is, so no one feels betrayed
        if (n === pawnAgreed) return;   // a pawn from the alliance agreed to go up, so it isn't a betrayal
        if (ncNoms && ncNoms.length) return;   // BB25: the Nomination Competitions put them on the block, not the HoH
        if (n === apNom) return;   // BB8: America chose this nominee for America's Player, so it isn't the HoH's betrayal
        var why = allyReason(hoh, n);
        var others = { length: nonAllyLeft };
        // (in the Dynamic Duo / Festie Bestie weeks the HoH nominates whole pairs or sets, and only picks one with an ally when every option has one)
        var whyText = why === 'soured' ? ' after their relationship soured' : why === 'threat' ? ', seeing ' + pr(n, 1) + ' as the biggest threat left in the house' :
          !others.length ? ', with no one else left to nominate' : duoNomNote ? (bestiePhase() ? ', with no other set left to nominate' : ', with no other duo left to nominate') : '';
        alliances.forEach(function (al) {
          if (al.broken || al.members.indexOf(hoh) < 0 || al.members.indexOf(n) < 0) return;
          // endgame: with six or fewer left and only allies to choose from, the alliance has simply run its course
          if (!why && !others.length && act.length <= 6) {
            al.broken = true; al.brokenWeek = weekNo; al.ranCourse = true;
            betrayal.push('With only ' + act.length + ' houseguests left, ' + al.name + ' has run its course.');
            return;
          }
          bump(n, hoh, -0.4); al.loyalty -= 3;
          if (al.loyalty <= 2) { al.broken = true; al.brokenWeek = weekNo; betrayal.push(al.name + ' has fallen apart after ' + dn(hoh) + ' nominated ' + dn(n) + whyText + '.'); }
          else betrayal.push(dn(hoh) + ' betrayed ' + al.name + ' by nominating ' + dn(n) + whyText + '.');
        });
      });
      var safeList = act.filter(function (h) { return safe[h.id] && h !== hoh; });
      push({
        type: 'noms', sidebar: 'Nomination Ceremony', title: 'Nomination Ceremony',
        groups: [round.deepfake ? { hgs: [card(round.dethroned, [{ t: 'Dethroned HoH' }], { gray: true }), card(hoh, [{ t: 'Deepfake HOH', cls: 'status-hoh' }])],
            note: 'Before ' + RS.esc(dn(round.dethroned)) + ' can name any nominees, ' + RS.esc(dn(hoh)) + ' activates the Deepfake HOH! ' + RS.esc(dn(round.dethroned)) + ' is dethroned but is immune, still plays in the Veto competition and can play in the next HoH competition. A deepfake of ' + RS.esc(dn(round.dethroned)) + ' announces the nominations, and ' + RS.esc(dn(hoh)) + ' controls the replacement nominee.' } :
          { hgs: [card(hoh, [], { bare: true })], note: invisibleHoh ? 'The Invisible Head of Household, ' + RS.esc(dn(hoh)) + ', makes nominations in secret.' : RS.esc(dn(hoh)) + ' begins the nomination ceremony.' },
          { hgs: noms.map(function (n) { return card(n, [], { bare: true }); }),
            note: RS.esc(list(noms.filter(function (n) { return n !== third; }))) + ' are nominated' + (duoNomNote ? (bestiePhase() ? ' as a set of Festie Besties.' : ' as a duo.') : '.') +
              (third ? ' ' + RS.esc(dn(third)) + ' is automatically nominated as the Third Nominee' + (third === temptThird ? ' after finishing last in the Temptation Competition' : '') + '.' : '') +
              (apNom ? ' America chose ' + RS.esc(dn(apNom)) + ' as one of the nominees.' : '') +
              (hohPlan && hohPlan.type === 'backdoor' && noms.indexOf(hohPlan.pawn) >= 0 ? ' Behind the scenes, ' + RS.esc(dn(hoh)) + ' is hoping the Veto gets used so ' + pr(hoh, 0) + ' can backdoor ' + RS.esc(dn(hohPlan.target)) + '. ' + RS.esc(dn(hohPlan.pawn)) + (pawnAgreed ? ', an ally, has agreed to go up as a pawn.' : ' is a pawn.') : '') +
              betrayal.map(function (b) { return ' ' + RS.esc(b); }).join('') }]
          .concat(safeList.length ? [{ label: 'Safe This Week', hgs: safeList.map(function (h) { return card(h, [{ t: safe[h.id] }]); }) }] : []),
        text: []
      });
      }
      var mvpMode = !isDE && !botbOn && !temptEarly && sp.mvp && sp.mvp.weeks && sp.mvp.weeks[weekNo];
      // a second nominator replaces the HoH's second pick (co-HoH care package, America's Prankster)
      var nominator2 = null, n2Label = '';
      if (!isDE && !botbOn && giftCoHoh && giftCoHoh.active && noms.indexOf(giftCoHoh) < 0 && giftCoHoh !== hoh) { nominator2 = giftCoHoh; n2Label = 'As Co-Head of Household, '; }
      if (mvpMode === 'prankster') { nominator2 = act.filter(function (h) { return h !== hoh && noms.indexOf(h) < 0; }).sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0]; n2Label = 'As America\'s Prankster, '; }
      if (nominator2) {
        var p2 = noClose(nominator2, act.filter(function (h) { return h !== hoh && h !== nominator2 && h !== noms[0] && !safe[h.id]; }))
          .sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(nominator2, a) - threat(a) * 0.3) - (like(nominator2, b) - threat(b) * 0.3)); })[0];
        if (p2 && noms.indexOf(p2) < 0) {
          var dropped = noms[1];
          dropped.stats.noms--; noms[1] = p2; p2.stats.noms++; bump(p2, nominator2, -0.35);
          round.initialNoms = noms.slice();
          push({ type: 'twist', sidebar: mvpMode === 'prankster' ? 'America\'s Prankster' : 'Co-HoH', title: mvpMode === 'prankster' ? 'America\'s Prankster' : 'Co-Head of Household',
            groups: [{ hgs: [card(nominator2, [], { bare: true })], note: n2Label + RS.esc(dn(nominator2)) + ' gets to name one of the nominees.' },
              { hgs: noms.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(dn(nominator2)) + ' nominates ' + RS.esc(dn(p2)) + ', so ' + RS.esc(dn(hoh)) + ' only nominates ' + RS.esc(dn(noms[0])) + '. The nominees are ' + RS.esc(list(noms)) + '.' }], text: [] });
        }
      }
      thirdNamer = null;
      var mvpNom = mvpMode && mvpMode !== 'prankster' ? mvpNominee(hoh, noms, safe, act, makeSafe) : null;
      if (mvpNom) { noms.push(mvpNom); mvpNom.stats.noms++; round.initialNoms = noms.slice(); if (mvpNoRepl) third = mvpNom; round.compNominee = mvpNoRepl ? mvpNom : null; }
      if (thirdNamer) round.roadkill = { nom: thirdNamer.nom, by: thirdNamer.by };
      // self-save powers (e.g. the Disruptor)
      if (!isDE) selfSavers.forEach(function (ss) {
        if (ss.used || !ss.h.active || weekNo > ss.until || ss.h === hoh) return;
        var tgt = noms.indexOf(ss.h) >= 0 && ss.h !== third ? ss.h : null;
        if (!tgt && ss.anyNominee) {
          // the Disruptor can also save someone else, but its holder then stays vulnerable
          var fr = noms.filter(function (n) { return n !== third && (allied(ss.h, n) || like(ss.h, n) > 0.55); })[0];
          if (fr && rng() < (logic ? 0.3 : 0.15)) tgt = fr;
        }
        if (!tgt) return;
        var rp = noClose(hoh, act.filter(function (h) { return h !== hoh && h !== tgt && noms.indexOf(h) < 0 && !safe[h.id]; }))
          .sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(hoh, a) - threat(a) * 0.3) - (like(hoh, b) - threat(b) * 0.3)); })[0];
        if (!rp || (logic && rng() < 0.15)) return;
        ss.used = true;
        noms.splice(noms.indexOf(tgt), 1, rp); tgt.stats.saved++; rp.stats.noms++; bump(rp, hoh, -0.35);
        makeSafe(tgt, ss.name);
        if (tgt !== ss.h) bump(tgt, ss.h, 0.4);
        push({ type: 'twist', sidebar: ss.name, title: ss.name,
          groups: [{ hgs: [card(ss.h, [], { bare: true })], note: tgt === ss.h ? RS.esc(dn(ss.h)) + ' uses the ' + RS.esc(ss.name) + ' to come off the block.' : RS.esc(dn(ss.h)) + ' secretly uses the ' + RS.esc(ss.name) + ' to take ' + RS.esc(dn(tgt)) + ' off the block. ' + RS.esc(dn(tgt)) + ' is safe this week, but ' + RS.esc(dn(ss.h)) + ' is still vulnerable.' },
            { hgs: [card(rp, [], { bare: true })], note: RS.esc(dn(hoh)) + ' names ' + RS.esc(dn(rp)) + ' as the replacement nominee.' }], text: [] });
      });
      var hack = !isDE && !botbOn ? hackerWeek(act, hoh, noms, safe) : null;
      var idt = !isDE && power('identityTheft');
      if (idt && idt.h !== hoh && rng() < (noms.indexOf(idt.h) >= 0 ? 0.7 : friendOn(idt.h, noms) ? 0.15 : 0.01)) {
        var ip = noClose(idt.h, act.filter(function (h) { return h !== hoh && h !== idt.h && !safe[h.id] && h !== third; }), 2)
          .sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(idt.h, a) - threat(a) * 0.3) - (like(idt.h, b) - threat(b) * 0.3)); }).slice(0, 2);
        if (ip.length === 2) {
          idt.used = true;
          var oldN = noms.filter(function (n) { return n !== third; });
          oldN.forEach(function (n) { n.stats.saved++; });
          ip.forEach(function (n) { n.stats.noms++; bump(n, idt.h, -0.3); });
          noms.splice(0, noms.length); ip.forEach(function (n) { noms.push(n); }); if (third) noms.push(third);
          round.initialNoms = noms.slice();
          push({ type: 'twist', sidebar: 'Identity Theft', title: 'Identity Theft', groups: [{ hgs: [card(idt.h, [], { bare: true })], note: RS.esc(dn(idt.h)) + ' secretly uses Identity Theft!' },
            { hgs: oldN.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(list(oldN)) + ' come off the block.' },
            { hgs: ip.map(function (n) { return card(n, [], { bare: true }); }), note: 'In their place, ' + RS.esc(list(ip)) + ' are nominated.' }], text: [] });
        }
      }
      var nm = !isDE && power('nightmare');
      if (nm && nm.h !== hoh && rng() < (noms.indexOf(nm.h) >= 0 ? 0.8 : friendOn(nm.h, noms) ? 0.3 : 0.02)) {
        var oldNm = noms.filter(function (n) { return n !== third; });
        oldNm.forEach(function (n) { makeSafe(n, 'Nightmare Immunity'); n.stats.saved++; });
        var newNm = pickNoms(hoh, 2, oldNm.concat(third ? [third] : []));
        if (newNm.length === 2) {
          nm.used = true;
          newNm.forEach(function (n) { n.stats.noms++; bump(n, hoh, -0.3); });
          noms.splice(0, noms.length); newNm.forEach(function (n) { noms.push(n); }); if (third) noms.push(third);
          round.initialNoms = noms.slice();
          push({ type: 'twist', sidebar: 'Nightmare', title: 'Nightmare', groups: [{ hgs: [card(nm.h, [], { bare: true })], note: 'In the middle of the night, ' + RS.esc(dn(nm.h)) + ' secretly unleashes the Nightmare power and wakes the house for a new nomination ceremony.' },
            { hgs: oldNm.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(list(oldNm)) + ' come off the block and are immune this week.' },
            { hgs: newNm.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(dn(hoh)) + ' nominates ' + RS.esc(list(newNm)) + '.' }], text: [] });
        }
      }
      // The cursed houseguest self-nominates at one of the ceremonies up to the deadline week, never after it
      if (!isDE && cursedThird && cursedThird.h.active && !cursedThird.done && weekNo <= cursedThird.until && cursedThird.h !== hoh && noms.indexOf(cursedThird.h) < 0 && !third && (!safe[cursedThird.h.id] || weekNo >= cursedThird.until) &&
          (weekNo >= cursedThird.until - 1 || rng() < 0.5)) {
        cursedThird.done = true; third = cursedThird.h; noms.push(third); third.stats.noms++; round.initialNoms = noms.slice();
        push({ type: 'twist', sidebar: 'The Curse', title: 'The Curse', groups: [{ hgs: [card(third, [], { bare: true })], note: 'Because of the curse, ' + RS.esc(dn(third)) + ' nominates ' + pr(third, 3) + ' as the third nominee.' }], text: [] });
      }
      if (!isDE) runTwists('noms');

      /* High Roller's games that happen after nominations */
      function buyers(cost, extra) {
        return act.filter(function (h) {
          if ((bucks[h.id] || 0) < cost || h === hoh) return false;
          var danger = noms.indexOf(h) >= 0 ? 0.35 : 0;
          return rng() < (logic ? 0.3 + danger + h.strategy * 0.3 + (extra || 0) : 0.5);
        });
      }
      function hrScore(players) {
        var res = players.map(function (h) { return { h: h, s: rng() < 0.2 ? 0 : Math.round((h.skill.mental * 0.5 + rng()) * 50) }; });
        res.sort(function (a, b) { return b.s - a.s; });
        return res;
      }
      if (hrGame === 'choppingBlock' && !hrPlayed.choppingBlock) {
        hrPlayed.choppingBlock = true;
        var cost = sp.highRollers.costs.choppingBlock, cbp = buyers(cost);
        cbp.forEach(function (h) { bucks[h.id] -= cost; });
        var cbr = hrScore(cbp), cbw = cbr.length && cbr[0].s > 0 ? cbr[0].h : null;
        var cbGroups = cbr.length ? [{ label: 'Players', hgs: cbr.map(function (r) { return card(r.h, [{ t: 'Score: ' + r.s }]); }) }] : [], cbText = [];
        if (!cbp.length) cbText.push('Nobody chose to play Chopping Block Roulette.');
        else if (!cbw) cbText.push('Nobody scored higher than 0. No one wins Chopping Block Roulette.');
        else {
          var removable = noms.filter(function (n) { return n !== third; });
          var removed = removable.indexOf(cbw) >= 0 ? cbw : removable.slice().sort(function (a, b) { return like(cbw, b) - like(cbw, a); })[0];
          var wheel = act.filter(function (h) { return h !== hoh && h !== cbw && !safe[h.id] && noms.indexOf(h) < 0; });
          makeSafe(cbw, 'Chopping Block Roulette');
          if (wheel.length) {
            makeSafe(removed, 'Removed by Roulette');
            var spin = rng.pick(wheel);
            noms[noms.indexOf(removed)] = spin; spin.stats.noms++;
            removed.stats.saved++;
            cbGroups.push({ label: 'The Roulette', hgs: (removed === cbw ? [card(cbw, [{ t: 'Winner · Off the Block · Safe' }])] :
              [card(cbw, [{ t: 'Winner · Safe' }]), card(removed, [{ t: 'Removed · Safe' }])]).concat([card(spin, [{ t: 'Spun onto the Block', cls: 'status-nom' }])]) });
            cbText.push(RS.esc(dn(cbw)) + ' wins Chopping Block Roulette, is safe for the week, and takes ' + (removed === cbw ? pr(cbw, 3) : RS.esc(dn(removed))) + ' off the block.',
              'The roulette wheel spins... ' + RS.esc(dn(spin)) + ' is the new nominee!');
          }
        }
        compEvent({ type: 'choppingBlock', sidebar: 'Chopping Block Roulette', title: 'High Roller\'s Room', comp: sp.highRollers.compInfo.choppingBlock, groups: cbGroups, text: cbText });
      }
      var dethroned = null;
      if (hrGame === 'coinOfDestiny' && !hrPlayed.coinOfDestiny) {
        hrPlayed.coinOfDestiny = true;
        var ccost = sp.highRollers.costs.coinOfDestiny, cdp = buyers(ccost, 0.2);
        cdp.forEach(function (h) { bucks[h.id] -= ccost; });
        var cdr = hrScore(cdp), cdw = cdr.length && cdr[0].s > 0 ? cdr[0].h : null;
        var cdGroups = cdr.length ? [{ label: 'Players', hgs: cdr.map(function (r) { return card(r.h, [{ t: 'Score: ' + r.s }]); }) }] : [], cdText = [];
        if (!cdp.length) cdText.push('Nobody could afford, or chose to play, the Coin of Destiny.');
        else if (!cdw) cdText.push('Nobody scored higher than 0. The Coin of Destiny goes unclaimed.');
        else {
          var call = rng() < 0.5 ? 'heads' : 'tails', land = rng() < 0.5 ? 'heads' : 'tails';
          cdText.push(RS.esc(dn(cdw)) + ' wins the right to challenge the Head of Household and calls ' + call + '. The coin lands on ' + land + '.');
          if (call === land) {
            dethroned = hoh; makeSafe(dethroned, 'Dethroned HoH');
            hoh = cdw; round.hoh = hoh; round.dethroned = dethroned; lastHoh = null;
            if (third === hoh) third = null;
            delete safe[hoh.id]; makeSafe(hoh, 'Head of Household');
            noms.forEach(function (n) { if (n !== third) n.stats.noms--; });
            var keepThird = third ? [third] : [];
            noms = pickNoms(hoh, 2, keepThird).concat(keepThird);
            hohPlan = { type: 'direct', target: noms[0] };   // the dethroned HoH's plan goes with them
            noms.forEach(function (n) { if (n !== third) { n.stats.noms++; bump(n, hoh, -0.2); } });
            round.initialNoms = noms.slice();
            cdGroups.push({ label: 'The Secret Head of Household', hgs: [card(hoh, [{ t: 'Secret HoH', cls: 'status-hoh' }]), card(dethroned, [{ t: 'Dethroned · Immune' }])] });
            cdGroups.push({ label: 'New Nominations', hgs: noms.map(function (n) { return card(n, [{ t: n === third ? 'Third Nominee' : 'Nominated', cls: 'status-nom' }]); }) });
            cdText.push(RS.esc(dn(cdw)) + ' anonymously dethrones ' + RS.esc(dn(dethroned)) + ' and becomes the secret Head of Household! ' + RS.esc(dn(dethroned)) + ' is immune and can play in the next HoH competition.',
              'The secret Head of Household nominates ' + RS.esc(list(noms.filter(function (n) { return n !== third; }))) + '.');
          } else cdText.push('Wrong call. ' + RS.esc(dn(hoh)) + ' remains Head of Household.');
        }
        compEvent({ type: 'coinOfDestiny', sidebar: 'Coin of Destiny', title: 'High Roller\'s Room', comp: sp.highRollers.compInfo.coinOfDestiny, groups: cdGroups, text: cdText });
      }

      var povSpec = spec.pov || {};
      var vetoOn = fmt.veto !== false && spec.pov !== false;
      var selfOK = fmt.vetoSelf !== false || !!povSpec.golden;
      var holders = [], finalNoms = noms.slice(), savedList = [], replList = [];
      round.pov = null; round.finalNoms = finalNoms.slice(); round.savedList = []; round.replList = [];
      if (vetoOn) {
      /* Veto player selection */
      // twists that changed the nominations (Co-HoH, Coin of Destiny, Roulette...) can put the backdoor target on the block directly
      if (hohPlan && hohPlan.type === 'backdoor' && (noms.indexOf(hohPlan.target) >= 0 || hoh !== round.hoh)) hohPlan = { type: 'direct', target: hohPlan.target };
      if (netherSafe && netherSafe.active) {
        // the second trip to the Nether Region: that houseguest can't be picked to play for the Veto (the HoH and nominees can't be sent)
        netherOut = act.filter(function (h) { return h !== hoh && h !== netherSafe && noms.indexOf(h) < 0; })
          .sort(function (a, b) { return !logic ? rng() - 0.5 : (like(netherSafe, a) - threat(a) * 0.3) - (like(netherSafe, b) - threat(b) * 0.3); })[0] || null;
        if (netherOut) {
          bump(netherOut, netherSafe, -0.2);
          push({ type: 'twist', sidebar: sp.nether.sidebar2 || 'Nether Region', title: sp.nether.title || 'The Nether Region',
            groups: [{ hgs: [card(netherSafe, []), card(netherOut, [{ t: 'Out of the Veto', cls: 'status-nom' }])] }],
            text: [RS.esc(dn(netherSafe)) + ' sends ' + RS.esc(dn(netherOut)) + ' to the Nether Region. ' + RS.esc(dn(netherOut)) + ' can\'t be picked to play in this week\'s Power of Veto competition.'] });
        }
      }
      round.thirdNominee = third;
      // BB26: mascots can't play for the Veto; after a Deepfake HOH takeover the dethroned HoH plays in the HoH's place and the Deepfake HOH goes into the draw
      var players = [round.deepfake ? round.dethroned : hoh].concat(noms.filter(function (n) { return n !== hoh && !mascotOn(n); }));
      var drawn = {}, pickedBy = {}, selNotes0 = [];
      if (pandoraFlags.forfeitPov === hoh) players = players.filter(function (h) { return h !== hoh; });
      if (act.length <= vetoPlayers) {
        players = act.slice();
      } else {
        var rest = rng.shuffle(act.filter(function (h) { return players.indexOf(h) < 0 && !keyActive(h) && !(!isDE && benched(h)) && h !== pandoraFlags.goldenBall && h !== netherOut; }));
        // BB5-BB6: the HoH and nominees each pick a player. From BB7: names are drawn from a bag that also holds a "Houseguest's Choice" chip.
        var chooseMode = fmt.vetoDraw === 'choose', chipOn = !chooseMode && fmt.vetoDraw !== 'plain', chipUsed = false, drawers = players.slice(), di = 0;
        var favOf = function (by) { return rest.slice().sort(function (a, b) { return !logic ? rng() - 0.5 : (like(by, b) + (allied(by, b) ? 0.4 : 0)) - (like(by, a) + (allied(by, a) ? 0.4 : 0)); })[0]; };
        while (players.length < vetoPlayers && rest.length) {
          var drawer = drawers[di++ % drawers.length], p;
          if (chooseMode) { p = favOf(drawer); rest.splice(rest.indexOf(p), 1); pickedBy[p.id] = drawer; }
          else if (chipOn && !chipUsed && rng() < 1 / (rest.length + 1)) {
            chipUsed = true; p = favOf(drawer); rest.splice(rest.indexOf(p), 1); pickedBy[p.id] = drawer;
            selNotes0.push(RS.esc(dn(drawer)) + ' draws Houseguest\'s Choice and picks ' + RS.esc(dn(p)) + '.');
          } else p = rest.shift();
          drawn[p.id] = true; players.push(p);
        }
        if (chooseMode) selNotes0.push('The Head of Household and the nominees each choose a houseguest to play: ' + players.filter(function (x) { return pickedBy[x.id]; }).map(function (x) { return RS.esc(dn(pickedBy[x.id])) + ' picks ' + RS.esc(dn(x)); }).join(', ') + '.');
      }
      var selNotes = selNotes0;
      if (preVeto) players = preVetoPlayers.slice();
      var multiVeto = !!(comicWk && comicWk.multiplicity);
      if (multiVeto) {
        players = act.filter(function (h) { return !benched(h); });
        selNotes0.length = 0; drawn = {}; pickedBy = {};   // no draw: everyone plays
        selNotes0.push('There are two Powers of Veto this week. Everyone plays in the first Veto competition; its winner sits out the second one.');
      }
      if (pandoraFlags.forfeitPov === hoh) selNotes.push(RS.esc(dn(hoh)) + ' gave up a spot in the Veto competition by opening Pandora\'s Box.');
      if (pandoraFlags.goldenBall) players = players.filter(function (h) { return h !== pandoraFlags.goldenBall; });
      if (pandoraFlags.forfeitPov === hoh) players = players.filter(function (h) { return h !== hoh; });
      // Festie Besties: the HoH's set, the nominated set and one randomly drawn set play for the Veto
      if (!isDE && bestiePhase() && setOf(hoh)) {
        var nomSet = setOf(noms[0]);
        var drawPool = bestieSets.map(liveSet).filter(function (st) { return st.length && st !== liveSet(setOf(hoh)) && st.indexOf(hoh) < 0 && !st.some(function (h) { return noms.indexOf(h) >= 0; }); });
        if (noms.length >= 3) {
          // a nominated trio or quartet: everyone left in the house plays for the Veto (the six-player limit is ignored)
          players = act.filter(function (h) { return !benched(h); });
          drawn = {};
          selNotes.push('Because a group of ' + noms.length + ' Festie Besties is on the block, every houseguest plays in the Power of Veto competition.');
        } else {
          var extraSet = drawPool.length ? rng.pick(drawPool) : [];
          players = liveSet(setOf(hoh)).concat(noms).concat(extraSet);
          players = players.filter(function (h, i) { return players.indexOf(h) === i; });
          drawn = {}; extraSet.forEach(function (h) { drawn[h.id] = true; });
          selNotes.push('Three groups of Festie Besties play: ' + RS.esc(list(liveSet(setOf(hoh)))) + ' (the HoH\'s group), ' + RS.esc(list(noms)) + ' (the nominees)' + (extraSet.length ? ' and ' + RS.esc(list(extraSet)) + ' (drawn at random). Both members of each group compete.' : '.'));
        }
      }
      if (!isDE && players.length < act.length) {
        var drawnList = function () { return players.filter(function (pl) { return drawn[pl.id]; }); };
        var outside = function () { return act.filter(function (h) { return players.indexOf(h) < 0 && !keyActive(h); }); };
        // H@cker: picks one of the Veto players
        if (hack && hack.h.active && drawnList().length && rng() < 0.9) {
          var hp = players.indexOf(hack.h) < 0 ? hack.h : outside().sort(function (a, b) { return like(hack.h, b) - like(hack.h, a); })[0];
          if (hp) { var dropH = drawnList()[0]; players[players.indexOf(dropH)] = hp; delete drawn[dropH.id]; drawn[hp.id] = true; selNotes.push('The H@cker picks ' + RS.esc(dn(hp)) + ' to play in the Veto competition.'); }
        }
        // Chaos: force a redraw of the random Veto players
        var ch = power('chaos');
        if (ch && drawnList().length && rng() < (players.indexOf(ch.h) < 0 && (friendOn(ch.h, noms) || drawnList().some(function (d) { return like(ch.h, d) < 0.2; })) ? 0.3 : 0.02)) {
          ch.used = true;
          var gone = drawnList();
          gone.forEach(function (d) { players.splice(players.indexOf(d), 1); delete drawn[d.id]; });
          var pool2 = rng.shuffle(act.filter(function (h) { return players.indexOf(h) < 0 && !keyActive(h); }));
          while (players.length < vetoPlayers && pool2.length) { var p2x = pool2.shift(); drawn[p2x.id] = true; players.push(p2x); }
          selNotes.push(RS.esc(dn(ch.h)) + ' unleashes Chaos and forces a redraw of the Veto players.');
        }
        // Ring of Replacement: swap places with a randomly drawn Veto player
        var ring = power('ring');
        if (ring && players.indexOf(ring.h) < 0 && drawnList().length && rng() < (friendOn(ring.h, noms) ? 0.5 : 0.08)) {
          ring.used = true;
          var swapOut = rng.pick(drawnList());
          players[players.indexOf(swapOut)] = ring.h; delete drawn[swapOut.id]; drawn[ring.h.id] = true;
          selNotes.push(RS.esc(dn(ring.h)) + ' uses the Ring of Replacement to take ' + RS.esc(dn(swapOut)) + '\'s spot in the Veto competition.');
        }
      }
      // BB27 Mystery Competitor Power: a former houseguest takes one of the random Veto spots on the holder's behalf
      var mcUse = !isDE && !preVeto && sp.secretPowers ? mysteryCompetitor(noms, players, drawn) : null;
      if (mcUse) {
        players.splice(players.indexOf(mcUse.bumped), 1);
        round.mysteryCompetitor = { by: mcUse.h, bumped: mcUse.bumped };
        selNotes.push(RS.esc(dn(mcUse.h)) + ' activates the ' + RS.esc(mcUse.name) + '! ' + RS.esc(mcUse.gname) + (mcUse.gdesc ? ' (' + RS.esc(mcUse.gdesc) + ')' : '') +
          ' enters the house and takes ' + RS.esc(dn(mcUse.bumped)) + '\'s spot, playing on ' + RS.esc(dn(mcUse.h)) + '\'s behalf. If ' + RS.esc(mcUse.gname) + ' wins, ' + RS.esc(dn(mcUse.h)) + ' gets the Power of Veto.');
      }
      if (!preVeto) players.forEach(function (pl) { pl.stats.vetoPlayed++; });
      if (!preVeto) push({
        type: 'vetoSelect', sidebar: 'Veto Selections', subtitle: 'Veto Player Selections',
        groups: [{ hgs: players.map(function (pl) {
          var role = round.deepfake && pl === round.dethroned ? 'Dethroned HoH' : pl === hoh ? 'Head of Household' : noms.indexOf(pl) >= 0 ? 'Nominee' : pickedBy[pl.id] ? (chooseMode ? 'Picked by ' + dn(pickedBy[pl.id]) : 'Houseguest\'s Choice') : (drawn[pl.id] ? 'Random Draw' : 'Player');
          return card(pl, [{ t: role }]);
        }) }],
        text: selNotes.concat([players.length === act.length ? 'All remaining houseguests will compete for the Power of Veto.' : RS.esc(list(players)) + ' will compete for the Power of Veto.'])
      });
      if (!isDE) runTwists('vetoSelect');

      /* Veto Derby (bet on the Veto winner) */
      var derbyBets = [];
      if (hrGame === 'vetoDerby' && !hrPlayed.vetoDerby) {
        hrPlayed.vetoDerby = true;
        var dcost = sp.highRollers.costs.vetoDerby, vdp = buyers(dcost, 0.15);
        vdp.forEach(function (h) { bucks[h.id] -= dcost; });
        var vdr = hrScore(vdp);
        var qual = vdr.filter(function (r) { return r.s > 0; }).slice(0, 6);
        var taken = [];
        qual.forEach(function (r) {
          // can't bet on yourself, or on a veto player someone else already bet on
          var open = players.filter(function (x) { return taken.indexOf(x) < 0 && x !== r.h; });
          if (!open.length) return;
          var pick = open.slice().sort(function (a, b) {
            return like(r.h, b) * 0.5 + (b.skill.physical + b.skill.mental) * 0.5 - (like(r.h, a) * 0.5 + (a.skill.physical + a.skill.mental) * 0.5);
          })[logic ? 0 : rng.int(open.length)];
          taken.push(pick);
          derbyBets.push({ who: r.h, on: pick });
        });
        compEvent({ type: 'vetoDerby', sidebar: 'Veto Derby', title: 'High Roller\'s Room', comp: sp.highRollers.compInfo.vetoDerby,
          groups: vdr.length ? [{ label: 'Players', hgs: vdr.map(function (r) { return card(r.h, [{ t: 'Score: ' + r.s }]); }) }] : [],
          text: !vdp.length ? ['Nobody chose to play the Veto Derby.'] :
            (qual.length ? derbyBets.map(function (b) { return RS.esc(dn(b.who)) + ' bets on ' + RS.esc(dn(b.on)) + ' to win the Power of Veto.'; }) : ['Nobody scored higher than 0.']) });
      }

      /* PoV */
      var povComp = preVeto ? preVetoComp : compFrom(povSpec, 'pov');
      var compPlayers = players.slice(), optOuts = [];
      if (povSpec.punishments) {
        players.forEach(function (pl) { if (pl !== hoh && noms.indexOf(pl) < 0 && rng() < 0.25) optOuts.push(pl); });
        compPlayers = players.filter(function (pl) { return optOuts.indexOf(pl) < 0; });
      }
      var povRank = preVeto ? [preVeto] : mcUse ? competeWithGuest(compPlayers, povComp, mcUse) : compete(compPlayers, povComp);
      var pov = povRank[0];
      if (!preVeto) pov.stats.pov++;
      round.pov = pov;
      holders = derbyBets.filter(function (b) { return b.on === pov; }).map(function (b) { return { hg: b.who, src: 'Veto Derby' }; });
      holders.push({ hg: pov, src: 'Power of Veto' });
      if (pandoraFlags.goldenBall && pandoraFlags.goldenBall.active && pandoraFlags.goldenBall !== pov) holders.push({ hg: pandoraFlags.goldenBall, src: 'Golden Ball of Veto' });
      var povGroups = [{ hgs: [card(pov, [], { bare: true })] }];
      var povText = [RS.esc(dn(pov)) + ' wins the Power of Veto!'];
      if (mcUse) {
        round.mysteryCompetitor.won = mcUse.won;
        povText = mcUse.won ? [RS.esc(mcUse.gname) + ' wins the competition on ' + RS.esc(dn(mcUse.h)) + '\'s behalf, so ' + RS.esc(dn(mcUse.h)) + ' is awarded the Power of Veto!']
          : [RS.esc(mcUse.gname) + ' plays on ' + RS.esc(dn(mcUse.h)) + '\'s behalf but doesn\'t win.', RS.esc(dn(pov)) + ' wins the Power of Veto!'];
      }
      var coVeto = [];
      if (!isDE && bestiePhase() && setOf(pov) && liveSet(setOf(pov)).length > 1) {
        // BB24 Co-Power of Veto: the winner's whole Festie Bestie group shares the Veto
        coVeto = liveSet(setOf(pov)).filter(function (h) { return h !== pov; });
        coVeto.forEach(function (h) { h.stats.pov++; });
        povText = [RS.esc(list([pov].concat(coVeto))) + ' win the Co-Power of Veto for their Festie Bestie group!'];
        round.coVeto = coVeto.slice();
      }
      if (optOuts.length) povText.push(RS.esc(list(optOuts)) + (optOuts.length === 1 ? ' opts' : ' opt') + ' out of the competition and takes a prize instead.');
      if (holders.length > 1) {
        povGroups.push({ label: 'Veto Derby Winners', hgs: holders.slice(0, -1).map(function (x) { return card(x.hg, [{ t: 'Second Veto', cls: 'status-pov' }]); }) });
        povText.push(RS.esc(list(holders.slice(0, -1).map(function (x) { return x.hg; }))) + ' bet on ' + RS.esc(dn(pov)) + ' and also earn a Power of Veto!');
      }
      // BB26 JANKIE World: the runner-up wins the JANKIE Power of Veto, usable only if they beat JANKIE's carnival game at the Veto meeting
      var jk = !isDE && sp.jankie && sp.jankie.week === weekNo && povRank[1] ? povRank[1] : null;
      if (jk) {
        holders.push({ hg: jk, src: 'JANKIE Power of Veto' });
        jk.stats.pov++;   // the JANKIE Veto is a Power of Veto win (like a second Veto)
        round.jankie = jk;
        povGroups.push({ label: sp.jankie.name || 'JANKIE Power of Veto', hgs: [card(jk, [{ t: 'JANKIE Veto', cls: 'status-pov' }])] });
        povText.push(RS.esc(dn(jk)) + ' comes in second and wins the ' + RS.esc(sp.jankie.name || 'JANKIE Power of Veto') + '. To use it, ' + pr(jk, 0) + ' must first complete one of JANKIE\'s carnival games at the Veto meeting.');
      }
      if (povSpec.punishments) {
        // Each punishment domino may or may not be triggered, and no player takes more than one punishment
        var pun = [], pool = compPlayers.slice();
        povSpec.punishments.forEach(function (kind) {
          if (!pool.length || rng() >= (povSpec.punishmentChance || 0.5)) return;
          var victim = rng.pick(pool);
          pool.splice(pool.indexOf(victim), 1);
          if (kind === 'thirdNominee') { thirdNomPending = victim; pun.push({ h: victim, t: 'Third Nominee' }); }
          if (kind === 'bankrupt') { bucks[victim.id] = 0; pun.push({ h: victim, t: 'BB Bankrupt' }); }
          if (kind === 'shutdown') { act.forEach(function (x) { bump(x, victim, -0.04); }); popAdj(victim, -0.03); pun.push({ h: victim, t: 'Strategy Shutdown' }); }
        });
        if (pun.length) povGroups.push({ label: 'Punishments', hgs: pun.map(function (x) { return card(x.h, [{ t: x.t, cls: 'status-nom' }]); }) });
        else povText.push('Nobody is hit with a punishment.');
        pun.forEach(function (x) {
          povText.push(RS.esc(dn(x.h)) + ' receives ' + x.t + (x.t === 'Third Nominee' ? ' and will automatically be nominated next week.' : x.t === 'BB Bankrupt' ? ' and loses all BB Bucks.' : ' and spends 24 hours in solitary.'));
        });
      }
      round.povPlayers = players.slice(); round.vetoNoms = noms.slice(); round.vetoHolders = holders.map(function (x) { return x.hg; });
      if (!isDE && bestiePhase()) round.besties = bestieSets.map(liveSet).filter(function (st) { return st.length; }).map(function (st) { return st.slice(); });
      if (!preVeto) compEvent({ type: 'pov', sidebar: 'PoV Competition', title: 'Power of Veto Competition', comp: povComp, groups: povGroups, text: povText });
      if (multiVeto) {
        // the second Veto: everyone but the first winner plays; the first winner goes last at the Veto meeting
        var pov2Players = players.filter(function (h) { return h !== pov; });
        var pov2Comp = compFrom(comicWk.pov2 || {}, 'pov');
        var pov2 = compete(pov2Players, pov2Comp)[0];
        pov2.stats.pov++; pov2Players.forEach(function (pl) { pl.stats.vetoPlayed++; });
        holders.unshift({ hg: pov2, src: 'Second Power of Veto' });
        round.pov2 = pov2; round.vetoHolders = holders.map(function (x) { return x.hg; });
        compEvent({ type: 'pov', sidebar: 'PoV Competition 2', title: 'Second Power of Veto Competition', comp: pov2Comp,
          groups: [{ hgs: [card(pov2, [], { bare: true })] }],
          text: [RS.esc(dn(pov)) + ' sits out. ' + RS.esc(dn(pov2)) + ' wins the second Power of Veto!', 'As the first Veto winner, ' + RS.esc(dn(pov)) + ' gets the final say and goes last at the Veto meeting.'] });
      }
      if (!isDE) runTwists('pov', { pov: pov, hoh: hoh });

      /* Veto ceremony (one or more Vetoes) */
      var curNoms = noms.slice(), savedList = [], replList = [];
      var cerText = [], cerGroups = [{ hgs: noms.map(function (n) { return card(n, []); }),
        note: 'The nominated houseguests give speeches about why the veto should be used on them.' }];
      holders.forEach(function (hd) {
        var holder = hd.hg, target = null;
        var diamondStage = (fmt.diamondVeto || []).some(function (x) { return x === 'F' + act.length || x === weekNo; }) && hd.src === 'Power of Veto';
        var vetoName = diamondStage ? 'Diamond Power of Veto' : hd.src === 'Power of Veto' ? 'Power of Veto' : hd.src === 'Second Power of Veto' ? 'second Power of Veto' : hd.src === 'Golden Ball of Veto' ? 'Golden Ball of Veto' : hd.src === 'JANKIE Power of Veto' ? 'JANKIE Power of Veto' : 'Veto Derby Veto';
        var replPool = act.filter(function (h) {
          return h !== hoh && !safe[h.id] && curNoms.indexOf(h) < 0 && savedList.indexOf(h) < 0 && !holders.some(function (x) { return x.hg === h; }) && coVeto.indexOf(h) < 0;
        });
        if (curNoms.indexOf(holder) >= 0 && selfOK) target = holder;
        else if (hd.src === 'Power of Veto' && coVeto.some(function (h) { return curNoms.indexOf(h) >= 0; }) && selfOK) target = coVeto.filter(function (h) { return curNoms.indexOf(h) >= 0; })[0];
        else {
          // A nominee holding a Veto that can't be used on themselves (BB3's Silver Veto) may still save the other nominee
          var cands = curNoms.filter(function (n) { return n !== holder; });
          var fav = cands.slice().sort(function (a, b) { return (like(holder, b) + (allied(holder, b) ? 0.5 : 0)) - (like(holder, a) + (allied(holder, a) ? 0.5 : 0)); })[0];
          var chance = 0;
          // the backdoor is still on only if the target can be named and hasn't become the HoH's closest ally during the week
          var bd = hohPlan && hohPlan.type === 'backdoor' && replPool.indexOf(hohPlan.target) >= 0 && !closeAlly(hoh, hohPlan.target) && !unreasonedAlly(hoh, hohPlan.target) ? hohPlan : null;
          // houseguests in on the HoH's plan: the HoH and close allies who aren't friends with the target
          var inOnIt = bd && holder !== hoh && (allied(holder, hoh) || like(holder, hoh) > 0.55) && !(allied(holder, bd.target) || like(holder, bd.target) > 0.4);
          if (!fav) chance = 0;
          else if (!logic) chance = 0.35;
          else if (holder === hoh && bd && curNoms.indexOf(bd.pawn) >= 0) {
            // the backdoor plan worked out: the HoH holds the Veto and the target can be named, so the HoH always pulls the pawn
            fav = bd.pawn; chance = 1;
          }
          else if (inOnIt && curNoms.indexOf(bd.pawn) >= 0 && bd.pawn !== holder) {
            fav = bd.pawn; chance = 0.45 + like(holder, hoh) * 0.3 + holder.strategy * 0.15;
          }
          else if (holder === hoh) {
            // The HoH weighs saving a nominee (a pawn or ally) against the best houseguest they could put up instead (a backdoor)
            var want = function (h) { return -like(hoh, h) + threat(h) * (0.6 + hoh.strategy) - (allied(hoh, h) ? 1.2 : 0); };
            var best = replPool.slice().sort(function (a, b) { return want(b) - want(a); })[0];
            var gain = best ? want(best) - want(fav) : -1;
            chance = 0.1 + Math.max(0, gain) * 1.1 + (allied(hoh, fav) ? 0.3 : 0) + (like(hoh, fav) > 0.4 ? 0.15 : 0) + (hoh.strategy - 0.5) * 0.15;
            if (!best) chance = 0;
          }
          else {
            chance = 0.22 + like(holder, fav) * 0.6 + (allied(holder, fav) ? 0.3 : 0) + (holder.loyalty - 0.5) * 0.15 - holder.strategy * 0.1;
            // a smart holder thinks about who the HoH would put up instead: using the Veto could get a close friend backdoored
            var hohPick = replPool.slice().sort(function (a, b) { return hohWant(hoh, b) - hohWant(hoh, a); })[0];
            if (hohPick && hohPick !== holder && (allied(holder, hohPick) || like(holder, hohPick) > 0.55)) chance -= 0.15 + holder.strategy * 0.3;
          }
          if (holder === hoh && hohPlan && hohPlan.type === 'backdoor' && logic && curNoms.indexOf(hohPlan.pawn) >= 0) hohPlan.hohVeto = bd ? 'executed' : 'targetUnavailable';
          if (fav && (chance >= 1 || rng() < Math.max(0.05, Math.min(0.9, chance)))) target = fav;
        }
        if (target && hd.src === 'JANKIE Power of Veto') {
          // the carnival game decides whether the JANKIE Veto can be used at all
          var task = compFrom(sp.jankie.task || { name: 'JANKIE\'s carnival game', type: 'luck' }, 'pov');
          var made = rng() < 0.3 + holder.skill.physical * 0.3;
          round.jankieTask = made;
          if (!made) { cerGroups.push({ hgs: [card(holder, [], { bare: true })], note: RS.esc(dn(holder)) + ' wants to use the JANKIE Power of Veto' + (target === holder ? '' : ' on ' + RS.esc(dn(target))) + ', but fails ' + RS.esc(task.name) + ', so the JANKIE Veto goes unused.' }); return; }
          cerGroups.push({ hgs: [], note: RS.esc(dn(holder)) + ' completes ' + RS.esc(task.name) + ' and unlocks the JANKIE Power of Veto.' });
        }
        var noRepl = target && target === third;
        if (target && !noRepl && !replPool.length) target = null;
        if (!target) { cerGroups.push({ hgs: [card(holder, [], { bare: true })], note: RS.esc(dn(holder)) + ' does not use the ' + vetoName + '.' }); return; }
        curNoms.splice(curNoms.indexOf(target), 1); savedList.push(target); target.stats.saved++;
        if (target !== holder) bump(target, holder, 0.4);
        // Dynamic Duos: saving one half of a nominated duo saves both
        var alsoSavedList = [];
        if (duoPhase() && duoPartner(target) && curNoms.indexOf(duoPartner(target)) >= 0) alsoSavedList = [duoPartner(target)];
        if (!isDE && bestiePhase() && setOf(target)) alsoSavedList = curNoms.filter(function (n) { return setOf(n) === setOf(target); });
        alsoSavedList.forEach(function (x) { curNoms.splice(curNoms.indexOf(x), 1); savedList.push(x); x.stats.saved++; });
        var alsoSaved = alsoSavedList[0] || null;
        var useNote = RS.esc(dn(holder)) + (target === holder ? ' uses the ' + vetoName + ' on ' + pr(holder, 3) : ' uses the ' + vetoName + ' on ' + RS.esc(dn(target))) +
          (alsoSavedList.length ? (target === holder && alsoSavedList.length === 1 && duoPhase() ? ' and ' + pr(holder, 2) + ' partner ' : ' and ') + RS.esc(list(alsoSavedList)) : '') + '.';
        if (noRepl) { cerGroups.push({ hgs: [card(holder, [], { bare: true })], note: useNote + ' Because ' + RS.esc(dn(target)) + ' was the Third Nominee, no replacement is named.' }); return; }
        cerGroups.push({ hgs: [card(holder, [], { bare: true })], note: useNote });
        // Panic: turns this Veto into a Diamond Veto, so the Veto holder names the replacement
        var namer = diamondStage ? holder : hoh, pn = power('panic');
        var rkNamer = thirdNamer && thirdNamer.nom === target && thirdNamer.by.active && !diamondStage ? thirdNamer.by : null;
        if (rkNamer) {
          namer = rkNamer;
          replPool = replPool.filter(function (h) { return h !== rkNamer; });
          if (!replPool.length) namer = hoh;
          else cerGroups.push({ hgs: [], note: RS.esc(dn(target)) + ' was the Roadkill nominee, so the Roadkill winner secretly names the replacement.' });
        }
        if (diamondStage) cerGroups.push({ hgs: [], note: 'This is the Diamond Power of Veto, so ' + RS.esc(dn(holder)) + ' names the replacement nominee.' });
        if (pn && pn.h !== hoh && rng() < (allied(pn.h, holder) || like(pn.h, holder) > 0.5 ? 0.25 : 0.03)) {
          pn.used = true; namer = holder;
          cerGroups.push({ hgs: [card(pn.h, [], { bare: true })], note: RS.esc(dn(pn.h)) + ' uses the Panic power, turning the Veto into a Diamond Veto. ' + RS.esc(dn(holder)) + ' will name the replacement.' });
        }
        // The Blocker (BB22): after the Veto is used, its holder blocks one houseguest from being named the replacement
        var blk = !isDE && power('blocker');
        if (blk && replPool.length > 1) {
          var bt = replPool.indexOf(blk.h) >= 0 && rng() < 0.55 ? blk.h : replPool.filter(function (h) { return h !== blk.h && (allied(blk.h, h) || like(blk.h, h) > 0.6); })[0];
          if (bt && (bt === blk.h || rng() < 0.35)) {
            blk.used = true; replPool.splice(replPool.indexOf(bt), 1);
            cerGroups.push({ hgs: [card(blk.h, [], { bare: true })], note: RS.esc(dn(blk.h)) + ' uses the Blocker, so ' + (bt === blk.h ? pr(blk.h, 0) : RS.esc(dn(bt))) + ' can\'t be named as the replacement nominee.' });
          }
        }
        var replAll = replPool.slice();
        replPool = noClose(namer, replPool);   // the namer never puts up their closest ally if anyone else is eligible
        var rsc = {};
        replPool.forEach(function (h) { rsc[h.id] = !logic ? rng() : like(namer, h) - threat(h) * (0.2 + namer.strategy * 0.5) + (h.pop - 0.5) * 0.3 + (allied(namer, h) ? 1.5 : 0) + (unreasonedAlly(namer, h) ? 8 : 0) + (rng() - 0.5) * 0.2; });
        // houseguests left out of the preferred pool (closest allies) still get a score, ranked behind everyone else,
        // for the rare case where a whole Festie Bestie set has to be found among them
        replAll.forEach(function (h) { if (rsc[h.id] === undefined) rsc[h.id] = 20 + like(namer, h); });
        // the HoH sticks to the plan: when the target can be named, the target is the replacement
        if (logic && namer === hoh && hohPlan && hohPlan.type === 'backdoor' && replPool.indexOf(hohPlan.target) >= 0 && !unreasonedAlly(hoh, hohPlan.target)) { rsc[hohPlan.target.id] = -99; hohPlan.done = true; }
        replPool.sort(function (a, b) { return rsc[a.id] - rsc[b.id]; });
        // The Cloud: its holder can't be named as the replacement if they use it now
        var cl = power('cloud');
        if (cl && replPool[0] === cl.h && replPool.length > 1 && rng() < 0.85) {
          cl.used = true; replPool.shift(); replAll = replAll.filter(function (h) { return h !== cl.h; });
          cerGroups.push({ hgs: [card(cl.h, [], { bare: true })], note: RS.esc(dn(cl.h)) + ' uses The Cloud and can\'t be named as the replacement nominee.' });
        }
        var repl = replPool[0];
        auditNom(namer, [repl], replAll);
        curNoms.push(repl); replList.push(repl); repl.stats.noms++;
        (round.replNamers = round.replNamers || []).push({ saved: target, repl: repl, by: namer });
        if (rkNamer && namer === rkNamer) bump(repl, hoh, -0.1);   // the Roadkill winner's pick is secret
        else bump(repl, hoh, invisibleHoh ? -0.1 : -0.4);
        var replExtra = [];
        if (alsoSaved && duoPhase()) {
          var rp = duoPartner(repl);
          // a duo goes up as a pair, so the partner comes along even if the namer would avoid them on their own
          var r2 = rp && replAll.indexOf(rp) >= 0 ? rp : replPool.filter(function (h) { return h !== repl; })[0] || replAll.filter(function (h) { return h !== repl; })[0] || null;
          if (r2) replExtra = [r2];
        }
        if (!isDE && bestiePhase() && alsoSavedList.length) {
          // the HoH names a whole replacement set
          // first choice: a set the namer is happy to put up; then any set whose members can all be named;
          // last resort: the eligible members of the set that has the most of them
          var avgSc = function (st) { return st.reduce(function (t, h) { return t + rsc[h.id]; }, 0) / st.length; };
          var setOpts = bestieSets.map(liveSet).filter(function (st) { return st.length && st.every(function (h) { return replPool.indexOf(h) >= 0; }); });
          if (!setOpts.length) setOpts = bestieSets.map(liveSet).filter(function (st) { return st.length && st.every(function (h) { return replAll.indexOf(h) >= 0; }); });
          if (!setOpts.length) {
            setOpts = bestieSets.map(function (st) { return liveSet(st).filter(function (h) { return replAll.indexOf(h) >= 0; }); }).filter(function (st) { return st.length; });
            var most = Math.max.apply(null, setOpts.map(function (st) { return st.length; }).concat([0]));
            setOpts = setOpts.filter(function (st) { return st.length === most; });
          }
          if (setOpts.length) {
            setOpts.sort(function (a, b) { return avgSc(a) - avgSc(b); });
            curNoms.splice(curNoms.indexOf(repl), 1); replList.splice(replList.indexOf(repl), 1); repl.stats.noms--;
            repl = setOpts[0][0]; curNoms.push(repl); replList.push(repl); repl.stats.noms++;
            replExtra = setOpts[0].slice(1);
          }
        }
        // never leave the block short: in a pair or set week, if the replacement still leaves fewer than two nominees,
        // the namer adds the next eligible houseguest
        if ((alsoSavedList.length || replExtra.length) && curNoms.length + replExtra.length < 2) {
          var topUp = replAll.filter(function (h) { return h !== repl && replExtra.indexOf(h) < 0; }).sort(function (a, b) { return rsc[a.id] - rsc[b.id]; })[0];
          if (topUp) replExtra.push(topUp);
        }
        replExtra.forEach(function (x) { curNoms.push(x); replList.push(x); x.stats.noms++; bump(x, hoh, -0.4); });
        var replAll = [repl].concat(replExtra);
        cerGroups.push({ hgs: replAll.map(function (x) { return card(x, [], { bare: true }); }),
          note: RS.esc(dn(namer)) + ' names ' + RS.esc(list(replAll)) + (replAll.length > 1 ? ' as the replacement nominees.' : ' as the replacement nominee.') +
            (hohPlan && hohPlan.type === 'backdoor' && replAll.indexOf(hohPlan.target) >= 0 ? ' The backdoor plan worked.' : '') });
      });
      finalNoms = curNoms;
      if (hohPlan && hohPlan.type === 'backdoor' && finalNoms.indexOf(hohPlan.target) < 0) {
        var bdWhy = holders.some(function (x) { return x.hg === hohPlan.target; }) ? RS.esc(dn(hohPlan.target)) + ' won the Veto, which ruins ' + RS.esc(dn(hoh)) + '\'s backdoor plan.'
          : RS.esc(dn(hoh)) + '\'s plan to backdoor ' + RS.esc(dn(hohPlan.target)) + ' falls through this week.';
        cerGroups.push({ hgs: [], note: bdWhy });
      }
      round.plan = hohPlan ? { type: hohPlan.type, target: hohPlan.target, pawn: hohPlan.pawn || null, hohVeto: hohPlan.hohVeto || null } : null;
      cerGroups.push({ hgs: finalNoms.map(function (n) { return card(n, []); }), note: 'The nominees are final.' });
      round.saved = savedList[0] || null; round.replacement = replList[0] || null;
      round.savedList = savedList; round.replList = replList; round.finalNoms = finalNoms.slice();
      push({ type: 'vetoCeremony', sidebar: 'Veto Ceremony', title: 'Veto Ceremony', groups: cerGroups, text: cerText });
      if (!isDE) runTwists('vetoCeremony');
      tick('panic');
      }

      /* Coup d'État and Diamond Power of Veto (used at the live eviction) */
      var tieBreaker = hoh, nonVoters = [hoh];
      if (round.deepfake) nonVoters.push(round.dethroned);   // BB26: the dethroned HoH doesn't vote; the Deepfake HOH only breaks a tie
      // the Coup can be used at a double eviction only where the season says so (BB7: it covered the next three evictions, the double eviction included)
      var cp = !isDE || (sp.coup && sp.coup.includeDE) ? maybeCoup(act, hoh, finalNoms, round.pov) : null;
      if (cp) {
        finalNoms.forEach(function (n) { if (cp.noms.indexOf(n) < 0) n.stats.saved++; });
        cp.noms.forEach(function (n) { if (finalNoms.indexOf(n) < 0) n.stats.noms++; bump(n, cp.holder, -0.45); });
        var oldNoms = finalNoms.slice();
        finalNoms = cp.noms.slice();
        round.finalNoms = finalNoms.slice(); round.coup = cp.holder;
        nonVoters.push(cp.holder);
        var coupCfg = coup.cfg || sp.coup || {};
        if (coupCfg.overthrow) tieBreaker = cp.holder;
        var cpName = coupCfg.name || 'Coup d\'État';
        push({ type: 'coup', sidebar: cpName + ' Used', title: cpName,
          groups: [{ hgs: [card(cp.holder, [], { bare: true })], note: RS.esc(dn(cp.holder)) + ' uses the ' + cpName + '!' +
              (coupCfg.overthrow ? ' ' + RS.esc(dn(hoh)) + ' is overthrown as Head of Household.' : '') },
            { hgs: oldNoms.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(list(oldNoms)) + (oldNoms.length === 1 ? ' is' : ' are') + ' taken off the block.' },
            { hgs: finalNoms.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(dn(cp.holder)) + ' nominates ' + RS.esc(list(finalNoms)) + '.' }],
          text: [] });
      }
      var sv = !isDE && tree && tree.second && tree.second.week === weekNo && tree.second.h.active && act.length > 4 ? tree.second.h : null;
      if (sv) {
        tree.second = null;
        var svT = finalNoms.indexOf(sv) >= 0 ? sv : null;
        if (!svT) { var svF = finalNoms.slice().sort(function (a, b) { return like(sv, b) - like(sv, a); })[0]; if (svF && rng() < (logic ? (allied(sv, svF) ? 0.6 : like(sv, svF) > 0.3 ? 0.3 : 0.05) : 0.4)) svT = svF; }
        var vetoHgs = (typeof holders !== 'undefined' ? holders : []).map(function (x) { return x.hg; });
        var svPool = svT ? act.filter(function (x) { return x !== hoh && x !== sv && x !== svT && finalNoms.indexOf(x) < 0 && !safe[x.id] && vetoHgs.indexOf(x) < 0 && (round.savedList || []).indexOf(x) < 0; }) : [];
        if (svT && svPool.length) {
          svPool.sort(function (a, b) { return !logic ? rng() - 0.5 : like(hoh, a) - like(hoh, b); });
          var svR = svPool[0];
          finalNoms.splice(finalNoms.indexOf(svT), 1, svR);
          svT.stats.saved++; svR.stats.noms++; bump(svR, sv, -0.3); bump(svR, hoh, -0.3);
          round.finalNoms = finalNoms.slice(); round.savedList = (round.savedList || []).concat([svT]); round.replList = (round.replList || []).concat([svR]);
          push({ type: 'twist', sidebar: 'Second Veto', title: 'Second Veto',
            groups: [{ hgs: [card(sv, [], { bare: true })], note: RS.esc(dn(sv)) + ' uses the Second Veto on ' + (svT === sv ? pr(sv, 3) : RS.esc(dn(svT))) + '.' },
              { hgs: [card(svR, [], { bare: true })], note: RS.esc(dn(hoh)) + ' names ' + RS.esc(dn(svR)) + ' as the replacement nominee.' },
              { hgs: finalNoms.map(function (n) { return card(n, []); }), note: 'The nominees are final.' }], text: [] });
        } else push({ type: 'twist', sidebar: 'Second Veto', title: 'Second Veto', groups: [{ hgs: [card(sv, [], { bare: true })], note: RS.esc(dn(sv)) + ' decides not to use the Second Veto.' }], text: [] });
      }
      var dia = !isDE ? maybeDiamond(act, hoh, finalNoms, safe, (round.savedList || []).concat(holders.map(function (x) { return x.hg; }))) : null;
      if (dia) {
        finalNoms.splice(finalNoms.indexOf(dia.target), 1, dia.repl);
        dia.target.stats.saved++; dia.repl.stats.noms++; bump(dia.repl, dia.holder, -0.45);
        round.finalNoms = finalNoms.slice(); round.savedList = round.savedList.concat([dia.target]);
        push({ type: 'diamondVeto', sidebar: 'Diamond Power of Veto', title: 'Diamond Power of Veto',
          groups: [{ hgs: [card(dia.holder, [], { bare: true })], note: RS.esc(dn(dia.holder)) + ' uses the Diamond Power of Veto on ' + (dia.target === dia.holder ? pr(dia.holder, 3) : RS.esc(dn(dia.target))) + '.' },
            { hgs: [card(dia.repl, [], { bare: true })], note: RS.esc(dn(dia.holder)) + ' names ' + RS.esc(dn(dia.repl)) + ' as the replacement nominee.' },
            { hgs: finalNoms.map(function (n) { return card(n, []); }), note: 'The nominees are final.' }], text: [] });
      }

      /* BB27 Mystery Veto Power: a solo Veto competition at the end of the Veto meeting */
      var mvp27 = !isDE && sp.secretPowers ? mysteryVetoCheck(finalNoms) : null;
      if (mvp27) {
        var mvGroups = [{ hgs: [card(mvp27.h, [], { bare: true })], note: RS.esc(dn(mvp27.h)) + ' activates the ' + RS.esc(mvp27.name) + ' and plays ' + RS.esc(mvp27.comp.name) + ' alone for a second Power of Veto.' }];
        round.mysteryVeto = { by: mvp27.h, won: mvp27.won };
        if (!mvp27.won) mvGroups.push({ hgs: [], note: RS.esc(dn(mvp27.h)) + ' doesn\'t finish in time, so there is no second Veto this week.' });
        else {
          var mvPool = (round.savedList || []).concat(holders.map(function (x) { return x.hg; }), [mvp27.h, mvp27.target]);
          var mvRepl = pickNoms(hoh, 1, finalNoms.concat(mvPool))[0];
          if (mvRepl) {
            finalNoms.splice(finalNoms.indexOf(mvp27.target), 1, mvRepl);
            mvp27.h.stats.pov++; mvp27.target.stats.saved++; mvRepl.stats.noms++;
            if (mvp27.target !== mvp27.h) bump(mvp27.target, mvp27.h, 0.4);
            bump(mvRepl, hoh, -0.3);
            round.finalNoms = finalNoms.slice(); round.savedList = (round.savedList || []).concat([mvp27.target]); round.replList = (round.replList || []).concat([mvRepl]);
            round.mysteryVeto.target = mvp27.target; round.mysteryVeto.repl = mvRepl;
            mvGroups.push({ hgs: [card(mvp27.h, [{ t: 'Mystery Veto', cls: 'status-pov' }])], note: RS.esc(dn(mvp27.h)) + ' wins the Mystery Veto and uses it on ' + (mvp27.target === mvp27.h ? pr(mvp27.h, 3) : RS.esc(dn(mvp27.target))) + '.' },
              { hgs: [card(mvRepl, [{ t: 'Nominated', cls: 'status-nom' }])], note: RS.esc(dn(hoh)) + ' must name a replacement on the spot: ' + RS.esc(dn(mvRepl)) + '.' },
              { hgs: finalNoms.map(function (n) { return card(n, []); }), note: 'The nominations are final.' });
          } else mvGroups.push({ hgs: [], note: RS.esc(dn(mvp27.h)) + ' wins the Mystery Veto, but nobody is eligible to replace a nominee, so it goes unused.' });
        }
        push({ type: 'vetoCeremony', sidebar: 'Mystery Veto', title: mvp27.name, groups: mvGroups, text: [] });
      }
      /* BB27 BB Buy-Off: a final nominee pays the HoH $10,000 to come off the block */
      var bo27 = !isDE && sp.mastermind ? buyOffCheck(hoh, finalNoms, act) : null;
      if (bo27) {
        var boRepl = pickNoms(hoh, 1, finalNoms.concat((round.savedList || []), holders.map(function (x) { return x.hg; }), [bo27.h]))[0];
        if (boRepl) {
          finalNoms.splice(finalNoms.indexOf(bo27.h), 1, boRepl);
          bo27.h.stats.saved++; boRepl.stats.noms++;
          bump(boRepl, hoh, -0.3);
          round.finalNoms = finalNoms.slice(); round.savedList = (round.savedList || []).concat([bo27.h]); round.replList = (round.replList || []).concat([boRepl]);
          round.buyOff = { by: bo27.h, repl: boRepl };
          push({ type: 'diamondVeto', sidebar: 'Buy-Off Used', title: bo27.name,
            groups: [{ hgs: [card(bo27.h, [], { bare: true }), card(hoh, [], { bare: true })], note: RS.esc((sp.mastermind.buyOffText || '{name} buys their way off the block.').replace(/\{name\}/g, dn(bo27.h)).replace(/\{hoh\}/g, dn(hoh))) },
              { hgs: [card(boRepl, [{ t: 'Nominated', cls: 'status-nom' }])], note: RS.esc(dn(hoh)) + ' names ' + RS.esc(dn(boRepl)) + ' as the replacement nominee.' },
              { hgs: finalNoms.map(function (n) { return card(n, []); }), note: 'The nominations are final.' }], text: [] });
        } else mmPower && (mm.powers.buyOff.used = false);
      }

      /* BB26 America's Power of Veto: one of the first four Veto meetings; America names the replacement */
      var amv = !isDE && sp.ainsley ? americasVeto(act, hoh, finalNoms, safe, (round.savedList || []).concat(holders.map(function (x) { return x.hg; }))) : null;
      if (amv) {
        finalNoms.splice(finalNoms.indexOf(amv.target), 1, amv.repl);
        amv.target.stats.saved++; amv.repl.stats.noms++;
        if (amv.target !== amv.holder) bump(amv.target, amv.holder, 0.4);
        round.finalNoms = finalNoms.slice(); round.savedList = (round.savedList || []).concat([amv.target]); round.replList = (round.replList || []).concat([amv.repl]);
        round.americasVeto = { holder: amv.holder, target: amv.target, repl: amv.repl };
        push({ type: 'diamondVeto', sidebar: 'America\'s Veto', title: 'America\'s Power of Veto',
          groups: [{ hgs: [card(amv.holder, [], { bare: true })], note: RS.esc(dn(amv.holder)) + ' uses America\'s Power of Veto on ' + (amv.target === amv.holder ? pr(amv.holder, 3) : RS.esc(dn(amv.target))) + '.' },
            { hgs: [card(amv.repl, [], { bare: true })], note: 'America votes for the replacement nominee: ' + RS.esc(dn(amv.repl)) + '.' },
            { hgs: finalNoms.map(function (n) { return card(n, []); }), note: 'The nominees are final.' }], text: [] });
      }

      /* BB26 AI Arena: on eviction night the final nominees compete, and the winner is safe */
      if (arenaOn && finalNoms.length >= 3) {
        var arCfg = sp.aiArena, arComp = compFrom((arCfg.comps || {})[weekNo] || { name: arCfg.name || 'AI Arena', type: 'luck' }, 'hoh');
        var arRank = compete(finalNoms, arComp), arWin = arRank[0];
        arWin.stats.saved++;
        finalNoms = finalNoms.filter(function (n) { return n !== arWin; });
        round.arena = arWin; round.arenaNoms = arRank.slice(); round.finalNoms = finalNoms.slice();
        compEvent({ type: 'arena', sidebar: arCfg.name || 'AI Arena', title: (arCfg.name || 'AI Arena') + ' Competition', comp: arComp,
          groups: [{ hgs: arRank.map(function (h) { return card(h, h === arWin ? [{ t: 'Safe', cls: 'status-pov' }] : [{ t: 'Nominated', cls: 'status-nom' }], { gray: h !== arWin }); }) }],
          text: [RS.esc(dn(arWin)) + ' wins the ' + RS.esc(arCfg.name || 'AI Arena') + ' and is safe. ' + RS.esc(list(finalNoms)) + ' face the vote.'] });
      }

      /* House status before the vote */
      if (!isDE) {
        var sm = {};
        sm[hoh.id] = { t: 'Head of Household', cls: 'status-hoh' };
        holders.forEach(function (x) { if (x.hg !== hoh && finalNoms.indexOf(x.hg) < 0) sm[x.hg.id] = { t: 'Power of Veto', cls: 'status-pov' }; });
        finalNoms.forEach(function (n) { sm[n.id] = { t: 'Nominated', cls: 'status-nom' }; });
        houseStatus('House Status', sm);
      }

      /* Halting Hex: cancel this week's eviction */
      var hx = power('hex');
      var hexWait = [].concat(sp.returnTwist || []).some(function (x) { return x.first && weekNo < x.week; });  // the first evictees must be out before a Battle Back
      if (hx && !hexWait && finalNoms.length >= 2 && rng() < (finalNoms.indexOf(hx.h) >= 0 ? 0.85 : friendOn(hx.h, finalNoms) ? 0.3 : 0.02)) {
        hx.used = true;
        tick('pendant');
        push({ type: 'hex', sidebar: 'Halting Hex', title: 'Halting Hex',
          groups: [{ hgs: [card(hx.h, [], { bare: true })], note: RS.esc(dn(hx.h)) + ' uses the Halting Hex! This week\'s eviction is cancelled, and ' + RS.esc(list(finalNoms)) + (finalNoms.length === 2 ? ' are both safe.' : ' are all safe.') }], text: [] });
        round.cancelled = true; round.evicted = null; round.evictedAll = []; round.evictedLabel = 'No Eviction'; round.tally = []; round.tallyLabel = 'Halting Hex';
        rounds.push(round);
        if (!isDE) runTwists('eviction');
        return;
      }
      tick('hex');
      tick('pendant');

      /* Eviction voting (two or more nominees) */
      var voters = act.filter(function (h) { return nonVoters.indexOf(h) < 0 && finalNoms.indexOf(h) < 0 && !(!isDE && benched(h)); });
      if (!isDE && ains && ains.mascots.length) ains.mascots.forEach(function (m) { if (mascotOn(m) && finalNoms.indexOf(m) < 0) (round.voteLabels = round.voteLabels || {})[m.id] = 'Mascot'; });
      // BB18 care package: eliminate two eviction votes before the vote
      var bv = !isDE && power('blockVotes');
      if (bv && voters.length > (bv.count || 2) + 1 && finalNoms.length >= 2) {
        var keepN = finalNoms.indexOf(bv.h) >= 0 ? bv.h : finalNoms.slice().sort(function (a, b) { return (like(bv.h, b) + (allied(bv.h, b) ? 0.5 : 0)) - (like(bv.h, a) + (allied(bv.h, a) ? 0.5 : 0)); })[0];
        var blocked = voters.filter(function (v) { return v !== bv.h; })
          .sort(function (a, b) { return !logic ? rng() - 0.5 : (like(a, keepN) - like(b, keepN)); }).slice(0, bv.count || 2);
        bv.used = true;
        voters = voters.filter(function (v) { return blocked.indexOf(v) < 0; });
        round.blockedVoters = blocked;
        push({ type: 'twist', sidebar: bv.name, title: bv.name,
          groups: [{ hgs: [card(bv.h, [], { bare: true })], note: RS.esc(dn(bv.h)) + ' uses America\'s Care Package to eliminate two eviction votes before the vote.' },
            { hgs: blocked.map(function (h) { return card(h, [{ t: 'Can\'t Vote', cls: 'status-nom' }]); }), note: RS.esc(list(blocked)) + (blocked.length === 1 ? ' loses ' + pr(blocked[0], 2) + ' vote' : ' lose their votes') + ' this week.' }], text: [] });
      }
      var bsVote = !isDE && backstageOn() && finalNoms.length >= 2;
      var apVoted = null;
      var tally = {}; finalNoms.forEach(function (n) { tally[n.id] = []; });
      voters.forEach(function (v) {
        var best = null, bestScore = Infinity;
        if (apOn() && v === apHg && rng() < 0.85) { best = leastPopular(finalNoms); apVoted = best; tally[best.id].push(v); round.votes[v.id] = best; return; }
        finalNoms.forEach(function (n) {
          var sc = !logic ? rng() :
            like(v, n) + (protects(v, n) ? 1 : 0) + (n.pop - 0.5) * 0.25 - threat(n) * 0.15 * (0.5 + v.strategy) + (rng() - 0.5) * 0.3 +
            // the HoH's allies usually vote the way the HoH wants: out with the target, keep the pawn
            (hohPlan && (allied(v, hoh) || like(v, hoh) > 0.5) ? (n === hohPlan.target ? -0.35 : n === hohPlan.pawn ? 0.3 : 0) : 0);
          if (sc < bestScore) { bestScore = sc; best = n; }
        });
        tally[best.id].push(v);
        round.votes[v.id] = best;
      });
      // H@cker: nullifies one vote at the live eviction
      var nullified = null;
      if (hack && voters.length > 1 && rng() < 0.85) {
        var fav = finalNoms.slice().sort(function (a, b) { return like(hack.h, b) - like(hack.h, a); })[0];
        var against = tally[fav.id].filter(function (v) { return v !== hack.h; });
        nullified = against.length ? rng.pick(against) : rng.pick(voters.filter(function (v) { return v !== hack.h; }));
        if (nullified) { var nt = round.votes[nullified.id]; tally[nt.id].splice(tally[nt.id].indexOf(nullified), 1); round.nullified = nullified; }
      }
      var treeVoid = [];
      if (!isDE && tree && tree.elim && tree.elim.week === weekNo) {
        var el = tree.elim.h; tree.elim = null;
        if (finalNoms.indexOf(el) >= 0) {
          treeVoid = tally[el.id].filter(function (v) { return v !== nullified; }).slice(0, 2);
          treeVoid.forEach(function (v) { tally[el.id].splice(tally[el.id].indexOf(v), 1); });
        }
      }
      var maxVotes = Math.max.apply(null, finalNoms.map(function (n) { return tally[n.id].length; }));
      var top = finalNoms.filter(function (n) { return tally[n.id].length === maxVotes; });
      var evicted, tie = top.length > 1 && voters.length > 0;
      if (top.length > 1) evicted = top.slice().sort(function (a, b) { return like(tieBreaker, a) - like(tieBreaker, b); })[0];
      else evicted = top[0];
      var others = finalNoms.filter(function (n) { return n !== evicted; });
      var counts = [tally[evicted.id].length].concat(others.map(function (n) { return tally[n.id].length; }).sort(function (a, b) { return b - a; }));
      finalNoms.forEach(function (n) { n.stats.votesAgainst += tally[n.id].length; });
      var countStr = counts.join('-'), countWords = counts.join(' to ');
      var running = {}; finalNoms.forEach(function (n) { running[n.id] = 0; });
      function tallyLine() {
        return finalNoms.map(function (n) {
          return RS.esc(dn(n)) + ': <span class="tally-num">' + running[n.id] + '</span>';
        }).join(' | ');
      }
      var voteGroups = [{ hgs: finalNoms.map(function (n) { return card(n, []); }), note: 'The nominated houseguests wait as the other houseguests vote.' }];
      voters.forEach(function (v) {
        var t = round.votes[v.id];
        if (v === nullified) {
          voteGroups.push({ hgs: [card(v, [], { bare: true }), card(t, [], { bare: true, gray: true })], note: [RS.esc(dn(v)) + ' votes to evict ' + RS.esc(dn(t)) + ', but the H@cker has nullified this vote.', tallyLine()] });
          return;
        }
        if (treeVoid.indexOf(v) >= 0) {
          voteGroups.push({ hgs: [card(v, [], { bare: true }), card(t, [], { bare: true, gray: true })], note: [RS.esc(dn(v)) + ' votes to evict ' + RS.esc(dn(t)) + ', but the Tree of Temptation eliminates this vote.', tallyLine()] });
          return;
        }
        running[t.id]++;
        voteGroups.push({ hgs: [card(v, [], { bare: true }), card(t, [], { bare: true })], note: [RS.esc(dn(v)) + ' votes to evict ' + RS.esc(dn(t)) + '.' + (v === apHg && apVoted === t ? ' America told ' + pr(v, 1) + ' to.' : ''), tallyLine()] });
      });
      if (!voters.length) voteGroups.push({ hgs: [card(tieBreaker, [], { bare: true }), card(evicted, [], { bare: true })], note: 'With no one else left to vote, ' + RS.esc(dn(tieBreaker)) + ' votes to evict ' + RS.esc(dn(evicted)) + '.' });
      else if (tie) voteGroups.push({ hgs: [card(tieBreaker, [], { bare: true }), card(evicted, [], { bare: true })],
        note: 'The vote is tied. ' + (tieBreaker === hoh ? (round.deepfake ? 'As the Deepfake HOH, ' : 'As Head of Household, ') : 'Holding the Coup d\'État, ') + RS.esc(dn(tieBreaker)) + ' breaks the tie and votes to evict ' + RS.esc(dn(evicted)) + '.' });
      push({ type: 'voting', sidebar: 'Eviction Voting', title: 'Eviction Voting', groups: voteGroups, text: [] });
      if (tree && tree.bounty && tree.bounty === evicted && !bsVote) {
        tree.bounty = null;
        push({ type: 'twist', sidebar: 'Bounty Collected', title: 'Bounty Collected', groups: [{ hgs: [card(hoh, [], { bare: true })], note: RS.esc(dn(evicted)) + ' had a bounty on ' + pr(evicted, 2) + ' head. ' + RS.esc(dn(hoh)) + ' collects ' + RS.esc((sp.tree && sp.tree.bounty) || '$5,000') + '.' }], text: [] });
      }

      /* Backstage Boss: the voted nominee faces a backstage houseguest head-to-head; the loser is evicted */
      var h2h = null;
      if (bsVote) {
        var bsImm = bs.backstage.filter(function (h) { return h.active; }).sort(function (a, b) { return (b.pop + rng() * 0.15) - (a.pop + rng() * 0.15); })[0];
        var bsOpp = rng.pick(bs.backstage.filter(function (h) { return h.active && h !== bsImm; }));
        if (bsOpp) {
          var hc2 = compFrom(spec.headToHead || sp.backstage.comp, 'hoh');
          var duel = compete([evicted, bsOpp], hc2);
          var dLoser = duel[1], dWinner = duel[0];
          h2h = { facing: evicted, opp: bsOpp, winner: dWinner, loser: dLoser, name: hc2.name || 'the head-to-head' };
          compEvent({ type: 'headToHead', sidebar: hc2.name || 'Head-to-Head', title: hc2.name || 'Head-to-Head', comp: hc2,
            groups: [{ hgs: [card(evicted, [], { bare: true, gray: true })], note: 'By a vote of ' + counts.join(' to ') + (tie ? ', with the Head of Household breaking the tie' : '') + ', the house has voted to evict ' + RS.esc(dn(evicted)) + '. But ' + RS.esc(dn(evicted)) + ' isn\'t gone yet.' },
              { hgs: [card(bsImm, [{ t: 'Immune', cls: 'status-pov' }])], note: 'America has voted to give ' + RS.esc(dn(bsImm)) + ' immunity, so ' + RS.esc(dn(bsImm)) + ' is safe from the backstage.' },
              { hgs: [card(evicted, []), card(bsOpp, [])], note: RS.esc(dn(evicted)) + ' faces ' + RS.esc(dn(bsOpp)) + ' in ' + RS.esc(hc2.name || 'a head-to-head') + '. The loser is tonight\'s evictee.' },
              { hgs: [card(dWinner, [], { bare: true })], note: RS.esc(dn(dWinner)) + ' wins and stays in the game.' }], text: [] });
          evicted = dLoser;
        }
      }

      /* Eviction */
      evicted.active = false;
      var place = remaining() + 1;
      evicted.placement = place;
      evicted.evictedIn = round.label;
      evicted.voteRecord = tie ? (counts[0] + 1) + '-*' + counts.slice(1).join('-') : (voters.length ? countStr : '0-0');
      round.evicted = evicted; round.tally = counts; round.tie = tie;
      var isJuror = jurySize > 0 && place <= jurySize + 2;
      evicted.juror = isJuror;
      var juryNo = isJuror ? (jurySize + 2 - place + 1) : 0;
      var en = RS.esc(dn(evicted));
      if (h2h) { round.headToHead = true; evicted.voteRecord = h2h.loser === h2h.facing ? evicted.voteRecord : 'Head-to-Head'; if (h2h.loser !== h2h.facing) evicted.placeNote = 'Lost ' + h2h.name; }
      var verdict = h2h ? en + ', you have lost ' + RS.esc(h2h.name) + ' and have been evicted.' : !voters.length ? en + ', you have been evicted.' :
        tie ? 'With the vote tied ' + countWords + ', the Head of Household breaks the tie. ' + en + ', you have been evicted.' :
          'By a vote of ' + countWords + ', ' + en + ', you have been evicted.';
      if (!isDE && bestiePhase()) verdict += regroupBesties(evicted);
      var rtBack = roundTripValid() && rtt.h === evicted;
      if (isJuror && !rtBack) verdict += ' ' + en + ' becomes the ' + RS.ordinal(juryNo) + ' member of the jury.';
      if (rtBack) {
        rtt.used = true;
        verdict += ' But ' + en + ' has the Round Trip Ticket and goes straight back into the house!';
        evicted.active = true; evicted.placement = null; evicted.juror = false; evicted.returned = (evicted.returned || 0) + 1;
        pendingReturned.push(evicted);
      }
      if (sabs.some(function (sb) { return sb.h === evicted && !sb.done; })) verdict += ' ' + en + ' was the Saboteur!';
      var blBack = false;
      if (!rtBack && powers.some(function (x) { return x.kind === 'bonusLife' && !x.used; })) {
        var pendingBL = evicted;   // resolved after the eviction page
      }
      var keyTo = duoMap && duoPartner(evicted) && duoPartner(evicted).active && !duoPartner(evicted).goldenKey && (duoPhase() || weekNo <= sp.duos.weeks) && sp.duos.goldenKey !== false && active().length > (sp.duos.keyUntil || 10) ? duoPartner(evicted) : null;
      if (keyTo) { keyTo.goldenKey = true; verdict += ' With ' + pr(evicted, 2) + ' partner gone, ' + RS.esc(dn(keyTo)) + ' receives the Golden Key.'; }
      var extraOut = [];
      var le = sp.lateEntry, hid = le && who(le.name);
      if (hid && hid.hidden && who(le.partner) === evicted) {
        hid.hidden = false; hid.placement = place - 1; hid.evictedIn = round.label; hid.voteRecord = evicted.voteRecord;
        hid.juror = jurySize > 0 && hid.placement <= jurySize + 2; hid.placeNote = le.failNote || 'Twin Evicted';
        extraOut.push(hid);
        verdict += ' ' + (le.failText || 'Because the twins did not both make it to the reveal, {name} is out of the game too.').replace(/\{name\}/g, RS.esc(dn(hid)));
      }
      push({
        type: 'eviction', sidebar: 'Eviction', title: 'Eviction',
        groups: [{ hgs: finalNoms.map(function (n) { return card(n, []); }), note: 'The nominated houseguests await eviction results.' },
          { hgs: [evicted].concat(extraOut).map(function (x) { return card(x, [], { bare: true, gray: true }); }), note: verdict }],
        text: []
      });
      if (!blBack && !rtBack && invincibilityCheck(evicted)) {
        evicted.active = true; evicted.placement = null; evicted.juror = false; evicted.returned = (evicted.returned || 0) + 1;
        evicted.savedFromEviction = (evicted.savedFromEviction || 0) + 1;
        round.invincible = evicted;
        pendingReturned.push(evicted);
      }
      if (pendingBL) {
        blBack = bonusLifeCheck(evicted);
        if (blBack) {
          evicted.active = true; evicted.placement = null; evicted.juror = false; evicted.returned = (evicted.returned || 0) + 1;
          pendingReturned.push(evicted);
        }
      }
      rounds.push(round);
      if (!isDE) {
        instigatorPayday();
        if (round.arena && sp.aiArena && sp.aiArena.endText && weekNo === Math.max.apply(null, sp.aiArena.weeks)) push({ type: 'twist', sidebar: (sp.aiArena.name || 'AI Arena') + ' Ends', title: sp.aiArena.name || 'AI Arena', groups: [], text: [RS.esc(sp.aiArena.endText)] });
        runTwists('eviction');
      }
    }

    /* Wildcard Competition: one player from each team that isn't safe competes for a risk/reward offer */
    function wildcardRound(spec, hoh, makeSafe, safe) {
      var hohTeam = teamOf(hoh);
      var open = teams.filter(function (t) { return t !== hohTeam && !(donSafeTeam === t && donSafeWeek === weekNo); });
      if (!open.length) return;
      var comp = compFrom(spec.wildcard, 'hoh');
      // Each houseguest can only play in one Wildcard Competition all season, win or lose
      var reps = open.map(function (t) {
        var c = t.members.filter(function (m) { return m.active && !wildcardPlayed[m.id]; });
        if (!c.length) return null;
        var ty = comp.type in { physical: 1, mental: 1, endurance: 1 } ? comp.type : 'mental';
        return logic ? c.slice().sort(function (a, b) { return b.skill[ty] - a.skill[ty]; })[0] : rng.pick(c);
      }).filter(Boolean);
      if (!reps.length) return;
      reps.forEach(function (r) { wildcardPlayed[r.id] = true; });
      var w = compete(reps, comp)[0], wt = teamOf(w);
      var offer = (sp.wildcard.offers || {})[weekNo] || 'self';
      var text = [reps.length === 1 ? 'Every other teammate has already played a Wildcard Competition, so ' + RS.esc(dn(w)) + ' is the only eligible player and wins by default for the ' + RS.esc(wt.name) + '.'
        : RS.esc(dn(w)) + ' wins the Wildcard Competition for the ' + RS.esc(wt.name) + '!'], extra = [];
      var mates = wt.members.filter(function (m) { return m !== w && m.active; });
      if (offer === 'wheel') {
        var spin = rng.int(4), chosen = mates.slice().sort(function (a, b) { return like(w, b) - like(w, a); }).slice(0, spin);
        makeSafe(w, 'Wildcard Winner'); chosen.forEach(function (m) { makeSafe(m, 'Wildcard Safety'); });
        text.push(RS.esc(dn(w)) + ' accepts safety and spins the wheel to see how many teammates join them. The wheel lands on ' + spin + '.');
        if (chosen.length) text.push(RS.esc(dn(w)) + ' gives safety to ' + RS.esc(list(chosen)) + '.');
        extra = chosen;
        mates.forEach(function (m) { if (chosen.indexOf(m) < 0) bump(m, w, -0.08); });
      } else if (offer === 'swap') {
        var ok = !logic ? rng() < 0.4 : rng() < 0.15 + (1 - w.loyalty) * 0.45;
        var hm = hohTeam.members.filter(function (m) { return m !== hoh && m.active; });
        if (ok && hm.length) {
          var out = hm.slice().sort(function (a, b) { return like(w, a) - like(w, b); })[0];
          hohTeam.members.splice(hohTeam.members.indexOf(out), 1, w);
          wt.members.splice(wt.members.indexOf(w), 1, out);
          delete safe[out.id]; makeSafe(w, 'Joined the ' + hohTeam.name);
          mates.forEach(function (m) { bump(m, w, -0.3); }); bump(out, w, -0.4);
          text.push(RS.esc(dn(w)) + ' is offered safety in exchange for swapping teams, and accepts! ' + RS.esc(dn(w)) + ' joins the ' + RS.esc(hohTeam.name) + ' and ' + RS.esc(dn(out)) + ' moves to the ' + RS.esc(wt.name) + ', losing safety.');
          extra = [out];
        } else {
          mates.forEach(function (m) { bump(m, w, 0.12); });
          text.push(RS.esc(dn(w)) + ' is offered safety in exchange for swapping teams, but declines to stay loyal to the ' + RS.esc(wt.name) + '.');
        }
      } else if (offer === 'chance') {
        var acc = !logic ? rng() < 0.5 : rng() < 0.3 + (1 - w.loyalty) * 0.35;
        if (acc) {
          makeSafe(w, 'Wildcard Winner');
          text.push(RS.esc(dn(w)) + ' accepts safety, which gives the other vulnerable teams a game of chance for immunity too.');
          open.forEach(function (t) {
            if (t === wt) return;
            var lucky = rng.pick(t.members.filter(function (m) { return m.active; }));
            if (rng() < 0.5) { makeSafe(lucky, 'Won by Chance'); extra.push(lucky); text.push(RS.esc(dn(lucky)) + ' wins the game of chance for the ' + RS.esc(t.name) + '!'); }
            else text.push(RS.esc(dn(lucky)) + ' plays the game of chance for the ' + RS.esc(t.name) + ' but loses.');
          });
        } else {
          mates.forEach(function (m) { bump(m, w, 0.05); });
          text.push(RS.esc(dn(w)) + ' declines safety so the other teams don\'t get a chance at immunity.');
        }
      } else if (offer === 'juryOrTeam') {
        var self = !logic ? rng() < 0.5 : rng() < 0.75 - w.loyalty * 0.5;
        if (self) {
          w.juryImmune = true; makeSafe(w, 'Immune Until Jury');
          mates.forEach(function (m) { bump(m, w, -0.2); });
          text.push(RS.esc(dn(w)) + ' chooses safety for ' + pr(w, 3) + ' until the jury phase, leaving the rest of the ' + RS.esc(wt.name) + ' vulnerable.');
        } else {
          wt.members.forEach(function (m) { if (m.active) makeSafe(m, 'Wildcard Team Safety'); });
          mates.forEach(function (m) { bump(m, w, 0.2); });
          text.push(RS.esc(dn(w)) + ' chooses safety for the whole ' + RS.esc(wt.name) + (/\bteam\b/i.test(wt.name) ? '' : ' team') + ' this week.');
          extra = mates;
        }
      } else {
        makeSafe(w, 'Wildcard Winner');
        text.push(RS.esc(dn(w)) + ' takes sole immunity, leaving the rest of the team vulnerable.');
      }
      compEvent({ type: 'wildcard', sidebar: 'Wildcard Competition', title: 'Wildcard Competition', comp: comp,
        groups: [{ label: 'Competitors', hgs: reps.map(function (r) { return card(r, [{ t: teamOf(r).name }]); }) },
          { label: 'Winner', hgs: [card(w, [], { bare: true })] }]
          .concat(extra.length ? [{ label: 'Also Affected', hgs: extra.map(function (h) { return card(h, [{ t: safe[h.id] || 'Lost Safety', cls: safe[h.id] ? '' : 'status-nom' }]); }) }] : []),
        text: text });
    }

    /* ---------------- couples phase (e.g. Big Brother 9's Soulmates) ---------------- */
    var couples = null, lastHohCouple = null;
    function couplePhase() { return !!couples && sp.couples && weekNo <= sp.couples.weeks; }
    function partnerOf(h) { var c = couples && couples.filter(function (c) { return c.a === h || c.b === h; })[0]; return c ? (c.a === h ? c.b : c.a) : null; }
    function cName(c) { return dn(c.a) + ' & ' + dn(c.b); }
    function cAlive(c) { return c.a.active && c.b.active; }
    function cCards(list, opts) { var out = []; list.forEach(function (c) { out.push(card(c.a, [], opts)); out.push(card(c.b, [], opts)); }); return out; }
    function cList(list) { var n = list.map(cName); return n.length <= 1 ? n.join('') : n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1]; }
    function cLike(from, to) { return (like(from.a, to.a) + like(from.a, to.b) + like(from.b, to.a) + like(from.b, to.b)) / 4; }
    function cThreat(c) { return (threat(c.a) + threat(c.b)) / 2; }
    function coupleCompete(list, comp) {
      var order = compete([].concat.apply([], list.map(function (c) { return [c.a, c.b]; })), comp), idx = {};
      order.forEach(function (h, i) { idx[h.id] = i; });
      return list.slice().sort(function (x, y) { return (idx[x.a.id] + idx[x.b.id]) - (idx[y.a.id] + idx[y.b.id]); });
    }
    function setupCouples() {
      var cp = sp.couples, act = active(), used = {};
      couples = [];
      (cp.pairs || []).forEach(function (pair) {
        var a = who(pair[0]), b = who(pair[1]);
        if (a && b && a.active && b.active && !used[a.id] && !used[b.id]) { couples.push({ a: a, b: b }); used[a.id] = used[b.id] = 1; }
      });
      var rest = rng.shuffle(act.filter(function (h) { return !used[h.id]; }));
      while (rest.length >= 2) couples.push({ a: rest.shift(), b: rest.shift() });
      couples.forEach(function (c) { bump(c.a, c.b, 0.35); bump(c.b, c.a, 0.35); });
      push({ type: 'twist', sidebar: cp.sidebar || 'The Twist', title: cp.title || 'The Twist', text: cp.text ? [cp.text] : [],
        groups: couples.map(function (c) { return { label: cName(c), hgs: [card(c.a, []), card(c.b, [])] }; }) });
      return true;
    }
    function evictCouple(c, round, note) {
      var R = remaining();
      [c.a, c.b].forEach(function (h, i) {
        h.active = false; h.placement = R - i; h.evictedIn = round.label;
        h.juror = jurySize > 0 && h.placement <= jurySize + 2;
        if (note) h.placeNote = note;
      });
    }
    function coupleRound() {
      var cp = sp.couples, spec = specFor(false);
      var round = { label: 'Wk ' + weekNo, week: weekNo, de: false, votes: {}, voteLabels: {}, returned: [], couple: true };
      houseStatus('House Status');
      if (weekNo === 1) setupCouples();
      if (eventsOn) houseEvents();
      runTwists('start');
      var live = couples.filter(cAlive);
      /* Power Couple: evicts a couple straight away */
      if (weekNo === 1 && cp.powerCouple && live.length > 4) {
        var pcComp = compFrom(cp.powerCouple, 'hoh');
        var pc = coupleCompete(live, pcComp)[0];
        var targets = live.filter(function (c) { return c !== pc; });
        targets.sort(function (x, y) { return (!logic ? rng() - 0.5 : (cLike(pc, x) - cThreat(x) * 0.3) - (cLike(pc, y) - cThreat(y) * 0.3)); });
        var gone = targets[0];
        var pr0 = { label: 'Power Couple', week: weekNo, de: false, votes: {}, voteLabels: {}, returned: [], couple: true,
          hoh: pc.a, hohs: [pc.a, pc.b], hohLabel: cName(pc) + ' (Power Couple)', initialNoms: [], finalNoms: [], pov: null, povLabel: '—',
          evicted: gone.a, evictedAll: [gone.a, gone.b], evictedLabel: cName(gone), tally: [], tallyLabel: 'Power Couple' };
        evictCouple(gone, pr0, cp.powerCouple.placeNote || 'Power Couple Eviction');
        compEvent({ type: 'powerCouple', sidebar: 'Power Couple', title: 'Power Couple', comp: pcComp,
          groups: [{ hgs: cCards([pc], { bare: true }), note: cName(pc) + ' become the Power Couple!' },
            { hgs: cCards([gone], { bare: true, gray: true }), note: 'The Power Couple evicts ' + cName(gone) + ' from the Big Brother house.' }], text: [] });
        rounds.push(pr0);
        live = couples.filter(cAlive);
      }
      /* HoH */
      var hohComp = compFrom(spec.hoh, 'hoh');
      var elig = live.filter(function (c) { return c !== lastHohCouple; });
      if (elig.length < 2) elig = live.slice();
      var hc = coupleCompete(elig, hohComp)[0];
      lastHohCouple = hc; hc.a.stats.hoh++; hc.b.stats.hoh++;
      round.hoh = hc.a; round.hohs = [hc.a, hc.b]; round.hohLabel = cName(hc);
      compEvent({ type: 'hoh', sidebar: 'HoH Competition', title: 'Head of Household Competition', comp: hohComp,
        groups: [{ hgs: cCards([hc], { bare: true }) }], text: [cName(hc) + ' win the Head of Household competition!'] });
      if (sp.haveNots && sp.haveNots.weekly) weeklyHaveNots(active(), null, [hc.a, hc.b]);
      /* Nominations */
      var cand = live.filter(function (c) { return c !== hc; });
      var nsc = {};
      cand.forEach(function (c, i) { nsc[i] = !logic ? rng() : cLike(hc, c) - cThreat(c) * 0.4 + ((c.a.pop + c.b.pop) / 2 - 0.5) * 0.3 + (rng() - 0.5) * 0.25; c._i = i; });
      var nomC = cand.slice().sort(function (x, y) { return nsc[x._i] - nsc[y._i]; }).slice(0, 2);
      nomC.forEach(function (c) { c.a.stats.noms++; c.b.stats.noms++; bump(c.a, hc.a, -0.3); bump(c.b, hc.b, -0.3); });
      round.initialNoms = [nomC[0].a, nomC[0].b, nomC[1].a, nomC[1].b];
      push({ type: 'noms', sidebar: 'Nomination Ceremony', title: 'Nomination Ceremony',
        groups: [{ hgs: cCards([hc], { bare: true }), note: cName(hc) + ' begin the nomination ceremony.' },
          { hgs: cCards(nomC, { bare: true }), note: cList(nomC) + ' are nominated.' }], text: [] });
      /* Veto */
      var povComp = compFrom(spec.pov, 'pov');
      var vc = coupleCompete(live, povComp)[0];
      vc.a.stats.pov++; vc.b.stats.pov++; live.forEach(function (c) { c.a.stats.vetoPlayed++; c.b.stats.vetoPlayed++; });
      round.pov = vc.a; round.povLabel = cName(vc);
      compEvent({ type: 'pov', sidebar: 'PoV Competition', title: 'Power of Veto Competition', comp: povComp,
        groups: [{ hgs: cCards([vc], { bare: true }) }], text: [cName(vc) + ' win the Power of Veto!'] });
      var finalC = nomC.slice(), cer = [{ hgs: cCards(nomC, {}), note: 'The nominated couples give speeches about why the veto should be used on them.' }];
      var target = null;
      if (finalC.indexOf(vc) >= 0) target = vc;
      else if (vc !== hc) {
        var fav = finalC.slice().sort(function (x, y) { return cLike(vc, y) - cLike(vc, x); })[0];
        if (rng() < (!logic ? 0.35 : Math.max(0.05, Math.min(0.85, 0.2 + cLike(vc, fav) * 0.7)))) target = fav;
      }
      var replPool = live.filter(function (c) { return c !== hc && c !== vc && finalC.indexOf(c) < 0; });
      if (target && replPool.length) {
        finalC.splice(finalC.indexOf(target), 1);
        target.a.stats.saved++; target.b.stats.saved++;
        replPool.sort(function (x, y) { return (!logic ? rng() - 0.5 : (cLike(hc, x) - cThreat(x) * 0.3) - (cLike(hc, y) - cThreat(y) * 0.3)); });
        var rc = replPool[0]; rc.a.stats.noms++; rc.b.stats.noms++;
        finalC.push(rc);
        cer.push({ hgs: cCards([vc], { bare: true }), note: cName(vc) + ' use the Power of Veto on ' + (target === vc ? 'themselves' : cName(target)) + '.' });
        cer.push({ hgs: cCards([rc], { bare: true }), note: cName(hc) + ' name ' + cName(rc) + ' as the replacement nominees.' });
        round.savedList = [target.a, target.b];
      } else {
        cer.push({ hgs: cCards([vc], { bare: true }), note: cName(vc) + ' do not use the Power of Veto.' });
        round.savedList = [];
      }
      cer.push({ hgs: cCards(finalC, {}), note: 'The nominees are final.' });
      push({ type: 'vetoCeremony', sidebar: 'Veto Ceremony', title: 'Veto Ceremony', groups: cer, text: [] });
      round.finalNoms = [finalC[0].a, finalC[0].b, finalC[1].a, finalC[1].b];
      /* Vote: every houseguest not in the HoH couple or on the block votes for a couple */
      var sm = {};
      [hc.a, hc.b].forEach(function (h) { sm[h.id] = { t: 'Head of Household', cls: 'status-hoh' }; });
      round.finalNoms.forEach(function (h) { sm[h.id] = { t: 'Nominated', cls: 'status-nom' }; });
      houseStatus('House Status', sm);
      var voters = active().filter(function (h) { return [hc.a, hc.b].indexOf(h) < 0 && round.finalNoms.indexOf(h) < 0; });
      var tally = [0, 0], run = [0, 0];
      var vg = [{ hgs: cCards(finalC, {}), note: 'The nominated couples wait as the other houseguests vote.' }];
      var picks = voters.map(function (v) {
        var sc = finalC.map(function (c) { return !logic ? rng() : (like(v, c.a) + like(v, c.b)) / 2 + (protects(v, c.a) || protects(v, c.b) ? 1 : 0) - cThreat(c) * 0.15 + (rng() - 0.5) * 0.3; });
        return sc[0] <= sc[1] ? 0 : 1;
      });
      picks.forEach(function (k, i) { tally[k]++; });
      voters.forEach(function (v, i) {
        var k = picks[i], c = finalC[k]; run[k]++;
        round.votes[v.id] = c.a; round.voteLabels[v.id] = cName(c);
        vg.push({ hgs: [card(v, [], { bare: true })].concat(cCards([c], { bare: true })),
          note: [RS.esc(dn(v)) + ' votes to evict ' + cName(c) + '.', finalC.map(function (x, j) { return cName(x) + ': <span class="tally-num">' + run[j] + '</span>'; }).join(' | ')] });
      });
      var tie = tally[0] === tally[1];
      var outK = tie ? (cLike(hc, finalC[0]) <= cLike(hc, finalC[1]) ? 0 : 1) : (tally[0] > tally[1] ? 0 : 1);
      var outC = finalC[outK], stayC = finalC[1 - outK];
      if (tie) vg.push({ hgs: cCards([hc], { bare: true }).concat(cCards([outC], { bare: true })), note: 'The vote is tied. As Head of Household, ' + cName(hc) + ' break the tie and vote to evict ' + cName(outC) + '.' });
      if (!voters.length) vg.push({ hgs: cCards([hc], { bare: true }), note: cName(hc) + ' vote to evict ' + cName(outC) + '.' });
      push({ type: 'voting', sidebar: 'Eviction Voting', title: 'Eviction Voting', groups: vg, text: [] });
      [outC.a, outC.b].forEach(function (h) { h.stats.votesAgainst += tally[outK]; });
      [stayC.a, stayC.b].forEach(function (h) { h.stats.votesAgainst += tally[1 - outK]; });
      var rec = tie ? (tally[outK] + 1) + '-*' + tally[1 - outK] : tally[outK] + '-' + tally[1 - outK];
      round.tally = [tally[outK], tally[1 - outK]]; round.tie = tie;
      var lastWeek = weekNo === cp.weeks;
      if (lastWeek && cp.endRevote) {
        /* the twist ends: the evicted couple faces an individual re-vote, and only one leaves */
        var pair = [outC.a, outC.b];
        var rv = active().filter(function (h) { return pair.indexOf(h) < 0; });
        var rvT = {}; pair.forEach(function (h) { rvT[h.id] = 0; });
        var rvVotes = {};
        rv.forEach(function (v) { var t = !logic ? rng.pick(pair) : (like(v, pair[0]) + (rng() - 0.5) * 0.3 <= like(v, pair[1]) + (rng() - 0.5) * 0.3 ? pair[0] : pair[1]); rvT[t.id]++; rvVotes[v.id] = t; });
        var out1 = rvT[pair[0].id] === rvT[pair[1].id] ? (like(hc.a, pair[0]) <= like(hc.a, pair[1]) ? pair[0] : pair[1]) : (rvT[pair[0].id] > rvT[pair[1].id] ? pair[0] : pair[1]);
        var kept = out1 === pair[0] ? pair[1] : pair[0];
        push({ type: 'eviction', sidebar: 'Eviction', title: 'Eviction',
          groups: [{ hgs: cCards([outC], {}), note: 'By a vote of ' + tally[outK] + ' to ' + tally[1 - outK] + ', ' + cName(outC) + ' are evicted... but there is a twist!' },
            { hgs: [], note: cp.endText || 'The couples twist is over. From now on, everyone plays as an individual, and the house votes again to decide which of the two leaves.' },
            { hgs: [card(out1, [], { bare: true, gray: true })], note: 'By a vote of ' + rvT[out1.id] + ' to ' + rvT[kept.id] + ', ' + RS.esc(dn(out1)) + ', you have been evicted. ' + RS.esc(dn(kept)) + ' stays in the game.' }],
          text: [] });
        out1.active = false; out1.placement = remaining() + 1; out1.evictedIn = round.label;
        out1.juror = jurySize > 0 && out1.placement <= jurySize + 2;
        out1.voteRecord = rvT[out1.id] + '-' + rvT[kept.id];
        round.evicted = out1; round.evictedAll = [out1]; round.tally = [rvT[out1.id], rvT[kept.id]]; round.tie = false;
        round.finalNoms = [out1, kept]; round.votes = rvVotes; round.voteLabels = {};
        lastHoh = null;
      } else {
        evictCouple(outC, round);
        outC.a.voteRecord = outC.b.voteRecord = rec;
        round.evicted = outC.a; round.evictedAll = [outC.a, outC.b]; round.evictedLabel = cName(outC);
        push({ type: 'eviction', sidebar: 'Eviction', title: 'Eviction',
          groups: [{ hgs: cCards(finalC, {}), note: 'The nominated couples await eviction results.' },
            { hgs: cCards([outC], { bare: true, gray: true }), note: (tie ? 'With the vote tied, the Head of Household couple breaks the tie. ' : 'By a vote of ' + tally[outK] + ' to ' + tally[1 - outK] + ', ') + cName(outC) + ', you have been evicted.' }],
          text: [] });
      }
      rounds.push(round);
      runTwists('eviction');
    }

    /* ---------------- Big Brother 1 format: houseguests nominate, America banishes ---------------- */
    function pctSplit(list, weightFn) {
      var w = list.map(function (h) { return Math.max(0.02, weightFn(h)); });
      var tot = w.reduce(function (a, b) { return a + b; }, 0);
      var pct = w.map(function (x) { return Math.floor(x / tot * 100); });
      var left = 100 - pct.reduce(function (a, b) { return a + b; }, 0);
      var order = w.map(function (x, i) { return i; }).sort(function (a, b) { return (w[b] / tot * 100 - pct[b]) - (w[a] / tot * 100 - pct[a]); });
      for (var k = 0; k < left; k++) pct[order[k % order.length]]++;
      var res = {}; list.forEach(function (h, i) { res[h.id] = pct[i]; });
      return res;
    }
    function bb1Round() {
      var spec = specFor(false);
      var round = { label: 'Wk ' + weekNo, week: weekNo, de: false, votes: {}, voteLabels: {}, returned: [], bb1: true,
        hoh: null, hohLabel: '—', pov: null, povLabel: '—' };
      houseStatus('House Status');
      if (eventsOn) houseEvents();
      runTwists('start');
      var act = active();
      /* Weekly task: the house wagers part of its shopping budget */
      if (spec.task) {
        var task = compFrom(spec.task, 'hoh');
        var teamwork = act.reduce(function (t, h) { return t + h.social + (h.skill.physical + h.skill.mental) / 2; }, 0) / act.length;
        var pass = rng() < 0.25 + teamwork * 0.5;
        act.forEach(function (a) { act.forEach(function (b) { if (a !== b) bump(a, b, pass ? 0.03 : -0.02); }); });
        compEvent({ type: 'task', sidebar: 'Weekly Task', title: 'Weekly Task', comp: task, groups: [],
          text: [pass ? 'The houseguests pass the task and win the part of their shopping budget they wagered.' : 'The houseguests fail the task and lose the part of their shopping budget they wagered.'] });
      }
      if (spec.luxury) {
        var lux = compFrom(spec.luxury, 'luxury');
        var lw = compete(act, lux)[0]; lw.stats.luxury++;
        compEvent({ type: 'luxury', sidebar: 'Luxury Competition', title: 'Luxury Competition', comp: lux,
          groups: [{ hgs: [card(lw, [], { bare: true })] }], text: [RS.esc(dn(lw)) + ' wins the luxury competition!'] });
      }
      /* Nominations: every houseguest nominates two others in secret */
      var count = {}, picks = {};
      act.forEach(function (h) { count[h.id] = 0; });
      act.forEach(function (v) {
        var two = act.filter(function (h) { return h !== v; }).sort(function (a, b) {
          return (!logic ? rng() - 0.5 : (like(v, a) + (protects(v, a) ? 1 : 0) - threat(a) * 0.2 + (rng() - 0.5) * 0.35) - (like(v, b) + (protects(v, b) ? 1 : 0) - threat(b) * 0.2 + (rng() - 0.5) * 0.35));
        }).slice(0, 2);
        picks[v.id] = two;
        two.forEach(function (t) { count[t.id]++; });
        round.votes[v.id] = two[0];
        round.voteLabels[v.id] = two.map(function (t) { return dn(t); }).join(', ');
      });
      var sorted = act.slice().sort(function (a, b) { return count[b.id] - count[a.id]; });
      var cut = count[sorted[Math.min(1, sorted.length - 1)].id];
      var marked = sorted.filter(function (h) { return count[h.id] >= cut && count[h.id] > 0; });
      marked.forEach(function (h) { h.stats.noms++; });
      round.initialNoms = marked.slice(); round.finalNoms = marked.slice();
      var ng = act.map(function (v) {
        return { hgs: [card(v, [], { bare: true })].concat(picks[v.id].map(function (t) { return card(t, [], { bare: true }); })),
          note: RS.esc(dn(v)) + ' nominates ' + RS.esc(list(picks[v.id])) + '.' };
      });
      ng.push({ hgs: marked.map(function (h) { return card(h, [{ t: count[h.id] + (count[h.id] === 1 ? ' Nomination' : ' Nominations'), cls: 'status-nom' }]); }),
        note: RS.esc(list(marked)) + (marked.length > 2 ? ' are tied for the most nominations and are all marked for banishment.' : ' have the most nominations and are marked for banishment.') });
      push({ type: 'noms', sidebar: 'Nominations', title: 'Nominations', groups: ng, text: [] });
      var sm = {}; marked.forEach(function (h) { sm[h.id] = { t: 'Marked for Banishment', cls: 'status-nom' }; });
      houseStatus('House Status', sm);
      /* America votes to banish one of the marked houseguests */
      var pct = pctSplit(marked, function (h) { return Math.pow(1.05 - h.pop, 2) + rng() * 0.35; });
      var order = marked.slice().sort(function (a, b) { return pct[b.id] - pct[a.id]; });
      var out = order[0];
      var tieTop = order.length > 1 && pct[order[1].id] === pct[out.id];
      if (tieTop) { pct[out.id]++; pct[order[order.length - 1].id]--; }
      out.active = false;
      out.placement = remaining() + 1;
      out.evictedIn = round.label;
      out.voteRecord = pct[out.id] + '%';
      out.placeNote = pct[out.id] + '% to Banish';
      marked.forEach(function (h) { h.stats.votesAgainst += pct[h.id]; });
      round.evicted = out; round.tally = []; round.tallyLabel = pct[out.id] + '%';
      push({ type: 'eviction', sidebar: 'Banishment', title: 'Banishment',
        groups: [{ hgs: marked.map(function (h) { return card(h, []); }), note: 'America has voted on which marked houseguest will be banished.' },
          { hgs: [], note: order.map(function (h) { return RS.esc(dn(h)) + ': <span class="tally-num">' + pct[h.id] + '%</span>'; }).join(' | ') },
          { hgs: [card(out, [], { bare: true, gray: true })], note: 'With ' + pct[out.id] + '% of America\'s votes, ' + RS.esc(dn(out)) + ', you have been banished from the Big Brother house.' }],
        text: [] });
      rounds.push(round);
      runTwists('eviction');
    }
    function bb1Finale() {
      newGroup('The Finale', 'finale');
      var f3 = active();
      var pct = pctSplit(f3, function (h) { return Math.pow(h.pop + 0.05, 2) + h.social * 0.15 + rng() * 0.3; });
      var order = f3.slice().sort(function (a, b) { return pct[b.id] - pct[a.id]; });
      // no ties at the finale: move single points down the order until first > second > third (total stays 100)
      for (var guardF = 0; guardF < 20; guardF++) {
        var fi = -1;
        for (var q = 0; q < order.length - 1; q++) if (pct[order[q].id] <= pct[order[q + 1].id]) { fi = q; break; }
        if (fi < 0) break;
        var giver = order[order.length - 1] !== order[fi] && pct[order[order.length - 1].id] > 1 ? order[order.length - 1] : order[fi + 1];
        if (giver === order[fi]) break;
        pct[order[fi].id]++; pct[giver.id]--;
      }
      var prizes = config.prizes || {};
      var title = RS.esc(season.title || 'Big Brother');
      order.forEach(function (h, i) { h.active = false; h.placement = i + 1; h.placeNote = pct[h.id] + '% of the Vote'; h.stats.juryVotes = 0; });
      var g = [{ hgs: f3.map(function (h) { return card(h, []); }), note: 'The final three wait to hear who America has chosen to win.' }];
      if (order[2]) g.push({ hgs: [card(order[2], [], { bare: true, gray: true })], note: 'With ' + pct[order[2].id] + '% of the vote, ' + RS.esc(dn(order[2])) + ' finishes in third place' + (prizes.third ? ' and wins ' + RS.esc(prizes.third) : '') + '.' });
      g.push({ hgs: [card(order[1], [], { bare: true, gray: true })], note: 'With ' + pct[order[1].id] + '% of the vote, ' + RS.esc(dn(order[1])) + ' is the runner-up' + (prizes.second ? ' and wins ' + RS.esc(prizes.second) : '') + '.' });
      g.push({ hgs: [card(order[0], [], { bare: true })], note: ['Congratulations, ' + RS.esc(dn(order[0])) + '!', 'With ' + pct[order[0].id] + '% of America\'s votes, you are the winner of ' + title + (config.prize ? ' and ' + RS.esc(config.prize) : '') + '!'] });
      push({ type: 'winner', sidebar: 'The Winner', title: 'The Winner', groups: g, text: [] });
      return { winner: order[0], runnerUp: order[1] };
    }

    /* ---------------- BB24: Split House (two houses, two of everything, two evictions) ---------------- */
    function splitHouseRound() {
      var shc = sp.splitHouse, spec = specFor(false);
      houseStatus('House Status');
      if (eventsOn) houseEvents();
      runTwists('start');
      var act = active();
      var hohComp = compFrom(spec.hoh, 'hoh');
      var elig = act.filter(function (h) { return h !== lastHoh && h !== lastHoh2; });
      if (elig.length < 2) elig = act.slice();
      var hr = compete(elig, hohComp), hA = hr[0], hB = hr[1];
      hA.stats.hoh++; hB.stats.hoh++;
      lastHoh = hA; lastHoh2 = hB;
      compEvent({ type: 'hoh', sidebar: 'HoH Competition', title: 'Head of Household Competition', comp: hohComp,
        groups: [{ hgs: [card(hA, [], { bare: true }), card(hB, [], { bare: true })] }],
        text: [RS.esc(dn(hA)) + ' wins Head of Household, and runner-up ' + RS.esc(dn(hB)) + ' becomes the second Head of Household.'] });
      // schoolyard draft: the two HoHs take turns picking
      var houses = [{ name: shc.names[0], hoh: hA, members: [hA] }, { name: shc.names[1], hoh: hB, members: [hB] }];
      var pool = act.filter(function (h) { return h !== hA && h !== hB; });
      var turn = 0;
      while (pool.length) {
        var hs = houses[turn % 2];
        pool.sort(function (a, b) { return (!logic ? rng() - 0.5 : like(hs.hoh, b) - like(hs.hoh, a) + (rng() - 0.5) * 0.2); });
        hs.members.push(pool.shift()); turn++;
      }
      push({ type: 'twist', sidebar: shc.sidebar || 'Split House', title: shc.title || 'Split House', text: shc.text ? [shc.text] : [],
        groups: houses.map(function (hs) { return { label: hs.name + ' (HoH: ' + dn(hs.hoh) + ')', hgs: hs.members.map(function (h) { return card(h, [h === hs.hoh ? { t: 'Head of Household', cls: 'status-hoh' } : { t: hs.name, cls: 'status-team' }]); }) }; }) });
      houses.forEach(function (hs, hi) {
        var round = { label: 'Wk ' + weekNo + (hi ? 'b' : 'a'), week: weekNo, de: hi === 1, votes: {}, returned: [], hoh: hs.hoh, hohLabel: dn(hs.hoh) + ' (' + hs.name + ')' };
        var mem = hs.members.filter(function (h) { return h.active; });
        var cand = mem.filter(function (h) { return h !== hs.hoh; });
        var noms = noClose(hs.hoh, cand, 2).slice().sort(function (a, b) { return (!logic ? rng() - 0.5 : (like(hs.hoh, a) - threat(a) * 0.3 + (rng() - 0.5) * 0.2) - (like(hs.hoh, b) - threat(b) * 0.3 + (rng() - 0.5) * 0.2)); }).slice(0, 2);
        noms.forEach(function (n) { n.stats.noms++; bump(n, hs.hoh, -0.35); });
        round.initialNoms = noms.slice();
        push({ type: 'noms', sidebar: hs.name + ': Nominations', title: hs.name + ': Nomination Ceremony',
          groups: [{ hgs: [card(hs.hoh, [], { bare: true })], note: RS.esc(dn(hs.hoh)) + ' begins the nomination ceremony.' },
            { hgs: noms.map(function (n) { return card(n, [], { bare: true }); }), note: RS.esc(list(noms)) + ' are nominated.' }], text: [] });
        var pSpec = (spec.pov && spec.pov[hi]) || spec.pov;
        var povComp = compFrom(Array.isArray(spec.pov) ? spec.pov[hi] : pSpec, 'pov');
        mem.forEach(function (h) { h.stats.vetoPlayed++; });
        var pw = compete(mem, povComp)[0]; pw.stats.pov++;
        round.pov = pw;
        compEvent({ type: 'pov', sidebar: hs.name + ': PoV', title: hs.name + ': Power of Veto Competition', comp: povComp,
          groups: [{ label: 'Players', hgs: mem.map(function (h) { return card(h, []); }) }, { hgs: [card(pw, [], { bare: true })] }],
          text: [RS.esc(dn(pw)) + ' wins the Power of Veto!'] });
        var target = null;
        if (noms.indexOf(pw) >= 0) target = pw;
        else if (pw !== hs.hoh) { var fv = noms.slice().sort(function (a, b) { return like(pw, b) - like(pw, a); })[0]; if (rng() < (!logic ? 0.3 : Math.max(0.05, Math.min(0.85, 0.2 + like(pw, fv) * 0.6 + (allied(pw, fv) ? 0.3 : 0))))) target = fv; }
        var cer = [{ hgs: noms.map(function (n) { return card(n, []); }), note: 'The nominees give their speeches.' }];
        var rp = mem.filter(function (h) { return h !== hs.hoh && h !== pw && noms.indexOf(h) < 0; });
        round.savedList = [];
        if (target && rp.length) {
          noms.splice(noms.indexOf(target), 1); target.stats.saved++; round.savedList = [target];
          var repl = rp.sort(function (a, b) { return like(hs.hoh, a) - like(hs.hoh, b); })[0]; repl.stats.noms++; noms.push(repl);
          cer.push({ hgs: [card(pw, [], { bare: true })], note: RS.esc(dn(pw)) + ' uses the Power of Veto on ' + (target === pw ? pr(pw, 3) : RS.esc(dn(target))) + '.' });
          cer.push({ hgs: [card(repl, [], { bare: true })], note: RS.esc(dn(hs.hoh)) + ' names ' + RS.esc(dn(repl)) + ' as the replacement nominee.' });
        } else cer.push({ hgs: [card(pw, [], { bare: true })], note: RS.esc(dn(pw)) + ' does not use the Power of Veto.' });
        cer.push({ hgs: noms.map(function (n) { return card(n, []); }), note: 'The nominees are final.' });
        push({ type: 'vetoCeremony', sidebar: hs.name + ': Veto Ceremony', title: hs.name + ': Veto Ceremony', groups: cer, text: [] });
        round.finalNoms = noms.slice();
        var voters = mem.filter(function (h) { return h !== hs.hoh && noms.indexOf(h) < 0; });
        var tl = {}; noms.forEach(function (n) { tl[n.id] = 0; });
        var vg = [{ hgs: noms.map(function (n) { return card(n, []); }), note: 'Only the ' + RS.esc(hs.name) + ' houseguests vote.' }];
        voters.forEach(function (v) {
          var t = !logic ? rng.pick(noms) : noms.slice().sort(function (a, b) { return (like(v, a) + (protects(v, a) ? 1 : 0) + (rng() - 0.5) * 0.3) - (like(v, b) + (protects(v, b) ? 1 : 0) + (rng() - 0.5) * 0.3); })[0];
          tl[t.id]++; round.votes[v.id] = t;
          vg.push({ hgs: [card(v, [], { bare: true }), card(t, [], { bare: true })], note: [RS.esc(dn(v)) + ' votes to evict ' + RS.esc(dn(t)) + '.', noms.map(function (n) { return RS.esc(dn(n)) + ': <span class="tally-num">' + tl[n.id] + '</span>'; }).join(' | ')] });
        });
        var tie = tl[noms[0].id] === tl[noms[1].id];
        var out = tie ? (like(hs.hoh, noms[0]) <= like(hs.hoh, noms[1]) ? noms[0] : noms[1]) : (tl[noms[0].id] > tl[noms[1].id] ? noms[0] : noms[1]);
        var stay = out === noms[0] ? noms[1] : noms[0];
        if (tie) vg.push({ hgs: [card(hs.hoh, [], { bare: true }), card(out, [], { bare: true })], note: 'The vote is tied. As Head of Household, ' + RS.esc(dn(hs.hoh)) + ' breaks the tie and votes to evict ' + RS.esc(dn(out)) + '.' });
        push({ type: 'voting', sidebar: hs.name + ': Voting', title: hs.name + ': Eviction Voting', groups: vg, text: [] });
        noms.forEach(function (n) { n.stats.votesAgainst += tl[n.id]; });
        out.active = false;
        var place = remaining() + 1;
        out.placement = place; out.evictedIn = round.label;
        out.voteRecord = tie ? (tl[out.id] + 1) + '-*' + tl[stay.id] : tl[out.id] + '-' + tl[stay.id];
        out.juror = jurySize > 0 && place <= jurySize + 2;
        round.evicted = out; round.tally = [tl[out.id], tl[stay.id]]; round.tie = tie;
        var juryNo = out.juror ? (jurySize + 2 - place + 1) : 0;
        push({ type: 'eviction', sidebar: hs.name + ': Eviction', title: hs.name + ': Eviction',
          groups: [{ hgs: noms.map(function (n) { return card(n, []); }), note: 'The nominated houseguests await eviction results.' },
            { hgs: [card(out, [], { bare: true, gray: true })], note: (tie ? 'With the vote tied, the Head of Household breaks the tie. ' : 'By a vote of ' + tl[out.id] + ' to ' + tl[stay.id] + ', ') + RS.esc(dn(out)) + ', you have been evicted.' +
              (out.juror ? ' ' + RS.esc(dn(out)) + ' becomes the ' + RS.ordinal(juryNo) + ' member of the jury.' : '') }], text: [] });
        rounds.push(round);
      });
      push({ type: 'twist', sidebar: 'House Reunited', title: 'The House Is Reunited', groups: [], text: [shc.endText || 'The Split House twist is over, and the houseguests are back together.'] });
      runTwists('eviction');
    }

    /* ---------------- BB25 Big Brother Zombies: a paused week, then one zombie's game is resurrected ---------------- */
    function zombieWeek(zs) {
      var z = sp.zombies;
      zs.forEach(function (h) { h.zombie = true; });
      push({ type: 'twist', sidebar: z.sidebar || 'Big Brother Zombies', title: z.title || 'Big Brother Zombies',
        groups: [{ hgs: zs.map(function (h) { return card(h, [{ t: 'Zombie', cls: 'status-nom' }]); }) }],
        text: [RS.esc(list(zs)) + ' have become Big Brother Zombies and move back into the house. This week there is no Head of Household, no Power of Veto and no eviction. The zombies live in the house while they fight to have their game resurrected.'] });
      // the zombies keep mingling: houseguests warm up to or cool on them
      active().forEach(function (h) { zs.forEach(function (zz) { bump(zz, h, (rng() - 0.5) * 0.1); }); });
      // Resurrection Rumble: three rounds; the winner decides which zombie plays Do or Die
      var rc = compFrom(z.rumble, 'hoh'), wins = {}, lines = [];
      zs.forEach(function (h) { wins[h.id] = 0; });
      for (var r = 1; r <= 3; r++) {
        var w = compete(zs, rc)[0]; wins[w.id]++;
        lines.push('Round ' + r + ': ' + RS.esc(dn(w)) + ' wins.');
        if (wins[w.id] >= 2) break;
      }
      var rw = zs.slice().sort(function (a, b) { return wins[b.id] - wins[a.id]; })[0], ro = zs.filter(function (h) { return h !== rw; })[0];
      var pFor = function (h) { return 0.35 + h.skill.physical * 0.25 + h.skill.mental * 0.2; };
      // play it yourself, or make the other zombie play (if they fail, you come back)
      var self = !logic ? rng() < 0.6 : pFor(rw) + (rng() - 0.5) * 0.15 >= 1 - pFor(ro);
      var player = self ? rw : ro, otherZ = self ? ro : rw;
      compEvent({ type: 'returnComp', sidebar: z.rumbleSidebar || 'Resurrection Rumble', title: 'Resurrection Rumble', comp: rc,
        groups: [{ hgs: zs.map(function (h) { return card(h, [{ t: wins[h.id] + (wins[h.id] === 1 ? ' round' : ' rounds') }], { gray: h !== rw }); }), note: lines },
          { hgs: [card(rw, [], { bare: true })], note: RS.esc(dn(rw)) + ' wins the Resurrection Rumble and decides who plays the Do or Die competition. ' +
            (self ? RS.esc(dn(rw)) + ' chooses to play it ' + pr(rw, 3) + '.' : RS.esc(dn(rw)) + ' makes ' + RS.esc(dn(ro)) + ' play it, hoping ' + pr(ro, 0) + ' fails.') }] });
      var ok = rng() < pFor(player);
      var back = ok ? player : otherZ, gone = back === player ? otherZ : player;
      var dc = compFrom(z.doOrDie, 'hoh');
      compEvent({ type: 'returnComp', sidebar: z.doOrDieSidebar || 'Do or Die', title: 'Do or Die', comp: dc,
        groups: [{ hgs: [card(player, [], { bare: true, gray: !ok })], note: ok ? RS.esc(dn(player)) + ' finishes within the time limit!' : RS.esc(dn(player)) + ' runs out of time.' },
          { hgs: [card(back, [{ t: 'Returns', cls: 'status-pov' }]), card(gone, [{ t: 'Eliminated', cls: 'status-out' }], { gray: true })],
            note: RS.esc(dn(back)) + '\'s game is resurrected, and ' + pr(back, 0) + ' is back in the game. ' + RS.esc(dn(gone)) + ' is out of the game for good.' }] });
      zs.forEach(function (h) { h.zombie = false; });
      // the eliminated zombie takes the lower of the two finishing places
      if (back.placement && gone.placement && back.placement > gone.placement) { gone.placement = back.placement; gone.juror = jurySize > 0 && gone.placement <= jurySize + 2; }
      back.active = true; back.placement = null; back.juror = false; back.returned = (back.returned || 0) + 1;
      pendingReturned.push(back);
      zombieResult = { back: back, gone: gone, player: player, rumble: rw };
      lastHoh = null; lastHoh2 = null;   // no HoH this week, so everyone plays in the next one
    }
    var zombieResult = null;

    /* ---------------- main loop ---------------- */
    var guard = 0;
    while (active().length > 3 && guard++ < 60) {
      weekNo++;
      newGroup('Week ' + weekNo, 'week');
      if (fmt.style === 'bb1') { bb1Round(); continue; }
      if (sp.splitHouse && weekNo === sp.splitHouse.week && active().length >= 6) { splitHouseRound(); continue; }
      if (sp.couples && weekNo === 1 && active().length % 2 === 0 && active().length >= 8) { couples = []; coupleRound(); continue; }
      if (couplePhase() && couples.filter(cAlive).length >= 4) { coupleRound(); continue; }
      evictionRound(false);
      if ((deWeeks.indexOf(weekNo) >= 0 || teWeeks.indexOf(weekNo) >= 0) && active().length >= (fmt.deMinActive || 5)) {   // BB27: a Final 4 round can be the week's second eviction
        deSuffix = 'de';
        newGroup(teWeeks.indexOf(weekNo) >= 0 ? 'Triple Eviction: Part 2' : 'Double Eviction', 'de');
        evictionRound(true);
        if (teWeeks.indexOf(weekNo) >= 0 && active().length >= 5) {
          deSuffix = 'te';
          newGroup('Triple Eviction: Part 3', 'de');
          evictionRound(true);
          deSuffix = 'de';
        }
      }
      if (sp.zombies && weekNo === sp.zombies.week && !zombieResult) {
        var zs = rounds.filter(function (r) { return r.week === weekNo && r.evicted && !r.evicted.active; }).map(function (r) { return r.evicted; });
        if (zs.length === 2 && active().length >= 4) { weekNo++; newGroup('Week ' + weekNo, 'week'); zombieWeek(zs); }
      }
    }

    var jury = [], winner, runnerUp;
    if (fmt.style === 'bb1') {
      var fin = bb1Finale(); winner = fin.winner; runnerUp = fin.runnerUp;
    } else {
    /* ---------------- Final HoH ---------------- */
    newGroup('Final HoH', 'finalHoh');
    var f3 = active();
    var finalHoh;
    if (finalHohParts === 3 && f3.length === 3) {
      var c1 = nextComp('finalHoh'), r1 = compete(f3, c1);
      var w1 = r1[0];
      compEvent({ type: 'fhoh1', sidebar: 'Part 1', title: 'Final Head of Household: Part 1', comp: c1,
        groups: [{ hgs: [card(w1, [], { bare: true })] }],
        text: [RS.esc(dn(w1)) + ' wins Part 1 of the Final Head of Household competition!'] });
      var losers = f3.filter(function (h) { return h !== w1; });
      var c2 = nextComp('finalHoh'), w2 = compete(losers, c2)[0];
      compEvent({ type: 'fhoh2', sidebar: 'Part 2', title: 'Final Head of Household: Part 2', comp: c2,
        groups: [{ hgs: [card(w2, [], { bare: true })] }],
        text: [RS.esc(dn(w2)) + ' wins Part 2 of the Final Head of Household competition!'] });
      var c3 = nextComp('finalHoh'); finalHoh = compete([w1, w2], c3)[0];
      finalHoh.stats.hoh++;
      compEvent({ type: 'fhoh3', sidebar: 'Part 3', title: 'Final Head of Household: Part 3', comp: c3,
        groups: [{ hgs: [card(finalHoh, [], { bare: true })] }],
        text: [RS.esc(dn(finalHoh)) + ' wins the Final Head of Household!'] });
    } else {
      var cf = nextComp('finalHoh'); finalHoh = compete(f3, cf)[0];
      finalHoh.stats.hoh++;
      compEvent({ type: 'fhoh', sidebar: 'Final HoH Competition', title: 'Final Head of Household', comp: cf,
        groups: [{ hgs: [card(finalHoh, [], { bare: true })] }],
        text: [RS.esc(dn(finalHoh)) + ' wins the Final Head of Household!'] });
    }
    // Final eviction: the HoH takes who they like more, unless that person looks like a jury threat
    var others = f3.filter(function (h) { return h !== finalHoh; });
    var ksc = {};
    f3.forEach(function (h) { ksc[h.id] = !logic ? rng() : like(finalHoh, h) + (allied(finalHoh, h) ? 0.6 : 0) - threat(h) * (0.2 + finalHoh.strategy * 0.6) - h.pop * 0.2 + (rng() - 0.5) * 0.2; });
    function keepScore(h) { return ksc[h.id]; }
    others.sort(function (a, b) { return keepScore(b) - keepScore(a); });
    var kept = others[0], f3out = others[1];
    f3out.active = false; f3out.placement = 3; f3out.evictedIn = 'F3'; f3out.voteRecord = '1-0';
    f3out.juror = jurySize > 0; f3out.stats.votesAgainst += 1;
    var f3round = { label: 'F3', week: weekNo, de: false, hoh: finalHoh, finalNoms: others.slice(), votes: {}, evicted: f3out, tally: [1, 0], final3: true };
    f3round.votes[finalHoh.id] = f3out;
    rounds.push(f3round);
    push({ type: 'finalEviction', sidebar: 'Final Eviction', subtitle: 'Final Eviction',
      groups: [{ hgs: [card(finalHoh, [{ t: 'Final Head of Household', cls: 'status-hoh' }])] },
        { hgs: [card(kept, [{ t: 'Final Two', cls: 'status-win' }]), card(f3out, [{ t: '3rd Place' }, { t: f3out.juror ? 'Juror' : 'Evicted', cls: 'status-out' }], { gray: true })] }],
      text: [RS.esc(dn(finalHoh)) + ' has cast the sole vote to evict ' + RS.esc(dn(f3out)) + ' and will sit in the final two with ' + RS.esc(dn(kept)) + '.'] });

    /* ---------------- Finale ---------------- */
    newGroup('The Finale', 'finale');
    var finalists = [finalHoh, kept];
    jury = hgs.filter(function (h) { return h.juror; }).sort(function (a, b) { return b.placement - a.placement; });
    var jv = {}; finalists.forEach(function (f) { jv[f.id] = []; });
    var winner, runnerUp, juryTie = false;
    if (jury.length) {
      jury.forEach(function (j) {
        var s = finalists.map(function (f) {
          return !logic ? rng() : like(j, f) + (allied(j, f) ? 0.3 : 0) + threat(f) * 0.35 + f.social * 0.15 + f.pop * 0.5 + (rng() - 0.5) * 0.35;
        });
        var choice = s[0] >= s[1] ? finalists[0] : finalists[1];
        jv[choice.id].push(j);
        j.juryVote = choice;
      });
      var voids = [];
      if (sp.juryVoid) {
        finalists.forEach(function (f, i) {
          var opp = finalists[1 - i];
          var cand = jury.filter(function (j) { return j.juryVote === opp && !j.voided; });
          if (!cand.length) cand = jury.filter(function (j) { return !j.voided; });
          var vj = cand.sort(function (a, b) { return like(a, f) - like(b, f); })[0];
          if (!vj) return;
          vj.voided = true; jv[vj.juryVote.id].splice(jv[vj.juryVote.id].indexOf(vj), 1);
          voids.push({ by: f, j: vj });
        });
      }
      finalists.forEach(function (f) { f.stats.juryVotes = jv[f.id].length; });
      winner = jv[finalists[0].id].length > jv[finalists[1].id].length ? finalists[0] :
        jv[finalists[0].id].length < jv[finalists[1].id].length ? finalists[1] :
          null;
      if (!winner) { // a tie can only happen with an even jury: America casts the deciding vote
        juryTie = true;
        var ap = finalists.map(function (f) { return f.pop + f.social * 0.2 + rng() * 0.3; });
        winner = ap[0] >= ap[1] ? finalists[0] : finalists[1];
      }
      runnerUp = winner === finalists[0] ? finalists[1] : finalists[0];
    } else {
      var ps = finalists.map(function (f) { return f.social + threat(f) + rng() * 0.6; });
      winner = ps[0] >= ps[1] ? finalists[0] : finalists[1];
      runnerUp = winner === finalists[0] ? finalists[1] : finalists[0];
    }
    jury.forEach(function (j) { if (j.voided) j.juryVoteVoided = j.juryVote, j.juryVote = null; });
    winner.active = false; runnerUp.active = false;
    winner.placement = 1; runnerUp.placement = 2;
    var seasonName = RS.esc(season.title || 'Big Brother');
    var winGroups = [{ hgs: finalists.map(function (f) { return card(f, []); }), note: 'The final two wait for the winner to be revealed.' }];
    voids = voids || [];
    voids.forEach(function (x) {
      winGroups.push({ hgs: [card(x.by, [], { bare: true }), card(x.j, [], { bare: true, gray: true })], note: RS.esc(dn(x.by)) + ' voids ' + RS.esc(dn(x.j)) + '\'s vote.' });
    });
    var counted = jury.filter(function (j) { return !j.voided; });
    if (jury.length) {
      winGroups.push({ hgs: [], note: 'All of the votes are in.' });
      var run = {}; finalists.forEach(function (f) { run[f.id] = 0; });
      // Reveal like the live show: stop as soon as the winner clinches a majority.
      // Only a vote that goes down to the last juror (e.g. 5-4) shows every vote here;
      // the full list always lives on the Jury Votes page.
      var needed = Math.floor(counted.length / 2) + 1, clinched = false;
      counted.forEach(function (j) {
        if (clinched) return;
        run[j.juryVote.id]++;
        if (run[winner.id] >= needed) clinched = true;
        winGroups.push({ hgs: [card(j, [], { bare: true }), card(j.juryVote, [], { bare: true })],
          note: [RS.esc(dn(j)) + ' has voted for ' + RS.esc(dn(j.juryVote)) + ' to win.',
            finalists.map(function (f) { return RS.esc(dn(f)) + ': <span class="tally-num">' + run[f.id] + '</span>'; }).join(' | ')] });
      });
    } else {
      winGroups.push({ hgs: [], note: 'With no jury this season, the winner is decided by the final vote.' });
    }
    if (juryTie) winGroups.push({ hgs: [], note: 'The jury is tied ' + run[winner.id] + '-' + run[runnerUp.id] + '! America casts the deciding vote, and it goes to ' + RS.esc(dn(winner)) + '.' });
    winGroups.push({ hgs: [card(winner, [], { bare: true })], note: ['Congratulations, ' + RS.esc(dn(winner)) + '!', 'You are the winner of ' + seasonName + '!'] });
    winGroups.push({ hgs: [card(runnerUp, [], { bare: true, gray: true })], note: RS.esc(dn(runnerUp)) + ' finishes second.' });
    push({ type: 'winner', sidebar: 'The Winner', title: 'The Winner', groups: winGroups, text: [] });
    if (jury.length) {
      push({ type: 'juryVotes', sidebar: 'Jury Votes', title: 'Jury Votes',
        groups: [{ hgs: [], note: 'Let\'s see how all the jurors voted.' }].concat(jury.map(function (j) {
          if (j.voided) return { hgs: [card(j, [], { bare: true, gray: true })], note: RS.esc(dn(j)) + '\'s vote was voided.' };
          return { hgs: [card(j, [], { bare: true }), card(j.juryVote, [], { bare: true })], note: RS.esc(dn(j)) + ' voted for ' + RS.esc(dn(j.juryVote)) + ' to win.' };
        })), text: [] });
    }
    }
    if (config.americasFavorite) {
      var afPool = config.americasFavorite.jurorsOnly ? hgs.filter(function (h) { return h.juror; }) : hgs.slice();
      if (afPool.length < 2) afPool = hgs.slice();
      var afTitle = config.americasFavorite.title || 'America\'s Favorite Houseguest';
      var afp = afPool.sort(function (a, b) { return (b.pop + b.social * 0.2 + rng() * 0.25) - (a.pop + a.social * 0.2 + rng() * 0.25); });
      push({ type: 'afp', sidebar: 'America\'s Favorite', subtitle: afTitle,
        groups: [{ hgs: [card(afp[0], [{ t: afTitle, cls: 'status-win' }])] }, { label: 'Runner-Up', hgs: [card(afp[1], [])] }],
        text: ['America has voted! ' + RS.esc(dn(afp[0])) + ' is ' + RS.esc(afTitle) + (config.americasFavorite.prize ? ' and wins ' + RS.esc(config.americasFavorite.prize) : '') + '!'] });
    }

    /* ---------------- Statistics ---------------- */
    newGroup('Statistics', 'stats');
    var placed = hgs.slice().sort(function (a, b) { return a.placement - b.placement; });
    push({ type: 'placements', sidebar: 'Placements', subtitle: 'Placements', ordered: true,
      groups: [{ hgs: placed.map(function (h) {
        var l1 = h.placement === 1 ? 'Winner' : h.placement === 2 ? 'Runner Up' : RS.ordinal(h.placement) + ' Place';
        var l2 = h.placement <= 2 ? (jury.length ? h.stats.juryVotes + (h.stats.juryVotes === 1 ? ' Vote' : ' Votes') : (h.placeNote || '')) : (h.placeNote || h.voteRecord + ' Vote');
        return card(h, [{ t: l1, cls: h.placement === 1 ? 'status-win' : '' }].concat(l2 ? [{ t: l2 }] : []));
      }) }], text: [] });
    push({ type: 'otherStats', sidebar: 'Other Statistics', subtitle: 'Other Statistics', groups: [], text: [] });
    push({ type: 'alliancesPage', sidebar: 'Alliances', subtitle: 'Alliances',
      text: alliances.length ? [] : ['No alliances were formed this season.'],
      groups: alliances.map(function (al) {
        var best = Math.min.apply(null, al.members.map(function (m) { return m.placement; }));
        var status = al.broken ? 'Fell apart in Week ' + al.brokenWeek : (best === 1 ? 'Won the game' : 'Best finish: ' + RS.ordinal(best) + ' Place');
        return { label: al.name + ' — ' + (al.formedWeek ? 'Formed Week ' + al.formedWeek : 'Pre-season alliance') + ' — ' + status,
          hgs: al.members.map(function (m) { return card(m, [{ t: m.placement === 1 ? 'Winner' : RS.ordinal(m.placement) + ' Place' }]); }) };
      }) });
    push({ type: 'popularityPage', sidebar: 'Final Popularity', subtitle: 'Final Popularity', text: ['Popularity at the end of the season (1–10).'],
      groups: [{ hgs: placed.map(function (h) { return card(h, [{ t: 'Popularity: ' + Math.max(1, Math.round(h.pop * 10)) }]); }) }] });
    push({ type: 'votingChart', sidebar: 'Voting Chart', subtitle: 'Voting Chart', groups: [], text: [] });
    push({ type: 'weekSummary', sidebar: 'Week Summary', subtitle: 'Week Summary', groups: [], text: [] });

    return {
      seed: options.seed,
      jurySize: jurySize,
      houseguests: hgs,
      byId: byId,
      groups: groups,
      events: events,
      rounds: rounds,
      winner: winner,
      runnerUp: runnerUp,
      relSnaps: relSnaps,
      permanentPairs: permanentPairs,
      closeNoms: closeNoms,
      allyNoms: allyNoms,
      logic: logic
    };
  };

  /* Arrange N items into centred rows: 16 -> 5/6/5, 17 -> 5/6/6, max 6 per row. */
  RS.rowSizes = function (n, maxPerRow) {
    maxPerRow = maxPerRow || 6;
    if (n <= maxPerRow) return n ? [n] : [];
    var r = Math.ceil(n / maxPerRow);
    var base = Math.floor(n / r), extra = n - base * r;
    var sizes = []; for (var i = 0; i < r; i++) sizes.push(base);
    var order = []; for (var k = 1; k < r; k++) order.push(k); order.push(0);
    for (var e = 0; e < extra; e++) sizes[order[e % order.length]]++;
    return sizes;
  };
})(window);
