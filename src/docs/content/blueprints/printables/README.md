# Printables

The [Rev L.2 assembly](../full-system-cad.md) uses nine trial prints from four designs. Download STEP to edit a solid or STL to slice it. All four fixtures sit outside the vacuum system.

## Fixture files

| Fixture | Qty | Files |
| --- | ---: | --- |
| Isolator riser | 1 | [STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Riser.step) · [STL](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Riser.stl) |
| Modulator tray | 2 | [STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Tray.step) · [STL](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Tray.stl) |
| Fiber guide foot | 3 | [STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Foot.step) · [STL](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Foot.stl) |
| Fiber saddle | 3 | [STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Saddle.step) · [STL](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Saddle.stl) |

<figure data-cad="tray">
  <img src="/qmot-85-l2/tray.webp" alt="The twin-spool tray for one phase modulator, with a center seat, two mounting ears and a fiber path around each end." />
</figure>

## Check a first print

Import STL at **1 unit = 1 mm** and keep the scale at 100%. A 1 in test feature should measure 25.4 mm. Check the hole and socket sizes on a sample before printing the full set. Choose material for the measured temperature and load at each station.

* **Riser** · Check the isolator slot, #4-40 UNC brass hardware and clearance under the web.
* **Trays** · Print flat and test one tray with a dummy package. Each unit uses two #1-64 UNC × 3/16 in screws and matching nuts. The model assumes unthreaded mounting ears. A tapped metric interface is incompatible. Verify the boots, RF connector access and heat path on the actual Covesion package.
* **Feet and saddles** · Each pair supports one 1/2 in rod. Match G1, G2 and G3 to the [guide schedule](/docs-assets/qmot-85-l2/saddles.csv). Check rod length, liner thickness and the fiber path in a dry fit before cutting the full set.

## Cell and chamber supports

The [vapor cell holder](vapor-cell-holder.md) and [chamber holder](chamber-holder.md) are shown for placement. The kit has no printable meshes for either holder.
