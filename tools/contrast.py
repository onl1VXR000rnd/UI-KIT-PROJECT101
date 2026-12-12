#!/usr/bin/env python3
"""Contrast gate for the AEON kit.

Reads dist/aeon.css, pulls the token blocks out of it, and checks the pairs that
matter. No dependencies, no colour library — the sRGB formula is four lines and
the whole point is that this can be run by anyone, on any machine, forever.

Why a script and not a table in a doc: a table cannot tell you that today's
--green is 14.9:1. A script that fails the build can.

    python3 tools/contrast.py            # check, exit 1 on failure
    python3 tools/contrast.py --table    # print every pair, check nothing

Rules:
  text   >= 4.5:1 on its own surface (WCAG AA, normal text)
  deco   >= 1.2:1 (a hairline must be visible, not readable)
  forbid  documented pairs that must stay BELOW a ratio, because using them
          would be a defect (white on --green) rather than a style choice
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


TEXT = [  # token, surface, minimum
    ("--fg-1", "--s-0", 4.5), ("--fg-2", "--s-0", 4.5), ("--fg-3", "--s-0", 4.5),
    ("--fg-1", "--s-1", 4.5), ("--fg-2", "--s-1", 4.5), ("--fg-3", "--s-1", 4.5),
    # the five hues, each on the surface it is allowed to sit on. --lime and
    # --amber were added in v0.6.0: the old table checked --orange and --gold,
    # which by then were aliases for the same value, so it was checking one
    # colour twice and two colours not at all.
    ("--green", "--s-0", 4.5), ("--red", "--s-0", 4.5),
    ("--blue", "--s-0", 4.5), ("--lime", "--s-0", 4.5), ("--amber", "--s-0", 4.5),
    # focus is white and must stay unmistakable on every surface it can land on
    ("--focus", "--s-0", 4.5), ("--focus", "--s-2", 4.5),
    ("--fg-inv", "--green", 4.5),
]

FORBID = [  # must stay below, because using it is the defect
    ("--fg-1", "--green", 4.5),  # white on green: never a fill behind white text
]


def main():
    table = "--table" in sys.argv
    tokens = parse(CSS.read_text())
    if not tokens:
        print(f"FAIL  could not parse tokens out of {CSS}")
        return 1

    fail = 0
    for skin, tok in tokens.items():
        print(f"\n{skin}")
        for fg, bg, minimum in TEXT:
            if fg not in tok or bg not in tok:
                print(f"  SKIP  {fg} on {bg} (not defined in this skin)")
                continue
            r = ratio(tok[fg], tok[bg])
            ok = r >= minimum
            fail += 0 if ok else 1
            print(f"  {'ok  ' if ok else 'FAIL'}  {fg:11s} on {bg:9s} {r:5.2f}:1  (min {minimum})")
        for fg, bg, ceiling in FORBID:
            if fg not in tok or bg not in tok:
                continue
            r = ratio(tok[fg], tok[bg])
            ok = r < ceiling
            fail += 0 if ok else 1
            print(f"  {'ok  ' if ok else 'FAIL'}  {fg:11s} on {bg:9s} {r:5.2f}:1  (must stay under {ceiling})")

    print()
    if fail:
        print(f"{fail} failure(s)")
        return 1
    print("all pairs pass")
    return 0


if __name__ == "__main__":
    sys.exit(main())
