# GATE — v0.6.0, the material

Eighteen snapshots, six views at three windows, taken from the tagged build. This folder
is the evidence the Gate view claims: if a number in `index.html` view 06 disagrees with
this folder, the page is wrong.

```
console-*.png      the welded rack, at the window it is built for
components-*.png   the catalog: controls, choice, input, status, tabs, balance, P&L, workspace
patterns-*.png     row rhythm, armed action, panel anatomy
tokens-*.png       surface law, hue map, three faces, motion, material law, skins
spec-*.png         eight rules, focus, spacing, twenty locks, inventory, refusals
gate-*.png         this page
```

The gate is a script, not a table:

```
python3 tools/law.py            # 8 banned properties, exit 1 on a hit
python3 tools/contrast.py       # 45 pairs across three skins
python3 preview/measure.py      # 57 selectors x 3 widths, overflow, density, JS errors
./build.sh                      # markup and stylesheet share a content hash
```

## What the scripts assert, at this build

| Check | Result |
|---|---|
| banned properties (text-shadow, filter, gradients, inset rim, radius, glow) | **0 breaches** across 5,157 lines of CSS |
| inventory selectors resolved at 2560 / 1920 / 1440 | **57 / 57**, no missing, no zero box |
| horizontal or vertical overflow inside any element | **0** at all three widths |
| leaf text nodes under 9px, all six views, all three widths | **0** |
| JS errors on load | **0** |
| contrast pairs, three skins | **45 / 45**, lowest 4.61:1 (state on black) |
| rack height at 2560 | **1307px**, 38px above the frame, no scroll |
| rack height below 2160 | **1086px**, scrolls 100px at 1080 and 280px at 900 |
| page height, console | 1440 / 1180 / 1180 — the only view that fits its window exactly |

## What the density gate found

The first run of the 9px floor found **80 labels in the console and 5 in the workspace**
below it: every 11u and 10u label in the kit, which is 8.25px at the 0.75u floor. They
are 12u now. Three of those fixes then caused overflows, which is the gate working:

| Fix | Overflow it caused | Resolution |
|---|---|---|
| label 10u → 12u | swap figure needed 74px inside a 69px cell | column 76u → 86u |
| label 10u → 12u | `EXECUTE LONG` needed 99px inside 97 | verb 24u → 23u, padding 8u → 6u |
| label 10u → 12u | role tracking was 6px of a 97px cell | tracking 0.07em → 0.02em |

## What to look at

1. **The console has no gutters.** Seven panels, one hairline between any two of them,
   because the gap *is* the line. If you can count seven cards, the weld failed.
2. **The bottom row is a floor, not a leftover.** Venue health, session, gross exposure —
   the three things you check when nothing is happening. At 2560 they land 38px above the
   frame; below 2160 the rack scrolls instead of shrinking, because shrinking is what put
   labels at 7.4px.
3. **The Gate view is the argument.** Eight defects, each one found by a tool and none of
   them visible in a screenshot: a 0.62px unit floor, a side rail with no `data-v`, gold
   surviving its own deletion through an alias, `1fr` resolving as max-content against an
   indefinite container.
4. **Tokens documents two surfaces, not six.** 48 references resolve to `#000000`, 12 to
   `#111111`, 8 to the pressed `#191919` — counted from the built stylesheet.
