# Machinables

The qMOT 85 Rev L.2 layout retains nine custom supports at the spectroscopy and trap stations. The STEP files show their positions and overall dimensions. **Separate fabrication drawings or supplier specifications are required** to make replacements.

<figure data-cad="frame">
  <img src="/qmot-85-l2/frame.webp" alt="The frame, two endplates and two coil bobbins isolated from the trap assembly." />
</figure>

## Locate the supports

| Assembly | References | Parts |
| --- | --- | --- |
| [Vapor cell holder](../printables/vapor-cell-holder.md) | CELL-02, CELL-03 | Two angled plates |
| [Chamber holder](../printables/chamber-holder.md) | CH-V06, CH-V07 | Base and upper cradle |
| [Optomechanical rig](optomechanical-rig.md) | CH-K02, CH-K05, CH-K09 | Frame and two endplates |
| [Coil supports](optomechanical-rig.md#coil-supports) | CH-C1A, CH-C2A | Two bobbins |

Open the [reference STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Reference.step) and [trap STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Trap.step) at their common origin. Use the [component table](/docs-assets/qmot-85-l2/occurrences.csv) to match each reference to its station and the [mounting table](/docs-assets/qmot-85-l2/mounts.csv) to locate the board holes.

## Check an existing assembly

Compare the installed parts with the reference positions before moving the rail or chamber. For a new build, confirm contact faces, threads, clearances and tolerances against the actual mating hardware before ordering work. The 1 in board grid uses 1/4-20 UNC taps. A metric breadboard pattern is incompatible.

[Printable fixtures](../printables/README.md) · [Full assembly](../full-system-cad.md)
