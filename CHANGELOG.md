# Changelog

## Unreleased — v0.5.0 "SOUL"

Scope signed off 2026-12-11. **Built through P3** — P0–P2 approved at the gate,
P3.1–P3.3 built and gated (`preview/gate-p3/`). Signed: `k = 1.0864`, `SOUL.md`,
C1–C11. Record: `docs/INTAKE-panels-v18.md` §9.

### Added — P3, the three new components

- `src/components/matrix.css` — a fixed-ratio grid of label/value pairs. Value outranks
  label (13px `--fg-1` over 9px `--fg-3`), the arrow ships with the hue in the markup,
  cells do not resize when a number gains a digit, and empty is `—` not `0`. Hairlines
  are the gaps, so the block has no outer border.
- `src/components/readout.css` — one figure at `--fs-32` in `--font-mono`, sub-facts
  under it, flash as a background tint that decays. No `data-len`: one size, and the
  formatter compacts rather than the type shrinking.
- `src/patterns/cmdpad.css` — the command pad. Logarithmic lot slider (0.01 → 10 over
  1000 positions, snapping 0.01 below a lot and 0.1 above), one lot per arrow key, a
  pre-trade check that disables the side buttons before an order can be pressed, and
  `CLOSE ALL` armed with the count and P&L on the button. The P&L filter row is gone.
- `src/js/cmdpad.js` — the behaviour, as attributes and classes only. Emits
  `aeon:cmdpad:accept` / `aeon:cmdpad:reject`, which is the event the log subscribes to
  in P4.
- `preview/measure.py` — the gate for these three: 33 assertions covering computed type,
  the slider's mapping, the refusal, the arming, and the four layout rules.

### Fixed

- **The panel state ring had never rendered.** `.workspace > .panel` (two classes) beat
  every one-class state selector, so `--armed`, `--crit` and `:focus-within` were
  painted and then overpainted by a 13% hairline — since v0.3. The edge now lives on
  `.panel`, and the ring is an outline rather than an inset shadow, because an inset
  shadow is painted under the opaque header and arrived with its top edge missing.
- Grayscale's stronger panel border now excludes the three states it was flattening.

### Added
- **Scope: five panels** from `tradingos-ui-kit-panels-v18.html` — balance readout,
  P&L matrix, order ticket, timeframe strip, telemetry log. The log is promoted from
  the mock's `PREVIEW ONLY` aid to a component with a contract.
- `docs/SOUL.md` — the design constitution. Military structure, modern-CRM rhythm,
  cyber as data accent only.
- `docs/VERSIONING.md` — what counts as breaking for a library whose API is pixels.
- `docs/PARKED.md` — two parked components: the price chart (§1) and the advanced
  log (§2). Neither is in this release, neither has a date.
- `docs/PANEL-FRAME.md` — the frame contract for all five panels. Every panel gets
  header, ticks, footer and focus ring; `.panel--chromeless` does not exist.
- `.panel-ft--cells` + `--panel-ft-lg` (44px) — a footer that holds standing facts.
- `--font-command` — Orbitron, self-hosted, bounded to imperative words. Never a
  numeral: its digits differ 2.1× in advance width and it carries no `tnum`.
- `src/components/log.css` — telemetry, promoted from the mock's `PREVIEW ONLY` aid.
  Depth is **locked at 4 rows × 18px = 72px**; a hundred events produce four rows and
  the fifth evicts the first. One line per row, ellipsis, no buffer, no scroll.

### Changed
- The value-flash keyframes moved from `table.css` to `motion.css`: two components now
  flash, and a per-component copy is a second flash speed waiting to happen.
- `PANEL-FRAME.md` §3: the P&L footer is **four cells, not five**. Measured, five cells
  need 690px and the mock drew 590 — the fifth repeated the body's own headline.
- Composition expressed as `fr` ratios from the mock's measured widths, replacing
  fixed `calc()` widths. Type stays token-fixed; the grid is fluid.
- Token intake normalized at `k = 1.0864`, anchored on data text (`13.5u → --fs-11`).
- `--green` `#B8FF3D` → `#6AFF00`; the surface ladder neutralised (navy cast removed).
- Telemetry header meta `4 / 200` → `4 ROWS` (there is no 200-line buffer), footer
  `AUTOSCROLL ON` → `NEWEST FIRST` (nothing scrolls when the newest row is on top).
- Rollout is phased. P2 applies the frame to view 06 only — its nine panels, scoped by
  markup rather than by selector. The five new components land in views 01 and 02; view
  06 gains none of them. Full rollout is P9, after the trial is approved.

### Removed
- Two export artifacts from the mock: `calc(u*21.4896 + 3.696px + 0.4mm)` and
  `calc(u*329.5072 + 56.672px)`.

---

## 0.4.0 – 0.4.2 — RETIRED, never released

Three releases built from an Illustrator export, each correcting the previous.
Rejected wholesale: the mock's export pixels were used as CSS pixels, and four
blocks swallowed the page. No tag exists in this repository. These numbers are
never reissued. See `docs/JURISDICTION.md` §1.

---

## 0.3.1 — build integrity

- `dist/aeon.css` is now linked with a content hash, so the page cannot claim a
  stylesheet it is not loading. Build stamp is the real commit, not a placeholder.

---

## 0.3.0 — "OPERATOR"

`blueprint.html` was the prototype. This release promotes it into the kit and merges it
into `index.html`. One page, six views, one writer per piece of state.

### Added
- **Six views in one page.** `01 Console`, `02 Components`, `03 Patterns`, `04 Tokens`,
  `05 Spec`, `06 Trading OS`. `Ctrl+1`…`Ctrl+6`, hash-linkable (`#redesign`), CSS-driven
  via `body[data-view]` so it degrades without JS.
- **New primitives:** `strip` (context bar), `gauge`, `statrow`, `cred` / `cred2`,
  `splitbar`, `closegrid`, `grid4`, `bd-col`, and the `is-armed` button state.
- **Third skin: EXTREME GRAYSCALE** — token remap, not `filter: grayscale(1)`. Hazard
  becomes an inverted block; severity gets three lanes (fill / dash / tint).
- **Gutter axis** (`data-gutter` 1 / 8 / 12 / 16) separate from density. `1` reproduces the
  v0.1 welded seam exactly.
- **Self-hosted fonts** — Barlow, Chakra Petch, JetBrains Mono as local woff2. No CDN.
- `docs/PLAN-v0.2.md` — panel mapping, primitive contracts, phase order.

- **`page-hd`** — section identity lives above the panel grid, not in it.
- **`view-end`** — one closing rule per view so the scroll has an end.
- **`06 Trading OS` fills the monitor.** Catalog views end with their content; a screen
  view owns the window and puts spare height inside the panels.
- **Patterns view** gained *Armed action* (live two-step demo) and *Panel anatomy*.

### Fixed
- **Header nav 02–05 were dead buttons.** No handler, no destination, no content. All six
  now resolve.
- **Panels had no negative space.** `.workspace` used `gap: 1px` as the hairline seam, so
  panels were designed to touch. Gutter is now its own token; `--seam` stays inside panels.
- **Skin toggle was binary.** `core.js` flipped `aeon ↔ redshift`, which silently deleted
  any third skin. Replaced with a three-way writer.
- **Duplicate clock.** `core.js` and the blueprint each ran their own interval. One now.
- **`AEON.*` referenced before assignment** during synchronous boot. Methods attach to a
  local `api` object that is returned, so the namespace is safe at boot time.
- Docs and keycaps led with `⌘`; the reference platform is Windows 11, so `Ctrl`.
- **Keyboard panel was silently clipping.** `.panel-bd` is a scroll container, so its
  min-content height is 0 and the row never grew to fit nine shortcuts. `panel--fit`
  opts a panel out of that squeeze.
- **Section headers stole height from panels** when a view filled the window; they are
  page chrome now.
- Surface swatch edges lifted to 14% white — the darkest steps read as empty cells.

### Still outstanding
- **The grid is not virtualized.** `06 Trading OS` uses a plain `<table>` with 6 dummy
  rows. The contract is written (fixed 22px rows, ~70 DOM nodes, 10k @60fps) but not built.
- `log` sticky filter and follow-tail are UI-only.
- `command-input` (the slash-command textarea) is deliberately unbuilt — it needs a
  behaviour spec, not styling.

---

## 0.1.0 — initial

### Added
- Token layer: colour (7 surfaces, 4 text, 6 accents × 3 stops), type, space/density, motion.
- Two skins: **AEON** (standard) and **REDSHIFT** (long-wavelength monochrome).
- Base: reset, chrome (scrollbars, selection, focus), typography utilities.
- Components: panel, app bar, context bar, status bar, button, form (input, select,
  textarea, stepper, checkbox, radio, switch, range), badge, chip, status, tabs, segmented,
  table, delta, meter, segmented gauge, sparkline, KPI, alert, event log, toast,
  modal, command palette, dropdown menu, tooltip, keyboard map.
- Patterns: 24-column welded workspace shell, positions blotter, depth ladder, order ticket.
- JS: `core.js` (toast, overlay + focus trap, palette with filter and arrow keys, tabs,
  segmented, density/scale/skin switchers, UTC + UTC+3 clock, row selection, copy).
- Docs: DECISIONS, COLOR, TYPE, DENSITY, KEYBOARD.

### Known limits
- Lab demo only. The blotter simulator is fake data on a 1.1s timer.
- No virtualised grid yet — the table is fine to ~200 rows, not 5,000.
- Palette icons are text glyphs, not an icon set.
