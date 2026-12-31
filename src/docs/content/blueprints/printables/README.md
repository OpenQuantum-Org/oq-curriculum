# Printables

The qMOT 85 uses nine trial prints from four designs. All four sit outside the vacuum system. Open the STEP file from [Full System CAD](../full-system-cad.md), find the reference in the assembly tree and export the selected solid for your slicer.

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

## Check a first print

Keep the scale at 100%. A 1 in feature should measure 25.4 mm. Check the holes and sockets on a sample and select material for the temperature and load at each station.

* **Riser** — Check the isolator slot, #4-40 UNC brass hardware and clearance under the web.
* **Trays** — Print flat and test one tray with a dummy package. Each unit uses two #1-64 UNC × 3/16 in screws and matching nuts. The model assumes unthreaded mounting ears. A tapped metric interface is incompatible. Check the boots, RF connector access and heat path on the actual Covesion package.
* **Feet and saddles** — Each pair supports a 1/2 in rod. Dry-fit the guides before cutting all three rods. Allow for the saddle liners and check the fiber path.

| Guide | Fiber | Nominal rod length |
| --- | --- | ---: |
| G1 | P11 | 12 1/16 in |
| G2 | P12 | 15 3/8 in |
| G3 | P13 | 6 3/16 in |

## Cell and chamber supports

See the [vapor cell holder](vapor-cell-holder.md) and [chamber holder](chamber-holder.md) for their mounting details. Check the existing supports before planning replacements.
