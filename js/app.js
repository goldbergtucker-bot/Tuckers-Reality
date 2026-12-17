/* ==========================================================================
   app.js — shared core (registries, helpers, script loader, placeholder art)
   plus the page initialisers for the homepage, show/season pages and info
   pages. Loaded first on every page.
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};
  var doc = global.document;

  /* ---------------- registries (filled by data files) ---------------- */
  RS.seasonIndexes = RS.seasonIndexes || {};
  RS.seasonConfigs = RS.seasonConfigs || {};
  RS.registerSeasonIndex = function (showId, index) { RS.seasonIndexes[showId] = index; };
  RS.registerSeason = function (showId, seasonId, config) {
    RS.seasonConfigs[showId + '/' + seasonId] = config;
  };

  /* ---------------- helpers ---------------- */
  RS.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  RS.params = function () {
    var out = {};
    (global.location.search || '').replace(/^\?/, '').split('&').forEach(function (p) {
      if (!p) return;
      var kv = p.split('=');
      out[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    });
    return out;
  };
  RS.findShow = function (id) {
    return (global.SHOWS || []).filter(function (s) { return s.id === id; })[0] || null;
  };
  RS.ordinal = function (n) {
    var s = ['th', 'st', 'nd', 'rd'], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  /* Load a script once; resolves even on 404 so pages can show a message. */
  var loaded = {};
  RS.loadScript = function (src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (resolve) {
      var el = doc.createElement('script');
      el.src = src;
      el.onload = function () { resolve(true); };
      el.onerror = function () { resolve(false); };
      doc.head.appendChild(el);
    });
    return loaded[src];
  };

  /* ---------------- placeholder portraits (no broken images) ---------------- */
  var PALETTE = ['#6d8fb3', '#a3765c', '#7d9a6a', '#9b6f9e', '#b38a4d', '#5f9e98', '#a86a6a', '#7f7fb0', '#8c8c6a', '#6a8f7f'];
  RS.hashString = function (str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  RS.placeholderPhoto = function (first, last) {
    var name = (first || '') + ' ' + (last || '');
    var h = RS.hashString(name);
    var bg = PALETTE[h % PALETTE.length];
    var initials = /^\d+$/.test(String(last || '')) ? String(last) : ((first || '?').charAt(0) + (last || '').charAt(0)).toUpperCase();
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      '<rect width="100" height="100" fill="' + bg + '"/>' +
      '<circle cx="50" cy="40" r="19" fill="rgba(255,255,255,.55)"/>' +
      '<path d="M14 100c2-22 17-33 36-33s34 11 36 33z" fill="rgba(255,255,255,.55)"/>' +
      '<text x="50" y="47" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="bold" font-size="17" fill="' + bg + '">' +
      RS.esc(initials) + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  /* Any <img data-fallback="..."> that fails to load swaps to its fallback. */
  doc.addEventListener('error', function (e) {
    var img = e.target;
    if (img && img.tagName === 'IMG' && img.getAttribute('data-fallback') && img.src !== img.getAttribute('data-fallback')) {
      img.src = img.getAttribute('data-fallback');
    }
  }, true);

  /* ---------------- page: homepage ---------------- */
  RS.pages = RS.pages || {};
  RS.pages.home = function () {
    RS.Nav.renderChrome({ variant: 'home' });
    var main = doc.getElementById('main');
    var shows = global.SHOWS || [];
    var html = '<div class="title-stack"><div class="title-box">' + RS.esc(RS.Nav.siteName()) + '</div>' +
      '<div class="title-box">Simulators</div></div>';
    html += '<div class="show-grid' + (shows.length < 4 ? ' cols-' + Math.max(2, shows.length) : '') + '">';
    shows.forEach(function (s) {
      var href = 'show.html?show=' + encodeURIComponent(s.id);
      html += '<div class="show-tile">' +
        '<a class="logo" href="' + href + '"><img src="' + RS.esc(s.logo) + '" alt="' + RS.esc(s.name) + '"' +
        ' data-fallback="assets/logos/coming-soon.svg"></a>' +
        '<a class="label" href="' + href + '">' + RS.esc(s.label || s.name + ' Simulator') + '</a>' +
        (s.status !== 'active' ? '<span class="sub">Coming Soon</span>' : '') +
        '</div>';
    });
    html += '</div>';
    main.innerHTML = html;
  };

  /* ---------------- page: a show's season selection ---------------- */
  RS.pages.show = function () {
    var p = RS.params();
    var show = RS.findShow(p.show);
    RS.Nav.renderChrome({ variant: 'home' });
    var main = doc.getElementById('main');
    if (!show) {
      main.innerHTML = '<div class="title-box">Show not found</div><p class="notice" style="text-align:center"><a href="index.html">Back to all simulators</a></p>';
      return;
    }
    doc.title = show.label + ' — ' + RS.Nav.siteName();
    RS.loadScript(show.seasonIndex).then(function () {
      var idx = RS.seasonIndexes[show.id];
      var html = '<div class="title-stack"><div class="title-box">' + RS.esc(RS.Nav.siteName()) + '</div>' +
        '<div class="title-box">' + RS.esc((idx && idx.heading) || show.label) + '</div></div>';
      if (!idx || !idx.seasons || !idx.seasons.length) {
        html += '<p class="notice" style="text-align:center">No seasons have been added for this show yet.</p>';
      } else {
        var playable = show.status === 'active' && show.simulator;
        if (!playable) html += '<p class="notice" style="text-align:center">The ' + RS.esc(show.name) + ' simulator is in development. Seasons below are placeholders.</p>';
        html += '<div class="season-grid">';
        idx.seasons.forEach(function (s) {
          var href = 'simulator.html?show=' + encodeURIComponent(show.id) + '&season=' + encodeURIComponent(s.id);
          var img = '<img src="' + RS.esc(s.logo) + '" alt="' + RS.esc(s.title) + '" data-fallback="' + RS.esc(s.logoFallback || 'assets/logos/coming-soon.svg') + '">';
          if (playable) {
            html += '<div class="season-tile"><a class="logo" href="' + href + '">' + img + '</a>' +
              '<a class="label" href="' + href + '">' + RS.esc(s.title) + '</a>' +
              (s.note ? '<span class="sub">' + RS.esc(s.note) + '</span>' : '') + '</div>';
          } else {
            html += '<div class="season-tile inactive"><span class="logo">' + img + '</span>' +
              '<span class="label">' + RS.esc(s.title) + '</span>' +
              '<span class="sub">' + RS.esc(s.note || 'Coming Soon') + '</span></div>';
          }
        });
        html += '</div>';
      }
      html += '<p style="text-align:center;margin-top:34px"><a href="index.html">All Simulators</a></p>';
      main.innerHTML = html;
    });
  };

  /* ---------------- page: info (contact / disclaimer / faq / bug) ---------------- */
  RS.pages.info = function () {
    var p = RS.params();
    RS.Nav.renderChrome({ variant: 'home' });
    var site = RS.esc(RS.Nav.siteName());
    var bug = (global.SITE_CONFIG && global.SITE_CONFIG.links && global.SITE_CONFIG.links.reportBug) || '';
    var pages = {
      contact: ['Contact', '<p>Questions, suggestions or cast data for a season? Reach out through the community links in the top navigation once they are set up in <code>data/site.js</code>.</p>'],
      disclaimer: ['Disclaimer', '<p>' + site + ' is an unofficial fan-made simulator. It is not affiliated with, endorsed by, or connected to any television network, production company or show. Show names are used only to describe the fan simulations. All results are randomly generated and fictional.</p><p>Houseguest photos added through Edit Cast are loaded from the URLs you provide and are stored only in your own browser.</p>'],
      faq: ['FAQ', '<h3>How do I play?</h3><p>Pick a show, pick a season, then press <b>Proceed.</b> to move through each event. Click any unlocked week or event in the left sidebar to look back at it.</p>' +
        '<h3>Does my season get saved?</h3><p>Your place in every season is remembered automatically in this browser. Use <b>Save Season</b> to keep a copy you can return to from <b>Your Seasons</b>.</p>' +
        '<h3>Can I open a season on another device or share it?</h3><p>Yes. After you save, you get a <b>season code</b> to copy and a <b>season file</b> to download. Paste the code, or open the file, in <b>Load Season</b> on any device. A code rebuilds the season, so after a simulator update it may play out a little differently. A file always shows the season exactly as it was.</p>' +
        '<h3>Can I use my own cast?</h3><p>Yes. Use <b>Edit Cast</b> to change names, add or remove houseguests and paste photo URLs. <b>Random Cast</b> draws a new cast from the cast pool.</p>' +
        '<h3>Why are some houseguests placeholders?</h3><p>Season casts are being added one season at a time. Until a season\'s cast is added, numbered placeholder houseguests are used.</p>'],
      bug: ['Report Bug', bug ? '<p>Please report bugs here: <a href="' + RS.esc(bug) + '" target="_blank" rel="noopener">' + RS.esc(bug) + '</a></p>' :
        '<p>Bug reporting has not been set up yet. The site owner can add a link (for example a GitHub Issues page) in <code>data/site.js</code> under <code>links.reportBug</code>.</p>']
    };
    var pg = pages[p.page] || pages.faq;
    doc.title = pg[0] + ' — ' + RS.Nav.siteName();
    doc.getElementById('main').innerHTML = '<div class="title-stack"><div class="title-box">' + site + '</div><div class="title-box">' + pg[0] + '</div></div>' +
      '<div class="info-body">' + pg[1] + '</div><p style="text-align:center;margin-top:20px"><a href="index.html">Home</a></p>';
  };
})(window);
