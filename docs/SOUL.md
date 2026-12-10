# SOUL

The design constitution for AEON Component UI Kit. This file answers **why**.
`DECISIONS.md` answers **what is locked**. Where the two disagree, `DECISIONS.md`
wins until it is formally amended — SOUL does not get to override a numbered lock
by being more eloquent.

Status: **RATIFIED 2026-12-11.** Signed before the first line of v0.5.0 CSS, so it
binds the release rather than describing it afterwards. Amendments follow §9.

---

## 1. The one-sentence brief

> **Military structure, modern-CRM rhythm, cyber only as a data accent — never as decoration.**

This is the "smart hybrid". It is not a blend of three moods. It is a **division of
labour**: each of the three governs a different layer, and none is allowed to speak
outside its layer.

| Layer | Governor | What it decides | What it may never do |
|---|---|---|---|
| **Chrome & geometry** | Military | Panels, hairlines, corner ticks, 0 radius, 1px borders, alignment, tabular columns | Decorate. Every border must separate two things that are actually different |
| **Rhythm & hierarchy** | Modern CRM | Gutter, vertical rhythm, grouping, whitespace *between* panels, the order the eye travels | Inflate density. Air belongs between blocks, not inside a data row |
| **Data accent** | Cyber | Live values, data marks, alerts, state colour, the moment something changes | Touch a surface, a background, a card, or a resting element |

The failure mode this prevents is the one in the mock: cyber leaking upward into
surfaces (near-black + saturated green + glow), military leaking into rhythm (every
gap identical, nothing breathes), and CRM leaking into density (cards so airy the
operator scrolls to compare two numbers).

---

## 2. S — Structure over decoration

Geometry is the identity. Zero radius, 1px hairlines, corner ticks, hard alignment.
A panel is a frame, not a card: it has an edge, a header, and a floor.

- If a pixel does not carry information, it is a bug.
- A border exists to separate, not to embellish. Two surfaces that are visually
  identical must not be given a border to "make them read as cards".
- No shadow. Elevation is expressed by the **surface ladder** and the hairline,
  never by blur. A dark UI has no light source, so a shadow is a lie about physics.
- Ticks at top-left and bottom-right only. They mark the frame's corners, they do
  not outline it.

**Test:** cover the colour. The layout must still be readable as a schematic.

---

## 3. O — One accent, one job

Colour is a data channel, not a brand. Six tokens, six jobs, no seventh.

| Token | Owns | Never |
|---|---|---|
| Blue | interaction: focus-adjacent borders, active tab, selected row, link, **mode** | direction, status |
| Green | up, live, connected, positive | interaction |
| Red | down, destructive, breach | **selection** |
| Orange | degraded, stale, partial fill | positive or negative; **mode** — a normal state in orange makes normal look warned |
| Gold | focus ring, armed, privileged | anything at rest |
| Navy | structure: chart grid, cell bands, heatmap low | any signal |

**The rule the mock breaks:** red is used both for *down* and for *the selected
timeframe*. A colour that means two things means nothing. Selection is blue.

**Test:** remove the sign glyph and the arrow. Can you still tell up from down?
If yes, colour is redundant — which is the only condition under which colour is
allowed at all.

---

## 4. U — Unhurried rhythm

Density lives inside a block. Air lives between blocks. These are different axes
and must never share a token (see `DECISIONS.md` #13).

- Gutter ≥ 8px, default 8, 16 for a cockpit that must read as separate instruments.
- Panel padding is a rhythm decision, not a leftover: 8 inside a data matrix,
  12–16 inside a readout.
- Vertical rhythm inside a panel is set by row height, not by margins. Margins
  collapse; row heights do not.
- A block that holds one number gets one number's worth of space. A block that
  holds a matrix gets a matrix's.

**Test:** squint. Can you count the panels without reading a single label?
If the gutter disappears at 50% zoom, the gutter is too small.

---

## 5. L — Legible under load

The operator reads this for eight hours. Legibility is not a preference.

- Data text never below `--fs-11`. Micro-labels never below `--fs-9`. There is no
  third floor.
- All numerals tabular and slashed-zero. A column that jitters is a column you
  cannot scan, and scanning is the entire job.
- **The value outranks its label.** Always. Weight and luminance both point at the
  number, never at the caption. (The mock inverts this in the P&L matrix: a white
  700-weight caption above a grey 700-weight value.)
- Focus is always visible, always gold, always at least 1px, never removed.
- **Commands are set differently from measurements.** A verb may use a display face;
  a number never does. The line is grammatical because grammar is enforceable — a
  rule about "big enough to be safe" never survives contact with a mock, and a rule
  about "words vs numerals" survives everything.
- Nothing that ticks is announced to a screen reader. `aria-live` belongs on the
  order result, not on a price that moves every 800ms.

**Test:** at 100% zoom on a 27″ panel, read the fourth decimal of three adjacent
numbers without moving your head.

---

## 6. What cyber is allowed to touch

Exactly three places. This list is exhaustive.

1. **A mark that is the data.** A meter fill, a ladder cell, a sparkline, a heat band.
   The mark carries a number, so a dense mark is legitimate here — because it *is*
   the measurement, not an illustration of one.
2. **A value at the instant it changes.** One flash, ≤300ms, background tint only.
   Not a text-shadow, not a pulse, not a repeat.
3. **A critical alert.** `--glow-crit`, once, on the element that breached.

Everywhere else — panel backgrounds, headers, buttons, cards, the app shell — cyber
is silent. No scanlines, no glitch, no particles, no glass, no mesh (already banned
by `DECISIONS.md` #10; this section explains *why* the ban is not a taste
judgement).

When a chart exists it becomes the fourth and largest of these places, because a chart
is nothing but marks that are data. It does not get an exception; it inherits the same
rule at a larger scale. Until then, the rule needs no chart to be complete — which is
the test of a principle: it must survive the absence of its most obvious example.

---

## 7. Anti-patterns, named

Each of these appears in `panels-v18` and must not survive intake.

| Pattern | Why it fails SOUL |
|---|---|
| Pure-black surface + pure saturated green | Cyber as *surface*, not accent. Reads as a terminal skin, not an instrument |
| Red used for selected state | O: one accent, one job |
| Value dimmer than its label | L: the value must outrank |
| Near-identical panel and page surfaces with no hairline | S: the frame dissolves; panels float |
| `text-shadow` glow on a changing number | Cyber outside its three places; also unreadable at 11px |
| Nine ad-hoc greys | L: four steps, or it is not a ladder |
| Type size derived from viewport width | L + `JURISDICTION.md` §7.4: zoom must not move type |
| Destructive action in one click, with a hidden filter changing its scope | S: a control must mean one thing |

---

## 8. The three questions

Ask these of any new pixel, in order. The first "no" is the answer.

1. **Does it carry information?** If not, delete it.
2. **Does it already have a token?** If not, is it a new *role* or a new *number*?
   New numbers are almost never justified.
3. **Which layer governs it — chrome, rhythm, or data?** If you cannot answer,
   the element is doing two jobs and must be split.

---

## 9. Amendment protocol

SOUL may not quietly contradict `DECISIONS.md`. Where the mock demands something a
lock forbids, the lock gets an explicit revision:

```
DECISIONS.md #9 — amended 2025-xx-xx
  was:  glow allowed in exactly 3 states
  now:  glow allowed in exactly 3 states, all three inside the data layer;
        no glow on text at or below --fs-13
  why:  panels-v18 flashes a changing balance with text-shadow; at 32px it is
        legible, at 11px it is a smear. Narrowing the rule, not widening it.
```

A revision is a commit of its own, with the reason in the message. An undocumented
amendment is the failure mode `JURISDICTION.md` was written to prevent.
