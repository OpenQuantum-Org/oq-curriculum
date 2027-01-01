# Printables

The qMOT 85 uses eleven trial prints from five designs. All five sit outside the vacuum system. Open the STEP file from [Full System CAD](../full-system-cad.md), find the reference in the assembly tree and export the selected solid for your slicer.

<figure data-cad="tray">
  <img src="/qmot-85/tray.webp" alt="One modulator tray with a central package seat, mounting ears and a spool at each end." />
</figure>

## Find a fixture

| Fixture | Qty | STEP references |
| --- | ---: | --- |
| Isolator riser | 1 | `I-base` |
| Modulator tray | 2 | `E1-base`, `E2-base` |
| Fiber guide foot | 3 | `G1f`, `G2f`, `G3f` |
| Fiber saddle | 3 | `G1s`, `G2s`, `G3s` |
| Coil bobbin | 2 | `CH-C1A`, `CH-C2A` |

## Check a first print

Keep the scale at 100%. A 1 in feature should measure 25.4 mm. Check the holes and sockets on a sample and select material for the temperature and load at each station.

* **Riser** — Check the isolator slot, #4-40 UNC brass hardware and clearance under the web.
* **Trays** — Print flat and test one tray with a dummy package. Each unit uses two #1-64 UNC × 3/16 in screws and matching nuts. The model assumes unthreaded mounting ears. A tapped metric interface is incompatible. Check the boots, RF connector access and heat path on the actual Covesion package.
* **Feet and saddles** — Each pair supports a 1/2 in rod. Dry-fit the guides before cutting all three rods. Allow for the saddle liners and check the fiber path.
* **Coil bobbins** — Each bobbin carries 200 turns of 24 AWG magnet wire, which dissipate about 1.6 W at 1.0 A, so the winding runs warm. Print the bobbins in carbon-fiber-filled PETG, which keeps its shape up to about 70 °C. PLA softens near 60 °C and is not suitable. Check the winding pack and the clearance to the glass cell, and measure the temperature of the winding the first time the coils run. The bobbins belong to the [optomechanical rig](../machinables/optomechanical-rig.md#coil-supports).

| Guide | Fiber | Nominal rod length |
| --- | --- | ---: |
| G1 | P11 | 12 1/16 in |
| G2 | P12 | 15 3/8 in |
| G3 | P13 | 6 3/16 in |

## Cell and chamber supports

The two plates of the [vapor cell holder](vapor-cell-holder.md) and the two parts of the [chamber holder](chamber-holder.md) are printed as well. See their pages for the mounting details. Check the existing supports before planning replacements.
