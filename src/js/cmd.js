/* ==========================================================================
   AEON / js / cmd — the command pad's behaviour
   Ported from the source mock, because the brief says preserve actual product
   functionality. What changed: no filter row scope on CLOSE ALL (it is armed
   instead, so a destructive button never depends on a control two rows above
   it), and the events are namespaced aeon:cmd:* so a backend can subscribe.

   The slider is logarithmic. Linear would put 0.05 lots on one pixel and spend
   nine tenths of the travel between 1 and 10; position size is perceived in
   ratios, so the control is built in ratios.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.querySelector("[data-cmd]");
  if (!root) return;

  var $ = function (sel, sc) { return (sc || root).querySelector(sel); };
  var $$ = function (sel, sc) { return Array.prototype.slice.call((sc || root).querySelectorAll(sel)); };

  var d = root.dataset;
  var S = {
    lot: parseFloat(d.lot) || 0.04,
    mid: parseFloat(d.mid) || 90258.45,
    spread: parseFloat(d.spread) || 33.3,
    marginPerLot: parseFloat(d.marginPerLot) || 605,
    point: parseFloat(d.point) || 0.1,
    pvPerLot: parseFloat(d.pvPerLot) || 2.5,
    tpOn: false, slOn: false, tp: 300, sl: 150,
    filter: "profit",
    free: 9367.30,
    positions: []
  };

  var LOT_MIN = 0.01, LOT_MAX = 10, POS_MAX = 1000;

  function snap(x) {
    x = Math.min(LOT_MAX, Math.max(LOT_MIN, x));
    return x < 1 ? Math.round(x * 100) / 100 : Math.round(x * 10) / 10;
  }
  function posToLot(p) { return snap(LOT_MIN * Math.pow(LOT_MAX / LOT_MIN, p / POS_MAX)); }
  function lotToPos(l) { return Math.round(Math.log(l / LOT_MIN) / Math.log(LOT_MAX / LOT_MIN) * POS_MAX); }
  function stepLot(l, dir) {
    return snap(dir > 0 ? (l < 1 ? l + 0.01 : l + 0.1) : (l <= 1 ? l - 0.01 : l - 0.1));
  }

  var ask = function () { return S.mid + S.spread / 2; };
  var bid = function () { return S.mid - S.spread / 2; };
  var px = function (v) {
    return v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  };
  var money = function (n) {
    var a = Math.abs(n), g = n < 0 ? "-" : "";
    return a >= 1e6 ? g + "$" + (a / 1e6).toFixed(2) + "M" : g + "$" +
      a.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  var sgn = function (n) {
    return (n < 0 ? "-" : "+") + "$" +
      Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent("aeon:cmd:" + name, { detail: detail }));
  }

  /* ---------------------------------------------------------------- log */
  var logEl = document.querySelector("[data-log]");
  function log(msg) {
    if (!logEl) return;
    var line = document.createElement("div");
    line.className = "opslog__line";
    var t = new Date().toLocaleTimeString("en-GB");
    line.textContent = "[" + t + "] " + msg;
    logEl.insertBefore(line, logEl.firstChild);
    while (logEl.children.length > 4) logEl.removeChild(logEl.lastChild);
  }

  /* -------------------------------------------------------------- prices */
  function renderPrices() {
    $$("[data-cmd-px]").forEach(function (el) {
      el.textContent = px(el.dataset.cmdPx === "buy" ? ask() : bid());
    });
    $$("[data-cmd-lot2]").forEach(function (el) {
      el.textContent = S.lot.toFixed(2) + "L";
    });
  }

  /* ---------------------------------------------------------- the slider */
  var range = $("[data-cmd-range]");
  var lotOut = $("[data-cmd-lot]");

  function renderLot() {
    var p = parseFloat(range.value) / POS_MAX * 100;
    if (range) range.parentElement.style.setProperty("--p", p + "%");
    if (lotOut) lotOut.textContent = S.lot.toFixed(2);
    renderPrices();
  }

  range.addEventListener("input", function () {
    S.lot = posToLot(parseFloat(range.value));
    renderLot();
  });

  /* four arrows, one lot. One slider position is 0.0009 lots at the bottom of
     the scale - a keypress that does nothing. */
  range.addEventListener("keydown", function (e) {
    var dir = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    S.lot = stepLot(S.lot, dir);
    range.value = lotToPos(S.lot);
    renderLot();
  });

  /* ------------------------------------------------------------- filters */
  $$("[data-cmd-filter]").forEach(function (b) {
    b.addEventListener("click", function () {
      S.filter = b.dataset.cmdFilter;
      $$("[data-cmd-filter]").forEach(function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
      log("close filter: " + S.filter.toUpperCase());
    });
  });

  /* ---------------------------------------------------------- TP / SL */
  $$("[data-cmd-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.cmdToggle;
      S[k + "On"] = !S[k + "On"];
      b.setAttribute("aria-pressed", String(S[k + "On"]));
      renderRR();
      log(b.textContent.trim() + (S[k + "On"] ? " on" : " off"));
    });
  });

  function renderRR() {
    var el = document.querySelector('[data-pnl="rr"]');
    if (!el) return;
    el.textContent = (S.tpOn && S.slOn) ? "1:" + (S.tp / S.sl).toFixed(2) : "1:1";
  }

  /* ------------------------------------------------------------ presets
     The mock's dropdown, not a native select: a 30u box on black with a lime
     label and a list that opens upward. A native select cannot be styled to
     this and its popup is the operating system's, which is the one surface in
     the composition that would not be the kit's. */
  function dd(root, cb) {
    var btn = root.querySelector(".cmd__dd__btn");
    var list = root.querySelector(".cmd__dd__list");
    var out = btn.querySelector("span");
    function shut() {
      root.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
    btn.addEventListener("click", function () {
      var open = root.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
    list.addEventListener("click", function (e) {
      var li = e.target.closest("li");
      if (!li) return;
      out.textContent = li.textContent;
      shut();
      cb(li.dataset.val);
    });
    document.addEventListener("click", function (e) {
      if (!root.contains(e.target)) shut();
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { shut(); btn.focus(); }
    });
    return { set: function (v) { out.textContent = v; } };
  }

  var ddPreset = $("[data-dd='preset']"), ddTp = $("[data-dd='tp']"), ddSl = $("[data-dd='sl']");
  var tpSet = ddTp ? dd(ddTp, function (v) { S.tp = +v; renderRR(); log("TP " + v + " pts"); }) : null;
  var slSet = ddSl ? dd(ddSl, function (v) { S.sl = +v; renderRR(); log("SL " + v + " pts"); }) : null;
  if (ddPreset) dd(ddPreset, function (v) {
    var p = v.split("|");
    S.tp = +p[0]; S.sl = +p[1];
    if (tpSet) tpSet.set(String(S.tp));
    if (slSet) slSet.set(String(S.sl));
    renderRR();
    log("preset " + p[0] + " / " + p[1]);
  });

  /* -------------------------------------------------------------- close
     CLOSE ALL arms in place. One click prints the scope on the same button -
     count and P&L - and a second click inside three seconds commits. There is
     no fourth button: the mock's row has three cells, and a fourth one pushed
     the row out of the grid it was drawn in. */
  var closeRow = $("[data-cmd-close]");
  var allBtn = $("[data-cmd-close-all]");
  var ALL_LABEL = allBtn ? allBtn.textContent : "Close all";
  var armTimer = null;

  function pnlOf(p) {
    var c = p.side === "buy" ? bid() : ask();
    return (p.side === "buy" ? c - p.open : p.open - c) * p.lot;
  }

  function arm() {
    var n = S.positions.length;
    if (!n) { log("no matching positions to close"); return; }
    var pnl = S.positions.reduce(function (a, p) { return a + pnlOf(p); }, 0);
    allBtn.textContent = "Confirm \u00b7 " + n + " pos \u00b7 " + sgn(pnl);
    allBtn.setAttribute("aria-label", "Confirm close all: " + n + " positions, " + sgn(pnl));
    closeRow.classList.add("is-armed");
    clearTimeout(armTimer);
    armTimer = setTimeout(disarm, 3000);
    log("CLOSE ALL armed \u00b7 " + n + " positions");
    emit("arm", { count: n, pnl: pnl });
  }

  function disarm() {
    if (!allBtn) return;
    closeRow.classList.remove("is-armed");
    allBtn.textContent = ALL_LABEL;
    allBtn.removeAttribute("aria-label");
    clearTimeout(armTimer);
  }

  function confirmAll() {
    var n = S.positions.length;
    S.positions = [];
    disarm();
    renderGainLoss();
    log("CLOSED ALL \u00b7 " + n + " positions");
    emit("close", { scope: "all", count: n });
  }

  if (allBtn) allBtn.addEventListener("click", function () {
    if (closeRow.classList.contains("is-armed")) confirmAll();
    else arm();
  });

  $$("[data-cmd-close-side]").forEach(function (b) {
    b.addEventListener("click", function () {
      var side = b.dataset.cmdCloseSide;
      var before = S.positions.length;
      S.positions = S.positions.filter(function (p) { return p.side !== side; });
      if (before === S.positions.length) { log("no " + side.toUpperCase() + " positions"); return; }
      renderGainLoss();
      log("CLOSED " + side.toUpperCase() + " · " + (before - S.positions.length) + " positions");
      emit("close", { scope: side });
    });
  });

  /* --------------------------------------------------------------- sides */
  $$("[data-cmd-side]").forEach(function (b) {
    b.addEventListener("click", function () {
      var side = b.dataset.cmdSide;
      var need = S.lot * S.marginPerLot;
      var used = S.positions.reduce(function (a, p) { return a + p.lot * S.marginPerLot; }, 0);
      if (need > S.free - used) {
        log("ORDER REJECTED · margin " + money(need) + " > free " + money(S.free - used));
        emit("reject", { side: side, lot: S.lot });
        return;
      }
      S.positions.push({ side: side, lot: S.lot, open: side === "buy" ? ask() : bid() });
      renderGainLoss();
      log(side.toUpperCase() + " " + S.lot.toFixed(2) + "L @ " + px(side === "buy" ? ask() : bid()));
      emit("accept", { side: side, lot: S.lot });
    });
  });

  /* ------------------------------------------------------------ readouts */
  function renderGainLoss() {
    var el = document.querySelector('[data-pnl="gl"]');
    if (!el) return;
    if (!S.positions.length) {
      el.textContent = "-/-";
      el.className = "num--down";
      return;
    }
    var f = S.positions.reduce(function (a, p) { return a + pnlOf(p); }, 0);
    el.textContent = sgn(f);
    el.className = f < 0 ? "num--down" : "num--up";
  }

  /* ---------------------------------------------------------- timeframe */
  var tf = document.querySelector("[data-tf]");
  if (tf) {
    var tabs = $$(".tfstrip__b", tf);
    function pick(b) {
      tabs.forEach(function (x) {
        x.setAttribute("aria-selected", String(x === b));
        x.tabIndex = x === b ? 0 : -1;
      });
      b.focus();
      log("timeframe " + b.textContent);
      emit("timeframe", { value: b.textContent });
    }
    tf.addEventListener("click", function (e) {
      var b = e.target.closest(".tfstrip__b");
      if (b) pick(b);
    });
    tf.addEventListener("keydown", function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === "ArrowRight") pick(tabs[(i + 1) % tabs.length]);
      if (e.key === "ArrowLeft") pick(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  }

  /* ------------------------------------------------------------- the tick */
  setInterval(function () {
    S.mid += (Math.random() - 0.5) * 14;
    renderPrices();
    renderGainLoss();
  }, 1200);

  renderLot();
  renderGainLoss();
  log("Simulation online");

  window.AEON = window.AEON || {};
  window.AEON.cmd = { state: S, emit: emit, arm: arm };
})();
