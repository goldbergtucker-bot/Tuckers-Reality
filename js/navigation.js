/* ==========================================================================
   navigation.js — the shared page chrome: top nav bar, right-hand sidebar
   (logo, news, menus) and the site display settings (Hide News, Change
   Sides, Change Background, Dark Mode), which persist in localStorage.
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};
  var doc = global.document;
  var esc = function (s) { return RS.esc(s); };
  var BACKGROUNDS = ['', 'bg-dark', 'bg-slate', 'bg-tan'];

  function site() { return global.SITE_CONFIG || { name: 'RealitySim', links: {}, news: [] }; }

  /* ---------------- display settings ---------------- */
  var Settings = {
    get: function () {
      return RS.Storage.get('settings', { hideNews: false, swapSides: false, bg: 0, dark: false });
    },
    save: function (s) { RS.Storage.set('settings', s); Settings.apply(); },
    apply: function () {
      var s = Settings.get(), b = doc.body;
      b.classList.toggle('news-hidden', !!s.hideNews);
      b.classList.toggle('sides-swapped', !!s.swapSides);
      b.classList.toggle('dark-mode', !!s.dark);
      BACKGROUNDS.forEach(function (c) { if (c) b.classList.remove(c); });
      if (BACKGROUNDS[s.bg]) b.classList.add(BACKGROUNDS[s.bg]);
      var hn = doc.querySelectorAll('[data-setting="hideNews"]');
      for (var i = 0; i < hn.length; i++) hn[i].textContent = s.hideNews ? 'Show News' : 'Hide News';
      var dm = doc.querySelectorAll('[data-setting="dark"]');
      for (var j = 0; j < dm.length; j++) dm[j].textContent = s.dark ? 'Disable Dark Mode' : 'Enable Dark Mode';
    },
    toggle: function (key) {
      var s = Settings.get();
      if (key === 'bg') s.bg = (s.bg + 1) % BACKGROUNDS.length;
      else s[key] = !s[key];
      Settings.save(s);
    }
  };

  /* ---------------- link helpers ---------------- */
  function extLink(label, url, icon) {
    var ic = icon ? '<img class="icon" src="assets/icons/' + icon + '.svg" alt="">' : '';
    if (!url) return '<span class="nav-item disabled" title="Link not set up yet (data/site.js)">' + ic + esc(label) + '</span>';
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + ic + esc(label) + '</a>';
  }

  function topNav(variant, simActions) {
    var L = site().links || {};
    var community = extLink('Blog', L.blog, 'blog') + extLink('Discord', L.discord, 'discord') + extLink('Subreddit', L.subreddit, 'subreddit');
    if (variant === 'sim') {
      return '<nav class="topnav"><div class="links">' +
        '<a data-sim-action="resim">Re-Simulate</a>' +
        '<a data-sim-action="editcast">Edit Cast</a>' +
        '<a data-sim-action="randomcast">Random Cast</a>' +
        community +
        '<a href="' + esc(simActions && simActions.seasonsHref || 'index.html') + '">Seasons</a>' +
        '</div></nav>';
    }
    return '<nav class="topnav"><a class="brand" href="index.html">' + esc(site().name) + '</a><div class="links">' +
      '<a href="info.html?page=contact">Contact</a>' +
      '<a href="info.html?page=disclaimer">Disclaimer</a>' +
      '<a href="info.html?page=faq">FAQ</a>' +
      community +
      '<a href="index.html">Home</a></div></nav>';
  }

  function logoPanel() {
    var s = site();
    var inner = s.logoImage
      ? '<img src="' + esc(s.logoImage) + '" alt="' + esc(s.name) + '">'
      : '<span class="site-logo-text">' + esc(s.name) + '</span>';
    return '<a class="panel logo-panel" href="index.html">' + inner + '</a>';
  }

  function newsPanel() {
    // only the newest few stories are shown (newsLimit in data/site.js, 6 by default), so the oldest drop off as new ones are added
    var limit = site().newsLimit > 0 ? site().newsLimit : 6;
    var news = (site().news || []).slice(0, limit);
    if (!news.length) return '';
    return '<div class="panel news-panel">' + news.map(function (n) {
      return '<div class="news-item"><span class="date">' + esc(n.date) + ' News:</span>' +
        '<a href="' + esc(n.href || '#') + '">' + esc(n.text) + '</a></div>';
    }).join('') + '</div>';
  }

  function settingsLinks() {
    return '<a data-setting="hideNews">Hide News</a>' +
      '<a data-setting="swapSides">Change Sides</a>' +
      '<a data-setting="bg">Change Background</a>' +
      '<a data-setting="dark">Enable Dark Mode</a>';
  }

  function rightSidebar(variant, extraPanels) {
    var html = logoPanel() + newsPanel();
    if (variant === 'sim') {
      html += (extraPanels || '');
      html += '<div class="panel menu-panel">' +
        '<a href="info.html?page=contact">Contact</a>' +
        '<a href="info.html?page=disclaimer">Disclaimer</a>' +
        '<a href="info.html?page=faq">FAQ</a>' +
        '<a href="info.html?page=bug">Report Bug</a>' +
        settingsLinks() + '</div><div class="panel thin-panel"></div>';
    } else {
      html += '<div class="panel menu-panel">' + settingsLinks() + '</div>';
    }
    return html;
  }

  var Nav = {
    siteName: function () { return site().name; },
    Settings: Settings,
    /* opts: { variant: 'home' | 'sim', rightExtra: html, seasonsHref } */
    renderChrome: function (opts) {
      opts = opts || {};
      var nav = doc.getElementById('topnav');
      var right = doc.getElementById('right-col');
      if (nav) nav.outerHTML = topNav(opts.variant, opts);
      if (right) right.innerHTML = rightSidebar(opts.variant, opts.rightExtra);
      Settings.apply();
    },
    topNavHtml: topNav
  };

  doc.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-setting]') : null;
    if (!t) return;
    e.preventDefault();
    Settings.toggle(t.getAttribute('data-setting'));
  });

  // apply saved display settings as early as possible
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', Settings.apply);
  else Settings.apply();

  RS.Nav = Nav;
})(window);
