/* ==========================================================================
   cast-editor.js — the Edit Cast screen. Lets players rename houseguests,
   add/remove houseguests and set photo URLs. Show-agnostic: any simulator
   can reuse it by passing its own callbacks.
   ========================================================================== */
(function (global) {
  'use strict';
  var RS = global.RealitySim = global.RealitySim || {};
  var esc = function (s) { return RS.esc(s); };

  /* Only allow web URLs, image data URLs and relative paths inside the site. */
  function cleanPhoto(url) {
    url = String(url || '').trim();
    if (!url) return '';
    if (/^https?:\/\//i.test(url)) return url;
    if (/^data:image\//i.test(url)) return url;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(url) && url.indexOf('//') !== 0) return url; // relative path
    return null; // anything else (javascript:, file:, etc.) is rejected
  }

  var CastEditor = {
    cleanPhoto: cleanPhoto,
    /*
     * opts: { cast, min, max, onSave(cast), onCancel(), onDefault() }
     */
    render: function (el, opts) {
      var rows = opts.cast.map(function (c) { return { first: c.first, last: c.last, photo: c.photo || '', gender: c.gender || '', nick: c.nick || '', origFirst: c.first, origLast: c.last }; });
      var min = opts.min || 4, max = opts.max || 24, specials = opts.specials || [];

      function rowHtml(r, i) {
        var fb = RS.placeholderPhoto(r.first, r.last);
        return '<tr data-i="' + i + '">' +
          '<td class="slot-no"' + (specials[i] ? ' title="' + esc(specials[i]) + '"' : '') + '>' + (i + 1) + (specials[i] ? '*' : '') + '</td>' +
          '<td><img class="thumb" src="' + esc(cleanPhoto(r.photo) || fb) + '" data-fallback="' + esc(fb) + '" alt=""></td>' +
          '<td><input class="name" type="text" data-f="first" value="' + esc(r.first) + '" placeholder="First" maxlength="30"></td>' +
          '<td><input class="name" type="text" data-f="last" value="' + esc(r.last) + '" placeholder="Last" maxlength="30">' +
          (specials[i] ? '<div class="slot-special">' + esc(specials[i]) + '</div>' : '') + '</td>' +
          '<td><input class="url" type="url" data-f="photo" value="' + esc(r.photo) + '" placeholder="Photo URL (optional)"></td>' +
          '<td><select data-f="gender" title="Pronouns">' +
          [['m', 'He'], ['f', 'She'], ['', 'They']].map(function (o) { return '<option value="' + o[0] + '"' + ((r.gender || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') +
          '</select></td>' +
          '<td>' + (rows.length > min ? '<a class="row-btn" data-remove="' + i + '" title="Remove">&times;</a>' : '') + '</td></tr>';
      }

      function draw(err) {
        el.innerHTML = '<div class="editor">' +
          '<p class="help">Change names, choose pronouns, paste a photo URL (or a path to an image in your site, e.g. <i>assets/big-brother/seasons/bb21/name.jpg</i>), and add or remove houseguests (' + min + '–' + max + '). ' +
          'Saving starts a new simulation with this cast. Your cast is stored in this browser only.</p>' +
          (err ? '<p class="error">' + esc(err) + '</p>' : '') +
          '<table>' + rows.map(rowHtml).join('') + '</table>' +
          (specials.some(Boolean) ? '<p class="help">* Special houseguest (returning player or twist). The twist stays with that slot even if you change the name.</p>' : '') +
          '<div class="actions">' +
          (rows.length < max ? '<a data-act="add">Add Houseguest</a> | ' : '') +
          '<a data-act="save">Save Cast &amp; Re-Simulate</a><br>' +
          '<a data-act="default">Use Default Cast</a> | <a data-act="cancel">Cancel</a></div></div>';
      }

      function readInputs() {
        var inputs = el.querySelectorAll('input[data-f],select[data-f]');
        for (var i = 0; i < inputs.length; i++) {
          var tr = inputs[i].closest('tr');
          rows[Number(tr.getAttribute('data-i'))][inputs[i].getAttribute('data-f')] = inputs[i].value;
        }
      }

      el.onchange = function (e) {
        var sel = e.target;
        if (sel.tagName === 'SELECT' && sel.getAttribute('data-f')) rows[Number(sel.closest('tr').getAttribute('data-i'))].gender = sel.value;
      };
      el.oninput = function (e) {
        var inp = e.target;
        if (!inp.getAttribute || !inp.getAttribute('data-f') || inp.tagName === 'SELECT') return;
        var tr = inp.closest('tr'), i = Number(tr.getAttribute('data-i'));
        rows[i][inp.getAttribute('data-f')] = inp.value;
        var img = tr.querySelector('img.thumb'), fb = RS.placeholderPhoto(rows[i].first, rows[i].last);
        img.setAttribute('data-fallback', fb);
        img.src = cleanPhoto(rows[i].photo) || fb;
      };
      el.onclick = function (e) {
        var t = e.target.closest ? e.target.closest('[data-act],[data-remove]') : null;
        if (!t) return;
        e.preventDefault();
        readInputs();
        if (t.hasAttribute('data-remove')) { rows.splice(Number(t.getAttribute('data-remove')), 1); return draw(); }
        var act = t.getAttribute('data-act');
        if (act === 'add') { rows.push({ first: 'Houseguest', last: String(rows.length + 1), photo: '' }); return draw(); }
        if (act === 'cancel') return opts.onCancel();
        if (act === 'default') return opts.onDefault();
        if (act === 'save') {
          var out = [], seen = {};
          for (var i = 0; i < rows.length; i++) {
            var f = rows[i].first.trim(), l = rows[i].last.trim();
            if (!f) return draw('Houseguest ' + (i + 1) + ' needs a first name.');
            var key = (f + ' ' + l).toLowerCase();
            if (seen[key]) return draw('Two houseguests are both named "' + f + ' ' + l + '". Names must be different.');
            seen[key] = 1;
            var ph = cleanPhoto(rows[i].photo);
            if (ph === null) return draw('The photo for ' + f + ' must be a web address (https://...) or a path inside your site.');
            var keepNick = rows[i].nick && f === rows[i].origFirst && l === rows[i].origLast;   // a nickname only stays if the name wasn't changed
            out.push(keepNick ? { first: f, last: l, photo: ph, gender: rows[i].gender || '', nick: rows[i].nick } : { first: f, last: l, photo: ph, gender: rows[i].gender || '' });
          }
          if (out.length < min || out.length > max) return draw('A cast needs between ' + min + ' and ' + max + ' houseguests.');
          return opts.onSave(out);
        }
      };
      draw();
    }
  };

  RS.CastEditor = CastEditor;
})(window);
