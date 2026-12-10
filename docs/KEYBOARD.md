# KEYBOARD

Operator first. Every action that matters has a key, and no key requires a mouse.

**Reference platform is Windows 11.** `mod` = `Ctrl`. macOS is an undocumented courtesy,
never the design target. Any hint text that shows `⌘` is a bug.

## Global

| Key | Action |
|---|---|
| `Ctrl+K` | Command palette |
| `/` | Command palette (instrument search) |
| `Ctrl+1` … `Ctrl+6` | Switch view (Console, Components, Patterns, Tokens, Spec, Trading OS) |
| `Esc` | Close the topmost overlay, return focus to origin |
| `Tab` / `Shift+Tab` | Move within the trapped focus set of an open overlay |

## Palettes and menus

| Key | Action |
|---|---|
| `↑` `↓` | Move selection |
| `Enter` | Run the selected command |
| `Esc` | Close |

## In the ticket

| Key | Action |
|---|---|
| `B` / `S` | Buy / Sell |
| `Ctrl+Shift+A` | Arm execution |
| `Ctrl+Shift+F` | Flatten all — opens the armed confirmation |

## Data

| Key | Action |
|---|---|
| `F2` | Inline edit the focused cell (Windows / Excel convention) |
| `Ctrl+Home` / `Ctrl+End` | First / last row |
| `PgUp` / `PgDn` | Page the grid |
| `Shift+↑↓` | Extend row selection |

## System

| Key | Action |
|---|---|
| `Ctrl+Shift+D` | Cycle density (ULTRA → COMPACT → COMFORT) |
| `Ctrl+Shift+S` | Cycle skin (AEON → REDSHIFT → GRAYSCALE) |
| `?` | Keyboard map |

## Never bind

`Ctrl+W` `Ctrl+T` `Ctrl+N` `Ctrl+P` `Ctrl+F` `Ctrl+R` — browser and tab management.
`F1` `F5` `F11` `F12` — help, reload, fullscreen, devtools.
`Alt` alone — on Windows it steals focus to the menu bar and strands the operator.

---

## Focus contract

1. Every focusable element shows a **gold** ring. No exceptions.
2. An overlay traps focus while open.
3. Closing an overlay returns focus to the element that opened it.
4. `Esc` closes exactly one layer per press.
5. A focused panel gets a gold inset ring and gold corner ticks, so the active surface is
   always identifiable at a glance — even when the focused control itself is off-screen.
6. A destructive action never fires on one click. Armed, or confirm-by-typing.

This is why gold exists. It is not decoration; it is the cursor of the entire interface.
