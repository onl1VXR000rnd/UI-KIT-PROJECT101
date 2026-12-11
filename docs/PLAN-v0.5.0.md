# PLAN — v0.5.0 "SOUL"

Implementation plan for adopting `panels-v18` into the kit. Written against
`INTAKE-panels-v18.md` (the `k` sheet) and `SOUL.md` (the constitution).

**Status: BUILT THROUGH P3, 2026-12-11.** P0–P2 approved at the gate; P3.1–P3.3
built, gated (`preview/gate-p3/`), three commits. Next is P4.
`k = 1.0864` signed, `SOUL.md` ratified, C1–C11 closed (`INTAKE` §7, §9).
**Scope: five panels, no chart.** Chart and advanced log parked (`PARKED.md`).

---

## 0. Shape of the release

Nine phases in four batches, each phase independently revertable, each ending in a
working `./build.sh`. Order is not preference — it is dependency.

```
BATCH A — foundations, no visible layout change
P0  decisions + amendments         docs only, no pixels
P1  tokens                         colour, type, motion — global by nature

BATCH B — the trial, one view
P2  frame primitives + view 06     nine panels, markup-scoped
    ── GATE: your approval, on screenshots ──

BATCH C — the new components
P3  matrix · readout · order ticket
P4  log                            the fifth component
P5  catalog wiring                 views 01 + 02
P6  composition specimen           the measured row, one place, labelled
P7  views 03 / 04 / 05             patterns · tokens · spec
P8  hardening                      a11y, arming, the four verification checks

BATCH D — full rollout, only after you have seen and approved the result
P9  all six views, three skins, every panel
```

**Why the split.** The kit is one stylesheet and six views; there is no such thing as
"change one view's CSS". So the trial is scoped by **markup**, not by selector: view 06's
nine panels get the new header slots and footers, and the rules that only match
`.panel-id` / `.panel-ft--cells` cannot reach a panel that does not have them. Batch A
is global and stays global — tokens are the identity, and a per-view token override
would make the trial measure a lie.

**What the trial proves.** That the frame survives nine real panels with real content —
not that the new components work, which is Batch C. If the frame fails, it fails after
P2, when the cost is one commit.

If P1 is wrong, P2–P6 are wasted. That is why the intake gates it.

---

## P1 — Tokens

### 1.0 Baseline, before anything moves

Capture six views × three widths (1440 / 1920 / 2560) into `preview/baseline/` and commit
them **before** the first token changes. Without a baseline, "only the colour changed" is
an opinion; with one, it is a pixel diff. The kit has no test suite and is not getting one
for this release — screenshots are the cheapest regression test it can afford, and they
are the same artefact the P2 gate needs anyway.

### 1.1 Colour (`src/tokens/color.css`)

**Neutralise the ladder.** Navy-tinted surfaces are cyber in the structural layer.

| Token | now | proposed | note |
|---|---|---|---|
| `--void` | `#010108` | `#050506` | page |
| `--s-sunken` | `#02020A` | `#000000` | input wells — true black is correct on OLED |
| `--s-0` | `#04040E` | `#0A0A0C` | panel |
| `--s-1` | `#0A0A1E` | `#101012` | header |
| `--s-2` | `#10102B` | `#17171A` | hover |
| `--s-3` | `#17173C` | `#1F1F23` | active |
| `--s-4` | `#1E1E4A` | `#28282D` | overlay |
| `--line` | `rgba(140,150,200,.14)` | `rgba(200,205,215,.13)` | cool grey, not cool blue |
| `--fg-1` | `#E6E8F5` | `#EDEDF0` | still not white |
| `--fg-2` | `#A2A9C7` | `#A8A8B0` | |
| `--fg-3` | `#7A81A6` | `#7E7E88` | |
| `--fg-4` | `#4E5474` | `#4E4E57` | decorative only |

One accent changes: `--green` `#B8FF3D` → **`#6AFF00`** (your choice, C6). Measured
15.0:1 on `--s-0`, hue 95° — between lemon's 82° and matrix green's 112°, so it reads
as *up* without the yellow that makes lemon look like a warning. Two constraints come
with it: never a fill behind white text (1.32:1 — use black, 15.9:1), and the sign
glyph stays mandatory because it is now the classic red/green pair. Nothing else
moves. Six accents, six jobs.

**Redshift and grayscale must be re-derived**, not patched. Both are token remaps of
the ladder, so both inherit the neutralisation. Grayscale's `--green: #FFFFFF` /
`--red: #7A7A7A` luminance split still holds against a neutral ladder — verify with
the contrast script before committing.

Add: `--sel` moves from `rgba(46,123,255,.30)` to `rgba(255,255,255,.14)` — on a
neutral ladder a blue selection tint reintroduces hue where it is not a signal.

### 1.2 Type (`src/tokens/type.css`)

The intake sheet proves every size in the mock lands on the existing ladder within
5%. **No new sizes.** The ladder does not change. What changes:

- Add `--fs-13` to the documented ladder table in `TYPE.md` (it exists, it is just
  undocumented).
- Add `--fs-32` to the anchor table in `JURISDICTION.md` §5 as the *readout* ceiling
  (currently only `--fs-44` account hero and `--fs-18` panel hero are listed, which
  is why 32.6px looked like an overflow).
- `.num` gains `font-feature-settings: "tnum" 1, "zero" 1, "ss01" 1` only if the
  chosen mono has `ss01`; JetBrains Mono does not need it. Leave alone.

**Families (C7).** The mock loads three families from Google Fonts: Chakra Petch
(already ours), Orbitron, Share Tech Mono. `DECISIONS.md` #16 requires self-hosted
woff2; a CDN link also breaks offline.

| Family | Verdict | Reason |
|---|---|---|
| Chakra Petch | keep | the kit's core + display |
| Barlow | keep | UI prose |
| JetBrains Mono | keep | data numerals, tabular, 3 weights |
| **Orbitron** | **keep as `--font-command`** | bounded to imperative words. See the rule below |
| Share Tech Mono | **retire** | single weight (400) — hierarchy is impossible; the mock uses it for the BUY/SELL price line where weight is the only way to separate price from lot |

`--font-command: "Orbitron", "Chakra Petch", system-ui, sans-serif`, self-hosted,
`latin` subset, weights 700 + 800 only (≈9KB total).

**The rule, and it is the whole rule:**

> Orbitron appears on commands, never on measurements.

Why it must be grammatical rather than numeric: measured from the shipped binary,
Orbitron's `1` advances 391 units and its `8` advances 834 — a **2.1× difference**,
and the font has **no `tnum` feature at all**. `"$10,542.50"` is 6521 units;
`"$11,111.11"` is 3979. At `--fs-32` that is an **81px swing, 25% of a 326px panel**,
on every tick. A number in Orbitron is not a style choice, it is a defect.

So the whitelist is defined by what the string *does*:

| Allowed | Forbidden |
|---|---|
| `BUY` `SELL` `CLOSE ALL` `ARMED` `CONFIRM` | any price, P&L, balance, lot size |
| the `MTD` mode badge | any timestamp |
| an action button's verb | any value in a column |

At `--fs-18` and above. Below that Orbitron's wide caps collapse and it stops being
legible, which is the second reason it never touches an 11px cell.

### 1.3 Space (`src/tokens/space.css`)

`k` quantizes cleanly. Two changes:

- `--gutter` default `8px → 8px`. **No change.** The mock's 9px gutter maps to 8 and
  SOUL §4 says air belongs between blocks — the mock has 9px, which is 8. Keep 8.
  Offer `[data-gutter="16"]` as the "separate instruments" preset and use it in the
  cockpit composition.
- Add `--panel-pad: var(--sp-6)` as a named token. The mock's panel padding is 14u
  and 18u — two values for one role, which is how drift starts.

### 1.4 Motion (`src/tokens/motion.css`)

| mock | → token |
|---|---|
| `.15s` ×10 | `--dur-2` 120ms |
| `.12s` ×5 | `--dur-1` 80ms |
| `.08s` ×1 | `--dur-1` 80ms |
| `.5s` flash ×2 | `--dur-4` 300ms |

No new durations. The flash medium changes (§P3.2), not the timing.

---

## P2 — Surfaces and panel chrome

### 2.1 Panel (`src/components/panel.css`)

The mock draws no chrome at all — no header, no ticks, no footer. Per
`JURISDICTION.md` §4 that is silence, and the contract stands in full.

**`.panel--chromeless` is withdrawn.** It was my proposal to save 24px on the balance
readout; you asked for every panel to have a house, and the variant was the weaker
option anyway — an exception that exists to dodge one header. The duplicate
`BALANCE` label in the body is deleted instead, which is the real fix.

The full specification is `docs/PANEL-FRAME.md`. What P2 implements from it:

- `.panel-id` — optional 2-char index in the header, mono `--fs-9` `--fg-4`
- `.panel-ft--cells` — the footer divided into equal cells by 1px `--line` verticals
- `--panel-ft-lg: 44px` — the only new height token in this release
- fixed header order: `id · title · spacer · meta · actions`
- `--key` goes on the command pad, the one panel where a misfire costs money

Everything else carries over unchanged: 7px ticks at `--fg-4`, gold
`:focus-within` inset plus gold ticks, the 2.2% header sheen, the 1px seam, and the
armed / crit / live states. The frame is not redesigned; it is completed.

Note what view 06 already has: all nine panels carry a `.panel-hd`, five of nine carry
a `.panel-ft`, and none carries a `.panel-id`. So P2 is not "add a header to panels
that lack one" — it is four smaller jobs:

| Job | Panels | Effort |
|---|---|---|
| `.panel-id` in every header | 9 | one span each |
| footer where a standing fact exists | 4 missing | content decisions, not CSS |
| `.panel-ft--cells` where the fact is a set | the P&L-shaped footers | new footer form |
| one title per panel, orange not mode | audit | deletions, not additions |

### 2.2 Elevation, without shadow

Three carriers, already in the kit, now used deliberately:

1. ladder step between `--void` and `--s-0`. **The target in the first draft of this
   plan was wrong and is withdrawn.** It asked for 1.4–1.6:1 between adjacent
   surfaces; measured, that requires the lighter surface at L\* ≈ 14 — a mid-grey
   panel, not a dark one. On near-black, WCAG ratios compress to nothing: the whole
   six-step ladder spans 1.03–1.35:1, and no arrangement of dark greys changes that.

   So elevation is carried by the **hairline** (1.27:1 against `--s-0`, and 1px of it
   is a visible edge where a 1.03:1 fill difference is not) plus the header sheen. The
   ladder's job is *ordering*, not separation: it tells you which surface is nearer,
   and the seam tells you where one ends. That is the honest mechanism, and it was
   already the mechanism — this plan just had a number attached to it that no CSS could
   reach.
2. `--line` hairline on every panel edge. Non-negotiable — it is what makes a panel
   a frame instead of a region.
3. header sheen, 2.2% white, unchanged.

No `box-shadow` outside the three glow states. No blur anywhere.

---

### 2.3 Scope of the trial — markup, not selector

The trial is "view 06 only" and that has to be true in CSS, not just in intent. The
mechanism is the markup:

- new rules match `.panel-id`, `.panel-ft--cells`, `.panel-hd > .panel-meta` — elements
  that exist only in the nine panels of view 06 after this phase;
- `.panel` base rules (padding, seam, ticks, focus) are **unchanged**, because changing
  them would move all six views at once and the trial would be unreadable;
- no `body[data-view="redesign"] .panel { … }` overrides. A view-scoped selector is how
  a temporary trial becomes permanent archaeology.

Batch A still moves every view, because tokens are global. That is expected and it is
the point: the trial judges structure against the final colour, not against the old one.

**Gate.** Nine panels, screenshots at 1440 / 1920 / 2560, three checks: header heights
identical, footer seams on one baseline, no panel shows a void. Your approval here
decides whether Batch C is built on this frame or the frame is revised first.

## P3 — New components

Three, in dependency order. Each is its own commit (`JURISDICTION.md` §9).

### 3.1 `src/components/matrix.css` — the P&L matrix

Not a table, not a card grid: a **fixed-ratio matrix of label/value pairs** with
hairline rules, designed to be scanned, not read.

```
.matrix            grid, rows separated by --line, no outer border
.matrix__cell      label (--fs-9, --fg-3, 500) over value (--fs-13, --fg-1, 600)
.matrix__cell--up  value takes --green + ▲
.matrix__cell--down value takes --red + ▼
.matrix__strip     the footer row of icon+label+value items
```

Three rules that are not optional:

- **Value outranks label.** Always. `--fs-13` vs `--fs-9`, `--fg-1` vs `--fg-3`.
  This is the fix for §4.3 of the intake.
- Sign glyph and arrow are **always** present alongside colour. `DECISIONS.md` #5.
- Cells are `min-width: 0` and values are `.num`. A matrix that reflows its columns
  when a number gains a digit is not a matrix.

Empty state: `—`, not `0`. A zero is a measurement; a dash is an absence.

### 3.2 `src/components/readout.css` — the hero figure

```
.readout          --fs-32, --font-mono, .num, --fg-1
.readout__label   --fs-9, --fg-3, uppercase, --tr-caps
.readout__row     3-up sub-readouts, --fs-15
.readout--accent  value takes --blue (balance only — it is the account, not a delta)
```

Flash on change: `background-color: var(--flash-up)` for `--dur-4`, then decay.
**Not** `text-shadow`. `DECISIONS.md` #9 amended per `SOUL.md` §9 — the amendment
narrows the rule (no glow on text ≤ `--fs-13`) rather than widening it.

`data-len` is deleted. One size. If the string overflows, `money()` compacts at 1e4.

**The value is `--font-mono`, never `--font-command`.** Orbitron's digits differ 2.1×
in advance width, so the hero would swing 81px on a single tick (see §1.2). The
military voice in this panel comes from the header and the tracking, not from the
number.

### 3.3 `src/patterns/order-ticket.css` — the command pad

The largest new surface, and the one with the most to lose.

```
.ticket                grid: header / size / side / presets / commit
.ticket__mode          .badge (MTD)
.ticket__size          label + log-scale range + value
.ticket__side          BUY / SELL — --ctl-h-lg × 2, price line in --fs-10 mono
.ticket__presets       three selects, kit form contract
.ticket__commit        CLOSE BUY · CLOSE ALL · CLOSE SELL — armed
```

Four specifics from the mock worth keeping, because they are genuinely good:

1. **Logarithmic lot slider**, 0.01 → 10 over 1000 positions, snapping to 0.01 below
   1 lot and 0.1 above. Keep exactly. It is the right interaction for position size.
2. **Arrow keys step one lot, not one slider position.** Keep. This is the detail
   that separates a trading control from a web slider.
3. **Margin rejection before the order is placed**, with an emitted event. Keep, and
   make it a first-class state: `aria-invalid` on the size field, `.ticket--reject`.
4. **Prices on the BUY/SELL buttons** including the lot. Keep — the operator should
   never have to look away from the button they are about to press.

Three that must change:

| mock | problem | fix |
|---|---|---|
| Filter row (`ALL PNL / PROFIT / LOSS`) inside the ticket | a view filter silently changes what `CLOSE ALL` closes | remove from the ticket (C8). If kept, it belongs to a positions table |
| `CLOSE ALL` fires on one click | `DECISIONS.md` #15 | two-step arm with count + P&L on the button, 3s timeout |
| `#821800` range fill, `#FF3000` thumb | orange and red-orange doing interaction | `--blue-dim` fill, `--blue-hi` thumb |

The armed state uses the existing contract: `.panel--armed` box-shadow plus the
button's own `--glow-armed`. One glow, one element, one moment.

This is the one place `--font-command` earns its keep: `BUY`, `SELL`, `CLOSE ALL`,
`CONFIRM` at `--fs-18`, 700. Words that are instructions, at the size where Orbitron
is legible. The price line under them stays `--font-mono` at `--fs-10` — the verb is
loud, the number is exact.

### 3.4 As built — four corrections to the sketch above

Recorded because a plan that quietly disagrees with the code is worse than no plan.

| Sketch | Built | Why |
|---|---|---|
| `.matrix__strip` — "the footer row of icon+label+value items" | **cut** | `.panel-ft--cells` from P2 is the same component with a home. Two rules for one bar is how a kit grows a second vocabulary for the same thing, and a strip in a body that looks like a footer is the inverse of the rule that forbids a data row in a footer |
| `.ticket` / `.ticket__*` | **`.cmdpad` / `.cmdpad__*`** | `.ticket` already exists — the manual order ticket in views 01 and 06, defined in `ladder.css`. The first draft restyled it from 201px to 231px in a view it was never meant to touch. Caught by the pixel diff, not by review |
| P&L footer, **cells ×5** | **cells ×4** | Measured: at the mock's 590px, one cell of icon + label + value needs ~138px and 590/5 is 118. The fifth was GAIN/LOSS, which repeated the matrix's own headline. `PANEL-FRAME.md` §3 amended |
| specimens arrive in **P5** | specimens ship **with each component** | A component with no markup cannot be seen, and a gate is a screenshot. Each of P3.1–P3.3 carries its own panel in view 02. P5 keeps the log, the timeframe strip and the worked example in 01 |

Two findings, both fixed in P3.3:

- **The state ring had never rendered.** `.workspace > .panel` is two classes; every
  state selector is one. `--armed`, `--crit` and `:focus-within` were painted and then
  overpainted by a 13% hairline on every panel in the grid, since v0.3. The edge now
  lives on `.panel`; the ring is an outline rather than an inset shadow, because an
  inset shadow is painted under the opaque header and the ring arrived with its top
  edge missing.
- **A container selector beats a state selector**, generally. Any future
  `.workspace > .panel` rule added for a state will silently disable it again; the
  comment in `panel.css` says so at the place someone would add it.

---

## P4 — The log, as a fifth component

In the mock the telemetry log is a preview aid with a comment saying a developer may
delete it. It is now a component, so it gets a contract instead of a comment.

`src/components/log.css`:

```
--log-rows       4         locked, not a knob
--log-row-h      18px
.log             flex column, height: calc(4 * 18px) = 72px
.log__row        grid: time (mono, --fs-10, --fg-4) | text (--fs-11, --fg-3)
.log__row        white-space: nowrap; text-overflow: ellipsis
.log__row--warn  text --orange
.log__row--crit  text --red
.log__row--ok    text --green
```

Two tokens are introduced here rather than in P1: `--log-rows: 4` and `--log-row-h:
18px`. A token with one consumer is usually a constant, and these earn the promotion
because the depth is a composition decision (`INTAKE` §7.4) and the row height has to
stay on the 2px grid.

Five rules — two are corrections to the mock, three are things it gets right that the
kit must not lose:

1. **The log never sizes its container.** The mock gets this right with
   `flex: 0 0 calc(6.4em + 18px)` and a `@media (max-width:1910px)` patch to stop it
   stretching the ticket. Express the height as `--log-rows: 4` × `--log-row-h: 18px`,
   and delete the media query. A log that grows is a log that pushes the ticket around.
2. **Newest first, and drop the tail.** Already correct in the mock
   (`prepend` + `lastElementChild.remove()`). Keep. **Depth is 4, permanently**
   (`INTAKE` §7.4): a hundred events produce four rows, the DOM never holds more than
   four, and there is no buffer to keep — a buffer nobody can see is a feature that
   exists only in the changelog.

   The number is read, not repeated. In the mock `LOG_VISIBLE_LINES = 4` sits in JS
   while the height sits in CSS as `calc(6.4em + 18px)`, and nothing connects them.
   Here the token is the source and the renderer asks for it:

   ```js
   const rows = parseInt(getComputedStyle(el).getPropertyValue('--log-rows'), 10) || 4;
   ```

   CSS: `height: calc(var(--log-rows) * var(--log-row-h))`. One edit changes the box
   and the eviction together, which is the only way the two can stay honest.
3. **`role="log"`, `aria-live="polite"`, `aria-relevant="additions"`.** The mock has
   `role="log"` and `aria-live="polite"` — good. Add `aria-relevant` so removing a
   row does not re-announce the whole region.
4. **Timestamps are `--font-mono`, tabular, and never localised into a wider string.**
   `toLocaleTimeString("en-GB")` gives `HH:MM:SS`; keep it, and cache the formatter.
5. **Severity is a class, not a colour string.** The mock builds messages by string
   concatenation and colours them not at all — every line is `--fg-3`, so a rejected
   order looks like a filled order. `emit()` already carries the event name; map it
   to a severity class at the call site.

The event bus becomes the log's only input: `tos:*` → `aeon:*`, and the log subscribes
to the bus rather than being called directly. That is what makes it a component rather
than a debug window.

### Parked, and where it lives

Two things are deliberately outside this release, both recorded in `PARKED.md`:

- **The chart** (§1) — 100 candles, looping, seeded, with the SVG-vs-canvas reasoning
  and the reason the first draft of this plan was wrong: **a UI kit ships specimens,
  not engines.** A renderer sized for 8,640 bars is a product.
- **The advanced log** (§2) — filterable, pausable, with a real buffer and a real
  retention policy. That is a component with an opinion about time; the four-row strip
  in P4 is a specimen that proves the typography, the severity mapping and the height
  lock. Building the real one now would mean designing it before the kit has a single
  panel it fits inside.

Neither is a gap. A gap is something the release needs and lacks; these are things the
release does not need and would be worse for carrying.

## P5 — Catalog wiring: views 01 and 02

The five new components are specimens, and a specimen has to be findable. They land in
the two views that exist for that purpose, and **not** in view 06:

| Component | Goes to | Alongside |
|---|---|---|
| Balance readout | 02 Components → new "Readouts" panel | Status, Tabs |
| P&L matrix | 02 Components → new "Matrix" panel | Table, Stat row |
| Order ticket | 02 Components → new "Order ticket" panel, and a worked example in 01 Console | Order ticket (existing) |
| Timeframe strip | 02 Components → inside "Choice controls" | Seg, Tabs |
| Telemetry log | 02 Components → new "Log" panel | Alerts |

**View 06 keeps its nine panels and gains none of them.** It is the acceptance target
for the *frame*, not a home for new components. Two consequences worth stating before
anyone builds:

1. The kit will briefly contain two order tickets — `order-ticket` (new, specimen) and
   the manual ticket panel in view 06 (old, in a composition). That is deliberate: the
   specimen is judged on its own, and the composition keeps working. Which one survives
   is a v0.6 question, not this one.
2. A component that appears only in a catalog is a component nobody has used. That is
   why the ticket also gets one worked example in view 01 — the smallest place where it
   has neighbours and a real state.

---

## P6 — Composition, as a specimen

The measured proportions become `fr`. `JURISDICTION.md` §3 gives the grid to the kit,
but the *ratio* between blocks is composition and belongs to the mock — and you have
already measured it.

**Where it lives: one labelled row in view 01 Console, not in view 06.** The frame's
entire claim is that panels align across a row — seams, header heights, footer
baselines — and that claim cannot be verified on isolated catalog cards. So the five
are assembled once, in one place, under a caption that says what it is: a specimen,
not a product screen.

```css
.specimen-row {
  display: grid;
  grid-template-columns:
    minmax(280px, 1.60fr)   /* balance  */
    minmax(520px, 3.10fr)   /* pnl      */
    minmax(520px, 3.08fr)   /* ticket   */
    minmax(320px, 1.97fr);  /* tf + log */
  gap: var(--gutter);
  padding: var(--frame);
}
```

The `fr` numbers are the mock's own widths divided by 190 — nothing invented:

```
balance 303.8 → 1.60    pnl 590.6 → 3.11
cmd     585.0 → 3.08    side 375.0 → 1.97
```

**Why `fr` and not 12-column spans.** Spans quantize: 2/4/4/2 makes the balance panel
38% too wide and the side column 12% too narrow at 2560. `fr` scales the row uniformly
(+7% at 2048, +35% at 2560), so no block gains relative to another and the hierarchy
you designed survives the wider screen. Spans are right for the catalog view, where
blocks are independent; they are wrong for a composed cockpit, where the ratio *is*
the design.

Type does not scale with the row. `--fs-*`, `--ctl-h`, `--row-h` are fixed, so a
wider panel shows **more cells, not bigger text**. That is the rule that lets the
grid be fluid without breaking `JURISDICTION.md` §7 check 4.

Height is intrinsic, not set: the side column (76 + 8 + 118) makes the row **202px**
and the other three panels stretch to it (`PANEL-FRAME.md` §3). `align-items: stretch`
is therefore part of the gate — if any panel ends 16px short of the others, its body is
pinning content to the top instead of distributing it, and that is a defect the seam
makes visible.

**Delete the `@media (max-width:1910px)` block.** `DECISIONS.md` #7 — desktop only,
no breakpoints. The `minmax` floors are a floor, not a breakpoint. Verify at four
widths (1280 / 1440 / 1920 / 2560): horizontal overflow 0, no `flex-wrap` anywhere.

---

## P7 — Views 03 / 04 / 05

Three views describe the kit, and two of them are about to be wrong.

**04 Tokens.** It prints the surface ladder, the six accents and the type ladder as
literal swatches. Batch A changes the ladder and `--green`, so this view is the one that
must be regenerated or it will document the old identity with the new colours around it.
Add: `--font-command` with its rule, `--panel-ft-lg`, and the two log tokens.

**03 Patterns.** The panel-anatomy panel currently shows the frame as it was. It becomes
the **live spec of `PANEL-FRAME.md`** — the slots in order, the two footer forms, the
five states, and the forbidden list as visible counter-examples. A pattern view that
disagrees with the frame is worse than no pattern view.

**05 Spec.** Five rules, focus contract, spacing ladder, locked decisions. Amend the
locked-decisions list with the P0 changes, and add the one new rule this release
introduces: **commands are set differently from measurements** (`SOUL.md` §5).

Cheap phase, high value: it is the difference between a kit that has a constitution and
a kit that has a stylesheet.

---

## P8 — Hardening

| Item | Where | Check |
|---|---|---|
| `user-select: none` removed from panels | `reset.css` | prices copyable |
| Dropdown rebuilt on the form contract | `form.css` | `aria-expanded`, arrows, Escape returns focus |
| Timeframe strip: `role="group"` + `aria-pressed` | `tabs.css` | no orphan `tablist` |
| Focus ring gold everywhere | `chrome.css` | `--focus: var(--gold)` |
| `aria-live` off on ticking values | `js/core.js` | screen reader does not announce a price 75×/min |
| Destructive arming | `order-ticket` | two-step, 3s, count on button |
| One rAF scheduler for all renders | `js/core.js` | replaces `setInterval` per panel |
| Cached `Intl.NumberFormat` | `js/core.js` | no per-tick formatter allocation |
| Event bus renamed `tos:*` → `aeon:*` | `js/core.js` | one namespace |
| Cloudflare beacon stripped | — | the mock carries two; they are artefacts of saving the page |

### Verification (all four must pass, `JURISDICTION.md` §7)

1. no overflow — 4 widths × 6 views, overflow 0, JS errors 0
2. type assertions — computed `font-size` matches the `k` sheet, measured
3. **neighbour test** — the P&L matrix sits next to the kit's own table; its type
   must be within one step. This is the check that would have caught v0.4.2
4. zoom invariance — 75/100/125 must not move type

Plus one the intake adds: **contrast assertions** on every text/surface pair, target
4.5:1 for data, 3:1 for labels ≥ 18px. The mock has three failures (§3.2).

---

## P9 — Full rollout

Only after Batch B's gate **and** a look at Batch C's result. This is the phase that
turns the trial into the identity:

| Target | Change |
|---|---|
| 01 Console | seven panels get the frame: ids, footers, one title each |
| 02 Components | eight panels, same |
| 03 / 04 / 05 | already done in P7; verify against the new frame |
| 06 Trading OS | already done in P2; verify nothing drifted |
| Three skins | AEON, REDSHIFT, GRAYSCALE re-checked against the neutral ladder |
| Six views × four widths | overflow 0, header heights identical, footer seams aligned |

The rollout is one commit per view, not one commit for the lot — so a regression can be
reverted without losing the other four.

---

## Order of work, if you say go

| # | Phase | Deliverable | Gate |
|---|---|---|---|
| 1 | **P0** | amendments #3, #5, #9, #10, #13 + `SOUL.md` already ratified | your read, 1 commit |
| 2 | **P1.1** | neutral ladder, `#6AFF00`, 2 skins re-derived | contrast script green, 12 tokens |
| 3 | **P1.2–1.4** | type / space / motion quantized, `--font-command` | `k` sheet is the test fixture |
| 4 | **P2.1** | frame primitives: `.panel-id`, `.panel-ft--cells`, `--panel-ft-lg` | one commit, no markup yet |
| 5 | **P2.2** | view 06's nine panels: ids, 4 footers, title audit | 3 widths, 3 checks |
| — | **GATE** | screenshots for your approval | **you say go** |
| 6 | P3.1 | matrix | own commit |
| 7 | P3.2 | readout | own commit |
| 8 | P3.3 | order ticket, armed | own commit, arming tested |
| 9 | P4 | log | height lock holds, bus is the only input |
| 10 | P5 | catalog wiring, views 01 + 02 | every component reachable in 2 clicks |
| 11 | P6 | specimen row, `fr` ratios | 4 widths, 0 overflow, ratios ±1% |
| 12 | P7 | views 03 / 04 / 05 | 04 matches the new tokens exactly |
| 13 | P8 | hardening | four verification checks |
| 14 | P9 | rollout, one commit per view | your second look |
| 15 | — | `./build.sh` three `ok`, tag `v0.5.0` at the end of **P8** | annotated, with hash |
| 16 | P9 | rollout | ships as **`v0.5.1`** — it changes no library contract, only which demo pages opt in |

No long pole. **Batch A is one sitting; P2 is one; each of P3–P7 is half a day; P8 is
one; P9 is one per view.** Every phase ends in something you can look at, and every
gate is a screenshot rather than a description.

**Batch A + P2 is the first thing built**, cumulatively and in that order: P0 without P1
changes no pixels, and P1 without P0 writes CSS against locks that still say `#B8FF3D`.

---

## Invariants during implementation

These were preconditions; they are now constraints. They do not expire when the
release ships.

- Do not reopen a decision in `INTAKE` §7 to get past an implementation problem — stop
  the phase and amend the document first
- Do not build a chart, in any version, unless asked in that version
- Do not add a seventh accent
- Do not add a font size to the ladder
- Do not add a dependency
- Do not ship `CLOSE ALL` as a single click
- Do not reissue `0.4.0`
- Do not replace the measured composition with a span quantization that changes the
  ratios
- Do not set a number in `--font-command`, at any size, for any reason
- Do not put a new component inside view 06 — it is the frame's acceptance target, not
  a home
- Do not ship a view-scoped override (`body[data-view=…] .panel`) to fake a scoped
  rollout
