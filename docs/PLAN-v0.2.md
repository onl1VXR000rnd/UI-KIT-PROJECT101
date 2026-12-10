# PLAN — v0.2 / v0.3 "OPERATOR"

> **Status: P0 SHIPPED in v0.3.0. P1 partially shipped.**
>
> The visual target was `blueprint.html`. It is now view `06 Trading OS` inside
> `index.html`, and `blueprint.html` is archived. **The page is still the acceptance
> criteria** — if the plan and the page disagree, the page wins.
>
> Delivered: nav views, gutter tokens, three skins, armed actions, all new primitives
> except the grid, self-hosted fonts, Windows keymap.
> **Not delivered: the virtualized grid (§5).** That is the one item that still separates
> this kit from production.

---

## 0. Verdict on the current AEON-LTX screen

It is not ugly because of colour or taste. It is ugly because **five structural things are missing**,
and every one of them is a kit-level problem, not a one-off styling problem.

| # | Defect in the current screen | Root cause | Kit fix |
|---|---|---|---|
| 1 | Positions panel is a raw text dump | No grid. Values are concatenated strings. | `grid` (virtualized) |
| 2 | Every panel carries the same visual weight | No severity lane. All headers identical. | `panel--crit` / `--live` / `--armed` + badge lanes |
| 3 | Colour is decoration, not information | Yellow/green highlights sprayed on log strings | `sev` + `badge` with one job per hue |
| 4 | Destructive actions look like normal ones | `CLOSE ALL` and `WIPE VAULT` are one click | `armed` two-step affordance |
| 5 | Risk logic is scattered over 4 panels | No single source of truth | `fence` + `harvest` + `vault` as three named surfaces |

Point 4 is the one that costs money. `CLOSE ALL` with no confirmation, sitting next to
`CLOSE BUY`, is how a good day becomes a bad one.

---

## 1. Panel mapping — their screen → kit

Ten of eleven panels are rebuilt in `blueprint.html`. Every one is composed from existing
primitives plus **one** new primitive. No panel ships with private CSS.

| Current panel | Becomes | Primitive | Note |
|---|---|---|---|
| GLOBAL LAYER FUNCTION (3 stacked cards) | **Command Rail** | `rail` | 3 fixed zones, one row |
| MANUAL EXECUTION / TRADE CLOSE | **Close Actions** | `action-grid` | 2×2 matrix, `CLOSE ALL` armed |
| GLOBAL PROFIT LAYER | **Harvest Target** | `field` + `stepper` + `meter` | scope + target + live progress |
| *placeholder text block* | **Manual Ticket** | `ticket` | the block was reserved for exactly this |
| MARKET LENS (symbol/TF/agent TF) | **Context Strip** | `strip` | one 30px row, not a panel |
| confidence bar (inside cycle log) | **Context Strip** | `gauge` | merged: it was two panels saying one thing |
| ACCOUNT LIVE / WALLET (7 rows) | **Account** | `statrow` | 24px rows, tabular numerals |
| POSITIONS / MAGIC FILTER (text dump) | **Positions** | `grid` | the whole point of P1 |
| CYCLE LOG TAIL / DECISION REASON | **Cycle Log** | `log` | severity lane + follow-tail |
| RISK PANEL — VENUE, FLAVOR, CREDENTIALS | **Venue & Vault** | `cred` + `vault` | 2-column, masked, rotate/wipe |
| RISK PANEL // STRUCTURAL FENCE | **Structural Fence** | `grid4` + `splitbar` | 4-up numeric group |
| *(nothing)* | **Agent** | `statrow` | cycle, model, latency, state |

**Deliberately not rebuilt:** the command textarea (`profit-shift`, `pickup time (human-READ)`).
Styling it is easy; the behaviour is not — parser, history, autocomplete, dry-run preview.
It goes to P3 as `command-input` with a written spec first. Guessing at it now would produce
a pretty box that does the wrong thing.

---

## 2. New primitives to build

| Primitive | Contract | Phase |
|---|---|---|
| `rail` | 3-zone top rail. Zones independent, never collapse the whole rail. | P0 |
| `action-grid` | 2×2 destructive matrix. One danger max per row. | P0 |
| `armed` | Two-step confirm, 2.5s auto-disarm, replaces modal for frequent danger | P0 |
| `strip` | 30px context bar. `kv` cells, 1px dividers, gauge slot. | P0 |
| `gauge` | 0–1 segmented readout, threshold notch, no needle | P0 |
| `statrow` | 24px key/value row, tabular numerals, hairline | P0 |
| `cred` | Credential row: masked value, reveal-hold, rotate | P1 |
| `splitbar` | Allocation bar, 4px, two segments, no label inside | P1 |
| `grid4` | 4-up numeric group with steppers | P1 |
| `grid` | Virtualized blotter — full contract in §5 | P1 |
| `log` (extend) | Sticky filter + follow-tail toggle | P2 |
| `command-input` | Slash parsing, history, dry-run preview | P3 |

---

## 3. Platform: Windows 11 is the reference

`mod` = **Ctrl**. Mac is an undocumented courtesy.

| Key | Action | Note |
|---|---|---|
| `Ctrl+K` | Command palette | already wired |
| `/` | Palette, instrument search | |
| `Esc` | Close topmost layer | |
| `F2` | Inline edit cell | Windows/Excel convention |
| `Ctrl+Shift+D` | Cycle density | was `⇧D` |
| `Ctrl+Shift+1/2/3` | Skin AEON / REDSHIFT / GRAYSCALE | new |
| `Ctrl+Home` / `Ctrl+End` | First / last row | Excel convention |
| `PgUp` / `PgDn` | Page grid | |
| `Shift+↑↓` | Extend selection | |
| `Ctrl+Shift+F` | Flatten all (armed) | was `⇧F` |

**Never bind:** `Ctrl+W` `Ctrl+T` `Ctrl+N` `Ctrl+P` `Ctrl+F` `Ctrl+R`, `Alt` alone (steals menu focus),
`F1` `F5` `F11` `F12`.

**Rendering:** fonts must be **self-hosted woff2** — a trading terminal cannot depend on
`fonts.googleapis.com`. Offline fallback is `Consolas`, which is wider than SF Mono at 11px, so
numeric columns are sized off the mono advance width, never eyeballed on a Mac. Minimum text
stays 11px.

---

## 4. Spacing: seam vs gutter

`.workspace` used `gap: 1px` over a `--line` background. That 1px was never padding — it *was*
the hairline seam. Panels were designed to touch. That is why it reads as "mepet".

```css
--seam:   1px;   /* the hairline itself. Inside panels. Never changes. */
--gutter: 8px;   /* between panels. Density-aware. */
--frame:  12px;  /* workspace → viewport edge. */
```

| Density | `--gutter` | `--frame` |
|---|---|---|
| ULTRA (default) | 8px | 12px |
| COMPACT | 10px | 16px |
| COMFORTABLE | 12px | 20px |
| SEAM (legacy) | 1px | 0 |

With a real gutter the seam disappears, so panels must draw their own edge:
`box-shadow: inset 0 0 0 1px var(--line)`. Corner ticks then read as ticks on a void, not as
artefacts on a line. `SEAM` survives as a fourth density for the Bloomberg look.

**Do not** add padding inside `.panel` to create the gap. It shrinks the data area and breaks
the 22px row rhythm. The gap belongs to the grid.

The `blueprint.html` toolbar exposes 1 / 8 / 12 / 16 so this is settled on the real monitor,
not argued about.

---

## 5. Data grid — virtualized

Replaces `<table class="tbl">` above ~200 rows. Small tables keep plain markup: no JS cost,
works with the script off.

- **Fixed row height** `var(--row-h)` = 22px. Variable heights are what make virtualization
  expensive, and density already owns row height.
- **Windowed render**: `viewport + 2 × overscan` ≈ **70 DOM nodes** at any dataset size.
  100 rows and 10,000 rows cost the same.
- **Budget**: 60fps scroll at 10k rows, `rAF`-throttled, no layout thrash.

| Feature | Behaviour |
|---|---|
| Sort | Header click → asc → desc → none. `Shift+click` multi-sort. |
| Filter | Per-column + global `/`. Debounce 120ms. Live row count. |
| Resize | Drag edge. Persist to `localStorage`. Double-click = auto-fit. |
| Frozen | Symbol pinned left, own scroll context, hairline divider. |
| Inline edit | `F2` / double-click. `Enter` commit, `Esc` cancel, `Tab` next. Type-validated. |
| Cell flash | 240ms, direction-coded, respects `prefers-reduced-motion`. |

**FX-native columns** (dummy data is FOREX, not crypto — v0.1 demoed BTC/ETH):
`Symbol · Side · Lots · Avg Px · Last · P&L USD · Pips · Swap · Margin · SL/TP · Exp`

Majors + crosses: `EUR/USD` `GBP/USD` `USD/JPY` `AUD/USD` `USD/CHF` `EUR/JPY` `GBP/JPY`
`NZD/USD` `USD/CAD` `EUR/GBP`. **Per-row decimal precision**: JPY pairs 1/3 dp, the rest 4/5.
A global decimal setting is the tell of a grid built by someone who has not traded.
Seeded PRNG so reloads are reproducible during review.

---

## 6. Three skins

Switcher: segmented control, app bar right, beside density. `data-skin` on `<html>`,
persisted at `aeon.skin`.

### EXTREME GRAYSCALE — tokens, **not** `filter: grayscale(1)`

A filter is the lazy path and it fails exactly where it matters: red and green P&L land on
similar luminance, and a monochrome terminal you cannot read direction from is not a terminal.

So grayscale is a **token remap**, and colour's job is handed to three other channels:

| Channel | Carries |
|---|---|
| **Glyph** | `+` / `−` (or `▲` / `▼`), mandatory, never optional |
| **Weight** | 600 significant, 400 noise |
| **Luminance** | 7-step ladder preserved; up = brighter, down = dimmer |

Rules that had to be invented while building it:

- **Hazard cannot be a hue.** `CLOSE ALL` and `WIPE FROM VAULT` become inverted blocks —
  white fill, black text, 2px black inner ring. Highest contrast in the frame = highest danger.
- **Severity needs three lanes, not one.** `badge--down` = solid fill, `badge--warn` = dashed
  outline, `badge--up`/`--info` = tinted. Fill / dash / tint replaces hue.
- **Focus ring is pure white** — gold has no hue left to spend.
- Borders lift one step to replace the separation hue used to provide.

Side effect worth naming: this doubles as a **deuteranopia-safe** mode. Same problem, solved once.

---

## 7. Order of work

| Phase | Scope | Done when |
|---|---|---|
| **P0** | `rail` `action-grid` `armed` `strip` `gauge` `statrow` · nav views 02–05 · gutter tokens · self-hosted fonts · Windows keymap | `blueprint.html` reproduces in `dist/` with no local CSS |
| **P1** | `grid` (virtualized) · `cred` `vault` `splitbar` `grid4` | 10k rows @60fps, all six features, dummy FX data |
| **P2** | EXTREME GRAYSCALE + skin switcher · `log` extend | Three skins, no layout shift on switch |
| **P3** | `command-input` · alert log persistence · `Ctrl+K` polish · dockable panels | — |
| **P4** | AEON-LTX real data binding, replacing dummy | — |

P0 + P1 ship as **v0.2.0**. P2 as v0.2.1.

---

## 8. Rules that do not bend

1. **No panel ships with private CSS.** If it needs a primitive the kit lacks, the primitive
   is built and documented first.
2. **Destructive action never fires on one click.** Armed, or confirm-by-typing. No exceptions.
3. **Colour is never the only carrier.** Glyph or weight always accompanies it.
4. **One hue, one job.** If a hue appears twice for two meanings, one of them is wrong.
5. **The blueprint is the spec.** If `blueprint.html` and this document disagree, the page wins
   and the document gets corrected.
