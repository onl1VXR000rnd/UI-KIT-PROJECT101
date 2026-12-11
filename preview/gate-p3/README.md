# GATE — P3, the three new components

Nine panels were the frame's trial. This is the components': matrix, readout, command
pad, each built against its own panel in view 02 so it can be seen at real size with
real fixtures.

```
components-1440.png    full page, 1440
components-1920.png    full page, 1920
components-2560.png    full page, 2560
states-1440.png        the row, and the three states of the command pad
```

The gate is a script, not a table:

```
python3 preview/measure.py     # 33 checks, exit 1 on failure
python3 tools/contrast.py      # 39 pairs across three skins
```

## What the script asserts

| Check | Result |
|---|---|
| header height identical across the row, three widths | **24px**, one value |
| footer seams on one baseline | 3/3 at 946.27 |
| overflow, any element in any of the three panels | **0** |
| a body repeating its own panel title | **0** |
| JS errors | **0** |
| matrix value / label | 13px mono / 9px core |
| readout hero | 32px, mono, tabular |
| sub-readout | 15px |
| command verb | 18px **Orbitron** |
| price line | 10px mono, not command |
| log scale across the travel | 0.01 → 10, monotonic, midpoint 0.32 |
| two `ArrowUp` from 0.50 | 0.52 — one lot per press, not one slider position |
| 10 lots | refused: `aria-invalid`, sides disabled, `659,200 > cap 250,000` |
| refusal | replaces the scale labels, so the panel does not resize |
| armed | `CONFIRM · 3 POS · −182.40`, panel takes the gold ring, row collapses to one target |

## Blast radius

Measured against `57afe77` (the P2 gate), 18 screenshots, timers frozen so a clock
tick is not mistaken for a regression:

| View | mean Δ | pixels > 16 |
|---|---|---|
| 01 console | 0.03 | 0.03% |
| 02 components | 7.09 | 9.93% |
| 03 patterns | 0.03 | 0.03% |
| 04 tokens | 0.03 | 0.03% |
| 05 spec | 0.03 | 0.03% |
| 06 trading OS | 0.04 | 0.06% |

Five views are at antialiasing noise — the panel edge moved from `.workspace > .panel`
to `.panel` and the same 1px lands on the same pixels. One view carries the three new
panels, which is the intended radius.

## What to look at

1. **The matrix's footer is four cells, not five.** The fifth did not fit at the width
   the mock itself drew, and it repeated the body. If four reads as thin, the fix is a
   wider panel, not a shorter label.
2. **The armed row collapses.** `CLOSE BUY` and `CLOSE SELL` disappear for three
   seconds so the only target on screen is the one you meant. If that feels like a
   layout jump, the alternative is a label that does not fit.
3. **The refusal replaces the scale labels.** The reason appears where the number is,
   in the same 12px line, so an order that will be refused never moves the panel.
