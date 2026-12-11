# baseline — v0.3.1, before v0.5.0 touched anything

Eighteen PNGs: six views × three widths (1440 / 1920 / 2560), captured from
`index.html` at commit `2f4cc8a` (P0, docs only), viewport 1200 high, `deviceScaleFactor: 1`,
`full_page`.

They exist for one reason: **"only the colour changed" is a claim, and this is the
evidence.** Every phase after this one diffs against these files.

Regenerate with the script in `preview/shot.py` (Playwright, served over
`python3 -m http.server` — `file://` blocks the self-hosted fonts).

Do not delete. Do not update in place: a baseline that moves is not a baseline. When
v0.5.0 ships, these move to `preview/baseline/v0.3.1/` and a new set is taken.
