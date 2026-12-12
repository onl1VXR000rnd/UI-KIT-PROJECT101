# PARKED — out of scope, on purpose

**Status: §2 (the log) was unparked and built in v0.7.0. §1 (the chart) stays parked,
no target date committed.**

Recorded so the reasoning is not lost and not re-litigated. Each item enters the kit
when you say so, at whatever version you say so.

Two things live here: the price chart (§1) and the advanced log (§2). They have the
same shape — both are products wearing a component's clothes — and the same rule
applies to both: **a UI kit ships specimens, not engines.**

---

## 1. The price chart

### 1.1 What went wrong in the first draft of this plan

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

### 1.2 SVG or canvas — the answer, for when it matters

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

### 1.3 What the specimen must contain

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

### 1.4 Where it would sit

Not decided, because the chart is not in scope. When it is: the 2560 CSS-px
composition has headroom that a chart column would consume naturally (see
`INTAKE-panels-v18.md` §1.2). Until then that headroom belongs to the panels' own
growth — wider panels show **more cells, not bigger text**.

The chart is not a reason to change the grid now. The grid is designed to accept a
fifth and sixth column without being rebuilt.

---

## 2. The advanced log — built in v0.7.0, as a specimen

> **Resolved 2026-12-13.** The four-row log shipped as `src/components/log.css`: the
> depth is `--log-rows` (height and eviction read from one value), severity is a class
> chosen from the event name, and the a11y contract is `role="log"` +
> `aria-live="polite"` + `aria-relevant="additions"`. What was *not* built is the
> product in the table below — no buffer, no filter, no pause, no virtualisation. The
> reasoning in this section is why: those are a log viewer's features, and a kit ships
> specimens. The section is kept because the line between the two is the useful part.

## 2.1 The advanced log, as it was scoped

### 2.1 Why the four-row strip is not it

`log.css` in v0.5.0 is four rows, newest first, oldest evicted, height locked at 72px
(`PANEL-FRAME.md` §3, `INTAKE` §7.4). That is a specimen. It proves the typography,
the severity mapping, the a11y attributes and the height discipline — and it is
deliberately incapable of doing what a real operator log does.

The difference is not size. It is that **the real log has opinions about time**, and
the specimen has none:

| | specimen (v0.5.0) | advanced log (later) |
|---|---|---|
| Depth | fixed 4 | `--log-rows` becomes a variable, 4–40 |
| History | none — evicted rows are gone | ring buffer, retention by count or age |
| Scroll | impossible by design | virtualised, anchored at the tail |
| Filter | none | by severity, by source, by substring |
| Pause | none | freezes the stream without dropping it |
| Grouping | none | collapse a burst into `×14` |
| Time | `HH:MM:SS` | `HH:MM:SS.mmm` + relative age |
| Export | none | copy as text, copy as JSON |
| Keyboard | none | ↑↓ through rows, `Enter` to expand |

The moment `--log-rows` stops being a lock, the component's height stops being
statically knowable, and the frame contract that makes the five-panel row align has
to be re-derived. That is why this is a **different component**, not a variant:
`.log` versus `.log--console`, sharing tokens, sharing the severity taxonomy, sharing
the event bus, sharing nothing else.

### 2.2 What the specimen already gives it

The four-row strip is not wasted work, and the reason is worth writing down, because
it is the same reason the mock was worth building eighteen times:

- **The severity taxonomy** (`ok` / `warn` / `crit`, mapped from the event name, never
  from the message text) is the hard part, and it is settled.
- **The event bus as the only input** (`aeon:*`) means the advanced log subscribes to
  the same stream. No refactor.
- **`role="log"` + `aria-live="polite"` + `aria-relevant="additions"`** — the a11y
  contract is the same at any depth, and getting it wrong at four rows is cheaper to
  find than at forty.
- **The height lock** is a discipline the advanced log has to solve differently
  (virtualised rows, fixed viewport), but the requirement is identical: a log never
  sizes its container.

### 2.3 Why it is parked rather than scheduled

Because it is a product, and products need a use case to be good. Four rows answer
"what just happened". A filterable, pausable, 40-row console answers "why did that
happen", and answering that well means knowing what the operator was actually doing
when it broke — which is knowledge the kit does not have yet and would only be
guessing at.

Building it now would produce a component shaped like a log viewer rather than one
shaped like this kit. It enters when there is a surface that needs it, at whatever
version that is.
