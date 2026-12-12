# INTAKE — `tradingos-ui-kit-panels-v18.html`

Worksheet and verdicts for the four-panel mock. One mock, one sheet, one `k`.

**Status: FINAL — signed 2026-12-11. `k = 1.0864` signed. No CSS written.**
Sign-off record: §9. This worksheet is closed; implementation starts at P0.
Source: 34.462 byte, 408 baris, 4 panel + 1 log (promoted to a fifth component).
Target release: **v0.5.0**.
Owner of composition: **mock**. Owner of scale, chrome, state: **kit** (`JURISDICTION.md` §3).

---

## 1. What the mock actually contains

| Block | Class root | Kit component it maps to | Exists in kit? |
|---|---|---|---|
| Balance readout | `.tos-balance` | `.panel` + hero readout | partially — no hero readout pattern |
| P&L summary matrix | `.tos-pnl` | `.panel` + `.stat-row` + `.badge` | **no** — needs a new `matrix` pattern |
| Timeframe strip | `.tos-tf` | `.tabs` / `.strip` | yes, `tabs.css` + `strip.css` |
| Command pad | `.tos-cmd` | `.panel` + `.form` + `.button` | **no** — needs a new `order-ticket` pattern |
| Telemetry log | `#tos-log` | `.panel` + new `log.css` | **no** — promoted from preview aid to component, §1.1 |

The mock is **not four variants of one panel**. It is one composition containing
**two genuinely new components** (the P&L matrix, the order ticket), one new pattern
(a hero readout), and one promotion (the log). That, not the styling, is what makes
this a minor-version release rather than a patch.

### 1.1 Scope: five panels, no chart

The mock is four panels and no price chart, and that is the scope.

| # | Block | In v0.5.0 |
|---|---|---|
| 1 | Balance readout | yes |
| 2 | P&L summary matrix | yes |
| 3 | Command pad / order ticket | yes |
| 4 | Timeframe strip | yes |
| 5 | Telemetry log | yes — **promoted** from `PREVIEW ONLY` to a real component |

The chart is a **future plan, parked** (`docs/PARKED.md` §1). It is not a gap in
this composition and it is not a missing sixth column. It is a component that will
be built when it is asked for, and until then the kit is complete without it.

The log changes status. In the mock it carries a comment declaring itself a preview
aid that a developer may delete:

```html
<!-- PREVIEW ONLY: Telemetry Log exists only to show events while previewing ... -->
```

That was correct while it was a demo of the event bus. It is now the fifth panel, so
it gets a contract: fixed row count, `role="log"`, monospace timestamps, severity
via `--orange` / `--red` / `--fg-3`, newest-first, and a hard rule that it never
sizes its container (the mock's `flex: 0 0 calc(6.4em + 18px)` is the right
instinct and becomes `--log-rows: 4` × `--log-row-h`).

### 1.2 The width question, reconciled

The composition is measured to fit a 2K 27″. It does. The arithmetic, with `u`
frozen at its reference value:

```
--u = clamp(0.5px, 100vw/2400, 0.75px)   →   u = 0.75 for any viewport ≥ 1800px

balance  u*329.5072 + 56.672px  =  303.8px
pnl      u*787.5                =  590.6px
cmd      u*780                  =  585.0px
side     u*500                  =  375.0px
         + 3 gutter (9px) + 2 frame (9px)
         ─────────────────────────────────
         content                 = 1899.4px
```

The same 1899px lands differently depending on how many **CSS** pixels the display
reports, and that is the whole of the earlier disagreement:

| CSS viewport | how you get it | slack | reads as |
|---|---|---|---|
| **2048** | 2560 physical @ 125% Windows scaling | **149px (7.3%)** | a margin. Fits, exactly as measured |
| 2560 | 2560 physical @ 100% | 661px (26%) | a wide frame, or room for a sixth column |

Neither is a hole. 149px is the margin that makes a four-block row read as composed
rather than crammed, and it is the number the mock was tuned against. At 2560 CSS px
the same content occupies 74% of the width, which is a **composition decision**, not
a defect: either the frame absorbs it, or the grid grows into it.

The answer is the second one, and it costs nothing: **the grid is fluid, the type is
fixed.** Panels widen with the viewport; `--fs-*`, `--ctl-h` and `--row-h` do not.
A wider panel shows more cells, not bigger type. See §4.5.

### 1.3 `u` is a design unit, not a CSS unit

`--u` is derived from `100vw`. That makes every dimension in the mock a function of
the viewport, which `JURISDICTION.md` §7 check 4 forbids outright:

> Zoom invariance. 75% / 100% / 125% must not change the physical size of type.
> If zoom changes it, the size is derived from the viewport.

Intake therefore **freezes `u` at its reference value, 0.75px**, and treats the
`u`-multipliers as design units. The clamp is deleted in implementation; the
multipliers survive as the worksheet's `mock px` column.

---

## 2. The `k` worksheet

**Anchor chosen:** data text in the P&L matrix, `.tos-pnl__c i` — the most-used
text role in the mock, and the one whose size the operator reads for eight hours.

```
mock px  = 13.5u × 0.75 = 10.125px
kit token = --fs-11 = 11px
k        = 11 ÷ 10.125 = 1.0864
```

`k = 1.0864`. One value, whole sheet.

> **Signed 2026-12-11.** Every conversion in `PLAN` P1.2 uses this factor. If a later
> measurement disagrees with it, the measurement is wrong until the sheet is re-derived
> in public — a silent second `k` is how v0.4.1 happened.

### 2.1 Ceiling and floor check (step 5)

Before trusting `k`, two independent elements must land on existing tokens without
inventing one:

| Element | mock px | × k | nearest token | error |
|---|---|---|---|---|
| Control height, `.tos-tf__b` | 30u → 22.50 | 24.44 | `--ctl-h` 24px | +1.8% |
| Large control, `.tos-cmd__c` | 34u → 25.50 | 27.70 | `--ctl-h-lg` 28px | −1.1% |
| Hero figure, `.tos-balance__value` | 40u → 30.00 | 32.59 | `--fs-32` 32px | −1.8% |

Three independent roles, all inside 2% of an existing token. `k` is correct.

### 2.2 The rejected anchor

Anchoring on the section label (`16u → 12px`) instead gives `k = 9/12 = 0.75`,
which shrinks data text to **7.6px**. Below `--fs-9`, the kit's floor. Rejected by
the floor, not by taste.

### 2.3 The sheet

`result = mock_px × 1.0864`. Only the `Result` column may appear in CSS.

| Element | mock (u) | mock px | result | token | Δ | verdict |
|---|---|---|---|---|---|---|
| Data cell text | 13.5u | 10.13 | 11.0 | `--fs-11` | 0% | ✅ anchor |
| Section label (BALANCE) | 16u | 12.00 | 13.0 | — | — | ❌ **deleted**, becomes the header, §4.1 |
| Hero, balance | 40u | 30.00 | 32.6 | `--fs-32` | −2% | ✅ |
| Hero, long value | 36u | 27.00 | 29.3 | `--fs-24` | −18% | ❌ drop the step, see §4.2 |
| Equity / margin value | 18u | 13.50 | 14.7 | `--fs-15` | +2% | ✅ |
| P&L period value | 19u | 14.25 | 15.5 | `--fs-15` | −3% | ✅ |
| P&L cell caption | 13.5u | 10.13 | 11.0 | `--fs-9` | — | ⚠️ re-roled, §4.3 |
| P&L cell value | 13.5u | 10.13 | 11.0 | `--fs-13` | — | ⚠️ re-roled, §4.3 |
| Footer item value | 15u | 11.25 | 12.2 | `--fs-12` | −2% | ✅ |
| Footer item label | 13.5u | 10.13 | 11.0 | `--fs-10` | −9% | ✅ |
| Timeframe button | 13u | 9.75 | 10.6 | `--fs-11` | +4% | ✅ |
| BUY / SELL word | 26u−2px | 17.50 | 19.0 | `--fs-18` | −5% | ✅ |
| BUY / SELL price line | 12.5u | 9.38 | 10.2 | `--fs-10` | −2% | ✅ mono |
| Filter / TP-SL / close text | 14u | 10.50 | 11.4 | `--fs-11` | −4% | ✅ |
| Lot value | 15u | 11.25 | 12.2 | `--fs-12` | −2% | ✅ |
| Panel title (CMD PAD) | 14u | 10.50 | 11.4 | `--fs-11` | −4% | ⚠️ header, §4.4 |
| Panel subtitle | 13.5u | 10.13 | 11.0 | `--fs-10` | −9% | ✅ |
| Control height | 30u | 22.50 | 24.4 | `--ctl-h` | −2% | ✅ |
| Large control height | 34u | 25.50 | 27.7 | `--ctl-h-lg` | +1% | ✅ |
| Range height | 24u | 18.00 | 19.6 | `--ctl-h-sm` | +2% | ✅ |
| Range track | 4.5u | 3.38 | 3.7 | 4px | +8% | ✅ |
| Range thumb | 6u × 12u | 4.5 × 9.0 | 5 × 10 | literal | — | ✅ grabbable floor |
| Gap, block | 22u | 16.50 | 17.9 | `--sp-8` 16 | −11% | ✅ |
| Gap, row | 10u | 7.50 | 8.1 | `--sp-4` 8 | −1% | ✅ |
| Gap, tight | 6u | 4.50 | 4.9 | `--sp-2` 4 | −18% | ✅ |
| Gap, inline | 5u | 3.75 | 4.1 | `--sp-2` 4 | −2% | ✅ |
| Gap, pair | 14u | 10.50 | 11.4 | `--sp-6` 12 | +5% | ✅ |
| Panel padding | 14u / 18u | 10.5 / 13.5 | 11.4 / 14.7 | `--sp-6` / `--sp-8` | — | ✅ |
| Panel padding, balance L/R | 21.4896u+3.696px+0.4mm | 21.32 | 23.2 | — | — | ❌ **delete** |
| Panel width, balance | 329.5072u+56.672px | 303.8 | 330 | — | — | ❌ ratio, §4.5 |
| Panel width, pnl / cmd / side | 787.5u / 780u / 500u | 590.6 / 585 / 375 | 641 / 635 / 407 | — | — | ❌ ratio, §4.5 |

**Two rows are export artifacts and must not survive.** `calc(u*21.4896 + 3.696px +
0.4mm)` is the exact signature of the v0.4.1 unit error described in
`JURISDICTION.md` §5: a number that exists only because it made a crop match. In a
304px panel it is a 23px horizontal padding — 7.6% of the width, spent on nothing.
Delete the row; use `--sp-6`.

---

## 3. Token conflicts

61 unique hex values in the mock. The kit has 30 tokens. This is the table that
closes the gap.

### 3.1 Surfaces — the big one

| mock | value | kit | recommendation |
|---|---|---|---|
| page | `#050507` | `--void` `#010108` | neutralise |
| panel | `#0a0a0c` | `--s-0` `#04040E` | **neutralise the ladder** |
| well / input | `#000` | `--s-sunken` `#02020A` | `--void` |
| deep bar | `#000000` | `--void` | ok |
| header | `#0a0a0c` | `--s-1` `#0A0A1E` | neutralise |

The kit's surface ladder is **navy-tinted** (`#04040E → #1E1E4A`, blue channel
+14 over red). The mock is **neutral** (`#0a0a0c`). This is not a shade difference,
it is a decision about whether structure carries hue.

> **Recommendation: neutralise.** A navy cast on every surface is cyber leaking into
> the layer it is forbidden to touch (SOUL §1). Structure should be grey; hue should
> appear only where it means something. This alone is a breaking change to the
> visual language.

Cost: the `redshift` and `grayscale` skins are remapped from the same ladder, so
both need re-derivation. That is a day of work and it is worth it.

### 3.2 Text

Nine ad-hoc greys → four steps.

| mock | contrast on `#0a0a0c` | kit token | role |
|---|---|---|---|
| `#f2f2f4` | 18.9:1 | `--fg-1` → `#E8E8EC` | primary value |
| `#d6d6da` `#d8d8dc` `#e2e2e6` `#b4b4bb` | 13.7 / 14.1 / 15.3 / 9.6 | `--fg-2` | secondary value, label-hi |
| `#9a9aa2` `#8a8a92` | 7.1 / 5.8 | `--fg-3` | caption |
| `#75757c` | **4.33:1** | `--fg-3` | ⚠️ borderline |
| `#6d6d72` | **3.84:1** | `--fg-4` | ⚠️ fails AA for text |
| `#4a4a50` | **2.25:1** | `--fg-4` | decorative only |

`#4a4a50` is used for `.tos-cmd__swap` — the swap cost, an actual number the
operator reads. At 2.25:1 that number is unreadable. It must move to `--fg-3`.

### 3.3 Accents

| mock | value | kit | verdict |
|---|---|---|---|
| blue | `#0a84ff` | `--blue` `#2E7BFF` | keep kit — iOS blue reads consumer |
| green | `#1ee600` | `--green` `#B8FF3D` | **keep kit** — see below |
| red | `#ff1a1a` | `--red` `#FF3B4E` | keep kit |
| orange | `#ff4d0a` | `--orange` `#FF8A1F` | keep kit |
| lime | `#a9ef00` | — | ❌ **seventh accent**, violates "a fourth accent" refusal |
| deep blue | `#1414ff` `#0000a3` `#000083` `#0008ff` `#0044ff` `#000352` | `--blue-dim` | ❌ six blues doing one job |
| fills | `#4a0000` `#004400` `#3d0000` `#0d6300` `#5f0000` | `--red-dim` / `--green-dim` | ❌ solid candy fills |
| range fill | `#821800` | `--blue-dim` | ❌ orange doing interaction |
| thumb | `#FF3000` `#FF5500` | `--blue-hi` | ❌ third accent on a control |

**The green question — answered.** You chose `#6aff00`, which is neither of the two
options I offered, and it is the better answer. Measured:

| | hue | sat | L | on `--s-0` |
|---|---|---|---|---|
| `#1ee600` matrix | 112° | 100% | 0.569 | 11.7:1 |
| `#B8FF3D` lemon | 82° | 76% | 0.821 | 16.9:1 |
| **`#6aff00` chosen** | **95°** | **100%** | **0.746** | **15.0:1** |

95° sits between the two — green enough to read *up* without the yellow cast that
makes lemon look like a warning, and without the 112° that reads as terminal cosplay.
Fully saturated, which is legitimate here: `DECISIONS.md` #8 allows high saturation
**bounded by area and role**, and this only ever appears on a value in a data layer.

Two conditions come with it:

1. **Never a fill behind white text.** White on `#6aff00` is **1.32:1**. If a filled
   up-state is ever needed, the text is black: **15.9:1**.
2. **The sign glyph stays mandatory.** `#6aff00` against `--red` `#FF3B4E` is the
   classic red/green pair; it survives only because every delta already carries `+`/`−`
   and `▲`/`▼`. `DECISIONS.md` #5.

Contrast across the whole neutral ladder holds: 15.4:1 on `--void` down to 11.1:1 on
`--s-4`. Both other skins are unaffected — `redshift` and `grayscale` are token
remaps, not derived from the green.

### 3.4 Red doing two jobs

`.tos-tf__b[aria-selected="true"]` → background `#3d0000`, border `#e01010`, text
`var(--tos-red)`.

Red means *down* and *destructive*. Here it means *selected*. A colour that means
two things means nothing. Selected timeframe = `--blue-dim` background + `--blue`
border + `--fg-1` text.

---

## 4. Structural findings

### 4.1 The mock has no panel chrome

No header, no footer, no corner ticks. Per `JURISDICTION.md` §4 that is not a
request to delete them — it is silence.

Resolution per panel, not per composition:

| Panel | Verdict |
|---|---|
| Balance | **gets a header.** `.panel--chromeless` is withdrawn: you asked for every panel to have a house, and the variant existed only to save 24px on one panel. The body label `BALANCE` is deleted instead — it was the second title for the same word (`PANEL-FRAME.md` §2.2) |
| P&L | gets a header. `PNL SUMMARY` is currently a 13px body label; promote to `.panel-hd` |
| Command pad | gets a header. Its `MTD` + `COMMAND PAD / MANUAL EXECUTION ORDER` row **is** a header drawn inside the body — move it up, map `MTD` to `.badge`, the orange 1px bar to `.panel--key`'s accent rail |
| Timeframe | no header. It is a strip, and `strip.css` already owns that |

### 4.2 The `data-len` font stepping

`.tos-balance__value[data-len="l"]` drops 40u → 36u when the string exceeds 10
characters. Two problems: 36u quantizes to 29.3px, which is 18% off both `--fs-24`
and `--fs-32`; and the step is triggered by **string length**, so a locale change or
a currency symbol silently resizes the hero.

Verdict: **delete**. One token, `--fs-32`, with `.num` tabular figures. If the string
overflows, `money()` already compacts at 1e6 — extend it to 1e4 (`$10.5K`) rather
than shrinking the type. Type size must never be a function of content.

### 4.3 The P&L matrix has inverted hierarchy

```css
.tos-pnl__c i { color:#fff; font-weight:600 }   /* caption  — 21:1, 600 */
.tos-pnl__c b { color:#9a9aa2; font-weight:700 } /* value   — 7:1,  700 */
```

The caption is brighter than the value it captions, and the same size. The eye lands
on `WIN STREAK` and has to hunt for `8`.

Verdict: caption `--fs-9` / `--fg-3` / 500; value `--fs-13` / `--fg-1` / 600. That is
SOUL §5 and it is not negotiable — it is the one rule that makes a matrix scannable.

### 4.4 `WIN` and `LOSS` are both orange

```css
.tos-pnl__tw { color: var(--tos-orange) }   /* applies to TRADE, WIN, and LOSS */
```

Direction is lost. `WIN` → `--green`, `LOSS` → `--red`, `TRADE` → `--fg-2`. And
`TODAY PNL`'s caption carries an inline `style="color:var(--tos-red)"` which stays
red even when the value is positive — inline style, hardcoded, wrong on half the
days of the week.

### 4.5 Widths become ratios, not spans

`width: calc(u*329.5072 + 56.672px)` is a drawing width, and `JURISDICTION.md` §3
gives the decision to the kit. But the *proportion* between the four blocks is mock
territory, and you have already measured it. So the kit should not overwrite it with
a 12-column quantization that snaps 590.6px to 3 columns and loses 8%.

The measured ratios, in units of 190px:

```
balance  303.8  →  1.60
pnl      590.6  →  3.11
cmd      585.0  →  3.08
side     375.0  →  1.97
```

Express them as `fr`, with min widths so nothing collapses:

```css
.cockpit-row {
  display: grid;
  grid-template-columns:
    minmax(280px, 1.60fr)   /* balance     */
    minmax(520px, 3.10fr)   /* pnl         */
    minmax(520px, 3.08fr)   /* ticket      */
    minmax(320px, 1.97fr);  /* tf + log    */
  gap: var(--gutter);
  padding: var(--frame);
}
```

A proportional row preserves the composition at **every** width — it scales, it does
not re-flow:

| Block | mock px | @2048 CSS px | Δ | @2560 CSS px | Δ |
|---|---|---|---|---|---|
| Balance | 303.8 | 326 | +7% | 410 | +35% |
| P&L | 590.6 | 632 | +7% | 795 | +35% |
| Command pad | 585.0 | 632 | +8% | 795 | +36% |
| Side (TF + log) | 375.0 | 408 | +9% | 513 | +37% |

At 2048 — the width the mock was tuned against — the whole row is 7–9% wider than
drawn, uniformly. At 2560 the row is 35% wider, uniformly. **Uniform is the point:**
no block gains relative to another, so the hierarchy you designed survives the
wider screen. Type does not scale with it (`--fs-*`, `--ctl-h`, `--row-h` are fixed),
so the extra width becomes cell space, not bigger text.

Twelve-column spans are rejected here for a concrete reason: they quantize the row
to 2/4/4/2, which makes the balance panel 38% too wide and the side column 12% too
narrow at 2560. Spans are right for the catalog view, where blocks are independent.
They are wrong for a composed cockpit, where the ratio *is* the design.

No media queries. `DECISIONS.md` #7, desktop only. The min-widths are a floor, not a
breakpoint.

> **Implementation note — 2026-12-13, v0.7.1.** The snippet above was written with
> `minmax(280px, …)` floors. In the build the floors are dropped and the columns
> are the measured widths themselves, used as a ratio:
> `grid-template-columns: 303.8fr 590.6fr 585fr 375fr`. The reason is that a
> `minmax` floor wins over the `fr` at narrow widths and the row stops being
> proportional before it stops being a row. The strip is then held at the width
> the mock was drawn at, `1854.4px + 36u`, and below it the strip scrolls instead
> of re-flowing — which is the same "it scales, it does not re-flow" promise,
> enforced by one number instead of four. The consequence is that the row is
> pixel-identical to the mock at 1920 and at 2560, and the margin at 2560 is the
> mock's own 661px. C4's alternative — the grid growing into the extra width —
> was implemented first and reverted: it made the row 9% wider than the mock at
> 2048 and 35% wider at 2560, which reads as a different composition on a wide
> monitor even though the proportions hold.
>
> `--u` is frozen at `0.75px` here rather than `clamp()`ed. At any viewport at or
> above 1800 CSS px the mock's own clamp resolves to 0.75, so this is the mock's
> value; below 1800 the frozen unit keeps 13.5u at 10.1px instead of 8.1px, which
> is the density floor in `preview/measure.py`. The row is type-stable at every
> width.

---

## 5. State, keyboard, and accessibility

The mock is better than most at this: `:focus-visible`, `aria-selected`,
`aria-pressed`, `role="tablist"`, `role="listbox"`, arrow-key navigation on the
timeframe strip and the lot slider. That is a real foundation. Five gaps:

| # | Issue | Fix |
|---|---|---|
| 1 | `user-select:none` on every panel | remove. The operator copies prices and order IDs; this blocks it. Scope `none` to buttons only |
| 2 | Dropdown has `role="listbox"` but no `aria-expanded`, no arrow-key navigation, no `aria-activedescendant`, no focus return on Escape | rebuild on the kit's `form.css` select contract |
| 3 | `role="tablist"` + `role="tab"` with no `aria-controls` / `tabpanel` | there are no tab panels. Use `role="group"` + `aria-pressed`, or a real radiogroup |
| 4 | Focus ring is `2px solid var(--tos-blue)` | `DECISIONS.md`: every focus indicator is gold. `--focus: var(--gold)` |
| 5 | Every number re-renders every 800ms with no `aria-live` control | `aria-live="off"` on ticking values; `aria-live="polite"` on the order result only |

### 5.1 The dangerous one

```html
<button class="tos-cmd__f" data-f="profit" aria-pressed="true">PROFIT</button>
...
<button class="tos-cmd__c tos-cmd__c--all" id="tos-ca">CLOSE ALL</button>
```

`CLOSE ALL` closes only the positions matching the current **view filter**, in one
click, with no confirmation and no count. `DECISIONS.md` #15:

> Destructive actions are armed, never one click. `CLOSE ALL` beside `CLOSE BUY` is
> how a good day becomes a bad one.

This is the exact scenario the decision was written about. Required:

1. Two-step arm: `CLOSE ALL` → `CONFIRM · 3 POS · −$182.40` → 3s timeout → disarm.
2. The count and the P&L of the affected set go **on the button**, so the filter's
   scope is visible at the point of no return.
3. The filter row moves out of the command pad. A view filter is not an order
   parameter; it belongs to a positions table, or it does not exist.

---

## 6. Motion and elevation

| mock | duration | kit | verdict |
|---|---|---|---|
| `transition: background .15s, color .15s` ×10 | 150ms | `--dur-2` 120ms | quantize |
| `background-color .12s, box-shadow .12s` | 120ms | `--dur-1` 80ms | quantize |
| `filter .12s, transform .08s` | 80–120ms | `--dur-1` | quantize |
| `.tos-flash-up` / `-down` via `text-shadow` | 500ms | `--dur-4` 300ms | change the medium |

The flash is the one substantive conflict. `text-shadow: 0 0 .3em green` on a
32px hero is legible; on an 11px matrix cell it is a smear, and it is glow outside
the three permitted states (`DECISIONS.md` #9).

Verdict: **background tint, not text glow.** `--flash-up` / `--flash-down` already
exist in `motion.css` as exactly this, at 10–11% alpha over 300ms. Same information,
one fewer exception to the glow rule.

`transform: translateY(1px)` on `:active` also shifts text by a subpixel and softens
it. Replace with `box-shadow: inset 0 1px 0 rgba(0,0,0,.55)` — the press reads as
depth without moving the glyph.

### 6.1 Elevation

You asked for elevation. In a dark UI with no light source, shadow is a lie. The kit
expresses depth three ways and none of them is blur:

1. **Ladder** — 6 surface steps, each 1.5–2.6× the previous in luminance.
2. **Hairline** — 1px, cool white at 14/26/42% alpha.
3. **Header sheen** — the one permitted gradient, 2.2% white, 24px tall.

The mock uses none of the three: panel `#0a0a0c` on page `#050507` is a **1.03:1**
difference, with no border. Panels do not float, they dissolve. That is the opposite
of elevation.

---

## 7. Decisions

### 7.1 Closed

| # | Decision | Outcome | Date |
|---|---|---|---|
| C1 | Chart in v0.5.0? | **No.** Parked to `docs/PARKED.md` §1. Scope is five panels, no chart | fixed |
| C2 | Version number | **`0.5.0`.** `0.4.0`–`0.4.2` retired, never reissued. `VERSIONING.md` | fixed |
| C3 | Telemetry log status | **Promoted** from `PREVIEW ONLY` to the fifth component | fixed |
| C4 | 661px at 2560 CSS px | **Not a hole.** 149px margin at 2048 (the tuned width); at 2560 the row scales uniformly by 35%. §1.2, §4.5 | fixed |

### 7.2 Closed by you

| # | Decision | Your answer | Consequence |
|---|---|---|---|
| C5 | Surface ladder | **neutralised** | 12 surface/line/text tokens change; both skins re-derived. `PANEL-FRAME` unaffected |
| C6 | Green | **`#6aff00`** — a third option, better than either I offered | 15.0:1 on `--s-0`; never a fill behind white (1.32:1). §3.3 |
| C7 | Fonts | **Share Tech Mono retired; Orbitron kept** as an accent face | Orbitron is now `--font-command`, bounded to words, never numbers. §7.3 |
| C8 | Filter row | **deleted from the ticket** | `CLOSE ALL` no longer has a hidden scope. §5.1 |
| C9 | `CLOSE ALL` | **armed** | two-step, 3s, count and P&L on the button |
| C10 | Panel frame | **every panel gets a house** — header, ticks, footer, focus ring | `.panel--chromeless` withdrawn; `docs/PANEL-FRAME.md` is now the spec |
| C11 | Telemetry depth | **exactly 4 rows.** Newest first, oldest dropped | `--log-rows: 4` is a lock, not a knob. No buffer, no scroll, no growth. §7.4 |
| C12 | Where the five panels live | **01 Console + 02 Components.** View 06 keeps its nine panels and gains none of them | The trial in P2 is the *frame*, not the components. `PLAN` §0, P5 |

### 7.3 Orbitron: words, never numbers

Measured from the shipped `Orbitron 700` binary (`unitsPerEm 1000`):

| glyph | advance |
|---|---|
| `1` | **391** |
| `8` | **834** |
| `$` | 788 |
| `.` | 227 |

Digit widths differ by **2.1×**, and the font carries **no `tnum` feature at all**
(`GSUB` feature list is empty). So a number rendered in Orbitron changes width when
its digits change:

```
"$10,542.50"  6521 units  →  208.7px at --fs-32
"$11,111.11"  3979 units  →  127.3px at --fs-32
                            ────────────────
                            jitter 81.3px = 25% of a 326px panel
```

A hero balance that re-renders every 800ms would swing a quarter of its panel on
every tick. That is not a style preference, it is a defect.

**The rule, and it is the whole rule:**

> **Orbitron appears on commands, never on measurements.**

`BUY` `SELL` `CLOSE ALL` `ARMED` — words that are instructions, set at `--fs-18` or
larger, where a display face earns its keep. Never a price, a P&L, a balance, a lot
size, a timestamp, or anything in a column. Numbers are `--font-mono`, always,
because tabular figures are the reason the kit exists.

This is better than retiring Orbitron: you keep the military voice exactly where it
does work — the imperative verbs — and the tabular rule protects itself, because the
whitelist is defined by grammatical role rather than by size.

### 7.4 The log is four rows, and that is a lock

The mock shows four rows because four fitted the frame it was drawn in. That is an
accident of composition, and an accident is the one thing a component may not inherit.
So the accident is promoted to a fact:

```
--log-rows:   4          locked
--log-row-h:  18px       11px text, 1.63 leading
body          72px       4 × 18 — divisible by the 2px grid, no fractional row
```

**Depth is a property of the panel, not of the data.** A hundred events produce four
rows. The fifth evicts the first, and the DOM never holds more than four.

Credit where it is due: the mock already gets the behaviour right. `LOG_VISIBLE_LINES
= 4`, `prepend`, then `while (children.length > 4) lastElementChild.remove()` — the
eviction is correct, and `.tos-log__line` already carries `nowrap` + `text-overflow:
ellipsis`, so a long message cannot grow a row. Eighteen versions of that file bought
something real.

What it does not do is connect the number to the box. **"4" is written twice**, in two
languages that cannot see each other:

```
JS    LOG_VISIBLE_LINES = 4
CSS   height: calc(6.4em + 18px)     ← 4 × 1.6em + padding, done by hand
```

Change one and the other does not follow. Five lines in a four-line box and the fifth
is clipped with no scrollbar to reveal it; three lines in a four-line box and there is
a gap above the padding that reads as a rendering bug. The kit's job is not to invent
the rule, it is to make the rule **single-sourced**: `--log-rows` drives the height,
and the renderer reads the same number.

Three consequences, all of them in `PANEL-FRAME.md` §3:

| | before (mock) | after |
|---|---|---|
| where "4" lives | a JS constant and an em calculation, unlinked | `--log-rows: 4`, one source, height derived |
| header meta | `4 / 200` — claims a 200-line buffer that does not exist | `4 ROWS` — states the scope, like `USD` and `10 TRADES` do |
| footer | `AUTOSCROLL ON` — nothing scrolls when the newest row is pinned to the top | `NEWEST FIRST` — the actual standing fact |
| truncated message | ellipsis, full string unreachable | ellipsis + `title`, so the text is still there on hover |

The row height is the load-bearing part. Four rows of one line each is what makes the
height statically knowable before any data arrives — and a statically knowable height
is what lets the side column set the row height for the other three panels
(`PANEL-FRAME.md` §3).

---

## 8. Definition of done for this intake

- [x] Mock read in full, measured, arithmetic checked
- [x] `k` computed from a stated anchor, floor and ceiling checked
- [x] Three independent elements confirm `k` within 2%
- [x] Every hex mapped to a token or explicitly rejected
- [x] Export artifacts identified and scheduled for deletion
- [x] A11y and destructive-action gaps listed with fixes
- [x] Scope fixed: five panels, chart parked
- [x] All twelve decisions closed (C1–C12)
- [x] Panel frame specified for all five panels (`PANEL-FRAME.md`)
- [x] **`k` signed off** — 2026-12-11
- [x] `docs/SOUL.md` ratified — 2026-12-11
- [x] Placement agreed: components in 01/02, view 06 unchanged (C12)
- [ ] `DECISIONS.md` amendments written for #3, #9, #10, #13 — P0, first task of implementation

---

## 9. Sign-off

Recorded 2026-12-11, before any CSS. Everything below is a precondition that has been
met, not a plan that has been approved in principle.

| Signed | What it means | Where it binds |
|---|---|---|
| **`k = 1.0864`** | every `u` measurement in the mock converts at this factor | §2, `PLAN` P1.2 |
| **`SOUL.md`** | military structure, CRM rhythm, cyber as data accent — as a division of labour, not a blend | `PLAN` P0, all phases after |
| **C1–C12** | scope, version, colour, fonts, ticket, arming, frame, log depth, placement | §7 |
| **Chart parked** | not in v0.5.0, no date, 100 candles when asked | `PARKED.md` §1 |
| **Advanced log parked** | the real log panel is a later release; this one is the specimen | `PARKED.md` §2 |
| **Placement (C12)** | five components into 01/02; view 06 stays nine panels and is the frame's acceptance target | `PLAN` P5, P6 |

Implementation begins at P0 and moves through P1–P6 in the order given in
`PLAN-v0.5.0.md`. No decision in this document is reopened by an implementation
difficulty; if one becomes impossible, the phase stops and the document is amended
first.
