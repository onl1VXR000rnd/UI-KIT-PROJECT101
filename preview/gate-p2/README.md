# gate P2 — view 06, nine panels, framed

Captured after P2.2, before any component work. This is the artefact the gate is
decided on: `redesign-{1440,1920,2560}.png`.

What was checked, measured in Chromium at all three widths:

| Check | Result |
|---|---|
| Header height identical across the nine | **24px, one value** |
| Footer seams on one baseline per row | **4 rows, 0 misaligned** |
| No horizontal overflow in any body | **0** |
| No panel repeats its title in the body | **0** |
| Other five views unchanged in structure | **same pixel dimensions; 3.7–4.5 mean delta, <0.7% of pixels over 16** |
| View 06 changed in structure | **mean 9.5, 8% of pixels over 16 — the intended blast radius** |

Two known gaps, both recorded in the handover rather than hidden:

1. `Venue & vault` has a **command bar** in its footer (TEST CONNECTION / ATTACH /
   WIPE), not a standing fact. The frame contract defines two *fact* forms and none
   for commands. It stays as it is until the contract is amended or those three
   buttons move.
2. `Manual ticket` needed `.panel-bd--spread` to put EXECUTE on the floor of the
   frame. Without it the panel showed a 46px hole above its footer. The modifier is
   markup-scoped, not view-scoped.
