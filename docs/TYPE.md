# TYPE

Three families. Three jobs. No serif — this is machine-issued copy, not editorial.

| Role | Family | Weight | Used for |
|---|---|---|---|
| Core | **Chakra Petch** | 500 / 600 / 700 | Nav, buttons, panel titles, labels, section headers |
| UI | **Barlow** | 400 / 500 / 600 | Running copy, form values, descriptions |
| Data | **JetBrains Mono** | 400 / 500 / 700 | Prices, quantities, IDs, timestamps, logs, terminal |

Loaded from Google Fonts (`fonts.googleapis.com`) via a single combined request.
If you ever need the terminal to run offline, self-host the three `woff2` files and drop
the `<link>` — nothing else changes.

---

## Scale

Everything is in `rem`, so `--ui-scale` rescales the entire system at once while borders
stay exactly 1px.

| Token | px | Use |
|---|---|---|
| `--fs-9` | 9 | Micro-label, badge, panel title, key hint |
| `--fs-10` | 10 | Nav, button label, table head, log row |
| `--fs-11` | 11 | **Data default.** Table cells, inputs, dense rows |
| `--fs-12` | 12 | **UI default.** Body, form labels |
| `--fs-13` | 13 | Relaxed body, brand |
| `--fs-14` | **14** | Prose |
| `--fs-17` | **17** | Panel hero, KPI value |
| `--fs-22` | **22** | Numeric hero |
| `--fs-30` | **30** | Full readout |

> **The name is the step, not the pixel.** The four top steps carry their nominal
> names from the 1.0 ladder and their tuned values from the 2560 mock: 15→14,
> 18→17, 24→22, 32→30. The lower steps happen to agree, which is what makes the
> drift easy to miss — this table said 15/18/24/32 for a release while the
> stylesheet rendered 14/17/22/30. Renaming the tokens is a **token break** under
> `VERSIONING.md` test 2, so it is scheduled for v0.7.0 and recorded here instead
> of being quietly corrected.

## Line height

- `--lh-tight: 1.15` — display, numeric readouts
- `--lh-ui: 1.40` — interface text
- `--lh-prose: 1.60` — running copy

## Tracking

- `--tr-caps: 0.14em` — uppercase micro-labels
- `--tr-wide: 0.20em` — brand, section IDs
- `--tr-num: 0` — **never track numerals**

---

## Numerals — non-negotiable

Every number in the system uses:

```css
font-family: var(--font-mono);
font-variant-numeric: tabular-nums slashed-zero;
font-feature-settings: "tnum" 1, "zero" 1;
```

Why:

- **Tabular** — a column of prices must not jitter when a value updates. This single
  detail is the difference between a terminal and a dashboard.
- **Slashed zero** — `0` and `O` must never be confused in an order ID.
- **JetBrains Mono** — unambiguous `1 / l / I`, and a true tabular set.

The `.num` utility class applies all three. Use it on every numeric cell, every price,
every timestamp.

## Labels

Micro-labels are the most repeated piece of typography in the kit:

```html
<span class="lbl">GROSS EXPOSURE</span>
```

9px · Chakra Petch 500 · uppercase · `0.14em` tracking · `--fg-3`.
They are structural, not decorative: they name the value beside them.

---

## Rules

1. Headings never exceed 24px. Size does not create hierarchy here — density and
   placement do.
2. Uppercase is for labels, buttons and nav only. Never for sentences.
3. Numerals are always mono, always tabular, always right-aligned in tables.
4. No font is ever used below 9px.
5. Barlow is the only humanist voice in the system. It stays quiet.
