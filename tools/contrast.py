#!/usr/bin/env python3
"""Contrast gate for the AEON kit, v0.8.1.

Reads dist/aeon.css, pulls the token blocks out of it, and checks the pairs
that matter. No dependencies, no colour library — the sRGB formula is four
lines and the whole point is that this can be run by anyone, on any machine,
forever.

    python3 tools/contrast.py            # check, exit 1 on failure
    python3 tools/contrast.py --table    # print every pair, check nothing

THREE TIERS, NOT ONE — the v0.8.0 change.

v0.7.x held every text pair to 4.5:1 and treated the result as a law. The
redesign does not work that way: it sets labels and tertiary data at 1.6-3.6:1
on purpose, because a label that shouts is a label competing with the value it
describes. Pretending otherwise would have meant shipping a palette that is not
the one on the screen. So the gate names the tiers instead:

  data   >= 4.5:1   values, symbols, anything a decision is read from
  label  >= 1.5:1   headers, captions, tertiary data — exempt from AA, floor
                    is visibility: a label you cannot see is not a label
  signal >= 2.0:1   the negative red the redesign uses for a falling %

  forbid  documented pairs that must stay BELOW a ratio, because using them
          would be a defect (ink-1 on --ok) rather than a style choice

A SKIN IS A REMAP, NOT A REPLACEMENT - the v0.8.1 fix. The parser used to read
each skin block on its own, so a token the skin did not restate came back
"not defined" and was skipped. --focus was skipped in both skins for a whole
release: the gate was measuring two skins and reporting three. A skin block is
an override of :root now, and the merged set is what gets measured.
"""

import re
import sys
import pathlib

CSS = pathlib.Path(__file__).resolve().parent.parent / "dist" / "aeon.css"

BLOCKS = {
    "aeon": r":root\s*\{(.*?)\n\}",
    "redshift": r'\[data-skin="redshift"\]\s*\{(.*?)\n\}',
    "grayscale": r'\[data-skin="grayscale"\]\s*\{(.*?)\n\}',
}


def parse(css):
    out = {}
    for name, pattern in BLOCKS.items():
        m = re.search(pattern, css, re.S)
        if not m:
            continue
        body = m.group(1)
        out[name] = dict(re.findall(r"(--[\w-]+):\s*(#[0-9a-fA-F]{6})", body))
    # a skin overrides :root, it does not replace it
    root = out.get("aeon", {})
    for name, tok in out.items():
        if name != "aeon":
            out[name] = {**root, **tok}
    return out


def lum(hex6):
    def ch(c):
        c /= 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    h = hex6.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def ratio(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


# (token, surface, minimum, tier)
TEXT = [
    # --- data: values a decision is read from ----------------------------
    ("--ink-1", "--sf-panel", 4.5, "data"),
    ("--ink-1", "--sf-row", 4.5, "data"),
    ("--ink-1", "--sf-well", 4.5, "data"),
    ("--ink-2", "--sf-panel", 4.5, "data"),
    ("--ink-2", "--sf-row", 4.5, "data"),
    ("--ink-3", "--sf-panel", 4.5, "data"),
    ("--ink-3", "--sf-row", 4.5, "data"),
    ("--acc-action", "--sf-panel", 4.5, "data"),
    ("--acc-action", "--sf-row", 4.5, "data"),
    ("--acc-action-hi", "--sf-panel", 4.5, "data"),
    ("--ok", "--sf-panel", 4.5, "data"),
    ("--ok", "--sf-row", 4.5, "data"),
    ("--acc-up", "--sf-panel", 4.5, "data"),
    ("--acc-up", "--sf-row", 4.5, "data"),
    ("--edge", "--sf-panel", 4.5, "data"),
    ("--acc-down-hi", "--sf-panel", 4.5, "data"),
    ("--acc-down-hi", "--sf-row", 4.5, "data"),
    # text on a solid accent block
    ("--ink-inv", "--acc-action", 4.5, "data"),
    # focus is white and must stay unmistakable on every surface it lands on
    ("--focus", "--sf-panel", 4.5, "data"),
    ("--focus", "--sf-well", 4.5, "data"),

    # --- label: exempt from AA by decision A, floor is visibility --------
    ("--ink-4", "--sf-panel", 1.5, "label"),
    ("--ink-4", "--sf-page", 1.5, "label"),
    ("--ink-5", "--sf-page", 1.5, "label"),
    ("--ink-6", "--sf-row", 1.5, "label"),
    ("--ink-4", "--sf-well", 1.5, "label"),

    # --- signal: the redesign's negative red, kept as drawn --------------
    ("--acc-down", "--sf-row", 2.0, "signal"),
    ("--acc-down", "--sf-panel", 2.0, "signal"),
]

FORBID = [  # must stay below, because using it is the defect
    ("--ink-1", "--ok", 4.5),  # light on green: never a fill behind light text
]


def main():
    tokens = parse(CSS.read_text())
    if not tokens:
        print(f"FAIL  could not parse tokens out of {CSS}")
        return 1

    fail = 0
    checked = 0
    for skin, tok in tokens.items():
        print(f"\n{skin}")
        for fg, bg, minimum, tier in TEXT:
            if fg not in tok or bg not in tok:
                print(f"  SKIP  {fg} on {bg} (not defined in this skin)")
                continue
            checked += 1
            r = ratio(tok[fg], tok[bg])
            ok = r >= minimum
            fail += 0 if ok else 1
            print(f"  {'ok  ' if ok else 'FAIL'}  {tier:6s} {fg:15s} on {bg:10s} {r:5.2f}:1  (min {minimum})")
        for fg, bg, ceiling in FORBID:
            if fg not in tok or bg not in tok:
                continue
            r = ratio(tok[fg], tok[bg])
            ok = r < ceiling
            fail += 0 if ok else 1
            print(f"  {'ok  ' if ok else 'FAIL'}  forbid {fg:15s} on {bg:10s} {r:5.2f}:1  (must stay under {ceiling})")

    print()
    if fail:
        print(f"{fail} failure(s) of {checked} pairs")
        return 1
    print(f"all {checked} pairs pass, across {len(tokens)} skins")
    return 0


if __name__ == "__main__":
    sys.exit(main())
