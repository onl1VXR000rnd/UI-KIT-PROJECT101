# DECISIONS

Locked decisions for AEON Component UI Kit. Changing any of these is a breaking change
to the visual language, not a preference.

| # | Decision | Rationale |
|---|---|---|
| 1 | Name: **AEON Component UI Kit** | — |
| 2 | Built from scratch, no inheritance from Kertas | Different design language entirely |
| 3 | **Border radius 0 everywhere**, enforced by `* { border-radius: 0 !important }`. **No exceptions** — badges, chips, ticks, tooltips, range thumbs, scrollbars included. A dot may be 50% because a circle is a dot, not a corner | Geometry is the identity. An exception granted to a 2px chip is an exception granted to the next component that asks |
| 4 | **Dark only.** No light mode | Operator context, 8h sessions |
| 5 | Green `#1EE600` = up, Red `#FF1A1A` = down | Plus `+ / −` signs and `▲ / ▼` for redundancy |
| 6 | **Header-only navigation.** No side rail | Screen real estate belongs to data |
| 7 | Desktop only. No mobile / tablet breakpoints | Product has no consumer market |
| 8 | High saturation, bounded by area and role | See COLOR.md |
| 9 | **No state glows.** Amended in v0.6.0: glow was allowed in 3 states (`focus`, `crit`, `armed`); it is now 0. State is a **doubled edge** (2px) or a value change. A value flash is a tint, not a glow, and decays in ≤300ms | A ring that emits light competes with the data for attention, and a doubled edge is louder than a halo precisely because it stays inside the geometry. Focus is white, not a hue: an affordance does not get to spend a colour |
| 10 | **Zero gradients.** Amended in v0.6.0: the four permitted places are reduced to **none** — the header sheen is deleted. Still banned permanently: glitch text, particles, glassmorphism, mesh gradients, scanlines, blur. Depth is a value step and a 1px rule, never a light | The 2.2% sheen on every panel header lifted `#101012` to `rgb(21,21,23)`; a colour picker reads it as a gradient and an eye reads it as a surface pretending to be lit. A rule does not need to be justified by a light |
| 11 | **One page, six views.** Header nav, `Ctrl+1..6`, hash-linkable | A lab you cannot navigate is a museum. v0.1 shipped five buttons and one destination |
| 12 | **Windows 11 is the reference platform.** `Ctrl`, never `⌘` | The operator's machine is the spec |
| 13 | **Gutter is its own axis**, not a padding hack. `--gutter` separates panels; `--frame` separates the row from the viewport edge. Two tokens, two jobs, never interchangeable | 1px seam is an aesthetic; 8px gutter is legibility. Both are legitimate, neither is a default for the other |
| 14 | **Third skin: EXTREME GRAYSCALE**, built from tokens, never a filter | A filter destroys the one semantic that matters: direction |
| 15 | **Destructive actions are armed**, never one click | `CLOSE ALL` beside `CLOSE BUY` is how a good day becomes a bad one |
| 16 | **Fonts are self-hosted** woff2 | A terminal that loses its typeface offline falls back to Consolas and every numeric column shifts |

---

## Colour roles

Five hues, and each one owns a **channel** and a **region** as well as a meaning.
The channel and the region are what make the mapping unambiguous; the hex is not.

| Hue | Hex | Job | Channel | Region |
|---|---|---|---|---|
| Green | `#1EE600` | measurement up | text + glyph | P&L, feed, fill |
| Red | `#FF1A1A` | measurement down, destruction | text · edge · fill | P&L, breach, destructive |
| Blue | `#0A84FF` | action | edge · fill | selection, active tab, link |
| Lime | `#A9EF00` | parameter | edge · fill | lot, points, presets, timeframe |
| Amber | `#FFC53D` | state | 2px edge · fill | armed (solid), degraded (dashed) |

Plus **white** for focus, which is not a hue because focus is not a meaning.

> Why five and not six. v0.5.0 shipped a gold accent eleven degrees from amber:
> it was the hue this kit invented, not one the mock asked for. At maximum chroma
> five hues cannot all sit 40° apart — lime is 35° from green and 36° from amber —
> so hue alone cannot carry meaning. Every hue therefore also owns a channel
> (edge / text / fill) and a region, and every directional value carries a glyph.
> That is why the palette is safe under deuteranopia without deleting a colour.

**Area budget, and it is a hard number.** One hue ≤ 4% of the viewport; all
saturated blocks together ≤ 10%. On 2560×1440 that is 147,456 px² per hue.

---

## Focus

**Every focus indicator in the system is white, 2px.** `--focus: #FFFFFF`.

Consequences:

- A focused panel takes a white outline and its corner ticks turn white.
- Inputs, buttons and links all take a white ring.
- Focus never spends a hue, so blue stays unambiguous as "interactive" and the
  kit could retire gold entirely.
- It does not glow. An affordance that emits light competes with the data.

---

## Glow

Permitted in exactly **zero** states as of v0.6.0. State is a **doubled edge**
(2px) or a value change; a value flash is a tint that decays in ≤300ms.

The three tokens survive as `none` so that any forgotten reference fails to
render light rather than failing silently:

| Token | v0.5.0 | v0.6.0 |
|---|---|---|
| `--glow-focus` | `0 0 10px -3px gold/42%` | `none` |
| `--glow-crit` | `0 0 12px -3px red/55%` | `none` |
| `--glow-armed` | `0 0 14px -4px gold/50%` | `none` |

A ring that emits light is a ring pretending to be a lamp. A doubled edge is
louder than a halo precisely because it stays inside the geometry.

---

## Gradient

Permitted in exactly **zero** places as of v0.6.0. The list below is the v0.5.0
list, kept so the amendment has something to point at:

1. ~~Panel header sheen — `linear-gradient(180deg, #fff/2.2%, transparent)`~~ **deleted**
2. ~~Depth ladder / heatmap fills~~ **deleted** — the depth ladder is gone with the surface ladder
3. ~~The 1px accent rail on a key panel header~~ **deleted** — a 1px bar is a rule, not a gradient
4. Chart area fills.

Never as a page background, never on a button, never on a card.

---

## REDSHIFT

A second skin (`data-skin="redshift"`). Every hue collapses into a 580–650nm band so
rhodopsin is preserved in a dark room — the same principle as red cabin lighting on a
submarine or in a cockpit. It is not an astrophysics reference and it is not a filter:
surfaces, lines and text all shift warm, and luminance becomes the only carrier of meaning.

Because colour semantics collapse, REDSHIFT is only usable *because* every delta already
carries a sign and an arrow. It is a forcing function for redundant encoding, not a gimmick.

---

## Amendments — v0.5.0, 2026-12-11

Five locks were amended before the release that depends on them. Each one is recorded
here because a lock that changes silently is not a lock, it is a habit.

| # | Was | Is | Why |
|---|---|---|---|
| 3 | radius 0 | radius 0, **no exceptions enumerated** | The rule already said everywhere; the enumeration closes the loophole a badge would find |
| 5 | `#B8FF3D` lemon | `#6AFF00` | Hue 95° sits between lemon (82°) and matrix green (112°): reads as *up* without lemon's warning-yellow cast. 15.0:1 on `--s-0` |
| 9 | glow in 3 states | 3 states, **plus** the tint-vs-glow distinction | A value flash was being read as a fourth glow. It is a tint, and it decays |
| 10 | banned list | banned list **+ no gradient outside the four** | "Permitted in exactly four places" was already written; the ban list did not say so |
| 13 | gutter is an axis | gutter **and frame** are separate axes | v0.5.0 composes rows that need both, and one token cannot be two distances |

Unchanged on purpose: #4 dark only, #6 header-only nav, #7 desktop only, #8 saturation
bounded by area, #11 six views, #12 Windows, #14 grayscale skin, #15 armed destructive,
#16 self-hosted fonts.

---

## Amendments — v0.6.0, 2026-12-12

The release that rebuilt the material rather than the components. Six locks moved
and four were added, because the brief asked for three foundations and two of them
were negative rules that had never been enforced.

| # | Was | Is | Why |
|---|---|---|---|
| 3 | radius 0, no exceptions enumerated | radius 0, **a dot may be 50%** | A 6px dot at radius 0 is a square; the exception is named so it cannot spread to a chip |
| 5 | `#6AFF00` | **`#1EE600`** | The mock's own green, and it is 12.37:1. `#6AFF00` was mine |
| 9 | 3 glow states | **0** | A ring that emits light competes with the data. State is a doubled edge or a value change |
| 10 | 4 gradient places | **0** | The 2.2% header sheen was the last one. A rule does not need to be justified by a light |
| 13 | gutter and frame are axes | **plus a third: weld** | The console sets gutter to 1px so seven panels share one hairline and read as a rack, not seven cards |
| 8 | saturation bounded by area | **bounded by area, channel and region** | At max chroma five hues cannot sit 40° apart, so hue alone cannot carry meaning |

| # | New lock | Why |
|---|---|---|
| 17 | **Two surfaces.** `#000000` structure, `#111111` agency, and nothing else | Six steps of grey are six chances to fake depth. With one value there is nothing to raise |
| 18 | **Five hues, each with a channel and a region.** Gold retired | Gold and amber were 11° apart — worse than the lime/green collision used to justify deleting the user's colour |
| 19 | **`--u`, one unit per viewport**, `clamp(0.75px, 100vw/2800, 1px)`. Composed views scale with it; catalog views do not | A specimen does not change size with the monitor; a cockpit does. The 0.75px floor is a design decision: at 0.62px a 12u label is 7.4px |
| 20 | **No element leaves the build without a written reason.** 57 rows, each present or cut-with-reason, asserted at three widths | v0.5.0 lost 29 of them and nobody noticed, because the only gate was a screenshot. A screenshot cannot count |

Unchanged on purpose: #4 dark only, #6 header-only nav, #7 desktop only, #11 six views,
#12 Windows, #14 grayscale skin, #15 armed destructive, #16 self-hosted fonts.

---

## Where v0.6.0 departed from the plan

The phase plan (E0–E4) was written before the material was rebuilt, and seven of its
numbers did not survive contact with the mock. Each one is listed here because the
alternative — a plan that says one thing and a build that does another — is the defect
this release exists to remove. Nothing below is a gap in the work; every item shipped.
They are divergences between the written target and the built value.

| Target | Shipped | Why |
|---|---|---|
| 12-column grid | **24 columns** | A console needs to place a 5/8/11 split without a fraction. Twelve columns force 6/6 or 4/8; twenty-four allow 5/8/11 exactly, and every panel width in view 01 is a real fraction of the mock |
| 16px gutter | **8px default**, 16px as `[data-gutter="16"]`, 1px in the console | 16px at 2560 is 0.6% of the width and reads as a margin, not a seam. 8px separates; 1px welds; both are presets, and the console is welded |
| 32px page margin | **12px frame** | A 32px frame around a 2560 instrument panel is a poster border. The frame exists to keep hairlines off the bezel, nothing more |
| type top step 40px | **30px** (`--fs-30`) | The mock's own hero lands at 30. A 40px figure on a panel wall out-shouts the four values beside it |
| header 32px / footer 36px | **app bar 36 / context 24 / status 22**, panel header 24, panel footer 22 or 44 | The chrome has three bars with three jobs, not one header and one footer. Collapsing them to two numbers is what produced a 32px band that held nothing |
| 32px cell at 2560 | **32u = 29px** | The cell is a multiple of `--u`, so it is 29px at 2560 and 24px below 2160. A fixed 32px cell is the thing that made labels 7px when the unit shrank |
| right rail holding TF + log (E2) | **log is a rack panel, TF is a deck cell** | A 240px rail spends a sixth of the width on two things that are not the position table. The log earns a panel; the timeframe is six characters and belongs in the tape |

What did **not** move: 57/57 inventory, `--u` fluid with a 0.75px floor, two surfaces,
five hues plus white focus, zero light, and the four gates.

---

## Amendments — v0.7.0, 2026-12-13

The release about names. Nothing here changes a pixel on purpose; everything here
makes the words and the pixels agree.

| # | New lock | Why |
|---|---|---|
| 21 | **A token's name states its value.** `--fs-17` renders 17px, or the token is renamed | Four steps carried nominal names from the 1.0 ladder while rendering 14/17/22/30. TYPE.md listed one set of numbers and the stylesheet painted another for a release, and nobody caught it because the lower steps happened to agree with their names |
| 22 | **One component, one file.** A second implementation of a component is deleted, not left compiling | `alert.css` carried a full second log — 49 lines with its own `.log-row`, `.lvl`, `.msg` — from v0.5.0. Dead CSS that still compiles is debt that reads as a feature, and two implementations of one component drift the moment either is touched |

**Lock 18, amended.** "Gold retired" was true in the changelog and false in the
stylesheet: `--gold` and `--orange` survived as aliases of `#FFC53D`, and
`badge--warn` was painting its border with `rgb(255,138,31)` — the *pre-v0.6.0*
orange, a hue that matched no token at all. Retiring a hue means deleting the
token, migrating every consumer, and adding a rule that fails the build if the
name comes back. The law is now 10 rules, and two of them are this one.

---

**Blast radius was not run for this release, and that is a decision.** The gate measures
how far pixels moved between two builds so an incremental phase cannot smuggle in a
regression. v0.6.0 replaces the material, so the honest number is "all of it" — a diff
that reports 100% carries no information. The three widths and the density floor are the
substitute: they catch a layout that broke, which is what blast radius was ever for.

---

## What we refused

- Reskinning Kertas. Wrong language, wrong physics.
- Solid candy-filled primary buttons. A primary is a **tonal** block: a 10% tint of its
  hue behind a saturated edge and a saturated label. A solid fill is the loudest thing
  on a dark screen, so there is at most one per panel and it only appears when a state
  is armed.
- A sixth accent. Five hues already require a channel and a region each.
- Responsive collapse. A 2560px cockpit does not become a phone app.
- Glassmorphism, scanlines, glitch text, particles, mesh gradients. Not a style
  disagreement — each one is a light or a texture this material does not have.
