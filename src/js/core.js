/* ==========================================================================
   AEON COMPONENT UI KIT / js / core
   Headless-ish controllers. No framework, no dependencies, no build.
   Every state lives on a data-* attribute or aria-* attribute so the CSS
   never depends on JS internals.
   ========================================================================== */

window.AEON = (function () {
  'use strict';

  var api = {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------------------------------------------------------- toast */
  var zone = null;

  function toast(kind, title, sub, ms) {
    if (!zone) {
      zone = $('.toast-zone');
      if (!zone) {
        zone = document.createElement('div');
        zone.className = 'toast-zone';
        document.body.appendChild(zone);
      }
    }
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' toast--' + kind : '');
    el.innerHTML =
      '<div><div class="t"></div><div class="s"></div></div>' +
      '<button class="x" aria-label="Dismiss">&#215;</button>';
    el.querySelector('.t').textContent = title;
    el.querySelector('.s').textContent = sub || '';

    zone.appendChild(el);
    while (zone.children.length > 3) { zone.removeChild(zone.firstChild); }

    var kill = function () {
      if (el.classList.contains('out')) return;
      el.classList.add('out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    };
    el.querySelector('.x').addEventListener('click', kill);
    setTimeout(kill, ms || 4200);
    return el;
  }

  /* ---------------------------------------------------------------- modal */
  var lastFocus = null;

  function openOverlay(veil, focusTarget) {
    lastFocus = document.activeElement;
    veil.classList.add('open');
    veil.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      var t = focusTarget || $('[autofocus]', veil) || $('button, input', veil);
      if (t) t.focus();
    }, 20);
  }

  function closeOverlay(veil) {
    if (!veil || !veil.classList.contains('open')) return;
    veil.classList.remove('open');
    veil.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function trapFocus(veil, e) {
    var f = $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', veil)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------- palette */
  function initPalette(veil) {
    if (!veil) return {};
    var input = $('input', veil);
    var list = $('.palette-list', veil);
    var items = $$('.palette-item', veil);
    var idx = 0;

    function visible() {
      return items.filter(function (i) { return !i.hidden; });
    }

    function paint() {
      var v = visible();
      items.forEach(function (i) { i.setAttribute('aria-selected', 'false'); });
      if (v[idx]) {
        v[idx].setAttribute('aria-selected', 'true');
        var r = v[idx].getBoundingClientRect();
        var lr = list.getBoundingClientRect();
        if (r.top < lr.top) list.scrollTop -= (lr.top - r.top) + 4;
        if (r.bottom > lr.bottom) list.scrollTop += (r.bottom - lr.bottom) + 4;
      }
    }

    function filter(q) {
      q = q.trim().toLowerCase();
      items.forEach(function (i) {
        i.hidden = q !== '' && i.dataset.label.toLowerCase().indexOf(q) === -1;
      });
      idx = 0;
      paint();
    }

    function open() {
      input.value = '';
      filter('');
      openOverlay(veil, input);
    }

    input.addEventListener('input', function () { filter(input.value); });

    input.addEventListener('keydown', function (e) {
      var v = visible();
      if (e.key === 'ArrowDown') { e.preventDefault(); idx = Math.min(idx + 1, v.length - 1); paint(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); idx = Math.max(idx - 1, 0); paint(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (v[idx]) { v[idx].click(); }
      }
    });

    list.addEventListener('click', function (e) {
      var it = e.target.closest('.palette-item');
      if (it) {
        closeOverlay(veil);
        toast('info', it.dataset.label, 'Command dispatched.');
      }
    });

    return { open: open, close: function () { closeOverlay(veil); } };
  }

  /* ------------------------------------------------------- tabs / segment */
  function initTabs() {
    $$('[role="tablist"]').forEach(function (list) {
      var tabs = $$('[role="tab"]', list);
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) {
            var sel = t === tab;
            t.setAttribute('aria-selected', String(sel));
            var p = document.getElementById(t.getAttribute('aria-controls'));
            if (p) p.hidden = !sel;
          });
        });
      });
    });
  }

  function initSeg() {
    $$('.seg').forEach(function (seg) {
      $$('button', seg).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('button', seg).forEach(function (o) {
            o.setAttribute('aria-pressed', String(o === b));
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------ switchers
     One writer per piece of state. Skin is three-way, never a toggle:
     a binary toggle silently deletes the third skin the moment it fires.
     All of it persists, because an operator should not re-pick their skin
     every time the page reloads.
     ---------------------------------------------------------------------- */

  var STORE = {
    get: function (k, d) {
      try { return localStorage.getItem('aeon.' + k) || d; } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem('aeon.' + k, v); } catch (e) {}
    }
  };

  var SKINS = ['aeon', 'redshift', 'grayscale'];

  function initSwitchers() {
    var root = document.documentElement;

    /* --- skin: 3-way --- */
    function setSkin(name, announce) {
      if (SKINS.indexOf(name) === -1) name = 'aeon';
      root.setAttribute('data-skin', name);
      $$('[data-skin-set]').forEach(function (o) {
        o.setAttribute('aria-pressed', String(o.dataset.skinSet === name));
      });
      var lbl = $('.js-skin-name');
      if (lbl) lbl.textContent = name.toUpperCase();
      STORE.set('skin', name);
      if (announce) {
        var msg = {
          aeon:      ['info', 'AEON standard', 'Full spectrum restored.'],
          redshift:  ['warn', 'REDSHIFT engaged', 'Long-wavelength skin. Colour semantics collapse to luminance.'],
          grayscale: ['info', 'EXTREME GRAYSCALE', 'Hue removed. Direction is carried by glyph, weight and luminance.']
        }[name];
        toast(msg[0], msg[1], msg[2]);
      }
    }
    $$('[data-skin-set]').forEach(function (b) {
      b.addEventListener('click', function () { setSkin(b.dataset.skinSet, true); });
    });
    /* legacy binary control: cycles all three instead of flipping two */
    $$('[data-toggle-skin]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = SKINS.indexOf(root.getAttribute('data-skin') || 'aeon');
        setSkin(SKINS[(i + 1) % SKINS.length], true);
      });
    });

    /* --- density --- */
    function setDensity(v) {
      root.setAttribute('data-density', v);
      $$('[data-set-density]').forEach(function (o) {
        o.setAttribute('aria-pressed', String(o.dataset.setDensity === v));
      });
      STORE.set('density', v);
    }
    $$('[data-set-density]').forEach(function (b) {
      b.addEventListener('click', function () { setDensity(b.dataset.setDensity); });
    });

    /* --- scale --- */
    function setScale(v) {
      root.setAttribute('data-scale', v);
      $$('[data-set-scale]').forEach(function (o) {
        o.setAttribute('aria-pressed', String(o.dataset.setScale === v));
      });
      STORE.set('scale', v);
    }
    $$('[data-set-scale]').forEach(function (b) {
      b.addEventListener('click', function () { setScale(b.dataset.setScale); });
    });

    /* --- gutter: the space between panels --- */
    function setGutter(v) {
      root.setAttribute('data-gutter', v);
      $$('[data-set-gutter]').forEach(function (o) {
        o.setAttribute('aria-pressed', String(o.dataset.setGutter === v));
      });
      STORE.set('gutter', v);
    }
    $$('[data-set-gutter]').forEach(function (b) {
      b.addEventListener('click', function () { setGutter(b.dataset.setGutter); });
    });

    /* restore */
    setSkin(STORE.get('skin', 'aeon'), false);
    setDensity(STORE.get('density', 'ultra'));
    setScale(STORE.get('scale', '1'));
    setGutter(STORE.get('gutter', '8'));

    /* expose for the palette and for external callers */
    api.setSkin = setSkin;
    api.setDensity = setDensity;
    api.setScale = setScale;
    api.setGutter = setGutter;
  }

  /* --------------------------------------------------------------- armed
     Two-step confirm. Click arms, 2.5s window, click again fires. A modal
     is too slow for an action taken ten times a session; an instant button
     is too fast to be safe.
     -------------------------------------------------------------------- */
  var armedEl = null;
  var armedTimer = null;

  function disarm() {
    if (armedEl) {
      armedEl.classList.remove('is-armed');
      armedEl.textContent = armedEl.dataset.label;
      armedEl.setAttribute('aria-pressed', 'false');
    }
    armedEl = null;
    clearTimeout(armedTimer);
  }

  function initArmed() {
    $$('[data-armed]').forEach(function (btn) {
      if (!btn.dataset.label) btn.dataset.label = btn.textContent.trim();
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function (e) {
        if (armedEl === btn) {
          e.preventDefault();
          var label = btn.dataset.label;
          disarm();
          toast('down', label + ' fired', 'Armed action confirmed.');
          return;
        }
        e.preventDefault();
        disarm();
        armedEl = btn;
        btn.classList.add('is-armed');
        btn.textContent = 'CONFIRM';
        btn.setAttribute('aria-pressed', 'true');
        armedTimer = setTimeout(disarm, 2500);
      });
    });
  }

  /* --------------------------------------------------------------- views
     Six views, one page. State lives on <body data-view>, CSS does the
     hiding, so the lab still reads with JavaScript off (it just stays on
     whichever view the markup defaults to). Hash keeps it linkable.
     -------------------------------------------------------------------- */
  var VIEWS = ['console', 'components', 'patterns', 'tokens', 'spec', 'redesign'];

  function setView(name, push) {
    if (VIEWS.indexOf(name) === -1) name = 'console';
    document.body.setAttribute('data-view', name);
    $$('[data-view-target]').forEach(function (b) {
      var on = b.dataset.viewTarget === name;
      b.setAttribute('aria-current', on ? 'page' : 'false');
    });
    var crumb = $('[data-view-crumb]');
    if (crumb) crumb.textContent = name.toUpperCase();
    var i = VIEWS.indexOf(name);
    var meta = $('[data-view-meta]');
    if (meta) meta.textContent = '0' + (i + 1) + ' / 06';
    if (push !== false) {
      try { history.replaceState(null, '', '#' + name); } catch (e) {}
    }
  }

  function initViews() {
    $$('[data-view-target]').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.dataset.viewTarget, true); });
    });

    var hash = (location.hash || '').replace('#', '');
    setView(VIEWS.indexOf(hash) !== -1 ? hash : 'console', false);

    document.addEventListener('keydown', function (e) {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= VIEWS.length) {
        e.preventDefault();
        setView(VIEWS[n - 1], true);
      }
    });

    window.addEventListener('hashchange', function () {
      var h = (location.hash || '').replace('#', '');
      if (VIEWS.indexOf(h) !== -1) setView(h, false);
    });

    api.setView = setView;
  }

  /* --------------------------------------------------------------- clock */
  function initClock() {
    var utc = $$('[data-clock="utc"]');
    var off = $$('[data-clock="utc3"]');
    if (!utc.length && !off.length) return;

    function pad(n) { return n < 10 ? '0' + n : String(n); }

    function tick() {
      var d = new Date();
      var u =
        pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ':' + pad(d.getUTCSeconds());
      var l = new Date(d.getTime() + 3 * 3600 * 1000);
      var lo =
        pad(l.getUTCHours()) + ':' + pad(l.getUTCMinutes()) + ':' + pad(l.getUTCSeconds());
      utc.forEach(function (e) { e.textContent = u; });
      off.forEach(function (e) { e.textContent = lo; });
    }
    tick();
    setInterval(tick, 1000);
  }

  /* --------------------------------------------------------- row select */
  function initRowSelect() {
    $$('.tbl tbody').forEach(function (body) {
      body.addEventListener('click', function (e) {
        var tr = e.target.closest('tr');
        if (!tr) return;
        var single = tr.getAttribute('aria-selected') === 'true';
        $$('tr', body).forEach(function (r) { r.setAttribute('aria-selected', 'false'); });
        tr.setAttribute('aria-selected', String(!single));
      });
    });
  }

  /* -------------------------------------------------------------- helpers */
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (res) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;top:-999px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
      res();
    });
  }

  function initCopy() {
    $$('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        copy(b.dataset.copy).then(function () {
          toast('info', 'Copied', b.dataset.copy);
        });
      });
    });
  }

  /* ----------------------------------------------------------------- boot */
  function boot() {
    initTabs();
    initSeg();
    initSwitchers();
    initArmed();
    initViews();
    initClock();
    initRowSelect();
    initCopy();

    $$('.veil').forEach(function (v) {
      v.addEventListener('mousedown', function (e) {
        if (e.target === v) closeOverlay(v);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        $$('.veil.open').forEach(closeOverlay);
      }
      if (e.key === 'Tab') {
        var open = $('.veil.open');
        if (open) trapFocus(open, e);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  api.toast = toast;
  api.open = openOverlay;
  api.close = closeOverlay;
  api.palette = initPalette;
  api.copy = copy;
  return api;
})();
