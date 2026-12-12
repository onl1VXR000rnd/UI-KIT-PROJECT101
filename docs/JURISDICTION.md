# JURISDICTION

Who owns what, when a mock and this kit disagree.

This document exists because of v0.4.0–v0.4.2. Four components were drawn from an
Illustrator export and had to be reverted wholesale. Nothing in them was a bug in the
ordinary sense. The failure was a missing rule about **authority**, and it cost three
releases, each one a correction of the previous one.

---

## 1. The failure mode: oscillation, not error

The kit swung between two poles, twice:

| Release | Rule applied | Result |
|---|---|---|
| v0.4.0 | The kit wins. Mock is a suggestion. | Stiff. Correct scale, wrong composition. Rejected. |
| v0.4.1 | The mock wins. The kit steps aside. | The mock's export pixels became CSS pixels. Four blocks swallowed the page. |
| v0.4.2 | Compromise, applied after the fact. | Scale corrected, premise still wrong. Reverted. |

Each correction was a swing, not a convergence. That is what happens when nobody has
written down who decides. A rule that is not written is re-invented every time, and
re-invention under pressure produces the opposite of the last mistake.

**A mock is not a specification. A kit is not a veto. They own different questions.**

---

## 2. Hierarchy of authority

```
DECISIONS.md  >  JURISDICTION.md  >  component CSS  >  mock image
```

- **DECISIONS.md** holds the sixteen locked decisions. A mock cannot override them.
  A mock with rounded corners is a mock that is wrong.
- **JURISDICTION.md** (this file) settles everything the locked decisions do not cover.
- **Component CSS** implements, and may not invent policy.
- **The mock** is the last voice, and only inside its own territory.

---

## 3. Territory

| Question | Owner |
|---|---|
| What appears on screen, in what order, at what hierarchy | **Mock** |
| Proportion between elements — ratios, not pixels | **Mock** |
| Colour intent: this red means loss, that amber means degraded | **Mock** |
| Absolute type size, density, spacing unit | **Kit** |
| Panel chrome: header, corner ticks, footer, focus ring | **Kit** |
| State: hover, focus, disabled, armed, empty, loading, error, scroll | **Kit** |
| Names, `aria`, semantics, tab order, keyboard | **Kit** |
| Grid span in the catalog | **Kit** |
| Which components exist at all | **Kit** |

Read the split as: the mock says **what and how much**, the kit says **how big and how
it behaves**. A mock that specifies `72px` has crossed the line. A mock that specifies
"the balance is the hero, roughly twice the label height" has not.

---

## 4. The law

> **Silence in a mock is not an instruction to delete.**

If the mock does not draw it, the kit's default applies. A mock that omits a panel
header has not asked for a headerless panel — it has not spoken about headers at all.

The corollary matters more than the law:

> A mock cannot contain what a mock cannot show. Hover, focus, disabled, armed, empty,
> loading, error, scroll, and every keyboard path are **always** kit territory, because
> the medium has no way to express them.

v0.4.1 deleted the panel header, the corner ticks and the body gutter because the
artwork did not draw them. By that logic it should also have deleted hover, focus and
disabled. It did not, because those were invisible in a screenshot — which is exactly
the point: **absence in a raster is evidence of nothing.**

---

## 5. Normalization: turning a drawing into dimensions

A mock has no units. An Illustrator export carries pixels and no scale factor, and the
export resolution is an artefact of the artboard, not a decision about the interface.
Using those pixels directly is a **unit error**, not a design choice.

Five steps, in order, no exceptions:

1. **Pick an anchor.** One element in the mock whose role already has a token in this
   kit. Choose something unambiguous: body text, a label, a control, the app bar.
2. **Read the token.** Not a new number — the existing one.
3. **Compute `k = token ÷ mock_px`.** One number for the whole drawing.
4. **Multiply everything by `k`.** Type, padding, row height, icon size, hairline,
   gap. Everything, without exception. A drawing scaled in type but not in padding is
   not a scaled drawing.
5. **Check the ceiling.** If any result exceeds the highest token for its role, `k` is
   wrong. Fix `k`; do not invent a token to justify the number.

### Anchors

| Role in the mock | Token | Value |
|---|---|---|
| Body text, data cells | `--fs-11` | 11px |
| Micro-label, segment label | `--fs-9` | 9px |
| Control height | `--sp-6` | 24px |
| App bar / context strip | `--bar-h` | 36px |
| Panel hero figure | `--fs-17` | 17px |
| Account hero | `44u` (`calc(var(--u) * 44)`) | 40px at 2560 — the one figure that scales with the rack, not the type ladder |

### Worked example

A mock 410px wide, body text drawn at 24px:

```
k = 11 / 24 = 0.458
```

A hero drawn at 157px becomes `157 × 0.458 = 72px` — which exceeds the 44u account-hero
ceiling (40px at 2560). Step 5
fires: `k` was computed from the wrong anchor, or the hero is not a hero. Recompute;
do not add a `--fs-72`.

---

## 6. Intake worksheet

No CSS is written until this table is filled and signed off. One table per mock.

| Element | mock px | Role | Kit token | k | Result |
|---|---|---|---|---|---|
| | | | | | |

Two rules:

- The `k` column has **one** value for the whole sheet. If two rows need different
  `k`, the mock was drawn at two scales and must be split.
- The `Result` column is the only number that may appear in CSS.

---

## 7. Verification

The metric used in v0.4.1 was: *crop the mock 1:1 and compare.* It rewarded "identical
at 410px" and was blind at 1920. It passed while the page was broken.

Replace it with four checks, all of which must pass:

1. **No overflow.** 4 widths (1280 / 1440 / 1920 / 2560) × 6 views. Page horizontal
   overflow = 0, JS errors = 0.
2. **Type assertions.** The new component's computed `font-size` at each width matches
   the worksheet. Measured, not eyeballed.
3. **Neighbour test.** The new block sits next to a kit panel of the same role. Its type
   must be within one step of that neighbour's ladder. If it is 2× the neighbour,
   normalization has not run, whatever the worksheet says.
4. **Zoom invariance.** 75% / 100% / 125% must not change the physical size of type.
   If zoom changes it, the size is derived from the viewport, which means it is derived
   from the column, which means it is wrong.

The neighbour test is the one that would have caught v0.4.2 in one glance. It is also
the only one that compares the work to the system instead of to the artwork.

---

## 8. Named variants

A departure from the panel contract must be a **named class**, with a written reason
and an explicit list of panels it applies to.

```css
.panel--chromeless { /* no header, no ticks — balance readout only */ }
```

Legitimate. What is not legitimate: a one-off block that deletes chrome inside its own
selector, because then the exception is invisible, unbounded, and will be copied.

---

## 9. Change protocol

- **One component per commit.** A commit that touches two components cannot be reverted
  cleanly, and reverting is a normal operation, not a failure.
- **Build before commit.** `./build.sh` must print three `ok`. If it refuses, the
  stylesheet and the markup disagree and the commit is not ready.
- **`dist/` and `index.html` move together.** The hash in the link is the hash of the
  CSS. Committing one without the other ships a page that lies about itself.
- **Tag on release**, annotated, with a message that says what changed.
- **Agent commits carry `Agent: workbuddy`** as the last trailer, so authorship is
  legible in `git log` without reading the diff.

---

## 10. Known traps

Each of these has already happened once.

| Trap | Reality |
|---|---|
| The mock says 72px | The mock says nothing. It has no units. |
| The specimen is 410px wide, so the component spans 410px | Specimen widths are drawing sizes. Grid spans are a separate decision. |
| The mock does not draw a header | The mock has not spoken about headers. |
| The mock has no hover state | A raster cannot hold a state. |
| It matches the crop perfectly | The crop is 410px. The product is 2560px. |
| It looks right on my screen | One width is not a verification. |
| Container units make it scale nicely | They make it scale with the viewport. Type must not. |

---

## Definition of done

- [ ] Intake worksheet filled, `k` signed off
- [ ] Built from tokens; no literal px outside the worksheet's `Result` column
- [ ] Panel contract intact, or a named variant with a reason
- [ ] States exist: hover, focus, disabled, plus empty/loading if it holds data
- [ ] 4 widths × 6 views: overflow 0, errors 0
- [ ] Neighbour test passes
- [ ] Zoom 75/100/125 does not move the type
- [ ] `./build.sh` prints three `ok`
