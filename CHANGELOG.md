# Changelog

## v0.8.1 "THE REST OF THE SWEEP" — 2026-12-15

v0.8.0 changed the palette and stopped halfway. The cockpit row still carried its own
twenty-five `--tos-*` literals, the spec copy still described laws that no longer held,
and the two remapped skins had never been re-tuned. This closes all three, and adds the
gate that would have caught the worst of it.

### The cockpit takes the tonal skin

`src/patterns/ops.css` — 927 lines, the last file in the kit still painted with the
mock's own palette — is rewritten against the tokens. The geometry is untouched: `--u`
stays frozen at 0.75px, the row keeps the mock's fr ratio, all 57 elements are still
there, and the measure gate reads the same numbers it did before.

| was | is |
|---|---|
| `--tos-page` / `--tos-bg` / `--tos-bg-deep` | `--sf-page` / `--sf-panel` / `--sf-well` |
| `--tos-text` / `--tos-val-2` / `--tos-text-dim` / `--tos-text-mute` | `--ink-1` / `--ink-2` / `--ink-3` / `--ink-4` |
| the hero balance in blue | `--ink-1` — blue means "up", and a balance is neither |
| `--tos-blue` buy / `--tos-green` ok / `--tos-red` down / `--tos-orange` action | `--acc-action` / `--ok` / `--acc-down` / `--acc-up` |
| four hairline boxes round the controls | tonal fills; a rule only between cells |
| a red selected tab and a solid green selected filter | `--tint-select` under a 2px `--acc-up` rule — the first use of `--tint-select` in the kit |
| BUY and SELL as two bordered candy blocks | two tonal blocks, `--tint-ok` / `--tint-down` — two solids side by side would break SOLID IS SINGULAR |
| CLOSE ALL armed in solid blue | armed in solid **orange**: the one block on the panel that commits |
| the P&L caption bright, the figure grey | caption `--ink-4`, figure `--ink-1` — the inversion was the mock's skin, not its structure |

Each module now carries the panel's two lime corner brackets. The mock drew no frame
because the mock had one surface and a box was the only way to say "this is a module";
`#050507` on `#07070a` says it now, and two corners say where it begins.

Two bugs surfaced while doing it, both invisible until something was coloured:

- `.pnl__c b` and `.pnl__it b` set a colour on the same element as `.num--up` /
  `.num--down`, and a module rule outranks a lone class. The direction was being painted
  and then painted over: `TODAY PNL` was red, the figure under it was not.
- The `.pnl__grid` rows were sitting on the panel step. They are on `--sf-row` now, so
  one module shows three of the four steps: rail, rows, parameter bar.

### The copy is true again

The Tokens view was still describing v0.7: "two values", `#000000` structure, `#111111`
agency, three `rgba` line tokens, five hues with green as "measurement up", and a skin
card per skin listing hexes that no longer exist. It now carries the four-step ladder,
the two line tokens, seven roles (five hues, one position, one ring), and the three skins
at their actual values.

Also corrected: the Spec view's eight rules (1, 2, 3, 5), the focus contract, the locked
"surface" and "hues" entries, the Input panel's focus line, the panel anatomy (header is
a band one step up now; brackets, not ticks), the overlays and armed-action notes, the
contrast matrix — recomputed for all three skins on `--sf-panel` — the gate counters
(81/81, not 45/45), and the "what the gates caught" list, which gains a ninth entry.

### Two gates got sharper, and one found a real defect

**`build.sh` now resolves every `var()` in `index.html`.** v0.8.0 renamed the palette and
left **60 inline `var()` calls** in the page pointing at names that no longer existed.
CSS does not error on that: an unresolvable `var()` makes the property fall back to
`inherit`, so the hue swatches went transparent, the spec rows lost their colour, and
every gate stayed green — `tools/law.py` only reads `src/`. The new check reads the page
and the built stylesheet together, and it fails the build.

**`tools/contrast.py` merges `:root` into each skin.** It used to parse each skin block
on its own, so a token the skin did not restate came back "not defined" and was skipped:
`--focus` was skipped in both skins for a whole release, and the gate reported three
skins while measuring two and a half. It now measures 81 pairs, 27 per skin, no skips.

**`tools/law.py` knows the palettes it retired.** The stale-palette rule only carried the
v0.5 values, so the v0.7 reds and the cockpit's `--tos-*` set could have been written
back into any file without a breach. It carries all of them now, and it caught the last
`rgba(255, 26, 26)` still hiding in `.btn--short:hover`.

### Skins

Redshift was already a luminance ladder and is unchanged — the card now says so, and
lists the order (edge, status, up, action, down). Grayscale was not: action `#d0d0d0`
and up `#c8c8c8` sat 4% apart in a skin whose only carrier *is* luminance, which is one
role, not two. The five roles are now ~1.5× apart — `#ffffff` status, `#f0f0f0` edge,
`#d4d4d4` action, `#a8a8a8` up, `#6a6a6a` down — and the negative step still clears the
signal tier on its own. `.meter i` was deleted from the override block: it was painting
every meter white, which is the one thing a grayscale meter must not do.

### Gates

| Gate | Result |
|---|---|
| Material law | 10 rules, 0 breaches |
| Contrast | 81/81 pairs, 3 skins, 0 skips |
| Inventory | 57/57 elements, 0 overflow, 0 text under 9px, 0 JS errors at 2560 / 1920 / 1440 |
| Build contract | hash bound, 25 `var()` calls resolved |

## v0.8.0 "TONAL" — 2026-12-15

Phase 2, and the first half of the sweep. The palette is no longer invented; it is
colour-picked from the redesign and transcribed at its own values.

### The palette — 22 values, taken from the image

| role | values |
|---|---|
| surfaces, inward | `#07070a` page · `#050507` panel · `#030305` row · `#000000` well |
| ink, six steps | `#b3b3b3` · `#999999` · `#808080` · `#666666` · `#4d4d4d` · `#333333` |
| accent | `#ff4e00` action · `#00ff18` ok · `#009eff` up · `#c50000` down · `#94f100` edge · `#ff0000` position |
| tint | `#350f00` action · `#002f5e` select · `#002d00` ok · `#160000` down |
| line | `#131316` structural, one value |

The ladder runs **inward** — a well is darker than a row, a row darker than a panel —
which is the opposite of the old "raised surface" model and the reason a panel needs no
border: `#050507` on `#07070a` is the edge.

Token names moved with the meaning: `--s-0/-1` → `--sf-panel`, `--fg-1..4` → `--ink-1..4`,
`--blue` → `--acc-action`, `--green` → `--ok`, `--red` → `--acc-down`, `--amber` →
`--acc-action`, `--lime` → `--edge`. 25 files, 800 references, no aliases left behind.

### The border is gone from the controls

- `.panel`: the four-sided 1px box is replaced by two 14px corner brackets in lime —
  the frame without the cell.
- `.input`, `.select`, `.textarea`: well fill, no border; focus is a 2px ring, not a
  border colour change.
- `.btn`: filled blocks. The T1 "outline" tier is a `--sf-raised` fill; primary and
  danger are tints; solid variants are fills. No border on any of them.
- `.seg`, `.tabs`, `.tab`: no box, no dividers between segments; active is a tint plus
  a 2px underline.
- `.badge`, `.chip`: neutral badges are fills; the semantic ones keep their 1px edge,
  because there the edge is the meaning.
- `.switch`, `.check`: no border; the slider thumb is `#ff0000` — the one position colour.

Remaining: 103 drawn border declarations, of which 5 are the semantic badge edges and
most of the rest are structural rules (table separators, appbar dividers, section
lines) in `shell.css`, `console.css`, `ops.css`. The cockpit row still carries its v18
transcription and needs its own pass.

### The contrast gate got three tiers (choice A)

`tools/contrast.py` now names what it measures instead of pretending one rule fits:

| tier | floor | what |
|---|---|---|
| data | 4.5:1 | values, symbols, accent text |
| label | 1.5:1 | headers, captions, tertiary data — exempt from AA |
| signal | 2.0:1 | the negative red, kept as drawn |

The redesign's labels sit at 1.6–3.6:1. Pretending they pass AA would have meant
shipping a palette that is not the one on screen; the gate names the exemption instead
of hiding it.

### Known, not yet done

- `ops.css` (the cockpit row) still uses its own `--tos-*` palette and borders.
- The copy in `index.html` (Tokens, Spec, Gate views) still describes the old laws:
  "two surfaces", "focus is white", "zero shadow". It is now false and must be rewritten.
- Skins redshift and grayscale were remapped to the new token names but not re-tuned.

## v0.7.2 "NO DOCUMENTS" — 2026-12-15

Phase 0 and 1 of the visual overhaul. No skin has changed yet: this release deletes the
documents that produced the old skin, and splits the authority that let them do it.

### Deleted — the whole `docs/` tree, fifteen files

`COLOR`, `DECISIONS`, `DENSITY`, `INDEX`, `INTAKE-panels-v18`, `JURISDICTION`, `KEYBOARD`,
`MOCK-INVENTORY`, `PANEL-FRAME`, `PARKED`, `PLAN-v0.2`, `PLAN-v0.5.0`, `SOUL`, `TYPE`,
`VERSIONING`.

They were not notes. They were interpretations written as requirements — a 24px header
band on every panel, `MTD` promoted to a badge, "overlay: black plus a rule, never a
shadow", a 24-column span that had already been rejected — and later sessions read them
back as the source instead of as an opinion. Deleting the files is the only way a wrong
guess stops being a requirement.

Nothing breaks: `preview/measure.py` and `tools/law.py` never read `docs/`. The 57-row
inventory lives in `measure.py` itself, where it can fail a build.

### Split — the mock owns structure, the redesign owns skin

| question | authority | where |
|---|---|---|
| what exists, what data | the v18 mock | its 57 elements are `INVENTORY` in `preview/measure.py` |
| what it looks like | the Illustrator redesign | not transcribed yet — v0.8.0 |
| what is forbidden | `tools/law.py` | fails the build |
| does the build agree | `build.sh` | refuses a drifted hash |

The row's 0.0px fidelity to v18 was a *visual* lock, and it is lifted. v0.7.1 held the
row at the mock's drawn width and copied its hex values because the mock was the only
authority in the repo. It is now the authority for structure only: the five blocks, the
proportions, the columns and the data stay; the colours, borders and surfaces are
scheduled to be replaced by the redesign in v0.8.0 and may not be defended by a diff
against the mock.

README gained a **Sources of truth** section in place of the document map, and its
material-law section is marked as the old regime — rules 1, 2 and 6 (`#000` everywhere,
depth by hairline, no shadow) are what the build still implements, not what the next
build will.

### Fixed — two law breaches v0.7.1 shipped

`tools/law.py` was not run on the v0.7.1 commit, and it would have failed: `.cmd__o`
used `filter: brightness(1.25)` on hover and `brightness(1.5)` on press, and `filter` is
the second rule in the law. The states are now the same arithmetic written once in hex
(`#005500` / `#006600`, `#5d0000` / `#6f0000`) and the transition is on `background`.
A release that ships while the gate is red is the same defect as a document that
disagrees with the build.

### Not yet

The skin in the box is v0.7.1's: pure-black surfaces, 112 drawn borders, 81% of them the
same hairline. Phase 2 (tonal ladder) is blocked on the redesign's values — hex, type
sizes, control heights, spacing — and will not be guessed.

## v0.7.1 "TRANSCRIBED" — 2026-12-13

A release about one row. The operational workspace is now the mock's composition
instead of a reading of it, and the difference is measurable rather than argued.

### Fixed — the four blocks were stacked, and each was the wrong size

At 1920 the row was three rows, not one. A `@media (max-width: 2159px)` block
rewrote the spans to 8 / 16 / 16 / 8, which put ACCOUNT and P&L on the first line,
COMMAND PAD on the second and the side rail on the third. Above 2160 the spans were
3 / 8 / 8 / 5 of 24 — a quantisation the intake had already rejected, because it
makes the balance panel 38% too wide and the side column 12% too narrow.

Measured against the mock at 1920, before this release:

| element | mock | v0.7.0 | |
|---|---|---|---|
| balance | 303.8 × 140.5 | 626.7 × 157.5 | 2.06× wide |
| p&l summary | 590.6 × 140.5 | 1261.3 × 157.5 | 2.14× wide |
| command pad | 585.0 × 140.5 | 1261.3 × 185.3 | 2.16× wide |
| side rail | 375.0 × 140.5 | 626.7 × 185.3 | 1.67× wide |
| BUY | 114.4 × 46.0 | 317.9 × 72.0 | 2.78× wide, 26px taller |
| close buy | 114.4 × 25.5 | 321.6 × 28.5 | 2.81× wide |
| preset select | 98.1 × 22.5 | 227.2 × 25.5 | 2.32× wide |

Now: every one of those is 0.0px from the mock at 1920 — not "close", the same
number, checked by rendering both files at the same viewport and diffing bounding
boxes. Heights are 140.5 exactly, and the same holds at 2560.

The row is a single grid whose columns are the mock's drawn widths used as a
ratio, `303.8fr 590.6fr 585fr 375fr`, held at the width the mock was drawn at
(`1854.4px` of panel plus three 12u gutters). Below that width the strip scrolls;
above it the page keeps the margin the mock keeps. The media query is gone. A row
that re-flows is a different composition, and a row that stretches to fill 2560 is
a composition decision the mock already made — it does not, so neither does this.

### Fixed — the panel chrome the mock does not have

`.panel` border, corner ticks and the module index tab are all suppressed inside
the row. This withdraws **C10** ("every panel gets a house"), signed in
`INTAKE-panels-v18.md` §7.2 — see the note at the head of `docs/PANEL-FRAME.md`. The mock's blocks are plain `#0a0a0c` rectangles on `#050507`; the marks
were additions. `data-mod` stays on the element so the DOM contract and the gate
still read it.

### Fixed — the palette, imported rather than approximated

Nineteen values the mock uses had no token: the solid fills behind BUY (`#004400`
on `#00c800`), SELL (`#4a0000` on `#d40000`), the selected timeframe (`#3d0000`
on `#e01010`), the selected filter (`#1ec800`), the mode badge and the TRADE row
(`#ff4d0a`), the close-all blue (`#02020c` / `#000083` / `#1414ff`), and six text
steps. They were being drawn as translucent `rgba()` tints and as `--amber`, which
is why the buttons read as flat and the badge read as gold. They are now the
mock's hex, scoped to the row under the mock's own names (`--tos-*`), so any
declaration can be checked against the mock line for line.

One colour is deliberately not the mock's: the swap figure, `#4a4a50` at 2.25:1,
lifted to `#6d6d72`. A number the operator reads cannot be the least legible thing
on the panel.

### Fixed — buttons rebuilt on the mock's geometry, not on `.btn`

BUY and SELL were `.btn--exec` with an invented four-part anatomy: verb, role,
1px seam, two-line data block. The mock has two parts — a triangle and the word at
26u−2px Orbitron 800, and one mono price line under it. The seam and the role label
are deleted. Filter boxes, TP/SL, the close row and the presets are the mock's own
30u / 34u boxes with the mock's borders, not the kit's `.btn` with its radius and
padding.

The presets are the mock's listbox again instead of three native `<select>`s: a
native popup is the one surface in the composition that would belong to the
operating system.

### Fixed — CLOSE ALL stopped being a fourth button

v0.7.0 armed it by revealing a separate confirm button, which made the close row
four cells where the mock draws three. It now arms in place: the same button prints
`CONFIRM · 3 POS · −$182.40` and spans the row for three seconds. The gate's armed
assertion changed from "one visible button" to the same thing measured on
`button` rather than `.btn` — it still holds at 1.

### Changed — the gate's overflow rule

The old rule flagged any `scrollWidth > clientWidth`, which fails the mock: its
command header is 11px wider than its 5fr column and bleeds into the 22u gutter,
unclipped, exactly as drawn. The rule now flags only content that clips or that
leaves its module. The defect it exists to catch is a value disappearing behind an
edge, not a label using the gutter it was drawn into.

### Verified

`preview/measure.py` — 57/57 elements present, 0 overflow, 0 JS errors, 0 labels
below 9px at 2560 / 1920 / 1440. Geometry checked against the mock itself by
rendering both at 1920 and diffing bounding boxes, not by eye.

## v0.7.0 "LEGIBLE" — 2026-12-13

A release about names. No pixel changes on purpose; every change makes a word and a
value say the same thing, and adds a gate so they cannot drift apart again.

### Added

- **`src/components/log.css`** — the telemetry log as a component, not a preview aid.
  `--log-rows` sets the height *and* the eviction together, so the renderer reads the
  depth from the stylesheet instead of keeping a second copy in JS. Four severity
  classes (`ok` / `warn` / `crit` / `info`) chosen from the event name, never the
  message text; `role="log"` + `aria-live="polite"` + `aria-relevant="additions"`.
- **A Log panel in view 02** — the component beside its contract: what the height
  lock guarantees, why severity is a class, and the a11y attributes, at the width a
  real panel would give it.
- **Two law rules**: `--gold-*` / `--orange-*` may not exist, and the pre-v0.6.0
  palette may not appear as a literal. The law is 10 rules, 0 breaches.

### Changed

- **Type tokens renamed to their values.** `--fs-15/18/24/32` → `--fs-14/17/22/30`.
  The four top steps had carried nominal names from the 1.0 ladder while rendering
  14/17/22/30, and `TYPE.md` listed the nominal set — so the reference document and
  the stylesheet disagreed by up to 2px for a release. The values did not move; the
  names did. A token rename is a break under `VERSIONING.md` test 2, which is why it
  shipped as 0.7.0.
- **The tokens view states the rule**: `8 / 9 / 10 / 11 / 12 / 13 / 14 / 17 / 22 / 30
  — the name is the pixel`.

### Removed

- **The `--gold` and `--orange` aliases.** "Gold retired" was true in the changelog
  and false in the stylesheet for a release. Every consumer now points at `--amber`.
- **49 lines of a second log in `alert.css`** — the v0.5.0 four-row strip, complete
  with its own `.log-row`, `.lvl` and `.msg`, still compiling beside the component
  that replaced it.

### Fixed

- **`badge--warn` was drawing its border with the old orange**, `rgb(255,138,31)`, a
  hue that matched no token in any skin. Badge borders now come from
  `--red-bd` / `--blue-bd` / `--amber-bd`, added to all three skins.
- **The order ticket's EXECUTE button was a 49×72 empty box.** The catalog specimen
  was fixed in v0.6.0; the one in the console was not. It is now the real three-region
  block — verb, role, 1px seam, data — and it takes the width it can get, because it
  is the one control in the ticket that is a decision rather than a parameter.
- **The favicon** carried the pre-v0.6.0 blue `#2E7BFF` and a `#04040E` plate.

## v0.6.0 "ENGINEERED" — 2026-12-12

A substantial redesign, not a restyle. The brief asked for three foundations — solid/flat
surface, strict orthogonal geometry, dynamic modular composition — and the first two are
negative rules, so the release began by making them enforceable.

### Added

- **`tools/law.py`** — eight banned properties (text-shadow, backdrop-filter, filter,
  radial and linear gradient, uniform inset rim, border-radius, glow token), each with the
  reason it is banned. Fails the build. Found 14 breaches on its first run.
- **`src/patterns/console.css`** — view 01 rebuilt as one welded rack: 1px gutter where the
  gap *is* the hairline, a 52u deck, rack headers with module indices, and every height and
  font a multiple of `--u`.
- **`src/patterns/ops.css`** — the four-module workspace (account, P&L, timeframe, command
  pad) with no header bands: a title lives inside the body where the content needs it.
- **TCBS** — five tones, two modes, the verb/data block with a 1px black seam, and the group
  rule that stops the dangerous button from being the fourth of five equals.
- **A sixth view that is evidence, not a demo** — the Gate: four gates, the contrast matrix
  across three skins, three widths, and the eight defects the gates caught.
- **`preview/measure.py`** — 57 inventory selectors, layout assertions, and a density floor
  of 9px on rendered text across all six views at three widths.

### Changed

- **Six surface steps → two values.** `#000000` structure, `#111111` agency. The 2.2% header
  sheen and the inset rim on twelve panels are gone; a panel is a hole bounded by a rule.
- **Six accents → five**, each with a channel and a region. Lime stays and takes parameter.
  Gold is retired — it was 11° from amber, the hue this kit invented rather than the one the
  mock asked for.
- **Glow: three states → zero.** Armed and critical are 2px edges. Focus is white 2px.
- **Fonts: Barlow and JetBrains Mono → Chakra Petch, Orbitron, Share Tech Mono** (32.4 KB,
  self-hosted). The Orbitron rule is positional, not typographic: display figures only,
  inside a fixed slot, right-aligned, never in a column.
- **`--u`, one unit per viewport**, `clamp(0.75px, 100vw/2800, 1px)`. Below 2160 the
  composition reflows to eight columns and the unit stops shrinking.

### Removed

- `matrix.css`, `readout.css`, `cmdpad.css`, `cmdpad.js` — the v0.5.0 attempt at the same
  three panels. The port supersedes them, and dead CSS that still compiles is debt that
  reads as a feature.
- The "Trading OS Redesign" view — 440 lines demonstrating the previous design in the
  previous material. A page that demonstrates a superseded system is worse than an empty
  one, because it is believed.

### Fixed

- **`--u` floored at 0.62px** put a 12u label at 7.4px below 2160 — present, measured,
  unreadable. The floor is 0.75px and the density gate now asserts it.
- **The command pad's side rail had no `data-v`**, so it rendered in all six views.
- **Panel focus ticks were still gold** two commits after gold was retired: the alias kept
  the old hue alive through its own deletion.
- **The key-panel accent rail** was a 2px inset box-shadow — a bar of light painted inside
  the header, passing the law because it was not 1px. It is a border now.
- **`1fr` tracks resolved as max-content** against a container sized by `min-height`,
  pushing the console 28px past the window.
- **The buttons catalog rendered `btn--exec` as bare text** — a 49×72 empty box with the
  word floating above it, shipped for a week because a screenshot reads an empty box as a
  blank specimen. It is now a real three-region block: verb, role, data, seam.
- **The Gate's width table carried pre-E4 numbers.** It claimed a 1303px rack landing 11px
  inside the frame; the density pass changed every label to 12u and the rack became 1307px
  landing 38px inside. A panel whose entire argument is "measure, do not assert" was
  asserting. The three rows are the measured values, and 1920/1440 now state their scroll
  (100px and 280px) instead of implying there is none.

### Superseded

v0.5.0 "SOUL" is parked at P3. P4–P9 would have built the log, the timeframe strip and the
worked example in a material this release replaces.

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
