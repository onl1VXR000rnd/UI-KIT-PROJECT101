# VERSIONING

How this project numbers releases. Written because the question "0.3.2 or 0.4.0?"
has no answer without a rule, and because a rule that lives in a chat message is
re-invented at the next release.

---

Status: **ratified 2026-12-11.** Governs v0.5.0 and every release after it.

---

## 1. Why a CSS library needs its own rule

Semver was designed for APIs. A CSS library has no API in the ordinary sense — it
has a **rendering contract**. Consumers do not call functions; they write markup
and expect pixels. So "breaking" has to be defined in terms of pixels, not symbols.

Three tests. A release is breaking if **any** of them fires.

### Test 1 — Visual break

> Does existing markup, with no class or attribute changed, render differently?

If a page that shipped against `0.3.1` looks different on the new version, that is
breaking. Not "improved". Breaking. Someone's screenshot deck, someone's design
review, someone's client sign-off all moved without them asking.

### Test 2 — Token break

> Does a token's name change, or its value change in a way that breaks a consumer
> override?

`--green: #B8FF3D → #1EE600` is a visual break *and* a token break: every downstream
`color-mix()`, every hardcoded `rgba(184,255,61,…)` shadowing, every exported Figma
style is now wrong. Renaming `--line` to `--hairline` is a token break even if the
rendered result is identical, because it breaks the consumer's build.

### Test 3 — Markup break

> Does a component's DOM contract change — required classes, required attributes,
> required nesting?

`.panel` gaining a mandatory `.panel-hd` child is a markup break. So is
`role="tab"` becoming `role="button" aria-pressed`. The consumer must edit HTML.

### The matrix

| | Visual | Token | Markup | Version |
|---|---|---|---|---|
| Docs, build, tests, comments | — | — | — | **patch** |
| Bug fix that restores documented intent | — | — | — | **patch** |
| New component, new token, new optional attribute | — | — | — | **minor** |
| New *skin* built from existing tokens | — | — | — | **minor** |
| Any of the three tests fires | ✔ | | | **minor** (0.x) / **major** (≥1.0) |
| Two or more fire | ✔ | ✔ | | **minor** (0.x) / **major** (≥1.0) |

Below 1.0, semver's rule is: breaking changes bump the **minor**. So `0.3.1 →
0.4.0` is the correct notation for "the visual language changed", and `0.3.2` is
reserved for "nothing looks different".

---

## 2. Applying it to `panels-v18`

Run the three tests against what the mock asks for:

| Ask | Visual | Token | Markup | Note |
|---|---|---|---|---|
| Neutral surface ladder | ✔ | ✔ | | every surface shifts hue |
| Lemon green kept / matrix adopted | ✔ | ✔ | | `--green` value changes |
| P&L matrix, inverted hierarchy fixed | ✔ | | ✔ | new component |
| Order ticket (command pad) | | | ✔ | new component |
| Balance hero readout | | | ✔ | new component |
| Glow rule narrowed (text-shadow flash) | ✔ | | | `DECISIONS.md` #9 amended |
| Log promoted from preview aid to component | | | ✔ | new component |
| Duration tokens quantized | ✔ | | | 150ms → 120ms |
| Destructive actions armed | | | ✔ | `CLOSE ALL` gains a confirm step |
| Fixed widths → `fr` ratios | ✔ | | ✔ | composition is preserved, its expression changes |

**Ten rows. Six fire Test 1. Two fire Test 2. Six fire Test 3.**

This is not `0.3.2`. `0.3.2` would be a lie that costs a release to correct — which
is precisely the pattern `JURISDICTION.md` §1 documents: each correction was a
swing, not a convergence.

---

## 3. The number collision

`DECISIONS.md` and `JURISDICTION.md` both refer to `v0.4.0`, `v0.4.1`, `v0.4.2` —
the three reverted releases. Those tags **do not exist in this repository**
(`git tag` → `v0.3.0`, `v0.3.1`). They exist in the retired private repo.

So `0.4.0` is technically free here, and technically poisoned: a number that has
already meant *rejected* cannot be reused without re-importing the rejection. Six
months from now, `v0.4.0` in a search result is ambiguous, and the ambiguity is
exactly the kind that produced three bad releases.

| Option | Consequence |
|---|---|
| `0.3.2` | **Wrong.** Fails six visual tests. Ships a lie |
| `0.4.0` | Correct semver, ambiguous in history. Needs a tombstone everywhere |
| **`0.5.0`** | Correct semver, **zero ambiguity**, costs one line of documentation |

**Decided: `0.5.0`.** The skipped minor is not a gap, it is a fence. The version
number itself carries the fact that `0.4.x` is dead, so nobody has to remember it.

The tombstone below is mandatory regardless — in `CHANGELOG.md` and in the annotated
tag message — because the retired numbers still appear in `DECISIONS.md` and
`JURISDICTION.md`, and a reader who follows those references deserves an answer.

### Tombstone text, verbatim

```markdown
## 0.4.0 – 0.4.2 — RETIRED, never released

Three releases built from an Illustrator export, each correcting the previous.
Rejected wholesale: the mock's export pixels were used as CSS pixels, and four
blocks swallowed the page. No tag exists in this repository. These numbers are
never reissued. See docs/JURISDICTION.md §1.
```

---

## 4. Tag protocol

- **Annotated tag**, always. `git tag -a v0.5.0 -m "…"`. A lightweight tag has no
  message, and the message is the only place the *why* survives.
- The tag message states: what changed, which `DECISIONS.md` numbers were amended,
  and the CSS content hash.
- `dist/aeon.css` and the `?v=` hash in `index.html` move in the same commit as the
  tag. `JURISDICTION.md` §9: committing one without the other ships a page that
  lies about itself.
- **One component per commit** on the way to the tag. A tag is a summary; the
  history underneath it must still be revertable.

---

## 5. Pre-1.0 policy

Everything below `1.0.0` is explicitly unstable. Concretely:

- No deprecation cycle is promised. A token may be renamed in a minor with no alias.
- No `@supports` fallback for browsers the kit did not target. The reference platform
  is Windows 11 + Chromium (`DECISIONS.md` #12).
- `1.0.0` is reserved for the release where SOUL is ratified, all six views pass the
  four verification checks, and the token surface has not changed for two consecutive
  minors. Not before.

---

## 6. Quick reference

```
patch   0.3.1 → 0.3.2   nothing looks different
minor   0.3.2 → 0.5.0   something looks different (below 1.0)
major   0.5.0 → 1.0.0   the language is frozen
```

If you cannot decide, ask: *would a consumer's screenshot change?* If yes, it is
not a patch. If yes and the tokens changed too, it is not a patch and it needs a
migration note in `CHANGELOG.md`.
