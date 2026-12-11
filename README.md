# AEON Component UI Kit

**v0.3.0** · Dark-only control surface for technical operators.

A UI kit for interfaces that are used, not demoed. Built for AEON‑LTX Trading OS:
2560×1440 @ 27″, keyboard-first, high information density, no light mode, no mobile.

> Zero radius. Zero shadow. One accent per job. Nothing decorative.

## Live preview

| Project | Description | Live Preview |
|---|---|---|
| AEON Component UI Kit | Interactive component lab with six views and three skins. | <a href="https://onl1vxr000rnd.github.io/UI-KIT-PROJECT101/" target="_blank" rel="noopener noreferrer">▶ Open Live Preview</a> |

---

## Why this exists

Most component libraries optimise for being inoffensive and end up looking like nothing.
AEON takes the opposite bet: a near-black luminance ladder, hairline structure, hard
square geometry, and colour that is only ever allowed to mean something.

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
├── fonts/                  self-hosted woff2 (Barlow · Chakra Petch · JetBrains Mono)
├── build.sh                concatenates src/ into dist/
├── preview/                snapshots, gates, and the scripts that take them
├── src/
│   ├── tokens/             color · type · space · motion
│   ├── base/               reset · chrome · type · util · fonts
│   ├── components/         button · form · table · panel · matrix · readout · strip · …
│   ├── patterns/           shell · blotter · ladder · cmdpad
│   └── js/                 core.js · cmdpad.js (components) · lab.js (demo only)
├── docs/                   INDEX · SOUL · DECISIONS · JURISDICTION · INTAKE · PANEL-FRAME · PLAN · …
└── CHANGELOG.md
```

### Six views, one page

`index.html` is a single shell with six views. Nav switches them, `Ctrl+1`…`Ctrl+6` does the
same from the keyboard, and the hash keeps them linkable (`index.html#redesign`). CSS does the
hiding via `body[data-view]`, so the lab still reads with JavaScript off — it just stays on
whichever view the markup defaults to.

| # | View | Contains |
|---|---|---|
| 01 | Console | the composed trading surface — 7 panels |
| 02 | Components | the primitive catalog — 7 panels |
| 03 | Patterns | index, row rhythm, armed action, panel anatomy |
| 04 | Tokens | surface ladder, accents, type system |
| 05 | Spec | five rules, focus contract, spacing ladder, locked decisions |
| 06 | Trading OS | the AEON-LTX console rebuilt on kit primitives |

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

**v0.5.0 "SOUL" is signed and not yet built** — five panels from `panels-v18`, a frame
for each, `#6AFF00`, Orbitron bounded to commands. Scope: [`docs/INTAKE-panels-v18.md`](docs/INTAKE-panels-v18.md)
§7–§9. Phase order: [`docs/PLAN-v0.5.0.md`](docs/PLAN-v0.5.0.md).

Edit `src/`, then:

```bash
./build.sh
```

---

## The five rules

1. **Hierarchy comes from luminance, never from shadow.**
   Seven surface steps, each ~1.5–2.6× the previous. Lines are cool white at 14/26/42%.

2. **One hue, one job.**
   Blue = interaction. Green = live/up. Red = down/breach. Orange = degraded.
   Gold = focus/armed. Navy = structure (not an accent).

3. **High chroma lives on small areas.**
   Accents may touch ≤5% of the screen. Large surfaces stay low-chroma. Saturation scales
   inversely with area.

4. **Gold is the locus of control.**
   Whatever holds focus is outlined gold — the panel, the field, the button. You always
   know where you are. This is also the only reason gold exists outside EXECUTE.

5. **Glow is a signal, not a style.**
   Three states only: focus, critical, armed. Everywhere else, a 1px line does the work.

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
