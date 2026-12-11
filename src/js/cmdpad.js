/* ==========================================================================
   AEON COMPONENT UI KIT / js / cmdpad
   The command pad's behaviour. Nothing here is styling - every state it sets
   is an attribute or a class the stylesheet already knows about, so the
   component still reads correctly with JavaScript off (it just stops
   responding, and shows the 0.50 lot the markup was drawn with).

   Three behaviours, in order of how much they matter:

   1. A LOG SCALE. 0.01 to 10 across 1000 positions. Linear travel would put
      0.05 lots on one pixel and spend nine tenths of the slider between 1
      and 10, which is the wrong shape for a quantity people think about in
      ratios. Position and lots convert both ways; the snapping is 0.01 below
      one lot and 0.1 above it, so the value the broker receives is always a
      size a broker accepts.

   2. ONE LOT PER ARROW KEY. Left/Right on a native range move one position,
      which at the bottom of the scale is 0.0009 lots - a keypress that
      changes nothing. All four arrows move the snapped increment instead.

   3. A PRE-TRADE CHECK, not a post-trade error. Notional against the cap and
      required margin against free margin, evaluated on every change, before
      anything can be pressed. A rejected size disables the side buttons,
      marks the field aria-invalid, prints the reason next to the number and
      emits `aeon:cmdpad:reject` - the event the telemetry log subscribes to
      when P4 lands.
   ========================================================================== */

(function () {
  'use strict';

  var MIN = 0.01;
  var MAX = 10;
  var POS = 1000;                       /* slider positions across the scale */
  var SPAN = Math.log(MAX / MIN);       /* exactly three decades            */

  function posToLots(p) {
    return MIN * Math.exp(SPAN * (p / POS));
  }
  function lotsToPos(l) {
    if (l <= MIN) return 0;
    if (l >= MAX) return POS;
    return Math.round(POS * Math.log(l / MIN) / SPAN);
  }
  /* below one lot the market trades in 0.01; above it, in 0.1 */
  function snap(l) {
    l = Math.min(MAX, Math.max(MIN, l));
    return l < 1 ? Math.round(l * 100) / 100 : Math.round(l * 10) / 10;
  }
  function step(l) {
    return l < 1 ? 0.01 : 0.1;
  }
  function money(n) {
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function init(root) {
    if (!root || root.__cmdpad) return root && root.__cmdpad;

    var d = root.dataset;
    var price    = parseFloat(d.price) || 0;
    var spread   = parseFloat(d.spread) || 0;
    var contract = parseFloat(d.contract) || 100000;
    var leverage = parseFloat(d.leverage) || 30;
    var cap      = parseFloat(d.cap) || Infinity;
    var free     = parseFloat(d.free) || Infinity;
    var feeRate  = parseFloat(d.fee) || 0.0001;

    /* the footer cells are panel-level, so they sit outside .cmdpad: the
       panel is the scope for anything the ticket reports about itself */
    var scope    = root.closest('.panel') || root;

    var range    = root.querySelector('[data-cmdpad-range]');
    var fill     = root.querySelector('[data-cmdpad-fill]');
    var lotsEl   = root.querySelector('[data-cmdpad-lots]');
    var pxEls    = root.querySelectorAll('[data-cmdpad-px]');
    var err      = root.querySelector('.cmdpad__err');
    var sides    = root.querySelectorAll('.cmdpad__b');
    var commit   = root.querySelector('.cmdpad__commit');
    var armBtn   = root.querySelector('[data-arm-close]');
    var nEl      = scope.querySelector('[data-cmdpad-notional]');
    var mEl      = scope.querySelector('[data-cmdpad-margin]');
    var fEl      = scope.querySelector('[data-cmdpad-fee]');

    if (!range) return null;

    /* the markup states the size it was drawn with; the slider position is
       derived from it, not the other way round, so the two can never disagree
       on first paint (a slider is a ratio, a lot size is a quantity) */
    var lots = snap(parseFloat(d.lots) || posToLots(parseFloat(range.value) || 0));
    var armTimer = null;
    var armLabel = armBtn ? armBtn.textContent.trim() : '';
    var panel = root.closest('.panel');

    /* ---- the render ---------------------------------------------------- */
    function render(next) {
      lots = snap(next);

      var pos = lotsToPos(lots);
      var pct = (pos / POS) * 100;
      var notional = lots * contract * price;
      var margin = notional / leverage;
      var fee = notional * feeRate;

      range.value = String(pos);
      range.setAttribute('aria-valuetext', lots.toFixed(2) + ' lots');
      if (fill) fill.style.setProperty('--p', pct.toFixed(2) + '%');

      if (lotsEl) lotsEl.textContent = lots.toFixed(2);
      /* the two buttons quote the two sides of the book, not the same number
         twice: the operator is choosing between the bid and the ask */
      for (var i = 0; i < pxEls.length; i++) {
        var el = pxEls[i];
        var px = el.dataset.side === 'sell' ? price - spread : price;
        el.textContent = px.toFixed(5) + ' \u00b7 ' + lots.toFixed(2) + ' LOT';
      }
      if (nEl) nEl.textContent = money(notional);
      if (mEl) mEl.textContent = money(margin);
      if (fEl) fEl.textContent = money(fee);

      /* ---- pre-trade check -------------------------------------------- */
      var overCap = notional > cap;
      var overMargin = margin > free;
      var bad = overCap || overMargin;

      root.classList.toggle('cmdpad--reject', bad);
      range.setAttribute('aria-invalid', String(bad));
      for (var j = 0; j < sides.length; j++) sides[j].disabled = bad;

      if (err) {
        err.hidden = !bad;
        if (bad) {
          var msg = overCap
            ? '\u25b2 NOTIONAL ' + money(notional) + ' > CAP ' + money(cap) + ' \u00b7 ORDER BLOCKED'
            : '\u25b2 MARGIN ' + money(margin) + ' > FREE ' + money(free) + ' \u00b7 ORDER BLOCKED';
          err.textContent = msg;
          err.title = msg;
        } else {
          err.title = '';
        }
      }

      root.dispatchEvent(new CustomEvent(bad ? 'aeon:cmdpad:reject' : 'aeon:cmdpad:accept', {
        bubbles: true,
        detail: { lots: lots, notional: notional, margin: margin, fee: fee, reason: overCap ? 'cap' : overMargin ? 'margin' : null }
      }));

      return { lots: lots, notional: notional, margin: margin, fee: fee, rejected: bad };
    }

    /* ---- input --------------------------------------------------------- */
    range.addEventListener('input', function () {
      render(posToLots(parseFloat(range.value)));
    });

    /* four arrows, one lot. A range that steps by position is a range that
       cannot be driven from the keyboard at this scale: one position is
       0.0009 lots at the bottom, so the key would do nothing. */
    range.addEventListener('keydown', function (e) {
      var dir = 0;
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') dir = 1;
      else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') dir = -1;
      if (!dir) return;
      e.preventDefault();
      render(lots + dir * step(lots));
    });

    /* ---- side ---------------------------------------------------------- */
    for (var s = 0; s < sides.length; s++) {
      sides[s].addEventListener('click', function () {
        for (var k = 0; k < sides.length; k++) {
          sides[k].setAttribute('aria-pressed', String(sides[k] === this));
        }
        root.dataset.side = this.dataset.side;
      });
    }

    /* ---- armed close ---------------------------------------------------
       Two steps, three seconds, and the count and P&L of the affected set on
       the button. The siblings are hidden while armed (CSS), so the only
       target left on screen is the one that will fire.
       -------------------------------------------------------------------- */
    function disarm() {
      clearTimeout(armTimer);
      if (!armBtn) return;
      armBtn.classList.remove('is-armed');
      armBtn.setAttribute('aria-pressed', 'false');
      armBtn.textContent = armLabel;
      if (commit) commit.classList.remove('is-arming');
      if (panel) panel.classList.remove('panel--armed');
    }

    if (armBtn) {
      armBtn.addEventListener('click', function () {
        if (armBtn.classList.contains('is-armed')) {
          var count = armBtn.dataset.count || '0';
          var pnl = armBtn.dataset.pnl || '0.00';
          disarm();
          if (window.AEON && AEON.toast) {
            AEON.toast('down', 'CLOSE ALL dispatched', count + ' positions \u00b7 ' + pnl);
          }
          root.dispatchEvent(new CustomEvent('aeon:cmdpad:close-all', {
            bubbles: true, detail: { count: parseInt(count, 10), pnl: parseFloat(pnl) }
          }));
          return;
        }
        clearTimeout(armTimer);
        armBtn.classList.add('is-armed');
        armBtn.setAttribute('aria-pressed', 'true');
        armBtn.textContent = 'CONFIRM \u00b7 ' + (armBtn.dataset.count || '0') + ' POS \u00b7 ' + (armBtn.dataset.pnl || '0.00');
        if (commit) commit.classList.add('is-arming');
        if (panel) panel.classList.add('panel--armed');
        armTimer = setTimeout(disarm, 3000);
      });
    }

    /* ---- non-destructive closes --------------------------------------- */
    root.querySelectorAll('[data-close]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.AEON && AEON.toast) {
          AEON.toast('info', 'CLOSE ' + b.dataset.close.toUpperCase(), 'Position queued for market close.');
        }
      });
    });

    root.__cmdpad = {
      render: render,
      get lots() { return lots; },
      get rejected() { return root.classList.contains('cmdpad--reject'); }
    };

    render(lots);
    return root.__cmdpad;
  }

  function boot() {
    document.querySelectorAll('[data-cmdpad]').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  if (window.AEON) AEON.cmdpad = init;
})();
