#!/usr/bin/env python3
"""Gate for v0.7.0 - the operational workspace.

Two kinds of assertion, and the first kind is the reason this file exists.

  INVENTORY   every element of the source mock, by selector. 57 rows. If one
              disappears, this fails. The v0.5.0 build lost 29 of them without
              anyone noticing, because the only gate was a screenshot a human
              looked at once. A screenshot cannot count.

  LAYOUT      zero overflow at three widths, module indices present, the slider
              maps logarithmically, arrow keys step one lot, and the armed state
              collapses to a single confirm block.

    python3 preview/measure.py            # check, exit 1 on failure
    python3 preview/measure.py --list     # print the inventory

Requires Playwright. tools/ stays dependency-free on purpose - contrast.py and
law.py have to run forever, this one only has to run where the lab is built.
"""

import asyncio
import sys

BASE = "http://localhost:8777/index.html"
WIDTHS = (2560, 1920, 1440)

# (id, selector, note) - 57 rows, in the order the mock reads
INVENTORY = [
    # --- 01 account, 5
    ("acct.label",        ".acct__label",                    "BALANCE"),
    ("acct.hero",         "[data-acct='balance']",           "the hero figure"),
    ("acct.equity",       "[data-acct='equity']",            "EQUITY"),
    ("acct.margin",       "[data-acct='margin']",            "MARGIN - lost in v0.5.0"),
    ("acct.free",         "[data-acct='free']",              "FREE MARGIN"),
    # --- 02 p&l, 19
    ("pnl.title",         ".pnl__title",                     "PNL SUMMARY"),
    ("pnl.day",           "[data-pnl='day']",                "Today"),
    ("pnl.week",          "[data-pnl='week']",               "Week"),
    ("pnl.month",         "[data-pnl='month']",              "Month"),
    ("pnl.ws",            "[data-pnl='ws']",                 "WIN STREAK"),
    ("pnl.ls",            "[data-pnl='ls']",                 "LOSS STREAK"),
    ("pnl.aw",            "[data-pnl='aw']",                 "AVG WS"),
    ("pnl.trade",         "[data-pnl='trade']",              "TRADE - inline row"),
    ("pnl.win",           "[data-pnl='win']",                "WIN - inline row"),
    ("pnl.loss",          "[data-pnl='loss']",               "LOSS - inline row"),
    ("pnl.pp",            "[data-pnl='pp']",                 "PROFIT"),
    ("pnl.pl",            "[data-pnl='pl']",                 "LOSS"),
    ("pnl.pg",            "[data-pnl='pg']",                 "MARGIN"),
    ("pnl.pt",            "[data-pnl='pt']",                 "TODAY PNL"),
    ("pnl.lv",            "[data-pnl='lv']",                 "Leverage"),
    ("pnl.pv",            "[data-pnl='pv']",                 "Point value"),
    ("pnl.mr",            "[data-pnl='mr']",                 "Margin"),
    ("pnl.gl",            "[data-pnl='gl']",                 "Gain / Loss"),
    ("pnl.rr",            "[data-pnl='rr']",                 "R:R"),
    # --- 03 timeframe, 10
    ("tf.M1",             ".tfstrip__b:nth-child(1)",        "M1"),
    ("tf.M5",             ".tfstrip__b:nth-child(2)",        "M5"),
    ("tf.M15",            ".tfstrip__b:nth-child(3)",        "M15"),
    ("tf.M30",            ".tfstrip__b:nth-child(4)",        "M30"),
    ("tf.H1",             ".tfstrip__b:nth-child(5)",        "H1"),
    ("tf.H4",             ".tfstrip__b:nth-child(6)",        "H4"),
    ("tf.H8",             ".tfstrip__b:nth-child(7)",        "H8"),
    ("tf.H12",            ".tfstrip__b:nth-child(8)",        "H12"),
    ("tf.D1",             ".tfstrip__b:nth-child(9)",        "D1"),
    ("tf.W1",             ".tfstrip__b:nth-child(10)",       "W1"),
    # --- 04 command pad, 23
    ("cmd.mode",          ".cmd__mode",                      "MTD badge"),
    ("cmd.bar",           ".cmd__bar",                       "the amber rule"),
    ("cmd.title",         ".cmd__t",                         "COMMAND PAD - QUICK TRADE"),
    ("cmd.subtitle",      ".cmd__t small",                   "MANUAL EXECUTION ORDER"),
    ("cmd.lotlbl",        ".cmd__lotlbl",                    "LOT SIZE"),
    ("cmd.range",         "[data-cmd-range]",                "the logarithmic slider"),
    ("cmd.lot",           "[data-cmd-lot]",                  "lot value"),
    ("cmd.filter.all",    "[data-cmd-filter='all']",         "ALL PNL"),
    ("cmd.filter.profit", "[data-cmd-filter='profit']",      "PROFIT"),
    ("cmd.filter.loss",   "[data-cmd-filter='loss']",        "LOSS"),
    ("cmd.buy",           "[data-cmd-side='buy']",           "BUY"),
    ("cmd.buy.px",        "[data-cmd-px='buy']",             "BUY price"),
    ("cmd.swap",          "[data-cmd-swap]",                 "Swap -1.0756"),
    ("cmd.tp",            "[data-cmd-toggle='tp']",          "TP"),
    ("cmd.sl",            "[data-cmd-toggle='sl']",          "SL"),
    ("cmd.sell",          "[data-cmd-side='sell']",          "SELL"),
    ("cmd.sell.px",       "[data-cmd-px='sell']",            "SELL price"),
    ("cmd.preset",        "[data-cmd-preset]",               "TP/SL presets"),
    ("cmd.tppoints",      "[data-cmd-tp]",                   "TP points"),
    ("cmd.slpoints",      "[data-cmd-sl]",                   "SL points"),
    ("cmd.close.buy",     "[data-cmd-close-side='buy']",     "CLOSE BUY"),
    ("cmd.close.all",     "[data-cmd-close-all]",            "CLOSE ALL"),
    ("cmd.close.sell",    "[data-cmd-close-side='sell']",    "CLOSE SELL"),
]

PROBES = """
(inv) => {
  const q = (s) => document.querySelector(s);
  const missing = [];
  for (const [id, sel] of inv) {
    const el = q(sel);
    if (!el) { missing.push([id, sel]); continue; }
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) missing.push([id, sel + " (zero box)"]);
  }
  /* OVERFLOW. Content is only lost when something clips it, or when it leaves
     the panel it belongs to. v0.7.0 counted every scrollWidth > clientWidth,
     which flagged the command header: the mock draws that header 11px wider
     than its 5fr column, so the text bleeds into the 22u gutter exactly as the
     mock does, and nothing is cut. A rule that fails the mock is the wrong
     rule - the defect it exists to catch is a value disappearing behind an
     edge. So: flag when the element clips (overflow not visible), or when its
     box escapes the module. */
  const over = [];
  document.querySelectorAll(".mod, .mod--side").forEach(m => {
    if (!m.offsetParent) return;
    const pr = m.getBoundingClientRect();
    m.querySelectorAll("*").forEach(el => {
      if (!(el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0)) return;
      const cs = getComputedStyle(el);
      const er = el.getBoundingClientRect();
      const clips = cs.overflowX !== "visible" || cs.overflowY !== "visible";
      const spills = er.right > pr.right + 1 || er.left < pr.left - 1;
      if (clips || spills)
        over.push([el.className.toString().slice(0, 30), el.scrollWidth, el.clientWidth]);
    });
  });
  /* DENSITY. The unit floor was 0.62px for a release, which put a 12u label at
     7.4px below 2160 - present, measured, unreadable. Counting elements cannot
     see that; counting rendered font sizes can. 9px is the floor, and it is a
     floor rather than a target: one label at 8.9px fails the build. */
  const tiny = [];
  document.querySelectorAll("body *").forEach(el => {
    if (!el.offsetParent) return;
    if (!el.textContent || !el.textContent.trim()) return;
    if (el.children.length) return;                 // leaf text only
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs && fs < 9) tiny.push([el.className.toString().slice(0, 30), el.textContent.trim().slice(0, 18), +fs.toFixed(1)]);
  });

  const mods = [...document.querySelectorAll(".mod")].filter(m => m.offsetParent);
  const idx = mods.map(m => m.dataset.mod).filter(Boolean);
  const deck = q(".mod--acct").getBoundingClientRect();
  return {
    missing, over, idx, tiny, mods: mods.length,
    deckH: Math.round(deck.height),
    u: getComputedStyle(document.documentElement).getPropertyValue("--u")
  };
}
"""

DENSITY = """
() => {
  const tiny = [];
  document.querySelectorAll("body *").forEach(el => {
    if (!el.offsetParent) return;
    if (!el.textContent || !el.textContent.trim()) return;
    if (el.children.length) return;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs && fs < 9) tiny.push([el.className.toString().slice(0, 26), el.textContent.trim().slice(0, 16), +fs.toFixed(1)]);
  });
  return tiny;
}
"""

VIEWS = ("console", "components", "patterns", "tokens", "spec", "gate")

SLIDER = """
() => {
  const r = document.querySelector("[data-cmd-range]");
  const lot = () => parseFloat(document.querySelector("[data-cmd-lot]").textContent);
  const out = [];
  for (const pos of [0, 500, 1000]) {
    r.value = pos;
    r.dispatchEvent(new Event("input", { bubbles: true }));
    out.push([pos, lot()]);
  }
  r.value = 500;
  r.dispatchEvent(new Event("input", { bubbles: true }));
  const before = lot();
  r.focus();
  r.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
  return { ends: out, before, after: lot() };
}
"""

ARMED = """
() => {
  // arm only makes sense with something to close: open one position first,
  // which is also the only honest way to exercise the reject/accept path
  document.querySelector("[data-cmd-side='buy']").click();
  const all = document.querySelector("[data-cmd-close-all]");
  const row = document.querySelector("[data-cmd-close]");
  all.click();
  const armed = row.classList.contains("is-armed");
  const visible = [...row.querySelectorAll("button")].filter(b => b.offsetParent).length;
  return { armed, visible };
}
"""


async def main():
    if "--list" in sys.argv:
        for i, (n, sel, note) in enumerate(INVENTORY, 1):
            print(f"{i:>3}  {n:<20} {sel:<34} {note}")
        print(f"\n{len(INVENTORY)} elements")
        return 0

    from playwright.async_api import async_playwright

    fails = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w in WIDTHS:
            pg = await b.new_page(viewport={"width": w, "height": 1440})
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            await pg.goto(BASE, wait_until="networkidle")
            await pg.evaluate("document.fonts.ready")
            await pg.evaluate("document.body.dataset.view='components'")
            await pg.wait_for_timeout(500)
            r = await pg.evaluate(PROBES, [(i, s) for i, s, _ in INVENTORY])

            tag = str(w)
            for m in r["missing"]:
                fails.append(f"{tag} missing element {m[0]} ({m[1]})")
            for o in r["over"]:
                fails.append(f"{tag} overflow {o[0]} {o[1]}>{o[2]}")
            for t in r.get("tiny", [])[:3]:
                fails.append(f"{tag} density {t[0]} \"{t[1]}\" at {t[2]}px (floor 9)")
            if len(r["idx"]) != r["mods"]:
                fails.append(f"{tag} {r['mods'] - len(r['idx'])} module(s) without an index")
            if errs:
                fails.append(f"{tag} js: {errs[:2]}")
            # density is a property of EVERY view, not just the one the
            # inventory lives in: the first run of this check missed 22 labels
            # in the console because the console was hidden while it measured.
            for v in VIEWS:
                await pg.evaluate(f"document.body.dataset.view='{v}'")
                await pg.wait_for_timeout(120)
                t = await pg.evaluate(DENSITY)
                for x in t[:2]:
                    fails.append(f"{tag} density[{v}] {x[0]} \"{x[1]}\" at {x[2]}px (floor 9)")
                if t:
                    print(f"       {v:<11} tiny {len(t)}  e.g. {t[0][0]} {t[0][2]}px")
            await pg.evaluate("document.body.dataset.view='components'")
            await pg.wait_for_timeout(150)

            print(f"{tag:>5}  mods {r['mods']}  indexed {len(r['idx'])}  "
                  f"deck {r['deckH']}px  missing {len(r['missing'])}  "
                  f"overflow {len(r['over'])}  tiny {len(r.get('tiny', []))}  js {len(errs)}")

            if w == 2560:
                s = await pg.evaluate(SLIDER)
                ends = s["ends"]
                if not (ends[0][1] <= 0.02 and 9.9 <= ends[2][1] <= 10.01):
                    fails.append(f"slider ends wrong: {ends}")
                step = s["after"] - s["before"]
                want = 0.1 if s["before"] >= 1 else 0.01
                if abs(step - want) > 0.011:
                    fails.append(f"arrow key stepped {step}, expected {want}")
                print(f"       slider {ends}  arrow {s['before']} -> {s['after']}")

                a = await pg.evaluate(ARMED)
                if not a["armed"] or a["visible"] != 1:
                    fails.append(f"armed state wrong: {a}")
                print(f"       armed {a['armed']}  visible buttons {a['visible']}")
            await pg.close()
        await b.close()

    print()
    if fails:
        for f in fails:
            print("FAIL ", f)
        print(f"\n{len(fails)} failure(s)")
        return 1
    print(f"PASS  {len(INVENTORY)}/{len(INVENTORY)} elements, 0 overflow, 0 js errors, "
          f"at {'/'.join(str(w) for w in WIDTHS)}")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
