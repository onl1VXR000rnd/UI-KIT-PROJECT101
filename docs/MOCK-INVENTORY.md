# MOCK INVENTORY — `tradingos-ui-kit-panels-v18.html`

**57 elements. Every one is asserted by `preview/measure.py`.**

This file exists because of a specific failure. v0.5.0 shipped three panels that
had been rebuilt from a *description* of the mock rather than from the mock, and
29 of these 57 elements were not in the build. Nobody noticed, because the only
gate was a screenshot a human looked at once. A screenshot cannot count.

So the inventory is a test, not a document. `preview/measure.py` resolves every
selector below against the built page at 2560 / 1920 / 1440 and fails if one is
missing or has a zero box. An element may be removed from this list, but only by
adding a row to the *cut* table at the bottom with a reason — which is the whole
point: nothing leaves the design silently.

```
python3 preview/measure.py --list     # this table
python3 preview/measure.py            # 57/57 or a list of what is missing
```

| # | id | selector | element |
|---|---|---|---|
1  acct.label           .acct__label                       BALANCE
  2  acct.hero            [data-acct='balance']              the hero figure
  3  acct.equity          [data-acct='equity']               EQUITY
  4  acct.margin          [data-acct='margin']               MARGIN - lost in v0.5.0
  5  acct.free            [data-acct='free']                 FREE MARGIN
  6  pnl.title            .pnl__title                        PNL SUMMARY
  7  pnl.day              [data-pnl='day']                   Today
  8  pnl.week             [data-pnl='week']                  Week
  9  pnl.month            [data-pnl='month']                 Month
 10  pnl.ws               [data-pnl='ws']                    WIN STREAK
 11  pnl.ls               [data-pnl='ls']                    LOSS STREAK
 12  pnl.aw               [data-pnl='aw']                    AVG WS
 13  pnl.trade            [data-pnl='trade']                 TRADE - inline row
 14  pnl.win              [data-pnl='win']                   WIN - inline row
 15  pnl.loss             [data-pnl='loss']                  LOSS - inline row
 16  pnl.pp               [data-pnl='pp']                    PROFIT
 17  pnl.pl               [data-pnl='pl']                    LOSS
 18  pnl.pg               [data-pnl='pg']                    MARGIN
 19  pnl.pt               [data-pnl='pt']                    TODAY PNL
 20  pnl.lv               [data-pnl='lv']                    Leverage
 21  pnl.pv               [data-pnl='pv']                    Point value
 22  pnl.mr               [data-pnl='mr']                    Margin
 23  pnl.gl               [data-pnl='gl']                    Gain / Loss
 24  pnl.rr               [data-pnl='rr']                    R:R
 25  tf.M1                .tfstrip__b:nth-child(1)           M1
 26  tf.M5                .tfstrip__b:nth-child(2)           M5
 27  tf.M15               .tfstrip__b:nth-child(3)           M15
 28  tf.M30               .tfstrip__b:nth-child(4)           M30
 29  tf.H1                .tfstrip__b:nth-child(5)           H1
 30  tf.H4                .tfstrip__b:nth-child(6)           H4
 31  tf.H8                .tfstrip__b:nth-child(7)           H8
 32  tf.H12               .tfstrip__b:nth-child(8)           H12
 33  tf.D1                .tfstrip__b:nth-child(9)           D1
 34  tf.W1                .tfstrip__b:nth-child(10)          W1
 35  cmd.mode             .cmd__mode                         MTD badge
 36  cmd.bar              .cmd__bar                          the amber rule
 37  cmd.title            .cmd__t                            COMMAND PAD - QUICK TRADE
 38  cmd.subtitle         .cmd__t small                      MANUAL EXECUTION ORDER
 39  cmd.lotlbl           .cmd__lotlbl                       LOT SIZE
 40  cmd.range            [data-cmd-range]                   the logarithmic slider
 41  cmd.lot              [data-cmd-lot]                     lot value
 42  cmd.filter.all       [data-cmd-filter='all']            ALL PNL
 43  cmd.filter.profit    [data-cmd-filter='profit']         PROFIT
 44  cmd.filter.loss      [data-cmd-filter='loss']           LOSS
 45  cmd.buy              [data-cmd-side='buy']              BUY
 46  cmd.buy.px           [data-cmd-px='buy']                BUY price
 47  cmd.swap             [data-cmd-swap]                    Swap -1.0756
 48  cmd.tp               [data-cmd-toggle='tp']             TP
 49  cmd.sl               [data-cmd-toggle='sl']             SL
 50  cmd.sell             [data-cmd-side='sell']             SELL
 51  cmd.sell.px          [data-cmd-px='sell']               SELL price
 52  cmd.preset           [data-cmd-preset]                  TP/SL presets
 53  cmd.tppoints         [data-cmd-tp]                      TP points
 54  cmd.slpoints         [data-cmd-sl]                      SL points
 55  cmd.close.buy        [data-cmd-close-side='buy']        CLOSE BUY
 56  cmd.close.all        [data-cmd-close-all]               CLOSE ALL
 57  cmd.close.sell       [data-cmd-close-side='sell']       CLOSE SELL

---

## Cut, with a reason

| Element | Why it is not in the build |
|---|---|
| — | Nothing from the mock is cut. The 29 elements missing in v0.5.0 are restored. |

## Changed, with a reason

| Element | The mock | The build | Why |
|---|---|---|---|
| Selected timeframe | red fill (`#3d0000` / `#e01010`) | lime tonal | A timeframe is a **parameter** - a value you set before acting. Red is the destructive/measurement-down hue; spending it on a tab dilutes the one signal that has to stay loud. Lime is the parameter hue and this is its region. |
| Slider fill and thumb | `#821800` / `#FF3000` | lime | Same reason. Orange and red-orange on a control was a third accent doing interaction, and a hue that already means "degraded". |
| P&L cell hierarchy | label `#fff`, value `#9a9aa2` | label `--fg-3`, value `--fg-1` | The mock's own parameter bar has the value brighter than its label; the cells have it the other way round. One of the two is a mistake and the bar is the one that reads. Flipping it back is one declaration. |
| Panel header gradient | none (bare tiles) | none | Restored. The 2.2% sheen that v0.5.0 added to every header is gone, and so is the `#101012` header band. |
