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
    { v: 5, label: 'Showmance', w: 0.75, bond: true }, { v: 6, label: 'Family', w: 0.8, bond: true }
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
    var luxWeeks = (fmt.luxuryCompWeeks || []).map(Number);
    var twists = (config.twists || []).slice();

    /* ---------------- social settings (Profiles / Popularity / Relationships / Alliances) ---------------- */
    var social = options.social || {};
    var logic = options.logic !== false;     // "Logic: Included" -> decisions follow relationships/alliances
    var eventsOn = options.events !== false; // "Events: Included" -> weekly house events
    var profiles = social.profiles || {}, popularity = social.popularity || {};

    /* houseguests, sorted alphabetically like the reference */
    var hgs = cast.map(function (c, i) {
      var first = String(c.first || '').trim() || 'Houseguest', last = String(c.last || '').trim();
      var name = (first + ' ' + last).trim();
      var p = RS.bbProfile(name, profiles[name]);
      function sk(v) { return Math.max(0, Math.min(1, (v - 1) / 9 * 0.85 + rng() * 0.15)); }
      return {
        id: 'hg' + i, first: first, last: last, name: name,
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
    var byId = {}, byName = {};
    hgs.forEach(function (h) { byId[h.id] = h; byName[h.name] = h; });

    /* relationships: rel[a][b] = how much a likes b (-1..1).
       Set levels (-2 Enemies .. +2 Close Friends) give the starting point; the rest is noise. */
    var rel = {}, bonds = {};   // bonds: showmances and family pairs
    var relLevels = social.relationships || {};
    hgs.forEach(function (a) {
      rel[a.id] = {};
      hgs.forEach(function (b) { if (a !== b) rel[a.id][b.id] = (rng() - 0.5) * 0.5; });
    });
    hgs.forEach(function (a) { hgs.forEach(function (b) {
      if (a.id >= b.id) return;
      var m = (rel[a.id][b.id] + rel[b.id][a.id]) / 2;
      var lvl = RS.relLevel(relLevels[RS.relKey(a.name, b.name)]);
      rel[a.id][b.id] = rel[a.id][b.id] * 0.4 + m * 0.6 + lvl.w;
      rel[b.id][a.id] = rel[b.id][a.id] * 0.4 + m * 0.6 + lvl.w;
      if (lvl.bond) { bonds[a.id + '|' + b.id] = bonds[b.id + '|' + a.id] = lvl.label; }
    }); });
    function clamp(v) { return Math.max(-1, Math.min(1, v)); }
    function bump(a, b, d) { if (a && b && a !== b) rel[a.id][b.id] = clamp(rel[a.id][b.id] + d * (logic ? 1 : 0.5)); }
    function like(a, b) { return logic ? rel[a.id][b.id] : 0; }
    function threat(h) { return h.stats.hoh * 0.08 + h.stats.pov * 0.1 + h.social * 0.1; }
    function popAdj(h, d) { h.pop = Math.max(0, Math.min(1, h.pop + d)); }

    /* alliances: { name, members[], loyalty 1-10 } */
    var alliances = (social.alliances || []).map(function (al) {
      var mem = (al.members || []).map(function (n) { return byName[n]; }).filter(Boolean);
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

    var active = function () { return hgs.filter(function (h) { return h.active; }); };

    /* ---------------- output structures ---------------- */
    var groups = [];      // sidebar sections
    var events = [];      // flat ordered list
    var rounds = [];      // one per eviction (for voting chart / week summary)
    var curGroup = null;

    function newGroup(label, kind) {
      curGroup = { label: label, kind: kind || 'week', events: [] };
      groups.push(curGroup);
    }
    function push(ev) {
      ev.group = groups.length - 1;
      ev.heading = curGroup.label;
      events.push(ev);
      curGroup.events.push(events.length - 1);
      return ev;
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
      return { id: h.id, lines: lines, gray: !!opts.gray };
    }
    function nm(h) { return h.name; }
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
      return { name: c.name, type: c.type || 'mental' };
    }
    function compete(players, comp) {
      var t = comp.type in { physical: 1, mental: 1, endurance: 1 } ? comp.type : null;
      var scored = players.map(function (h) {
        var s = t ? h.skill[t] * 0.7 + rng() * 0.75 : rng();
        return { h: h, s: s };
      });
      scored.sort(function (a, b) { return b.s - a.s; });
      return scored.map(function (x) { return x.h; });
    }

    /* status snapshot for house status pages */
    function houseStatus(sidebarLabel, statusMap) {
      var rows = [hgs.map(function (h) {
        var lines = [];
        if (!h.active) lines.push({ t: h.juror ? 'Juror' : 'Evicted', cls: 'status-out' });
        else if (statusMap && statusMap[h.id]) lines.push(statusMap[h.id]);
        return card(h, lines, { stats: true, gray: !h.active });
      })];
      return push({ type: 'houseStatus', sidebar: sidebarLabel || 'House Status', groups: [{ hgs: rows[0] }], text: [] });
    }

    /* twist hook: inserts narrative events / lets configs change the game */
    var weekNo = 0;
    function runTwists(when) {
      twists.forEach(function (tw) {
        if (Number(tw.week) !== weekNo || (tw.after || 'start') !== when) return;
        var ev = { type: 'twist', sidebar: tw.sidebar || tw.title || 'The Twist', subtitle: tw.title || 'The Twist', groups: [], text: [] };
        if (tw.text) ev.text.push(tw.text);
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
          ev = { hgs: [a, b], note: '{A} pranks {B} by flipping their bed.' };
        } else if (r < 0.9) { popAdj(a, 0.05);
          ev = { hgs: [a], note: '{A} breaks down in the diary room, missing their family.' };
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
            note: RS.esc(e.note).replace('{A}', RS.esc(e.hgs[0].name)).replace('{B}', e.hgs[1] ? RS.esc(e.hgs[1].name) : '') };
        }) });
    }

    /* ---------------- one eviction round ---------------- */
    var lastHoh = null;
    function evictionRound(isDE) {
      var round = { label: isDE ? 'DE' : 'Wk ' + weekNo, week: weekNo, de: isDE, votes: {} };
      var act = active();

      if (!isDE) { houseStatus('House Status'); if (eventsOn) houseEvents(); runTwists('start'); }

      /* HoH */
      var hohComp = nextComp('hoh');
      var eligible = act.filter(function (h) { return fmt.outgoingHohCanPlay || h !== lastHoh; });
      if (eligible.length < 2) eligible = act.slice();
      var hoh = compete(eligible, hohComp)[0];
      hoh.stats.hoh++;
      lastHoh = hoh;
      round.hoh = hoh;
      push({
        type: 'hoh', sidebar: 'HoH Competition', subtitle: 'Head of Household',
        groups: [{ hgs: [card(hoh, [{ t: 'Head of Household', cls: 'status-hoh' }], { stats: true })] }],
        text: ['<span class="comp-name">' + RS.esc(hohComp.name) + '</span>',
          RS.esc(hoh.name) + ' has won Head of Household.']
      });
      if (!isDE) runTwists('hoh');

      /* Luxury competition */
      if (!isDE && luxWeeks.indexOf(weekNo) >= 0) {
        var lux = nextComp('luxury');
        var luxWin = compete(act, lux)[0];
        luxWin.stats.luxury++;
        push({
          type: 'luxury', sidebar: 'Luxury Competition', subtitle: 'Luxury Competition',
          groups: [{ hgs: [card(luxWin, [{ t: 'Luxury Winner' }])] }],
          text: ['<span class="comp-name">' + RS.esc(lux.name) + '</span>', RS.esc(luxWin.name) + ' has won the Luxury Competition.']
        });
      }

      /* Nominations: the HoH targets who they like least, weighted by threat */
      var candidates = act.filter(function (h) { return h !== hoh; });
      var shielded = {};
      candidates.forEach(function (h) { if (protects(hoh, h)) shielded[h.id] = 1; });
      var nsc = {};
      candidates.forEach(function (h) {
        nsc[h.id] = !logic ? rng() :
          like(hoh, h) - threat(h) * (0.3 + hoh.strategy * 0.6) + (h.pop - 0.5) * 0.35 + (shielded[h.id] ? 2 : 0) + (rng() - 0.5) * 0.25;
      });
      function nomScore(h) { return nsc[h.id]; }
      candidates.sort(function (a, b) { return nomScore(a) - nomScore(b); });
      var noms = candidates.slice(0, 2);
      noms.forEach(function (n) { n.stats.noms++; bump(n, hoh, -0.35); });
      round.initialNoms = noms.slice();
      var betrayal = [];
      noms.forEach(function (n) {
        alliances.forEach(function (al) {
          if (al.broken || al.members.indexOf(hoh) < 0 || al.members.indexOf(n) < 0) return;
          bump(n, hoh, -0.4); al.loyalty -= 3;
          if (al.loyalty <= 2) { al.broken = true; al.brokenWeek = weekNo; betrayal.push(al.name + ' has fallen apart after ' + hoh.name + ' nominated ' + n.name + '.'); }
          else betrayal.push(hoh.name + ' betrayed ' + al.name + ' by nominating ' + n.name + '.');
        });
      });
      push({
        type: 'noms', sidebar: 'Nomination Ceremony', subtitle: 'Nomination Ceremony',
        groups: [{ hgs: [card(hoh, [{ t: 'Head of Household', cls: 'status-hoh' }])] },
          { hgs: noms.map(function (n) { return card(n, [{ t: 'Nominated', cls: 'status-nom' }]); }) }],
        text: [RS.esc(hoh.name) + ' has nominated ' + RS.esc(list(noms)) + ' for eviction.'].concat(betrayal.map(RS.esc))
      });
      if (!isDE) runTwists('noms');

      /* Veto player selection */
      var players = [hoh].concat(noms);
      var drawn = {};
      if (act.length <= vetoPlayers) {
        players = act.slice();
      } else {
        var rest = rng.shuffle(act.filter(function (h) { return players.indexOf(h) < 0; }));
        while (players.length < vetoPlayers && rest.length) { var p = rest.shift(); drawn[p.id] = true; players.push(p); }
      }
      players.forEach(function (p) { p.stats.vetoPlayed++; });
      push({
        type: 'vetoSelect', sidebar: 'Veto Selections', subtitle: 'Veto Player Selections',
        groups: [{
          hgs: players.map(function (p) {
            var role = p === hoh ? 'Head of Household' : noms.indexOf(p) >= 0 ? 'Nominee' : (drawn[p.id] ? 'Random Draw' : 'Player');
            return card(p, [{ t: role }]);
          })
        }],
        text: [act.length <= vetoPlayers ? 'All remaining houseguests will compete for the Power of Veto.' :
          RS.esc(list(players)) + ' will compete for the Power of Veto.']
      });
      if (!isDE) runTwists('vetoSelect');

      /* PoV */
      var povComp = nextComp('pov');
      var pov = compete(players, povComp)[0];
      pov.stats.pov++;
      round.pov = pov;
      push({
        type: 'pov', sidebar: 'PoV Competition', subtitle: 'Power of Veto',
        groups: [{ hgs: [card(pov, [{ t: 'Power of Veto', cls: 'status-pov' }], { stats: true })] }],
        text: ['<span class="comp-name">' + RS.esc(povComp.name) + '</span>', RS.esc(pov.name) + ' has won the Power of Veto.']
      });
      if (!isDE) runTwists('pov');

      /* Veto ceremony */
      var saved = null, replacement = null;
      var finalNoms = noms.slice();
      function replacementPool(excludeSaved) {
        return act.filter(function (h) { return h !== hoh && h !== pov && noms.indexOf(h) < 0 && h !== excludeSaved; });
      }
      if (noms.indexOf(pov) >= 0) {
        saved = pov;
      } else {
        // a non-nominee uses it on a nominee they like enough (HoH only if it helps them)
        var fav = noms.slice().sort(function (a, b) { return like(pov, b) - like(pov, a); })[0];
        var willing = !logic ? rng() < 0.3 :
          protects(pov, fav) || (pov === hoh ? like(hoh, fav) > 0.45 : like(pov, fav) > 0.35 + rng() * 0.15);
        if (willing && replacementPool(fav).length) saved = fav;
      }
      var cerText = [], cerGroups = [{ hgs: [card(pov, [{ t: 'Power of Veto', cls: 'status-pov' }])] }];
      if (saved) {
        var poolR = replacementPool(saved);
        if (!poolR.length) { saved = null; }
        else {
          var rsc = {};
          poolR.forEach(function (h) { rsc[h.id] = !logic ? rng() : like(hoh, h) - threat(h) * (0.2 + hoh.strategy * 0.5) + (h.pop - 0.5) * 0.3 + (allied(hoh, h) ? 1.5 : 0) + (rng() - 0.5) * 0.2; });
          poolR.sort(function (a, b) { return rsc[a.id] - rsc[b.id]; });
          replacement = poolR[0];
          finalNoms = noms.map(function (n) { return n === saved ? replacement : n; });
          saved.stats.saved++;
          replacement.stats.noms++;
          if (saved !== pov) bump(saved, pov, 0.4);
          bump(replacement, hoh, -0.4);
        }
      }
      if (saved) {
        cerText.push(RS.esc(pov.name) + (saved === pov ? ' has decided to use the Power of Veto on themselves.' : ' has decided to use the Power of Veto on ' + RS.esc(saved.name) + '.'));
        cerText.push(RS.esc(hoh.name) + ' has named ' + RS.esc(replacement.name) + ' as the replacement nominee.');
        cerGroups.push({ hgs: [card(saved, [{ t: 'Saved' }]), card(replacement, [{ t: 'Replacement Nominee', cls: 'status-nom' }])] });
      } else {
        cerText.push(RS.esc(pov.name) + ' has decided not to use the Power of Veto.');
      }
      cerText.push('The final nominees are ' + RS.esc(list(finalNoms)) + '.');
      round.saved = saved; round.replacement = replacement; round.finalNoms = finalNoms.slice();
      push({ type: 'vetoCeremony', sidebar: 'Veto Ceremony', subtitle: 'Veto Ceremony', groups: cerGroups, text: cerText });
      if (!isDE) runTwists('vetoCeremony');

      /* House status before the vote */
      if (!isDE) {
        var sm = {};
        sm[hoh.id] = { t: 'Head of Household', cls: 'status-hoh' };
        if (pov !== hoh && finalNoms.indexOf(pov) < 0) sm[pov.id] = { t: 'Power of Veto', cls: 'status-pov' };
        finalNoms.forEach(function (n) { sm[n.id] = { t: 'Nominated', cls: 'status-nom' }; });
        houseStatus('House Status', sm);
      }

      /* Eviction voting */
      var voters = act.filter(function (h) { return h !== hoh && finalNoms.indexOf(h) < 0; });
      var tally = {}; finalNoms.forEach(function (n) { tally[n.id] = []; });
      voters.forEach(function (v) {
        var a = finalNoms[0], b = finalNoms[1];
        var sa, sb;
        if (!logic) { sa = rng(); sb = rng(); }
        else {
          // keep the one you like / are allied with; the HoH's wishes and popularity nudge the vote
          sa = like(v, a) + (protects(v, a) ? 1 : 0) + (a.pop - 0.5) * 0.25 - threat(a) * 0.15 * (0.5 + v.strategy) + (rng() - 0.5) * 0.3;
          sb = like(v, b) + (protects(v, b) ? 1 : 0) + (b.pop - 0.5) * 0.25 - threat(b) * 0.15 * (0.5 + v.strategy) + (rng() - 0.5) * 0.3;
        }
        var target = sa < sb ? a : b;
        tally[target.id].push(v);
        round.votes[v.id] = target;
      });
      var A = finalNoms[0], B = finalNoms[1];
      var ca = tally[A.id].length, cb = tally[B.id].length;
      var evicted, tie = false;
      if (ca === cb) {
        tie = true;
        evicted = like(hoh, A) < like(hoh, B) ? A : B;
      } else evicted = ca > cb ? A : B;
      var stayer = evicted === A ? B : A;
      var ce = tally[evicted.id].length, cs = tally[stayer.id].length;
      A.stats.votesAgainst += ca; B.stats.votesAgainst += cb;
      var voteGroups = finalNoms.map(function (n) {
        return { label: 'Voted to Evict ' + n.name, hgs: tally[n.id].map(function (v) { return card(v, []); }) };
      }).filter(function (g) { return g.hgs.length; });
      var vtext = [];
      if (voters.length === 1) vtext.push(RS.esc(voters[0].name) + ' cast the sole vote to evict ' + RS.esc(evicted.name) + '.');
      else if (tie) vtext.push('The vote is tied ' + ce + '-' + cs + '. As Head of Household, ' + RS.esc(hoh.name) + ' breaks the tie and votes to evict ' + RS.esc(evicted.name) + '.');
      else vtext.push('By a vote of ' + ce + ' to ' + cs + ', ' + RS.esc(evicted.name) + ' will be evicted.');
      push({ type: 'voting', sidebar: 'Eviction Voting', subtitle: 'Eviction Voting', groups: voteGroups, text: vtext });

      /* Eviction */
      evicted.active = false;
      var place = active().length + 1;
      evicted.placement = place;
      evicted.evictedIn = round.label;
      evicted.voteRecord = (tie ? ce + '*-' + cs : ce + '-' + cs);
      round.evicted = evicted; round.tally = [ce, cs]; round.tie = tie;
      var isJuror = jurySize > 0 && place <= jurySize + 2;
      evicted.juror = isJuror;
      var juryNo = isJuror ? (jurySize + 2 - place + 1) : 0;
      var etext = [RS.esc(evicted.name) + ' has been evicted from the Big Brother house' +
        (voters.length === 1 ? '.' : ' by a vote of ' + ce + ' to ' + cs + (tie ? ' (HoH tiebreaker)' : '') + '.')];
      if (isJuror) etext.push(RS.esc(evicted.first) + ' becomes the ' + RS.ordinal(juryNo) + ' member of the jury.');
      push({
        type: 'eviction', sidebar: 'Eviction', subtitle: 'Eviction',
        groups: [{ hgs: [card(evicted, [{ t: RS.ordinal(place) + ' Place' }, { t: isJuror ? 'Juror' : 'Evicted', cls: 'status-out' }], { gray: true })] }],
        text: etext
      });
      rounds.push(round);
      if (!isDE) runTwists('eviction');
    }

    /* ---------------- main loop ---------------- */
    var guard = 0;
    while (active().length > 3 && guard++ < 60) {
      weekNo++;
      newGroup('Week ' + weekNo, 'week');
      evictionRound(false);
      if (deWeeks.indexOf(weekNo) >= 0 && active().length >= 5) {
        newGroup('Double Eviction', 'de');
        evictionRound(true);
      }
    }

    /* ---------------- Final HoH ---------------- */
    newGroup('Final HoH', 'finalHoh');
    var f3 = active();
    var finalHoh;
    if (finalHohParts === 3 && f3.length === 3) {
      var c1 = nextComp('finalHoh'), r1 = compete(f3, c1);
      var w1 = r1[0];
      push({ type: 'fhoh1', sidebar: 'Part 1', subtitle: 'Final HoH Part 1',
        groups: [{ hgs: [card(w1, [{ t: 'Part 1 Winner', cls: 'status-hoh' }])] }],
        text: ['<span class="comp-name">' + RS.esc(c1.name) + '</span>', RS.esc(w1.name) + ' has won Part 1 of the Final Head of Household competition.'] });
      var losers = f3.filter(function (h) { return h !== w1; });
      var c2 = nextComp('finalHoh'), w2 = compete(losers, c2)[0];
      push({ type: 'fhoh2', sidebar: 'Part 2', subtitle: 'Final HoH Part 2',
        groups: [{ hgs: [card(w2, [{ t: 'Part 2 Winner', cls: 'status-hoh' }])] }],
        text: ['<span class="comp-name">' + RS.esc(c2.name) + '</span>', RS.esc(w2.name) + ' has won Part 2 of the Final Head of Household competition.'] });
      var c3 = nextComp('finalHoh'); finalHoh = compete([w1, w2], c3)[0];
      finalHoh.stats.hoh++;
      push({ type: 'fhoh3', sidebar: 'Part 3', subtitle: 'Final HoH Part 3',
        groups: [{ hgs: [card(finalHoh, [{ t: 'Final Head of Household', cls: 'status-hoh' }], { stats: true })] }],
        text: ['<span class="comp-name">' + RS.esc(c3.name) + '</span>', RS.esc(finalHoh.name) + ' has won the Final Head of Household.'] });
    } else {
      var cf = nextComp('finalHoh'); finalHoh = compete(f3, cf)[0];
      finalHoh.stats.hoh++;
      push({ type: 'fhoh', sidebar: 'Final HoH Competition', subtitle: 'Final Head of Household',
        groups: [{ hgs: [card(finalHoh, [{ t: 'Final Head of Household', cls: 'status-hoh' }], { stats: true })] }],
        text: ['<span class="comp-name">' + RS.esc(cf.name) + '</span>', RS.esc(finalHoh.name) + ' has won the Final Head of Household.'] });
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
      text: [RS.esc(finalHoh.name) + ' has cast the sole vote to evict ' + RS.esc(f3out.name) + ' and will sit in the final two with ' + RS.esc(kept.name) + '.'] });

    /* ---------------- Finale ---------------- */
    newGroup('The Finale', 'finale');
    var finalists = [finalHoh, kept];
    var jury = hgs.filter(function (h) { return h.juror; }).sort(function (a, b) { return b.placement - a.placement; });
    var jv = {}; finalists.forEach(function (f) { jv[f.id] = []; });
    var winner, runnerUp;
    if (jury.length) {
      jury.forEach(function (j) {
        var s = finalists.map(function (f) {
          return !logic ? rng() : like(j, f) + (allied(j, f) ? 0.3 : 0) + threat(f) * 0.35 + f.social * 0.15 + f.pop * 0.5 + (rng() - 0.5) * 0.35;
        });
        var choice = s[0] >= s[1] ? finalists[0] : finalists[1];
        jv[choice.id].push(j);
        j.juryVote = choice;
      });
      finalists.forEach(function (f) { f.stats.juryVotes = jv[f.id].length; });
      winner = jv[finalists[0].id].length > jv[finalists[1].id].length ? finalists[0] :
        jv[finalists[0].id].length < jv[finalists[1].id].length ? finalists[1] :
          finalists[0]; // a tie can only happen with an even jury; the Final HoH wins it
      runnerUp = winner === finalists[0] ? finalists[1] : finalists[0];
      push({ type: 'juryVotes', sidebar: 'Jury Votes', subtitle: 'Jury Votes',
        groups: finalists.map(function (f) { return { label: 'Voted for ' + f.name + ' to Win', hgs: jv[f.id].map(function (j) { return card(j, []); }) }; }).filter(function (g) { return g.hgs.length; }),
        text: ['The jury has voted ' + winner.stats.juryVotes + ' to ' + runnerUp.stats.juryVotes + '.'] });
    } else {
      var ps = finalists.map(function (f) { return f.social + threat(f) + rng() * 0.6; });
      winner = ps[0] >= ps[1] ? finalists[0] : finalists[1];
      runnerUp = winner === finalists[0] ? finalists[1] : finalists[0];
      push({ type: 'juryVotes', sidebar: 'The Vote', subtitle: 'The Vote', groups: [{ hgs: finalists.map(function (f) { return card(f, [{ t: 'Finalist', cls: 'status-win' }]); }) }],
        text: ['With no jury this season, the winner is decided by the final vote.'] });
    }
    winner.active = false; runnerUp.active = false;
    winner.placement = 1; runnerUp.placement = 2;
    push({ type: 'winner', sidebar: 'The Winner', subtitle: 'The Winner',
      groups: [{ hgs: [card(winner, [{ t: 'Winner', cls: 'status-win' }], { stats: true })] }, { hgs: [card(runnerUp, [{ t: 'Runner Up' }], { stats: true })] }],
      text: [RS.esc(winner.name) + ' has won ' + RS.esc(season.title || 'Big Brother') + (jury.length ? ' by a vote of ' + winner.stats.juryVotes + ' to ' + runnerUp.stats.juryVotes + '!' : '!')] });

    /* ---------------- Statistics ---------------- */
    newGroup('Statistics', 'stats');
    var placed = hgs.slice().sort(function (a, b) { return a.placement - b.placement; });
    push({ type: 'placements', sidebar: 'Placements', subtitle: 'Placements', ordered: true,
      groups: [{ hgs: placed.map(function (h) {
        var l1 = h.placement === 1 ? 'Winner' : h.placement === 2 ? 'Runner Up' : RS.ordinal(h.placement) + ' Place';
        var l2 = h.placement <= 2 ? (jury.length ? h.stats.juryVotes + (h.stats.juryVotes === 1 ? ' Vote' : ' Votes') : '') : h.voteRecord + ' Vote';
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
      runnerUp: runnerUp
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
