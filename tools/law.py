#!/usr/bin/env python3
"""Material law for the AEON kit, v0.8.1.

The design brief has three foundations - solid/flat surface, strict orthogonal
geometry, dynamic modular composition - and the first two are negative rules.
A negative rule that lives in a document is a preference; a negative rule that
fails a build is a law. This is the second kind.

    python3 tools/law.py            # check, exit 1 on any breach
    python3 tools/law.py --report   # list every rule and its count

Why this exists at all: the grey bevel on every panel in v0.5.0 was not a
decision. It was three separate rules meeting - a surface lighter than the
page, a 2.2% white gradient on every header, and a 1px light rim drawn inside
every panel. Nobody wrote "bevel". A grep would have caught all three.

Banned, and the reason each one is on the list:

  text-shadow        a figure that glows is a figure competing with its label
  backdrop-filter    blur is a material we do not have (no glass in this kit)
  filter             a filter throws away control exactly where it matters
  linear/radial-grad fake light. If a surface needs separating, use a rule
  inset 0 0 0 1px    a uniform light rim inside a shape reads as a bevel
  border-radius      strict orthogonal geometry: only 0, and 50% for dots
  --glow-*           no state emits light; a doubled edge is louder
  --gold-*/--orange- retired hues. An alias keeps a deleted colour alive, and a
                     palette that survives its own deletion is not a palette
  stale palette      the hex and rgba values of the retired palettes - v0.5,
                     v0.6 and v0.7. A literal is how the old red outlived the
                     new one by three releases while every token said
                     otherwise. v0.8.1 adds the v0.7 set and the cockpit's own
                     --tos-* set: that file was the last place a colour could
                     be written without a name, and it stayed there for a
                     release because the rule only knew the older reds.

The one documented exception is meter ticks, which are a repeating pattern
rather than a light, and are named below so the exception is visible in the
output instead of hidden in a comment.
"""

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

RULES = [
    ("text-shadow", r"text-shadow\s*:", "no glowing type"),
    ("backdrop-filter", r"backdrop-filter\s*:", "no blur - this kit has no glass"),
    ("filter", r"(?<![-\w])filter\s*:", "no filters"),
    ("radial-gradient", r"radial-gradient\s*\(", "no radial light"),
    ("linear-gradient", r"(?<!repeating-)linear-gradient\s*\(", "no smooth gradient"),
    ("uniform inset rim", r"box-shadow\s*:[^;]*inset\s+0\s+0\s+0\s+1px", "a rim inside a shape is a bevel"),
    ("border-radius", r"border-radius\s*:(?!\s*(?:0(?:px)?\s*[;}]|50%|999px|100%))", "strict orthogonal geometry"),
    ("glow token", r"--glow-[\w-]+\s*:(?!\s*none)", "no state emits light"),
    # v0.7.0. Gold was retired in v0.6.0 and survived as --gold/--orange aliases
    # for a release, which meant "gold retired" was true in the changelog and
    # false in the stylesheet. badge.css was still painting its warn border with
    # the OLD orange, rgb(255,138,31), a hue that matched no token at all.
    ("retired alias", r"--(?:gold|orange)[\w-]*\s*:", "a deleted hue kept alive by an alias"),
    ("stale palette", r"(?:#6AFF00|#FF3B4E|#2E7BFF|#FF1A1A|#0A84FF|#1EE600|#A9EF00|#FFC53D|#5AB0FF|#FF5C5C|#FFD673|#6BFF4D|#C8FF4D|#FFEFC0|#FF4D0A|#1EC800|#0F7F00|#B00000|#D40000|#FF3000|#821800|#0000A3|#1A0508|#24080C|#4E4E57|#A8A8B0|#EDEDF0|#8A8A92|rgba\(\s*255\s*,\s*59\s*,\s*78|rgba\(\s*46\s*,\s*123\s*,\s*255|rgba\(\s*255\s*,\s*138\s*,\s*31|rgba\(\s*184\s*,\s*255\s*,\s*61|rgba\(\s*255\s*,\s*26\s*,\s*26|rgba\(\s*10\s*,\s*132\s*,\s*255|rgba\(\s*169\s*,\s*239\s*,\s*0|rgba\(\s*30\s*,\s*230\s*,\s*0|rgba\(\s*255\s*,\s*197\s*,\s*61|rgba\(\s*255\s*,\s*120\s*,\s*90)", "a literal from a retired palette"),
]

# a repeating-linear-gradient is a pattern, not a light: allowed only here
EXCEPTIONS = {"src/components/meter.css"}


def scan():
    hits = []
    for path in sorted(SRC.rglob("*.css")):
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text()
        # strip block comments but keep the line count, so a rule named in a
        # comment is not a breach and a breach is still reported on its line
        text = re.sub(r"/\*.*?\*/",
                      lambda m: "\n" * m.group(0).count("\n"), text, flags=re.S)
        for lineno, line in enumerate(text.splitlines(), 1):
            stripped = line.strip()
            if stripped.startswith("/*") or stripped.startswith("*"):
                continue
            for name, pattern, why in RULES:
                if re.search(pattern, line, re.I):
                    if name == "linear-gradient" and rel in EXCEPTIONS:
                        hits.append((rel, lineno, name, why, True))
                        continue
                    hits.append((rel, lineno, name, why, False))
    return hits


def main():
    hits = scan()
    breaches = [h for h in hits if not h[4]]
    waived = [h for h in hits if h[4]]

    if "--report" in sys.argv:
        print(f"{'rule':<20} {'why':<46} count")
        for name, _, why in RULES:
            n = sum(1 for h in hits if h[2] == name and not h[4])
            print(f"{name:<20} {why:<46} {n}")
        print()

    for rel, lineno, name, why, waived_here in breaches:
        print(f"BREACH  {rel}:{lineno}  {name}  - {why}")

    if waived:
        print(f"\nwaived: {len(waived)} repeating-linear-gradient in meter ticks "
              f"(a pattern, not a light) - {waived[0][0]}")

    if breaches:
        print(f"\nFAIL  {len(breaches)} breach(es) of the material law.")
        return 1

    print(f"PASS  material law: {len(RULES)} rules, 0 breaches"
          f"{f', {len(waived)} waived' if waived else ''}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
