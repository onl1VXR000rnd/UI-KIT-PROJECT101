# DECISIONS

Locked decisions for AEON Component UI Kit. Changing any of these is a breaking change
to the visual language, not a preference.

| # | Decision | Rationale |
|---|---|---|
| 1 | Name: **AEON Component UI Kit** | — |
| 2 | Built from scratch, no inheritance from Kertas | Different design language entirely |
| 3 | **Border radius 0 everywhere**, enforced by `* { border-radius: 0 !important }`. **No exceptions** — badges, chips, ticks, tooltips, range thumbs, scrollbars included | Geometry is the identity. An exception granted to a 2px chip is an exception granted to the next component that asks |
| 4 | **Dark only.** No light mode | Operator context, 8h sessions |
| 5 | Green = up, Red = down (international convention) | Plus `+ / −` signs and `▲ / ▼` for redundancy |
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

- **Electric blue `#2E7BFF` — primary.** Owns interaction: focus borders, active tabs,
  selected rows, links, hover borders.
- **Green `#6AFF00` — secondary.** Owns system state: live feed, streaming, connected,
  positive P&L. Never a fill behind white text (1.32:1); if a filled up-state is ever
  needed the label is black (15.9:1).
- **Red `#FF3B4E`** — negative P&L, destructive, breach.
- **Orange `#FF8A1F`** — degraded: latency, stale, partial fill.
- **Gold `#FFC53D`** — privileged: focus ring, armed state, EXECUTE. Nowhere else.
- **Navy `#1B2A6B`** — structure only. Heatmap low end, chart grid, cell bands. Never a signal.

> Why blue and not green as primary: if green carried interaction, it could no longer
> carry market direction. Blue takes the entire vocabulary of *touch*, leaving green
> purely as *condition*.

---

## Focus

**Every focus indicator in the system is gold.** One pixel, plus a soft glow.
`--focus: var(--gold)`.

Consequences:

- Panel gains a gold inset ring via `:focus-within` and its corner ticks turn gold.
- Inputs, buttons, links all take a gold ring.
- Blue is never used as a focus colour, so blue stays unambiguous as "interactive".

---

## Glow

Permitted in exactly three states, each with a fixed token:

| Token | Where | Formula |
|---|---|---|
| `--glow-focus` | any focused control, panel `:focus-within` | `0 0 10px -3px gold/42%` |
| `--glow-crit` | critical alert, breached field | `0 0 12px -3px red/55%` |
| `--glow-armed` | EXECUTE armed, modal armed | `0 0 14px -4px gold/50%` |

Never on generic hover. Never on a resting element. Never stacked.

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

## What we refused

- Reskinning Kertas. Wrong language, wrong physics.
- Solid candy-filled primary buttons. Primary is an outline; solid fill is reserved for
  the single destructive confirmation.
- A fourth accent. Six tokens already require discipline.
- Responsive collapse. A 2560px cockpit does not become a phone app.
