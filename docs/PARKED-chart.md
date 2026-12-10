# PARKED — the price chart

**Status: parked. Not in scope for v0.5.0. No target date committed.**

Recorded here so the reasoning is not lost and not re-litigated. The chart enters the
kit when you say so, at whatever version you say so.

---

## 1. What went wrong in the first draft of this plan

The first pass scoped a chart at 8,640 candles — 5-minute bars over 30 days — and
designed a renderer around panning and zooming a real dataset.

That was a category error, not an overshoot.

> **A UI kit ships specimens, not engines.**

`Lorem ipsum dolor sit amet` is not a paragraph management system. It is five words
that show you the leading, the measure, and the colour of body text. A chart in a
component kit does the same job: it shows the candle proportions, the grid weight,
the axis rhythm, the crosshair, the up/down ink. It does not need a month of market
data to do that, and needing a month of market data is evidence that the component
has stopped being a specimen.

**Correct scope, whenever it is built:**

- **100 candles.** Fixed count. Not a function of a date range.
- **Seeded**, so the specimen is identical on every load and every screenshot.
- **Looping** — the last candle closes and a new one appears at the right edge, the
  oldest drops off. This demonstrates "live" without needing a feed.
- **No pan, no zoom.** A specimen that the user can drag is a product.
- One `requestAnimationFrame` tick per interval, not per candle.

That is roughly a fifth of the code the first draft implied, and it demonstrates
more, because a static 100-candle frame is comparable across releases and a live
feed is not.

---

## 2. SVG or canvas — the answer, for when it matters

Both draw. The difference is **who owns the pixels**.

| | SVG | Canvas |
|---|---|---|
| Model | *retained* — you create elements, the browser keeps them | *immediate* — you paint, then it is a bitmap |
| Structure | real DOM nodes | none |
| Styling | CSS applies; `var(--green)` reaches inside | CSS does not; read the token in JS |
| Events | native — `click` on a candle, free | manual hit-testing |
| Accessibility | elements can be labelled | invisible to assistive tech |
| Cost per element | one layout/style/paint node | ~0 marginal |
| Practical ceiling | ~1–2k nodes | ~100k marks |
| Text | real text, inherits font, crisp | drawn glyphs, no metrics, no selection |

Rule of thumb: **SVG is a document, canvas is a picture.** Countable parts a user
might point at → SVG. Count is a function of data → canvas.

At **100 candles** that rule points at SVG, and it is worth being honest about that:
200 nodes is nothing. SVG gives per-candle hover for free, CSS tokens reach the
candle bodies without a JS bridge, and there is no `devicePixelRatio` handling.

**Recommendation, if it is built at 100 candles: SVG.** It is less code, it inherits
the token system directly, and it can be inspected in devtools like every other
component in the kit.

Switch to canvas only if the count becomes a function of data (a real feed, a
scrollback window, thousands of bars). At that point the hybrid split applies:

```
<canvas>  plot: candles, wicks, volume, grid, crosshair
DOM       text: price axis, time axis, legend, OHLC readout
```

The split is forced by one kit rule, not by taste: `JURISDICTION.md` §7 check 2
requires a component's computed `font-size` to match the worksheet. **Canvas text
has no computed `font-size`** — it is a number passed to `fillText()`. Draw axis
labels in canvas and the chart becomes the one component exempt from the kit's own
verification. Keep the text in DOM and it inherits `--fs-9`, `--font-mono`, and
`--ui-scale` like everything else.

Not recommended at any scale: vendoring `lightweight-charts` (~45KB). The kit's
install is `<link>` + `<body data-*>`, zero dependencies, no build step. If the
requirement ever outgrows the specimen, put a seam in front of it —

```js
AEON.chart.mount(el, { adapter: 'native' })              // built-in
AEON.chart.mount(el, { adapter: 'lightweight-charts' })  // later, if ever
```

— so the decision stays reversible without rewriting the panel.

---

## 3. What the specimen must contain

- candles + wicks, hollow bodies on up (the TradingView convention)
- optional volume band, 20% height
- price axis right, time axis bottom
- horizontal grid only, `--line`, never vertical (vertical lines compete with the
  candles for the same axis of attention)
- crosshair, 1px dashed `--line-3`
- up/down ink from `--green` / `--red`, plus the sign glyph in the OHLC readout
- **no candle animation.** Motion in this kit explains origin; it does not perform
  (`src/tokens/motion.css`). A candle appears; it does not grow.

Data shape, fixed now so the seam is real:

```js
{ t: 1700000000, o: 90241.5, h: 90310.2, l: 90198.7, c: 90275.1, v: 1284 }
```

---

## 4. Where it would sit

Not decided, because the chart is not in scope. When it is: the 2560 CSS-px
composition has headroom that a chart column would consume naturally (see
`INTAKE-panels-v18.md` §1.2). Until then that headroom belongs to the log panel and
to the panels' own growth.

The chart is not a reason to change the grid now. The grid is designed to accept a
fifth and sixth column without being rebuilt.
