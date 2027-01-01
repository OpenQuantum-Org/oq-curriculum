# Full System CAD

**qMOT 85** is a six-beam rubidium-85 magneto-optical trap on a 48 × 36 in breadboard. Explore the assembly in 3D or open the complete model in your CAD software.

<figure data-cad="assembly">
  <img src="/qmot-85/assembly.webp" alt="qMOT 85 with the laser at front left, two modulator trays in the middle, the reference rail and trap at the rear, and cabled instruments on the right." />
</figure>

<div class="cad-download">
  <a href="https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-cad/qMOT-85.step" download="qMOT-85.step">Download STEP file <small>qMOT-85.step · 79.8 MiB</small></a>
</div>

## Bill of Materials

Find quantities, suppliers and part numbers for the [system components](full-system-cad/bill-of-materials.md) or jump to the [tools](full-system-cad/bill-of-materials.md#tools) for assembly and alignment.

## Explore the assembly

Choose **Explore in 3D**, then use the view menu to isolate a station. Select a part to see its reference. The same reference starts its name in the STEP assembly tree.

| View | What to look for |
| --- | --- |
| Source and instruments | The laser, splitters, two modulator trays, amplifier and instruments |
| Reference rail | The [vapor cell holder](printables/vapor-cell-holder.md) and spectroscopy optics |
| Trap and optics | The [chamber holder](printables/chamber-holder.md), glass cell and surrounding optics |
| [Optomechanical rig](machinables/optomechanical-rig.md) | The cage, coils and three pairs of input and return arms |
| Frame and bobbins | The [machined frame](machinables/README.md) and the printed coil bobbins with the optics removed |
| Fibers and guides | The 13 fiber runs and their [printable supports](printables/README.md) |
| Cables | The 28 external connections, including leads that end at the bench boundary |

## Follow the light

A DBR78TK laser feeds a 1 × 2 polarization-maintaining splitter. Each output goes to a 780 nm Covesion phase modulator. E1 sends light to the spectroscopy rail for the laser lock. E2 adds the repump sideband before the HSB78AP optical amplifier. A 1 × 3 splitter feeds three retroreflected arms at the trap.

The Red Pitaya sits near the front of the breadboard. Allow space to the right for the Tabor LS3082B and Siglent SPD4121X.

## Check the layout

The origin is the top front left corner of the board. X runs right, Y toward the rear and Z up. The board has a 1 in grid of 1/4-20 UNC taps. The STEP file uses millimeters at exactly 25.4 mm per inch.

The rig uses the original cage and optical arm geometry. Some commercial equipment and connector internals are simplified. Confirm the modulator package and drive limits with the supplier. Physical fit and optical alignment still need verification.
