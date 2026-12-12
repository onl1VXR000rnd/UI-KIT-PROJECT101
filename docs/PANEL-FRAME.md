# PANEL FRAME — the house

> **SUPERSEDED FOR THE COCKPIT ROW — 2026-12-13, v0.7.1.**
>
> Everything below specifies a house for each of the five panels: a 24px header
> band, two ticks, a footer, a gold `:focus-within`, `MTD` as a `.badge`. It was
> signed as C10 in `INTAKE-panels-v18.md` §7.2.
>
> It is not what shipped, and the reason is the mock. The mock has no header, no
> ticks, no footer and no badge — its blocks are plain rectangles of `#0a0a0c` on
> `#050507`. v0.7.0 built the house anyway, and the result was a row that no longer
> resembled the file it was drawn from: every panel carried 24px of chrome the mock
> does not spend, the `BALANCE` label was promoted into a band, `MTD` became a gold
> badge, and the five blocks stopped reading as one instrument.
>
> The instruction for v0.7.1 was to adopt the mock. So the cockpit row is chromeless:
> no header, no ticks, no footer, no index tab, focus ring white rather than gold.
> C10 is withdrawn for these five blocks. This file is kept, not deleted, because a
> reversed decision that is erased gets re-derived by the next session — and the
> argument for a house is still the right argument for every other panel in the kit.
>
> What survives from this document: §3's column heights and the four-row log
> contract, both of which the mock's own geometry already agrees with.

The frame every panel lives in. Written because `panels-v18` has no frame: the four
blocks are styled content sitting on a page, and that is the one thing a mock is
allowed to omit and a kit is not.

You called it *rumah*. That is the right word for it, and the reason is that a frame
is not decoration — it is what makes a block a **place** you can point at, focus,
cite and arm.

---

## 1. The contract

```
┌─────────────────────────────────────────────┐  ← tick, top-left (7px, --fg-4)
│ 01  P&L SUMMARY          10 TRADES  [MTD]   │  --panel-hd  24px  --s-1
├─────────────────────────────────────────────┤  1px --line + 2.2% sheen
│                                             │
│                 body                        │  --panel-bd  flex 1
│                                             │
├──────────┬──────────┬──────────┬────────────┤
│ LEVERAGE │ POINT    │ MARGIN   │ R:R        │  --panel-ft  22px (or 44px cells)
└─────────────────────────────────────────────┘  ← tick, bottom-right
```

Four parts, always in this order. A panel that reorders them is not a variant, it is
a different component and needs a different name.

### Slots

| Slot | Class | Type | Content |
|---|---|---|---|
| index *(optional)* | `.panel-id` | mono, `--fs-9`, `--fg-4` | two characters, e.g. `03` |
| title | `.panel-title` | core, `--fs-9`, 600, caps, `--tr-caps`, `--fg-2` | the panel's name. Once |
| meta | `.panel-meta` | mono, `--fs-9`, `--fg-4` | one fact about the panel, not about the data |
| actions | `.panel-actions` | — | badges, icon buttons. Max two |
| body | `.panel-bd` | — | the panel's reason to exist |
| footer | `.panel-ft` | mono, `--fs-9`, `--fg-3` | one line of panel-level fact |

The order is fixed: `id · title · spacer · meta · actions`. Meta sits immediately
left of actions so the right edge of every header is a column of live facts, and the
left edge is a column of names. That alignment is the whole military idea, and it only
works if nobody improvises a slot.

### Footer: two forms

`.panel-ft` — one line, mono, `--fs-9`. For a timestamp, a connection state, a count.

`.panel-ft--cells` — the same strip divided into equal cells by 1px `--line`
verticals. Each cell is icon (`12px`, `--fg-3`) + label (`--fs-9`, `--fg-3`) + value
(`--fs-11`, `--fg-1`). Height `--panel-ft-lg` 44px.

The cell form exists because the mock's P&L panel ends in a five-item parameter bar
(Leverage, Point Value, Margin, Gain/Loss, R:R) and there is nowhere else for it to
live: those are not data rows, they are the panel's standing facts. A footer is
exactly what a standing fact is.

**Four cells, not five, and the arithmetic is the reason.** The mock's parameter
bar has five items at 590.6px. One cell of icon + label + value needs about 138px:
12 icon + 4 gap + ~52 label + 4 gap + ~54 value + 12 padding. 590.6 ÷ 5 is 118, so
the fifth cell does not fit at the width the mock itself drew — measured, the value
was clipped to 28px of a 63px string. The fifth was GAIN/LOSS, which repeated the
matrix's headline 60px above it. Four cells at 145px, nothing truncated and nothing
abbreviated. A footer that restates the body is the inverse of rule 2.

**`--panel-ft-lg: 44px` is the only new height token in this release.** It is a new
*role* (a footer that holds cells), not a new number for an existing role — which is
the only condition under which a token may be added (`SOUL.md` §8).

### Blast radius during the trial

The frame is applied to view 06's nine panels first, and "first" has to be true in CSS.
It is, because the new rules match markup — `.panel-id`, `.panel-ft--cells`, the fixed
slot order — and a panel without that markup cannot match them. `.panel`'s own rules
(padding, seam, ticks, focus) are unchanged in P2; changing those would move all six
views at once and the trial would be unreadable.

No `body[data-view="redesign"] .panel` overrides. A view-scoped selector is how a
temporary trial becomes permanent archaeology, and `JURISDICTION.md` §8 does not allow
it. Batch A (tokens) does move every view, and that is correct: the trial judges
structure against the final colour, not against the old one.

---

## 2. Rules

1. **No panel is chromeless.** Header, ticks, footer, focus ring — all five get all
   four. This replaces the `.panel--chromeless` variant proposed earlier, which was
   the weaker option: an exception that existed to save 24px on one panel, and
   exceptions are what `JURISDICTION.md` §8 exists to bound.
2. **A panel names itself once.** With a header, the body must not repeat the title.
   The mock's `BALANCE` label above the hero becomes the header, and the label is
   deleted — which also removes the `--fs-13` label that the intake flagged.
3. **Every panel has a footer, and every footer says something.** All five have a
   panel-level fact to carry (§3). A panel with nothing to put there omits the
   footer rather than filling it with a placeholder.
4. **The frame is 24 + flex + 22.** No panel may invent a header height, a padding,
   or a tick size. A panel that needs more room needs a bigger body, not a bigger
   header.
5. **Ticks are two, not four.** Top-left and bottom-right. Four corners reads as a
   selection box; two reads as a frame.
6. **Focus is gold and it is the whole panel.** `:focus-within` → 1px gold inset plus
   gold ticks. In a five-panel row only one panel is gold at a time, which is how the
   operator knows where the keyboard is.
7. **A badge in the header is a `.badge`, never a bespoke span.** The mock's `MTD` is
   a mode indicator and belongs in `--panel-actions` as `.badge--info`.
8. **Orange does not indicate mode.** In this kit orange means *degraded* — latency,
   stale, partial fill. The mock uses orange for the `MTD` badge and for a divider,
   which makes "normal" look like "warned". Mode is blue; orange is earned.

---

## 3. The five panels

| # | id | title | meta | actions | body | footer |
|---|---|---|---|---|---|---|
| 1 | `01` | `BALANCE` | `USD` | — | hero figure + 3 sub-readouts | `SYNC 14:32:07` |
| 2 | `02` | `P&L SUMMARY` | `10 TRADES` | — | matrix | **cells ×4** |
| 3 | `03` | `COMMAND PAD` | `MANUAL EXEC` | `.badge--info` `MTD` | size · side · presets · commit | `SPREAD 33.3 · SWAP −1.08` |
| 4 | `04` | `TIMEFRAME` | `10 INTERVALS` | — | button row, flush | `H1 · 60 MIN` |
| 5 | `05` | `TELEMETRY` | `4 ROWS` | — | 4 log rows, flush | `NEWEST FIRST` |

### Why the timeframe strip becomes a panel

It is 30px of buttons. A 24px header above it is 45% overhead, which is the argument
for leaving it as a bare `.strip`. But you asked for every panel to have a house, and
there is a better answer than either: give it the frame and **make the footer carry
the selection**, so the frame is not overhead, it is the readout. `TIMEFRAME / H1 ·
60 MIN` tells the operator which interval is active even when the button row is
scrolled or dimmed.

Cost: 76px instead of 30px, at the top of the side column. Paid for by the log panel
below it, which has room.

### Column heights — measured, not estimated

Rendered the mock in Chromium at 2048×1152 with `align-items: flex-start`, so each
block reports its natural content height instead of the stretched one:

| Block | natural | + frame (24 + 22) |
|---|---|---|
| Balance | 96.4 | 142.4 |
| P&L | **140.5** | **186.5** |
| Command pad | 137.6 | 183.6 |
| Side column | 131.9 | — |

In the mock the row is **140.5px**, set by P&L; the other three stretch to it. After
the frame is added the side column becomes the tallest, because it is two panels with
two headers and two footers:

```
TIMEFRAME   24 + 30 + 22  =   76px
gutter                        8px
TELEMETRY   24 + 72 + 22  =  118px
                             ─────
row                          202px
```

**So the side column sets the row height and the three main panels stretch to 202px.**
That is the opposite of what the mock does, and it is fine — but it is only fine if the
extra height is absorbed correctly:

- The balance, P&L and command bodies all use `justify-content: space-between`, so 16px
  of stretch becomes leading **between** blocks, never a void at the bottom.
- A panel whose content is pinned to the top would show a 16px hole above its footer.
  That is the failure mode to check for, and it is why the verification list has a
  "no panel shows a void" item.

If 202px turns out too tall on a 1440p screen, the fix is the log's depth — but 4 → 3
rows is a **decision**, not a tweak, because it changes the composition. `--log-rows`
is a token so that the decision is one edit instead of five; it is not a knob to be
turned while tuning. That distinction is the whole of `INTAKE` §7.4.

### The log is four rows, and the height is therefore known

```
--log-rows:   4          locked — a property of the panel, not of the data
--log-row-h:  18px       11px text at 1.63 leading
body          72px       4 × 18, on the 2px grid
```

A hundred events produce four rows. The fifth evicts the first. The DOM never holds
more than four: no buffer, no scroll region, no `max-height` that becomes a
`min-height` the first time someone appends a row.

Three rules follow. The first is a guard the mock already keeps and the kit must not
lose; the other two are corrections:

1. **One line per row.** `white-space: nowrap` + `text-overflow: ellipsis`, full
   string in `title`. The mock already ellipsises — it does not expose the full text,
   so a truncated order ID is simply gone. A wrapped row would resize its parent, and
   a panel that resizes its parent breaks the seam alignment of the entire row of
   five, which is the one thing the frame exists to provide.
2. **`4 ROWS` in the meta, not `4 / 200`.** The mock's header claimed a 200-line
   buffer that was never written. A meta slot states the panel's scope, the way `USD`
   and `10 TRADES` do.
3. **`NEWEST FIRST` in the footer, not `AUTOSCROLL ON`.** Nothing scrolls when the
   newest row is pinned to the top. The footer carries the standing fact instead of a
   feature the component does not have.

The advanced log — filterable, pausable, with a real buffer — is a later release.
`PARKED.md` §2. What ships in v0.5.0 is the specimen: four rows, correct behaviour,
no growth.

---

## 4. What is new against v0.3

| Item | v0.3 | v0.5 |
|---|---|---|
| `.panel-ft--cells` | — | new: divided footer for standing facts |
| `--panel-ft-lg` | — | new: 44px, cells only |
| `.panel-id` | — | new, optional: 2-char index in the header |
| `.panel--chromeless` | proposed, then dropped | **does not exist.** Every panel is framed |
| Footer semantics | free-form text | one panel-level fact; never a data row |
| Header order | informal | fixed: `id · title · spacer · meta · actions` |
| Mode indication | orange badge | `.badge--info`, blue. Orange is reserved for degraded |

Everything else — the 7px ticks, the gold `:focus-within` ring, the 2.2% header
sheen, the 1px `--line` seam, the armed/crit/live states — carries over unchanged.
The frame is not being redesigned. It is being **applied**, for the first time, to
panels that were drawn without one.

---

## 5. Forbidden

| Pattern | Why |
|---|---|
| A panel with no header | It has no name, so it cannot be cited, and the row loses its left column of names |
| A body label repeating the title | Two names for one thing, at two sizes |
| A footer holding a data row | Data rows belong in the body, where they can be counted and scrolled |
| A third tick, or a tick on all four corners | Reads as a selection box |
| A header taller than `--panel-hd` | Breaks the row's baseline, which breaks the only alignment the frame provides |
| A panel-local `border-radius` | `DECISIONS.md` #3, and the `!important` in `reset.css` would win anyway |
| A panel-local shadow | Elevation is ladder + hairline. `SOUL.md` §2 |
| A bespoke badge in the header | `.badge` exists in five variants |
| A log that sizes itself to its content | The panel stops being a fixed place in the row, and the seam moves |

---

## 6. States

| State | Trigger | Visual |
|---|---|---|
| rest | — | `--s-0` body, `--s-1` header/footer, `--line` seams, `--fg-4` ticks |
| focus-within | any focusable inside | 1px gold inset, ticks gold, `z-index: 4` |
| `--armed` | destructive pending | gold inset + `--glow-armed`, ticks gold |
| `--crit` | breached | red inset + `--glow-crit` |
| `--live` | streaming | header bottom border `--green-dim` |
| `--key` | primary panel of the view | 2px `--blue` rail inside the header's left edge |

Five panels, five states, one of each on screen at most. `--key` goes on `COMMAND
PAD` — it is the panel the operator acts through, and the only one where a misfire
costs money.

---

## 7. Verification

1. Header heights identical across all five, measured, at 1280 / 1440 / 1920 / 2560.
2. Footer seams land on the same baseline across the row.
3. No panel repeats its title in the body.
4. Exactly two ticks per panel, top-left and bottom-right.
5. Tab order runs left to right through the five panels, then top to bottom inside
   each — never jumping between panels mid-panel.
6. Focus gold appears on exactly one panel at a time.
7. The telemetry body is 72px at every viewport, with 4 rows of exactly 18px, and no
   row wraps — measured with a 200-character message in the fixture.
8. No panel shows a void: every stretched body distributes its extra height between
   blocks. Check the balance panel at 2560, where the row is 202px against 96px of
   content.
