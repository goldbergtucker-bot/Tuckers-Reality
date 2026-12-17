/* ==========================================================================
   season-share.js — season codes and season files.

   A season CODE is a short line of text holding the season's recipe (seed,
   cast, rules, relationships, settings). Pasting it into Load Season rebuilds
   the season on any device. It records the simulator version that made it,
   because an engine update can make the same recipe play out differently.

   A season FILE holds the recipe AND the whole finished season, so opening it
   always shows exactly the same season, whatever the simulator version.
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};
  var CODE_PREFIX = 'TR1-';      // compressed code
  var PLAIN_PREFIX = 'TR0-';     // fallback for browsers without CompressionStream
  var FILE_FORMAT = 'tuckers-reality-season';

  /* ---------- base64url ---------- */
  function bytesToB64(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return global.btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64ToBytes(b64) {
    b64 = b64.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    var s = global.atob(b64), out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  function streamBytes(bytes, stream) {
    var res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
    return res.arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }
  var canZip = typeof global.CompressionStream === 'function' && typeof global.DecompressionStream === 'function';

  /* ---------- season codes ---------- */
  // the recipe that goes into a code: just enough to rebuild the season
  function recipe(save) {
    var r = { v: 1, ev: save.engineVersion || null, show: save.show, season: save.season, title: save.title, seed: save.seed,
      cs: save.castSource, o: save.options || {}, t: save.toggles || { logic: true, events: true }, view: save.view || 0 };
    if (save.castSource === 'custom') r.cast = save.cast;
    if (save.socialSource === 'custom') r.social = save.social;
    return r;
  }
  function fromRecipe(r) {
    return { show: r.show, season: r.season, title: r.title, seed: r.seed, engineVersion: r.ev || null,
      castSource: r.cs || 'default', cast: r.cast || null, options: r.o || {}, toggles: r.t || { logic: true, events: true },
      socialSource: r.social ? 'custom' : 'season', social: r.social || null, view: r.view || 0, revealed: r.view || 0 };
  }
  function encodeCode(save) {
    var json = JSON.stringify(recipe(save));
    var bytes = new TextEncoder().encode(json);
    if (!canZip) return Promise.resolve(PLAIN_PREFIX + bytesToB64(bytes));
    return streamBytes(bytes, new global.CompressionStream('deflate-raw')).then(function (z) { return CODE_PREFIX + bytesToB64(z); });
  }
  function decodeCode(code) {
    code = String(code || '').replace(/\s+/g, '');
    return Promise.resolve().then(function () {
      var zipped = code.indexOf(CODE_PREFIX) === 0, plain = code.indexOf(PLAIN_PREFIX) === 0;
      if (!zipped && !plain) throw new Error('That isn\'t a Tuckers Reality season code. Codes start with "TR1-".');
      var bytes = b64ToBytes(code.slice(4));
      if (plain) return bytes;
      if (!canZip) throw new Error('This browser can\'t open compressed season codes. Try a newer browser, or use a season file.');
      return streamBytes(bytes, new global.DecompressionStream('deflate-raw'));
    }).then(function (bytes) {
      var r;
      try { r = JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { throw new Error('That season code is damaged or incomplete. Make sure you copied all of it.'); }
      if (!r || !r.season || !r.seed) throw new Error('That season code is damaged or incomplete. Make sure you copied all of it.');
      return fromRecipe(r);
    }, function (e) {
      if (/season code|browser/.test(e.message)) throw e;
      throw new Error('That season code is damaged or incomplete. Make sure you copied all of it.');
    });
  }

  /* ---------- season results (for files) ----------
     A result mentions the same houseguest objects in many places, and the pages compare them by identity
     (round.hoh === houseguest). Each houseguest is written once; every other mention becomes {"$h": id}. */
  function packResult(result) {
    var isHg = {};
    result.houseguests.forEach(function (h) { isHg[h.id] = h; });
    function walk(v) {
      if (!v || typeof v !== 'object') return v;
      if (v.id && isHg[v.id] === v) return { $h: v.id };
      if (Array.isArray(v)) return v.map(walk);
      var o = {};
      Object.keys(v).forEach(function (k) { o[k] = walk(v[k]); });
      return o;
    }
    var out = {};
    Object.keys(result).forEach(function (k) {
      if (k === 'byId') return;   // rebuilt on load
      if (k === 'houseguests') {
        out.houseguests = result.houseguests.map(function (h) {
          var o = {};
          Object.keys(h).forEach(function (f) { o[f] = walk(h[f]); });
          return o;
        });
      } else out[k] = walk(result[k]);
    });
    return out;
  }
  function unpackResult(packed) {
    var byId = {};
    packed.houseguests.forEach(function (h) { byId[h.id] = h; });
    function walk(v) {
      if (!v || typeof v !== 'object') return v;
      if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) v[i] = walk(v[i]); return v; }
      if (v.$h !== undefined && Object.keys(v).length === 1) {
        if (!byId[v.$h]) throw new Error('missing houseguest ' + v.$h);
        return byId[v.$h];
      }
      Object.keys(v).forEach(function (k) { v[k] = walk(v[k]); });
      return v;
    }
    packed.houseguests.forEach(function (h) { Object.keys(h).forEach(function (f) { h[f] = walk(h[f]); }); });
    Object.keys(packed).forEach(function (k) { if (k !== 'houseguests') packed[k] = walk(packed[k]); });
    packed.byId = byId;
    return packed;
  }

  /* ---------- season files ---------- */
  function fileText(save, result) {
    return JSON.stringify({ format: FILE_FORMAT, version: 1, savedAt: save.savedAt || new Date().toISOString(),
      recipe: recipe(save), result: packResult(result) });
  }
  function readFile(text) {
    var d;
    try { d = JSON.parse(text); } catch (e) { throw new Error('That file isn\'t a Tuckers Reality season file.'); }
    if (!d || d.format !== FILE_FORMAT || !d.recipe || !d.result) throw new Error('That file isn\'t a Tuckers Reality season file.');
    var save = fromRecipe(d.recipe);
    save.savedAt = d.savedAt;
    var result;
    try { result = unpackResult(d.result); } catch (e) { throw new Error('That season file is damaged and can\'t be opened.'); }
    if (!result.events || !result.events.length || !result.houseguests) throw new Error('That season file is damaged and can\'t be opened.');
    return { save: save, result: result };
  }
  function fileName(title, savedAt) {
    var d = savedAt ? new Date(savedAt) : new Date();
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var stamp = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + pad(d.getMinutes());
    return String(title || 'Season').replace(/[^A-Za-z0-9 _.-]+/g, '') + ' ' + stamp + '.json';
  }

  /* ---------- browser helpers ---------- */
  function download(name, text) {
    var doc = global.document, blob = new Blob([text], { type: 'application/json' });
    var url = URL.createObjectURL(blob), a = doc.createElement('a');
    a.href = url; a.download = name; a.style.display = 'none';
    doc.body.appendChild(a); a.click();
    setTimeout(function () { doc.body.removeChild(a); URL.revokeObjectURL(url); }, 1000);
  }
  function copy(text, fallbackEl) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      return global.navigator.clipboard.writeText(text).then(function () { return true; }, function () { return oldCopy(); });
    }
    return Promise.resolve(oldCopy());
    function oldCopy() {
      if (!fallbackEl) return false;
      fallbackEl.focus(); fallbackEl.select();
      try { return global.document.execCommand('copy'); } catch (e) { return false; }
    }
  }

  RS.SeasonShare = {
    encodeCode: encodeCode, decodeCode: decodeCode,
    packResult: packResult, unpackResult: unpackResult,
    fileText: fileText, readFile: readFile, fileName: fileName,
    download: download, copy: copy
  };
})(window);
