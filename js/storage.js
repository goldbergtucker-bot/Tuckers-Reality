/* ==========================================================================
   storage.js — small, failure-safe wrapper around localStorage.
   Everything is namespaced under "rsim." so it never collides with other
   sites on the same GitHub Pages domain.
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};
  var PREFIX = 'rsim.';
  var memory = {};               // fallback when localStorage is blocked (private mode etc.)

  function raw() {
    try { var t = '__rsim_test'; global.localStorage.setItem(t, '1'); global.localStorage.removeItem(t); return global.localStorage; }
    catch (e) { return null; }
  }
  var ls = raw();

  var Storage = {
    available: !!ls,
    get: function (key, fallback) {
      var v;
      try { v = ls ? ls.getItem(PREFIX + key) : memory[key]; } catch (e) { v = null; }
      if (v === null || v === undefined) return fallback;
      try { return JSON.parse(v); } catch (e) { return fallback; }
    },
    set: function (key, value) {
      var s = JSON.stringify(value);
      try { if (ls) ls.setItem(PREFIX + key, s); else memory[key] = s; return true; }
      catch (e) { memory[key] = s; return false; }
    },
    remove: function (key) {
      try { if (ls) ls.removeItem(PREFIX + key); } catch (e) { /* ignore */ }
      delete memory[key];
    },

    /* ---- saved seasons ("Save Season" / "Your Seasons") ---- */
    listSaves: function () { return Storage.get('saves', []); },
    // returns the save, or null if the browser refused to store it (storage full or blocked).
    // Storage.lastDropped says how many of the oldest saves were removed to stay under the limit.
    addSave: function (save) {
      var saves = Storage.listSaves();
      save.id = 's' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
      save.savedAt = new Date().toISOString();
      saves.unshift(save);
      Storage.lastDropped = Math.max(0, saves.length - Storage.MAX_SAVES);
      if (saves.length > Storage.MAX_SAVES) saves.length = Storage.MAX_SAVES;
      return Storage.set('saves', saves) && ls ? save : null;
    },
    MAX_SAVES: 60,
    lastDropped: 0,
    getSave: function (id) {
      return Storage.listSaves().filter(function (s) { return s.id === id; })[0] || null;
    },
    deleteSave: function (id) {
      Storage.set('saves', Storage.listSaves().filter(function (s) { return s.id !== id; }));
    }
  };

  RS.Storage = Storage;
})(window);
