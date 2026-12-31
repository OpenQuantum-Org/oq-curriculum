# Vapor Cell Holder

The spectroscopy rail uses two distinct angled plates to locate the rubidium reference cell. The [reference station STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Reference.step) shows the plates, cell and surrounding optics in their installed positions.

<figure data-cad="cell">
  <img src="/qmot-85-l2/cell.webp" alt="The reference cell between the two end plates in the public placement model." />
</figure>

## Find the plates

Select **Reference rail** in the viewer to see how the cell sits between the optics. The [component table](/docs-assets/qmot-85-l2/occurrences.csv) lists the three parts under the station code `SAS`.

| Reference | Component |
| --- | --- |
| `CELL-01` | Rubidium reference cell |
| `CELL-02` | Plate toward the polarizing cube |
| `CELL-03` | Plate toward the return mirror |

## Check the fit

Rev L.2 preserves the installed positions. The plate models omit the detailed seats and tolerances. Retain the existing plates if suitable, or obtain separate fabrication drawings for replacements. Compare the actual cell diameter, shoulders and stem clearance with a dummy before fitting glass.

[All trial prints](README.md) · [Full assembly](../full-system-cad.md)
