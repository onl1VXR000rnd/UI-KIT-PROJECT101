# DENSITY

## Target

| | |
|---|---|
| Display | 2560 × 1440, 27″ |
| PPI | ≈ 109 |
| Assumption | Good eyesight, mouse + keyboard, 8h sessions |

At 109 PPI, 12px text is ≈ 2.8mm. That is comfortable for an operator and unreadable for a
casual user — which is the point. This kit is not designed to be forgiving.

## Three densities

Set on `<html data-density="…">`.

| | ULTRA *(default)* | COMPACT | COMFORT |
|---|---|---|---|
| Row height | **22px** | 26px | 30px |
| Control height | **24px** | 28px | 32px |
| Small control | 20px | 24px | 28px |
| Panel header | 24px | 24px | 28px |

ULTRA is the default because a position blotter at 26px wastes 18% of the screen on
nothing. If it reads too tight, do not zoom the browser — change `data-scale`.

## Scale

Set on `<html data-scale="…">`. Multiplies the root font size; all `rem` dimensions follow.

| Value | Effect |
|---|---|
| `0.9` | −10%, for 4K at 100% OS scaling |
| `1` | **Default**, calibrated for 1440p @ 27″ |
| `1.1` | +10% |
| `1.25` | +25%, for 1440p at 150% OS scaling |

Borders stay exactly 1px at every scale. This is deliberate: a 1.5px hairline looks blurry,
and a blurry line destroys the precision the whole system depends on.

## Structural heights

| Token | px |
|---|---|
| `--bar-h` | 36 — app bar |
| `--bar-h-2` | 24 — context bar |
| `--bar-h-3` | 22 — status bar |
| `--panel-hd` | 24 |
| `--panel-ft` | 22 |
| `--row-h` | 22 |
| `--ctl-h` | 24 |

## Spacing

A short ladder. If a gap is not on it, it should not exist.

`2 · 4 · 6 · 8 · 12 · 16 · 24 · 32`

## Grid

24 columns, `gap: 1px`, container background = `--line`.

Panels do not have borders of their own — the gaps *are* the borders. This means adjacent
panels share a single hairline instead of doubling it, which is what makes a cockpit read
as one welded instrument rather than a stack of cards.

```css
.workspace {
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  gap: 1px;
  background: var(--line);
}
```

Span helpers: `.c-3` … `.c-16`, `.c-24`.

## What we do not do

- No responsive breakpoints. A 2560px cockpit is not a phone app.
- No touch targets. Minimum interactive height is 20px, not 44px.
- No fluid type (`clamp()`). Density is a setting, not a viewport reaction.

---

## Gutter — the space *between* panels

Set on `<html data-gutter="…">`. This is a separate axis from density, and it exists
because v0.1 got it wrong.

v0.1 separated panels with `gap: 1px` over a line-coloured background. That 1px was never
padding — it *was* the hairline seam. Panels were designed to touch. It reads as "no
negative space", and the moment you want to study one panel on its own, the other eleven
lean into it.

Two concepts, two tokens:

| Token | Value | Meaning |
|---|---|---|
| `--seam` | 1px | the hairline itself. Lives **inside** panels. Never changes. |
| `--gutter` | 8px | space **between** panels. This is what gives the eye room. |
| `--frame` | 12px | workspace → viewport edge |

| `data-gutter` | `--gutter` | `--frame` | Look |
|---|---|---|---|
| `1` | 1px | 0 | welded. The seam is the only separation. Bloomberg. |
| `8` *(default)* | 8px | 12px | panels float on the void, each draws its own 1px edge |
| `12` | 12px | 16px | for a 27″ at 125% scaling |
| `16` | 16px | 20px | for review and screenshots, not for work |

At gutter 1 the workspace background becomes the line colour and panels carry no edge, so
the seam reads exactly as it did in v0.1. At any other value the background is `--void` and
each panel gets `box-shadow: inset 0 0 0 1px var(--line)` — corner ticks then read as ticks
on a void instead of artefacts on a line.

**Do not** create this space with padding inside `.panel`. It shrinks the data area and
breaks the 22px row rhythm. The gap belongs to the grid.
