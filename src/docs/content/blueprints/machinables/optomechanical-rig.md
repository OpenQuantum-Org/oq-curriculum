# Optomechanical Rig

Three beams cross at the center of the glass cell. A mirror on each axis sends the light back through the trap. The original qMOT cage holds the input optics, return mirrors and two coil bobbins around the cell.

<figure data-cad="rig">
  <img src="/qmot-85/rig.webp" alt="The qMOT cage with its machined frame, endplates, two coils and three pairs of optical arms." />
</figure>

Choose **Frame and bobbins** to see the cage without the optical arms. Switch to **Trap and optics** to see how the rig sits above the [chamber holder](../printables/chamber-holder.md). In the [full assembly STEP](../full-system-cad.md), expand **Optomechanical rig** to find the same parts.

## Frame and endplates

| Reference | Part | Qty |
| --- | --- | ---: |
| `CH-K02` | Main frame | 1 |
| `CH-K05`, `CH-K09` | Lower and upper endplates | 2 |
| `CH-K01`, `CH-K03`, `CH-K04`, `CH-K06`–`CH-K08` | 1/4 in locating balls | 6 |
| `CH-K10`, `CH-K11` | Support posts | 2 |
| `CH-K12`–`CH-K19` | 1/16 × 3/8 in dowel pins | 8 |
| `CH-K20`–`CH-K23` | Extension springs | 4 |

## Optical arms

The input arms are `CH-I1`, `CH-I2` and `CH-I3`. The corresponding mirror arms are `CH-R1`, `CH-R2` and `CH-R3`. For example, follow the first axis from the lens `CH-I1-C` to the return mirror `CH-R1-M`.

The first two inputs approach from the upper right and upper left in the X–Z plane. The third approaches from the rear along Y. Their nominal intersection is **X = 29 in, Y = 27 in, Z = 7.13288 in**, measured from the board’s top front left corner. Check the alignment on the bench.

## Coil supports

`CH-C1A` and `CH-C2A` are the two bobbins. They are [printed](../printables/README.md#check-a-first-print), not machined. `CH-C1B` and `CH-C2B` show the space occupied by the windings, 200 turns of 24 AWG magnet wire on each bobbin. Check the winding pack and clearance to the glass cell before fitting either coil.

[Machinables](README.md) · [Full System CAD](../full-system-cad.md)
