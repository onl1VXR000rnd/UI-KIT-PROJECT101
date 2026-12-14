# GATE — v0.8.1, the rest of the sweep

Eighteen snapshots, six views × three widths, taken after the cockpit took the tonal
skin. Nothing in this folder was drawn by hand: `preview/shot.py` produced it.

```
python3 tools/law.py            # 10 rules, 0 breaches
python3 tools/contrast.py       # 81 pairs, 3 skins, 0 skips
python3 preview/measure.py      # 57/57 elements, 0 overflow, 0 JS errors
./build.sh                      # hash bound, 25 var() calls resolved
```

## What changed since v0.8.0

| Area | What to look at |
|---|---|
| Cockpit row | Four modules now sit on `--sf-panel` with the two lime corner brackets. No control carries a border. |
| Timeframe + close filter | Selected is `--tint-select` under a 2px `--acc-up` rule — the first use of that token. |
| BUY / SELL | Two tonal blocks (`--tint-ok` / `--tint-down`), not two bordered candy blocks. Two solids side by side would break SOLID IS SINGULAR. |
| CLOSE ALL armed | Solid orange, not solid blue. Armed is the one block that commits. |
| Balance | `--ink-1`. It was blue; blue means "up" and a balance is neither. |
| P&L cells | Caption `--ink-4`, figure `--ink-1` — the mock's inversion is gone, its geometry is not. |
| Tokens view | Rewritten: four-step ladder, two line tokens, seven roles, three skin cards at their real values. |
| Spec / Gate views | Rules, focus contract, locked decisions, contrast matrix and counters all rewritten to the laws that hold. |

## What the gates caught on the way

- **60 dead `var()` calls** in `index.html`. v0.8.0 renamed the palette; the page kept
  calling the old names. CSS does not error on that — the property falls back to
  `inherit` — so the swatches went transparent and every gate stayed green. `build.sh`
  resolves every `var()` now.
- **`--focus` was skipped in both skins.** `tools/contrast.py` parsed each skin block on
  its own instead of merging it over `:root`. The gate reported three skins and measured
  two and a half.
- **`.pnl__c b` outranked `.num--down`.** The direction colour was painted and then
  painted over: `TODAY PNL` was red, the figure under it was not.
- **`rgba(255, 26, 26)`** was still hiding in `.btn--short:hover` — the v0.7 red, in a
  release that had retired it. `tools/law.py`'s stale-palette rule now knows every
  palette this kit has retired.

## What to look at first

1. **The brackets on the cockpit.** Four modules, two 14px corners each. If the row now
   reads as four instruments instead of one strip, the pass did its job; if the corners
   fight the 12u gutter, the gutter is the thing to change, not the bracket.
2. **`TODAY PNL`.** The caption is a label again and the figure is red. It is the one
   place where the mock's own inversion was deliberately undone.
3. **Grayscale.** Action `#d4d4d4` against up `#a8a8a8` — 4% apart in v0.8.0, which is
   one role in a skin whose only carrier is luminance. They are 1.5× apart now.
