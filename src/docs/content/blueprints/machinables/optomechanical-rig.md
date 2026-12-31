# Optomechanical Rig

Three retroreflected arms meet at the center of the rubidium-85 trap. The [trap STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Trap.step) places the frame, coils and optics around the [chamber](../printables/chamber-holder.md).

<figure data-cad="trap">
  <img src="/qmot-85-l2/trap.webp" alt="The trap station with two diagonal optical arms, a rear arm and a pair of coils around the chamber." />
</figure>

## Frame and beam axes

The frame is `CH-K02`. The lower and upper endplates are `CH-K05` and `CH-K09`. Open the [beam overlay](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Beams.step) at the same origin as the trap STEP. Disable automatic centering so both files keep their coordinates.

The nominal intersection is **X = 29 in, Y = 27 in, Z = 7.13288 in** from the board’s top front left corner. Two axes cross diagonally in the X–Z plane. The third runs along Y. These lines describe the design geometry. Actual optical alignment remains to be measured.

## Coil supports

The two bobbins are `CH-C1A` and `CH-C2A`. The corresponding winding envelopes are `CH-C1B` and `CH-C2B`. Verify the groove, winding pack and clearance to the chamber against the installed parts before replacing either bobbin.

The [component table](/docs-assets/qmot-85-l2/occurrences.csv) lists all 102 items in the Chamber group. The [geometry report](/docs-assets/qmot-85-l2/geometry-check.txt) describes the checks performed on the layout.

[Machinables](README.md) · [Full assembly](../full-system-cad.md)
