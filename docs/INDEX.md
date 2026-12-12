# DOCS INDEX

One line per document, with its status, so nobody has to open thirteen files to find
out which one is binding. Last reconciled **2026-12-13**, the day v0.7.0 was tagged.

## Constitution — read before changing anything

| File | Answers | Status |
|---|---|---|
| `SOUL.md` | **why** the kit looks the way it does | ratified 2026-12-11; **v0.6.0 amends the material** |
| `DECISIONS.md` | **what** is locked, numbered #1–#22 | **locked, v0.6.0 and v0.7.0 amendments applied** |
| `JURISDICTION.md` | who owns a decision when mock and kit disagree | locked |
| `VERSIONING.md` | what counts as breaking for a library whose API is pixels | **ratified 2026-12-11** |

## The v0.5.0 release — signed, then superseded

| File | Answers | Status |
|---|---|---|
| `INTAKE-panels-v18.md` | what the mock contains, at what scale, and what was rejected | **signed**, §9 is the record |
| `MOCK-INVENTORY.md` | the 57 elements, each present or cut with a reason | **a test**, run by `preview/measure.py` |
| `PLAN-v0.5.0.md` | how v0.5.0 was to be built, P0–P9 | **superseded at P3** — parked, see `PARKED.md` |
| `PANEL-FRAME.md` | the house every panel lives in | **final**, binds P2 and P9; §3 amended in P3 |
| `PARKED.md` | the chart (§1) and the advanced log (§2), and why neither ships now | the log shipped in v0.7.0; the chart stays parked |

## Reference — the kit as it stands

| File | Answers |
|---|---|
| `COLOR.md` | the surface ladder, the six accents, the contrast rules |
| `TYPE.md` | three families, three jobs, the size ladder |
| `DENSITY.md` | row heights, control heights, the 2px grid |
| `KEYBOARD.md` | keys, order, and the Windows-first reference platform |
| `PLAN-v0.2.md` | how v0.3 was built — history, not a live plan |

## Reading order for a cold start

`SOUL` → `DECISIONS` (locks 1–22, and the v0.6.0/v0.7.0 amendments) → `JURISDICTION` →
`INTAKE` §1 (what the mock is) → `MOCK-INVENTORY` (the 57 rows) → `PANEL-FRAME`.

The three gates are code, not documents: `tools/law.py`, `tools/contrast.py`,
`preview/measure.py`. Read them before changing a token; they are the contract that
cannot be argued with.

`INTAKE` §7 is the decision log; `INTAKE` §9 is the sign-off. If those two disagree
with any other document, they win, and the other document is wrong.
