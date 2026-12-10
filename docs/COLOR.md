# COLOR

## Surface ladder

Seven steps. Each is roughly 1.5–2.6× the luminance of the one below, so the difference
is visible on a cheap panel after six hours, not just on an OLED at full brightness.

| Token | Hex | Role | Notes |
|---|---|---|---|
| `--void` | `#010108` | App backdrop | Only ever behind panels |
| `--s-sunken` | `#02020A` | Input wells, grid body | Reads as a hole, not a surface |
| `--s-0` | `#04040E` | Panel base | The default. Most of the screen |
| `--s-1` | `#0A0A1E` | Panel header, toolbar | +2.6× |
| `--s-2` | `#10102B` | Hover | +1.85× |
| `--s-3` | `#17173C` | Active / pressed | +1.64× |
| `--s-4` | `#1E1E4A` | Overlay, popover | +1.49× |

The steps get closer together as they rise — that is how perception works. Equal RGB
steps at the bottom of the range are invisible; equal steps at the top are garish.

## Lines

Never black. A black border on a near-black surface is not a border.

| Token | Value | Use |
|---|---|---|
| `--line` | `rgba(140,150,200,.14)` | Row rules, dividers |
| `--line-2` | `rgba(140,150,200,.26)` | Control borders, panel edges |
| `--line-3` | `rgba(140,150,200,.42)` | Hover borders, overlay edges |

## Text

No pure white. `#FFFFFF` blooms on a dark ground and causes halation on OLED.

| Token | Hex | Contrast on `--s-0` | Use |
|---|---|---|---|
| `--fg-1` | `#E6E8F5` | **16.7 : 1** | Primary text, values |
| `--fg-2` | `#A2A9C7` | **8.8 : 1** | Body copy |
| `--fg-3` | `#7A81A6` | **5.4 : 1** | Labels, hints |
| `--fg-4` | `#4E5474` | 2.6 : 1 | Decorative only — never load-bearing |

## Accents

Every hue ships with three stops:

- `-base` — the mark. Borders, text, small fills.
- `-hi` — hover / active. Roughly +8% lightness.
- `-dim` — the ground. 10–16% alpha, for the surface behind a mark.

| Hue | Base | `-hi` | Contrast | Single job |
|---|---|---|---|---|
| Blue | `#2E7BFF` | `#5A9BFF` | 5.2 : 1 | Interaction |
| Green | `#B8FF3D` | `#CDFF76` | 16.9 : 1 | Live / up |
| Red | `#FF3B4E` | `#FF6B78` | 5.8 : 1 | Down / breach |
| Orange | `#FF8A1F` | — | 8.7 : 1 | Degraded |
| Gold | `#FFC53D` | `#FFD673` | 12.8 : 1 | Focus / armed |
| Navy | `#1B2A6B` | — | — | Structure |

Blue and red sit lowest on contrast because saturated blue and red are physically dark.
Rule: **blue is never used for text below 11px.** It is used for borders, marks, and fills
that carry `--fg-1` on top.

## The three saturation laws

1. **Area budget.** High-chroma may touch ≤5% of the screen. The rest is luminance.
2. **Hue budget.** One hue, one job, permanently. Borrowing a hue destroys its signal.
3. **Saturation scales inversely with area.** A 1px border may be full chroma. A panel
   fill may not exceed 14%.

## Redundant encoding

Colour never carries meaning alone.

- P&L: sign (`+ / −`) + arrow (`▲ / ▼`) + colour.
- Status: dot + label + colour.
- Severity: 2px rail + level word + colour.

This is not only an accessibility requirement — operators read sign and position faster
than they read hue. It is also what makes REDSHIFT possible.

## REDSHIFT mapping

| Standard | REDSHIFT |
|---|---|
| `--blue` `#2E7BFF` | `#FF6B3D` |
| `--green` `#B8FF3D` | `#FFB347` |
| `--red` `#FF3B4E` | `#FF3B2F` |
| `--orange` `#FF8A1F` | `#FF8A4A` |
| `--gold` `#FFC53D` | `#FFD08A` |
| `--void` `#010108` | `#0A0103` |
| `--fg-1` `#E6E8F5` | `#F6E4DC` |

---

## Skin 3 — EXTREME GRAYSCALE

`data-skin="grayscale"`. **Not** `filter: grayscale(1)`.

A filter is the lazy path and it fails exactly where it matters: red and green P&L land on
similar luminance, and a monochrome terminal you cannot read direction from is not a
terminal. So grayscale is a token remap, and colour's job is handed to three other channels:

| Channel | Carries |
|---|---|
| **Glyph** | `+` / `−`, mandatory, never optional |
| **Weight** | 600 for significant, 400 for noise |
| **Luminance** | 7-step ladder preserved; up = brighter, down = dimmer |

Three rules that had to be invented while building it:

1. **Hazard cannot be a hue.** `CLOSE ALL` and `WIPE FROM VAULT` become inverted blocks —
   white fill, black text, 2px black inner ring. Highest contrast in the frame = highest
   danger. A grey button that looks like every other grey button is how you lose money.
2. **Severity needs three lanes, not one.** `badge--down` = solid fill, `badge--warn` =
   dashed outline, `badge--up` / `--info` = tinted. Fill / dash / tint replaces hue.
3. **Focus ring is pure white.** Gold has no hue left to spend.

Borders lift one step, because the separation hue used to do part of that work.

Side effect, not a coincidence: this doubles as a **deuteranopia-safe** mode. Same problem,
solved once.
