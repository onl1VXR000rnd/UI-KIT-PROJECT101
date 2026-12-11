#!/usr/bin/env python3
"""Gate for the v0.5.0 components — P3.

The kit has no test suite and is not getting one, but "it looks right" is not a
check. This script is the check: it loads the built page in Chromium and asserts
the things a screenshot cannot state — computed type sizes, the slider's mapping,
the pre-trade refusal, and the four layout rules PANEL-FRAME 7 asks for.

    python3 preview/measure.py                 # against a local server
    python3 preview/measure.py --base URL

It is in preview/ rather than tools/ because it needs Playwright, and tools/ is
dependency-free on purpose: contrast.py must run forever on any machine, this one
only has to run where the lab is being built.

Exit code 1 if anything fails.
"""

import argparse
import asyncio
import sys

from playwright.async_api import async_playwright

BASE = "http://localhost:8777/index.html"

ROW = {
    "Readout": 'section[data-v~="components"][aria-label="Readout"]',
    "P&L matrix": 'section[data-v~="components"][aria-label="P&L matrix"]',
    "Command pad": 'section[data-v~="components"][aria-label="Command pad"]',
}

results = []


def check(name, ok, detail=""):
    results.append((name, ok, detail))
    print(f"  {'ok  ' if ok else 'FAIL'}  {name}" + (f"   {detail}" if detail else ""))


LAYOUT_JS = """
(sel) => {
  const panels = Object.values(sel).map(s => document.querySelector(s));
  const heads = panels.map(p => +p.querySelector('.panel-hd').getBoundingClientRect().height.toFixed(2));
  const footTop = panels.map(p => {
    const f = p.querySelector('.panel-ft');
    return f ? +f.getBoundingClientRect().bottom.toFixed(2) : null;
  });
  const overflow = [];
  for (const p of panels) {
    for (const el of p.querySelectorAll('*')) {
      if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1) {
        overflow.push(p.getAttribute('aria-label') + ' / ' + String(el.className).slice(0, 28)
                      + ' ' + el.scrollWidth + '>' + el.clientWidth);
      }
    }
  }
  const titles = panels.map(p => p.querySelector('.panel-title').textContent.trim().toUpperCase());
  const dup = [];
  for (const p of panels) {
    const t = p.querySelector('.panel-title').textContent.trim().toUpperCase();
    const body = p.querySelector('.panel-bd').textContent.toUpperCase();
    // a body that repeats its own title, in any case, more than once
    if (body.split(t).length > 2) dup.push(t);
  }
  const height = panels.map(p => +p.getBoundingClientRect().height.toFixed(2));
  return { heads, footTop, overflow, dup, titles, height };
}
"""

TYPE_JS = """
() => {
  const px = el => parseFloat(getComputedStyle(el).fontSize);
  const fam = el => getComputedStyle(el).fontFamily;
  const m = document.querySelector('.matrix__v');
  const k = document.querySelector('.matrix__k');
  const ro = document.querySelector('.readout__value');
  const sub = document.querySelector('.readout__v');
  const verb = document.querySelector('.cmdpad__b .t-cmd');
  const price = document.querySelector('.cmdpad__px');
  return {
    matrixValue: px(m), matrixLabel: px(k),
    matrixValueFam: fam(m), matrixLabelFam: fam(k),
    readout: px(ro), readoutFam: fam(ro),
    sub: px(sub),
    verb: px(verb), verbFam: fam(verb),
    price: px(price), priceFam: fam(price),
  };
}
"""


async def run(base):
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for width in (1440, 1920, 2560):
            page = await browser.new_page(viewport={"width": width, "height": 1200})
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            await page.goto(base, wait_until="networkidle")
            await page.evaluate("document.body.dataset.view='components'")
            await page.wait_for_timeout(300)

            print(f"\n{width}px")
            layout = await page.evaluate(LAYOUT_JS, ROW)

            check(f"{width} header heights identical",
                  len(set(layout["heads"])) == 1,
                  f"{layout['heads']}")
            check(f"{width} footer seams on one baseline",
                  len({v for v in layout["footTop"] if v is not None}) == 1,
                  f"{layout['footTop']}")
            check(f"{width} no overflow", not layout["overflow"], "; ".join(layout["overflow"][:3]))
            check(f"{width} no body repeats its title", not layout["dup"], ",".join(layout["dup"]))
            check(f"{width} no JS errors", not errors, "; ".join(errors[:2]))

            if width == 1440:
                t = await page.evaluate(TYPE_JS)
                check("matrix value 13px, label 9px", t["matrixValue"] == 13 and t["matrixLabel"] == 9,
                      f"{t['matrixValue']}/{t['matrixLabel']}")
                check("matrix value is mono, label is core",
                      "Mono" in t["matrixValueFam"] and "Chakra" in t["matrixLabelFam"])
                check("readout is 32px mono", t["readout"] == 32 and "Mono" in t["readoutFam"],
                      f"{t['readout']}px")
                check("sub-readout is 15px", t["sub"] == 15, f"{t['sub']}px")
                check("verb is 18px Orbitron", t["verb"] == 18 and "Orbitron" in t["verbFam"],
                      f"{t['verb']}px")
                check("price line is 10px mono, not command",
                      t["price"] == 10 and "Mono" in t["priceFam"] and "Orbitron" not in t["priceFam"],
                      f"{t['price']}px")

                # ---- the slider's mapping -------------------------------------
                mapping = await page.evaluate("""() => {
                  const r = document.querySelector('[data-cmdpad-range]');
                  const out = [];
                  for (const v of [0, 250, 500, 566, 750, 1000]) {
                    r.value = v; r.dispatchEvent(new Event('input', {bubbles:true}));
                    out.push(parseFloat(document.querySelector('[data-cmdpad-lots]').textContent));
                  }
                  return out;
                }""")
                check("log scale: 0.01 -> 10 across the travel",
                      abs(mapping[0] - 0.01) < 1e-9 and abs(mapping[-1] - 10) < 1e-9, f"{mapping}")
                check("log scale is monotonic",
                      all(b > a for a, b in zip(mapping, mapping[1:])), f"{mapping}")
                check("midpoint is the geometric mean (0.32, not 5.0)",
                      abs(mapping[2] - 0.32) < 0.005, f"{mapping[2]}")

                # ---- arrow keys step one lot ---------------------------------
                await page.evaluate("""() => {
                  const r = document.querySelector('[data-cmdpad-range]');
                  r.value = 566; r.dispatchEvent(new Event('input', {bubbles:true}));
                  r.focus();
                }""")
                await page.keyboard.press("ArrowUp")
                await page.keyboard.press("ArrowUp")
                lots = await page.evaluate("() => document.querySelector('[data-cmdpad-lots]').textContent")
                check("two ArrowUp = +0.02 lots", lots == "0.52", lots)
                await page.keyboard.press("ArrowDown")
                lots = await page.evaluate("() => document.querySelector('[data-cmdpad-lots]').textContent")
                check("ArrowDown = -0.01 lots", lots == "0.51", lots)

                # ---- pre-trade refusal ---------------------------------------
                await page.evaluate("""() => {
                  const r = document.querySelector('[data-cmdpad-range]');
                  r.value = 1000; r.dispatchEvent(new Event('input', {bubbles:true}));
                }""")
                rej = await page.evaluate("""() => ({
                  cls: document.querySelector('[data-cmdpad]').classList.contains('cmdpad--reject'),
                  invalid: document.querySelector('[data-cmdpad-range]').getAttribute('aria-invalid'),
                  disabled: [...document.querySelectorAll('.cmdpad__b')].every(b => b.disabled),
                  err: document.querySelector('.cmdpad__err').textContent.trim(),
                  notional: document.querySelector('[data-cmdpad-notional]').textContent,
                  ticksHidden: getComputedStyle(document.querySelector('.cmdpad__ticks')).display === 'none'
                })""")
                check("10 lots is refused before it is pressable",
                      rej["cls"] and rej["invalid"] == "true" and rej["disabled"], rej["err"][:60])
                check("the footer follows the size", rej["notional"] == "659,200.00", rej["notional"])
                check("the reason replaces the scale labels (no reflow)", rej["ticksHidden"])

                # ---- back to a valid size ------------------------------------
                await page.evaluate("""() => {
                  const r = document.querySelector('[data-cmdpad-range]');
                  r.value = 566; r.dispatchEvent(new Event('input', {bubbles:true}));
                }""")
                ok = await page.evaluate("""() => !document.querySelector('[data-cmdpad]').classList.contains('cmdpad--reject')
                    && [...document.querySelectorAll('.cmdpad__b')].every(b => !b.disabled)""")
                check("0.50 lots clears the refusal", ok)

                # ---- arming ---------------------------------------------------
                await page.click('[data-arm-close]')
                await page.wait_for_timeout(120)
                armed = await page.evaluate("""() => ({
                  label: document.querySelector('[data-arm-close]').textContent.trim(),
                  panel: document.querySelector('[data-v~="components"][aria-label="Command pad"]').classList.contains('panel--armed'),
                  siblings: [...document.querySelectorAll('.cmdpad__commit .btn')].filter(b => b.offsetParent === null).length
                })""")
                check("armed label carries count and P&L",
                      "3 POS" in armed["label"] and "182.40" in armed["label"], armed["label"])
                check("armed panel takes the gold ring", armed["panel"])
                check("the row collapses to one target", armed["siblings"] == 2, f"{armed['siblings']} hidden")

            await page.close()
        await browser.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default=BASE)
    args = ap.parse_args()
    asyncio.run(run(args.base))

    bad = [r for r in results if not r[1]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks pass")
    if bad:
        print("failed:")
        for name, _, detail in bad:
            print(f"  - {name} {detail}")
        sys.exit(1)


if __name__ == "__main__":
    main()
