# DECISIONS

Locked decisions for AEON Component UI Kit. Changing any of these is a breaking change
to the visual language, not a preference.

| # | Decision | Rationale |
|---|---|---|
| 1 | Name: **AEON Component UI Kit** | — |
| 2 | Built from scratch, no inheritance from Kertas | Different design language entirely |
| 3 | **Border radius 0 everywhere**, enforced by `* { border-radius: 0 !important }` | Geometry is the identity |
| 4 | **Dark only.** No light mode | Operator context, 8h sessions |
| 5 | Green = up, Red = down (international convention) | Plus `+ / −` signs and `▲ / ▼` for redundancy |
| 6 | **Header-only navigation.** No side rail | Screen real estate belongs to data |
| 7 | Desktop only. No mobile / tablet breakpoints | Product has no consumer market |
| 8 | High saturation, bounded by area and role | See COLOR.md |
| 9 | Glow allowed in exactly 3 states | See below |
| 10 | Banned permanently: glitch text, particles, glassmorphism, mesh gradients, scanlines | Cosplay, not cyber |
| 11 | **One page, six views.** Header nav, `Ctrl+1..6`, hash-linkable | A lab you cannot navigate is a museum. v0.1 shipped five buttons and one destination |
| 12 | **Windows 11 is the reference platform.** `Ctrl`, never `⌘` | The operator's machine is the spec |
| 13 | **Gutter is its own axis**, not a padding hack | 1px seam is an aesthetic; 8px gutter is legibility. Both are legitimate, neither is a default for the other |
| 14 | **Third skin: EXTREME GRAYSCALE**, built from tokens, never a filter | A filter destroys the one semantic that matters: direction |
| 15 | **Destructive actions are armed**, never one click | `CLOSE ALL` beside `CLOSE BUY` is how a good day becomes a bad one |
| 16 | **Fonts are self-hosted** woff2 | A terminal that loses its typeface offline falls back to Consolas and every numeric column shifts |

---

## Colour roles

- **Electric blue `#2E7BFF` — primary.** Owns interaction: focus borders, active tabs,
  selected rows, links, hover borders.
- **Lemon green `#B8FF3D` — secondary.** Owns system state: live feed, streaming,
  connected, armed, positive P&L.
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

Permitted in exactly four places:

1. Panel header sheen — `linear-gradient(180deg, #fff/2.2%, transparent)`.
2. Depth ladder / heatmap fills.
3. The 1px accent rail on a key panel header.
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

## What we refused

- Reskinning Kertas. Wrong language, wrong physics.
- Solid candy-filled primary buttons. Primary is an outline; solid fill is reserved for
  the single destructive confirmation.
- A fourth accent. Six tokens already require discipline.
- Responsive collapse. A 2560px cockpit does not become a phone app.
