# AEON Component UI Kit

**v0.7.0 "LEGIBLE"** · Dark-only control surface for technical operators.

A UI kit for interfaces that are used, not demoed. Built for AEON‑LTX Trading OS:
2560×1440 @ 27″, keyboard-first, high information density, no light mode, no mobile.

> Zero radius. Zero shadow. Two surfaces. Five hues, one job each. Nothing decorative.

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
├── docs/                   INDEX · SOUL · DECISIONS · JURISDICTION · INTAKE · PANEL-FRAME · PLAN · …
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
| 06 | Gate | the evidence: four gates, contrast matrix, three widths, eight caught defects |

### Controls

| Group | Values | Axis |
|---|---|---|
| Density | ULTRA · COMPACT · COMFORT | row height |
| Scale | 90 · 100 · 110 · 125 | root font size |
| Gap | 1 · 8 · 12 · 16 | space **between** panels |
| Skin | AEON · REDSHIFT · GRAYSCALE | token remap |

All four persist to `localStorage` when the page is served over http(s). On `file://` the
browser blocks storage, so they reset on reload — the controls still work, they just forget.

Scope, panel mapping and phase order: [`docs/PLAN-v0.2.md`](docs/PLAN-v0.2.md).

Who owns what when a mock and this kit disagree — including the normalization procedure
that turns a drawing into dimensions, and the verification that replaces "it matches the
crop": [`docs/JURISDICTION.md`](docs/JURISDICTION.md).

Every document, with its status and a reading order for a cold start:
[`docs/INDEX.md`](docs/INDEX.md).

**v0.6.0 "ENGINEERED" is built.** v0.5.0's P4–P9 were parked: building the log, the
timeframe strip and the worked example in a material that was about to be replaced would
have meant building five things twice. The decisions are in
[`docs/DECISIONS.md`](docs/DECISIONS.md) — locks 1–16 with the v0.5.0 and v0.6.0
amendments, and four new locks on the surface, the palette, the unit and the inventory.

Edit `src/`, then:

```bash
./build.sh
```

---

## The material law

Three foundations from the brief, and two of them are negative rules. A negative rule in
a document is a preference; a negative rule that fails a build is a law. `tools/law.py`
is the second kind.

1. **Black is structure. One grey is agency.**
   `#000000` for every surface that holds information, `#111111` for what you can press,
   and nothing else. Six steps of grey are six chances to fake depth.

2. **Hierarchy is a rule and a value step. Never a light.**
   Zero gradients, zero shadows, zero inset rims, zero glow. Depth is a 1px hairline.

3. **One hue, one job — plus a channel and a region.**
   Green = measurement up. Red = measurement down and destruction. Blue = action.
   Lime = parameter. Amber = state. White = focus, which is not a meaning.

4. **Saturated area is bounded.**
   One hue ≤ 4% of the viewport; all solid blocks ≤ 10%. A solid fill is the loudest
   thing on a dark screen, so there is at most one per panel.

5. **Focus is white, 2px.** An affordance does not get to spend a hue.

6. **State is a doubled edge, never a glow.** Nothing in this kit emits light.

7. **A destructive action is armed, never one click.**

8. **No element leaves the build without a written reason.** The inventory is a test.

---

## Gates

Four, and each one can fail. They run before every commit.

| Gate | Command | Asserts |
|---|---|---|
| Material law | `python3 tools/law.py` | 10 banned properties, 0 breaches |
| Inventory | `python3 preview/measure.py` | 57 selectors × 3 widths, 0 overflow, 0 text under 9px |
| Contrast | `python3 tools/contrast.py` | 3 skins × 15 pairs, AA on every text pair |
| Build contract | `./build.sh` | markup and stylesheet share a content hash |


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
