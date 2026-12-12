# GATE — v0.7.0, the names

Eighteen snapshots, six views at three windows, from the tagged build. The pixels are
v0.6.0's by design; what changed is what the kit says about itself.

```
console-*.png      the welded rack — log is now components/log.css, not console CSS
components-*.png   the catalog — plus the Log panel: component on the left, contract on the right
patterns-*.png     row rhythm, armed action, panel anatomy
tokens-*.png       surface law, hue map, three faces, motion, material law (10 rules), skins
spec-*.png         eight rules, focus, spacing, twenty-two locks, inventory, refusals
gate-*.png         the evidence
```

## What this release changed, and what it refused to

| | v0.6.0 | v0.7.0 |
|---|---|---|
| Type tokens | `--fs-15/18/24/32` rendering 14/17/22/30 | `--fs-14/17/22/30` — **the name is the pixel** |
| Gold | retired in the changelog, aliased in the stylesheet | deleted: `--gold`/`--orange` gone, every consumer on `--amber` |
| Law | 8 banned properties | **10** — retired aliases and stale palette literals |
| Log | CSS scoped to `body[data-view="console"]` + a second copy in `alert.css` | `src/components/log.css`, one implementation, `--log-rows` |
| Ticket EXECUTE | 49×72 empty box | verb, role, 1px seam, data |
| Pixels | — | **unchanged on purpose** |

## Gates at this build

| Check | Result |
|---|---|
| material law | **10 rules, 0 breaches** |
| contrast | **45/45** across three skins |
| inventory | **57/57** at 2560 / 1920 / 1440, 0 overflow, 0 text under 9px |
| build contract | markup and stylesheet share hash `26e5eb59`… and `build.sh` fails if they do not |

## What to look at

1. **The Log panel is two columns.** The component at the width a real panel would give
   it, and its contract beside it. A log at 2500px wide is a 2300px message column,
   which is not a log — it is a corridor.
2. **Four rows, four severities, one hue each.** Green for a fill, blue for the system
   talking, amber for drift, red for a breach. The hue reaches the 3px rail and the
   11px level and stops: a wall of green text would out-shout the P&L beside it.
3. **`--log-rows: 4` sets the height and the eviction together.** Change it to 40 and
   both move; there is no second copy of the number in JS to drift.
4. **The tokens view now states the naming rule** in the type panel footer:
   `8 / 9 / 10 / 11 / 12 / 13 / 14 / 17 / 22 / 30 — the name is the pixel`.
