# AEON Component UI Kit

**v0.8.1** · Dark-only control surface for technical operators.

A UI kit for interfaces that are used, not demoed. Built for AEON‑LTX Trading OS:
2560×1440 @ 27″, keyboard-first, high information density, no light mode, no mobile.

> Zero radius. Zero shadow. Four surfaces, inward. Six ink steps. A border only where it means something.

> **Status — v0.8.1.** The palette is the redesign's, transcribed: four inward surface
> steps, six ink steps, orange as the action hue, lime corner brackets instead of panel
> borders. Controls are filled, not outlined. The sweep is finished — the cockpit row
> takes the same skin, the spec copy describes the laws that hold, and the three skins
> are retuned. See **Sources of truth**.

## Live preview

| Project | Description | Live Preview |
|---|---|---|
| AEON Component UI Kit | Interactive component lab with six views and three skins. | <a href="https://onl1vxr000rnd.github.io/UI-KIT-PROJECT101/" target="_blank" rel="noopener noreferrer">▶ Open Live Preview</a> |

---

## Why this exists

Most component libraries optimise for being inoffensive and end up looking like nothing.
AEON takes the opposite bet: a single black surface, hairline structure, hard square
geometry, and colour that is only ever allowed to mean something. Depth is a rule, never
a light — no gradient, no shadow, no glow, anywhere.

The visual language is an instrument panel, not a website. If a pixel does not carry
information, it is a bug.

---

## Quick start

```html
<link rel="stylesheet" href="dist/aeon.css">

<body data-density="ultra" data-scale="1" data-skin="aeon">
```

That is the whole install. No build step, no dependencies, no JS required for layout.

Optional behaviour layer:

```html
<script src="src/js/core.js"></script>
```

`core.js` exposes `window.AEON` — toast, overlay, palette, tabs, segmented, switchers,
clock, row selection, copy. Every state it sets is a `data-*` or `aria-*` attribute, so
the CSS never depends on JS internals.

---

## File map

```
aeon-ui-kit/
├── index.html              the whole lab — six views, one page
├── dist/aeon.css           bundle — drop this into a project
├── fonts/                  self-hosted woff2 (Chakra Petch · Orbitron · Share Tech Mono)
├── build.sh                concatenates src/ into dist/, refuses a drifted hash
├── tools/                  law.py (banned properties) · contrast.py (WCAG pairs)
├── preview/                measure.py (inventory + layout + density) · snapshots
├── src/
│   ├── tokens/             color · type · space · motion
│   ├── base/               reset · chrome · type · util · fonts
│   ├── components/         button (TCBS) · form · table · panel · meter · log · strip · …
│   ├── patterns/           shell · console · blotter · ladder · ops
│   └── js/                 core.js · cmd.js (command pad) · lab.js (demo only)
└── CHANGELOG.md
```

### Six views, one page

`index.html` is a single shell with six views. Nav switches them, `Ctrl+1`…`Ctrl+6` does the
same from the keyboard, and the hash keeps them linkable (`index.html#gate`). CSS does the
hiding via `body[data-view]`, so the lab still reads with JavaScript off — it just stays on
whichever view the markup defaults to.

| # | View | Contains |
|---|---|---|
| 01 | Console | the composed trading surface — one welded rack, 7 panels |
| 02 | Components | the primitive catalog — 9 panels, including the log and its contract |
| 03 | Patterns | index, row rhythm, armed action, panel anatomy |
| 04 | Tokens | surface law, hue map, three faces, motion, the law itself, skins |
| 05 | Spec | eight rules, focus contract, spacing ladder, twenty-two locks, inventory, refusals |
| 06 | Gate | the evidence: four gates, contrast matrix, three widths, nine caught defects |

### Controls

| Group | Values | Axis |
|---|---|---|
| Density | ULTRA · COMPACT · COMFORT | row height |
| Scale | 90 · 100 · 110 · 125 | root font size |
| Gap | 1 · 8 · 12 · 16 | space **between** panels |
| Skin | AEON · REDSHIFT · GRAYSCALE | token remap |

All four persist to `localStorage` when the page is served over http(s). On `file://` the
browser blocks storage, so they reset on reload — the controls still work, they just forget.

## Sources of truth

There are no design documents in this repository. The `docs/` tree — fifteen files — was
deleted in v0.7.2. It had recorded interpretations as law (a 24px header band on every
panel, `MTD` as a badge, "overlay: black plus a rule, never a shadow"), and later
sessions read those pages back as the source instead of as an opinion. A wrong guess
that gets written down does not stay a guess; it becomes a requirement.

What replaces them is not another document. It is a split of authority and three things
that can fail.

| Question | Authority | Where it lives |
|---|---|---|
| What exists, and what data does it show? | the v18 mock | `tradingos-ui-kit-panels-v18.html` (kept outside the repo); its 57-element inventory is the `INVENTORY` list in `preview/measure.py` |
| What does it look like? | the redesign | the Illustrator panels, colour-picked in v0.8.0 and applied to the whole kit in v0.8.1 — 22 values, transcribed at their own numbers |
| What is forbidden? | the law | `tools/law.py`, which fails the build |
| Does the build agree with itself? | the contract | `build.sh`, which refuses a drifted hash |
| Is anything missing or clipped? | the gate | `preview/measure.py` |

Two rules follow, and they are the point of the whole change:

1. **Structure and skin have separate owners.** The mock owns what exists — which
   blocks, which columns, which data, in what order. The redesign owns how it looks —
   surfaces, tones, type, controls. Neither may overrule the other. v0.7.1 let the mock
   own both, which is why a redesign of the *skin* would have looked like a regression
   against a 0.0px diff.
2. **A statement that cannot fail a build is not a rule.** If something has to be
   enforced, it goes into `tools/law.py`, `build.sh` or `preview/measure.py`. Prose is
   allowed to describe; it is not allowed to prescribe.

Edit `src/`, then:

```bash
./build.sh
```

---

## The material law

> **Status — v0.8.1.** Rules 1, 2, 3 and 5 below are written in the redesign's terms
> now. Rules 4, 6, 7 and 8 never changed.

Three foundations from the brief, and two of them are negative rules. A negative rule in
a document is a preference; a negative rule that fails a build is a law. `tools/law.py`
is the second kind.

1. **Four surface steps, inward.**
   `#07070a` page, `#050507` panel, `#030305` row, `#000000` well — about 2% luminance
   apart, each one step deeper than the thing that contains it. Depth is a step, and a
   border only survives where it is structural or where the edge *is* the meaning.

2. **A rule where it is structural, a step everywhere else. Never a light.**
   Zero gradients, zero shadows, zero inset rims, zero glow. A hairline is a cell
   separator, not a box drawn round a control.

3. **One hue, one job — plus a channel and a region.**
   Orange = action. Green = status. Blue = data up, and the selected filter. Red = data
   down. Lime = the frame and a parameter. `#ff0000` = the slider thumb, and nothing
   else. White = focus, which is not a meaning.

4. **Saturated area is bounded.**
   One hue ≤ 4% of the viewport; all solid blocks ≤ 10%. A solid fill is the loudest
   thing on a dark screen, so there is at most one per panel.

5. **Focus is white, 2px.** An affordance does not get to spend a hue — except a field,
   which is a well with no edge to change and rings in orange instead.

6. **State is a doubled edge, never a glow.** Nothing in this kit emits light.

7. **A destructive action is armed, never one click.**

8. **No element leaves the build without a written reason.** The inventory is a test.

---

## Gates

Four, and each one can fail. They run before every commit.

| Gate | Command | Asserts |
|---|---|---|
| Material law | `python3 tools/law.py` | 10 banned properties, 0 breaches — including the literals of every retired palette |
| Inventory | `python3 preview/measure.py` | 57 selectors × 3 widths, 0 overflow, 0 text under 9px |
| Contrast | `python3 tools/contrast.py` | 3 skins × 27 pairs, three named tiers: data 4.5, label 1.5, signal 2.0 |
| Build contract | `./build.sh` | markup and stylesheet share a content hash, and every `var()` in the page resolves |


---

## What is deliberately missing

Drop shadows · border radius · pill shapes · glassmorphism · backdrop filters ·
scanlines · glitch text · particles · gradient mesh · light mode · mobile breakpoints ·
eight shades of grey · a fourth accent colour.

---

## Target

| | |
|---|---|
| Display | 2560 × 1440, 27″ (≈109 PPI) |
| Density default | ULTRA — 22px rows, 24px controls, 11px data |
| Scale | `--ui-scale` 0.9 / 1.0 / 1.1 / 1.25 |
| Input | mouse + keyboard. No touch targets. |
| Session | 8+ hours continuous |

Do not zoom the browser. Use `data-scale`. That is what it is for.

---

## Browser support

Chromium 105+, Firefox 110+, Safari 16+. Uses `color-mix()`-free CSS custom properties,
`clip-path`, `:focus-visible`, `inset`, and container-free grid. No polyfills.

---

## Licence

Internal. Not for redistribution.
