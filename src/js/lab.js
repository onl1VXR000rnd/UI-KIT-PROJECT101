/* ==========================================================================
   AEON COMPONENT UI KIT / js / lab
   Demo wiring for the component lab. Nothing here is required by the kit.
   ========================================================================== */

(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------- palette */
  var pal = AEON.palette($('#palette'));

  $$('[data-open-palette]').forEach(function (b) {
    b.addEventListener('click', function () { pal.open(); });
  });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      pal.open();
    }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      pal.open();
    }
  });

  /* --------------------------------------------------------------- modal */
  var modal = $('#modal');
  var modalTitle = $('#modal-title');
  var modalBody = $('#modal-body');
  var modalConfirm = $('#modal-confirm');
  var modalBox = $('#modal-box');

  var COPY = {
    flatten: {
      title: 'Flatten all positions',
      body: 'This sends <b>market orders</b> for every open position at the current bid/ask. ' +
            'Estimated slippage is <b>0.04%</b>. Not reversible once filled.',
      cta: 'FLATTEN',
      armed: true
    },
    cancel: {
      title: 'Cancel all working orders',
      body: 'All <b>14</b> resting orders across 5 symbols will be pulled. ' +
            'Filled quantity is unaffected.',
      cta: 'CANCEL ALL',
      armed: false
    },
    boot: {
      title: 'Arm execution',
      body: 'Live execution requires a second confirmation per order. ' +
            'The ticket will take a <b>2px orange edge</b> while armed.',
      cta: 'ARM',
      armed: true
    }
  };

  function openModal(kind) {
    var c = COPY[kind] || COPY.cancel;
    modalTitle.textContent = c.title;
    modalBody.innerHTML = c.body;
    modalConfirm.textContent = c.cta;
    modalBox.classList.toggle('modal--armed', !!c.armed);
    AEON.open(modal, modalConfirm);
  }

  $$('[data-modal]').forEach(function (b) {
    b.addEventListener('click', function () { openModal(b.dataset.modal); });
  });

  if (modalConfirm) {
    modalConfirm.addEventListener('click', function () {
      var label = modalTitle.textContent;
      AEON.close(modal);
      AEON.toast('down', 'Dispatched', label);
    });
  }

  /* ------------------------------------------------------- ticket side */
  $$('.ticket-side').forEach(function (g) {
    $$('button', g).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', g).forEach(function (o) {
          o.setAttribute('aria-pressed', String(o === b));
        });
        var qty = $('#tk-qty');
        if (qty) qty.dataset.side = b.dataset.side;
      });
    });
  });

  /* ------------------------------------------------------------ stepper */
  $$('.stepper').forEach(function (s) {
    var input = $('input', s);
    $$('.step', s).forEach(function (b) {
      b.addEventListener('click', function () {
        var step = parseFloat(input.dataset.step || '1');
        var v = parseFloat(input.value.replace(/[^\d.-]/g, '')) || 0;
        v += b.dataset.dir === 'up' ? step : -step;
        if (v < 0) v = 0;
        input.value = v.toFixed(input.dataset.dec || 0);
      });
    });
  });

  /* --------------------------------------------------------- swatch copy */
  $$('.sw').forEach(function (sw) {
    sw.addEventListener('click', function () {
      var hex = sw.dataset.hex;
      AEON.copy(hex).then(function () {
        AEON.toast('info', 'Token copied', hex.toUpperCase() + '  ' + (sw.dataset.name || ''));
      });
    });
  });

  /* ------------------------------------------------------ armed / execute */
  var execBtn = $('#exec');
  if (execBtn) {
    execBtn.addEventListener('click', function () {
      var armed = execBtn.getAttribute('data-armed') === 'true';
      execBtn.setAttribute('data-armed', String(!armed));
      var lbl = $('.js-exec-lbl', execBtn);
      if (lbl) lbl.textContent = armed ? 'EXECUTE' : 'CONFIRM';
      AEON.toast(!armed ? 'priv' : 'info',
        !armed ? 'Execution armed' : 'Execution disarmed',
        !armed ? 'Second confirmation required per order.' : 'Ticket returned to preview mode.');
    });
  }

  /* ------------------------------------------------------------ blotter */
  var rows = $$('#blotter tbody tr');
  var running = true;

  function fmt(n, d) {
    return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function tick() {
    if (!running) return;
    /* real feeds do not tick every row at once - pick one or two */
    var n = 1 + Math.floor(Math.random() * 2);
    var pool = rows.slice();
    var picked = [];
    while (n-- > 0 && pool.length) {
      picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }
    picked.forEach(function (tr) {
      var pxCell = $('.js-px', tr);
      if (!pxCell) return;
      var prev = parseFloat(tr.dataset.px);
      var drift = (Math.random() - 0.48) * prev * 0.0006;
      var next = prev + drift;
      tr.dataset.px = next;

      var entry = parseFloat(tr.dataset.entry);
      var qty = parseFloat(tr.dataset.qty);
      var side = tr.dataset.side === 'short' ? -1 : 1;
      var pnl = (next - entry) * qty * side;
      var pct = ((next - entry) / entry) * 100 * side;

      pxCell.textContent = fmt(next, parseInt(tr.dataset.dec || '2', 10));
      pxCell.classList.remove('flash-up', 'flash-down');
      void pxCell.offsetWidth;
      pxCell.classList.add(next > prev ? 'flash-up' : 'flash-down');

      var pnlCell = $('.js-pnl', tr);
      var pctCell = $('.js-pct', tr);
      if (pnlCell) {
        pnlCell.textContent = (pnl >= 0 ? '+' : '\u2212') + fmt(Math.abs(pnl), 0);
        pnlCell.className = 'num js-pnl ' + (pnl >= 0 ? 'num--up' : 'num--down');
      }
      if (pctCell) {
        pctCell.textContent = (pct >= 0 ? '+' : '\u2212') + Math.abs(pct).toFixed(2) + '%';
        pctCell.className = 'num js-pct ' + (pct >= 0 ? 'num--up' : 'num--down');
      }
    });

    var netEl = $('#net-pnl');
    if (netEl) {
      var total = 0;
      rows.forEach(function (tr) {
        var pnl = (parseFloat(tr.dataset.px) - parseFloat(tr.dataset.entry)) *
                  parseFloat(tr.dataset.qty) * (tr.dataset.side === 'short' ? -1 : 1);
        total += pnl;
      });
      netEl.textContent = (total >= 0 ? '+' : '\u2212') + fmt(Math.abs(total), 0);
      netEl.className = 'num ' + (total >= 0 ? 'num--up' : 'num--down');
    }
  }

  setInterval(tick, 1100);

  var simBtn = $('#sim');
  if (simBtn) {
    simBtn.addEventListener('click', function () {
      running = !running;
      simBtn.setAttribute('aria-pressed', String(running));
      var l = $('.js-sim', simBtn);
      if (l) l.textContent = running ? 'SIM ON' : 'SIM OFF';
    });
  }


  /* ------------------------------------------------------------- menu */
  var menuBtn = $('#menu-btn');
  var menu = $('#menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      menu.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      menu.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      AEON.toast('info', 'Menu action', b.textContent.trim().split('\n')[0]);
    });
    document.addEventListener('click', function () {
      if (!menu.hidden) {
        menu.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }


  /* ------------------------------------------------------ credential rows
     Reveal is hold-to-show in a real build; here it toggles so the state is
     inspectable. The value never enters the DOM until it is asked for.
     -------------------------------------------------------------------- */
  $$('[data-reveal]').forEach(function (b) {
    b.addEventListener('click', function () {
      var row = b.parentElement;
      var v = row.querySelector('.cred-v');
      if (!v) return;
      var hidden = v.classList.toggle('cred-v--masked');
      b.textContent = hidden ? 'REVEAL' : 'HIDE';
      if (hidden) {
        v.textContent = v.dataset.mask || v.textContent;
      } else {
        if (!v.dataset.mask) v.dataset.mask = v.textContent;
        v.textContent = v.dataset.clear || 'ACC-7714-9930-3a2b';
      }
    });
  });

  /* -------------------------------------------------------- follow tail */
  var tail = document.getElementById('tail');
  if (tail) {
    tail.addEventListener('click', function () {
      var on = tail.getAttribute('aria-pressed') !== 'true';
      tail.setAttribute('aria-pressed', String(on));
      AEON.toast('info', on ? 'Following tail' : 'Tail detached',
        on ? 'New cycles scroll into view.' : 'Scroll position is yours.');
    });
  }

  /* --------------------------------------------------------- readout tick
     A flash is a state change, so the specimen needs a way to change a value
     without waiting for a feed. Demo wiring only: the component's behaviour
     is the class, and the class is what a real feed would toggle.
     -------------------------------------------------------------------- */
  var ro = $('[data-readout]');
  var roBtn = $('[data-readout-tick]');
  if (ro && roBtn) {
    var roValue = $('[data-readout-value]', ro);
    var roBase = 100802.46;
    roBtn.addEventListener('click', function () {
      var delta = (Math.random() - 0.45) * 240;
      roBase += delta;
      roValue.textContent = '$' + roBase.toLocaleString('en-US', {
        minimumFractionDigits: 2, maximumFractionDigits: 2
      });
      roValue.classList.remove('is-flash-up', 'is-flash-down');
      void roValue.offsetWidth;
      roValue.classList.add(delta >= 0 ? 'is-flash-up' : 'is-flash-down');
    });
  }

  /* -------------------------------------------------------------- misc */
  $$('[data-toast]').forEach(function (b) {
    b.addEventListener('click', function () {
      AEON.toast(b.dataset.toast, b.dataset.t || 'Event', b.dataset.s || '');
    });
  });
})();
