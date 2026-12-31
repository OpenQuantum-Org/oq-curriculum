# Full System CAD

**qMOT 85 · Rev L.2** is a six-beam rubidium-85 magneto-optical trap on a 48 × 36 in breadboard. Explore the layout in 3D or download the assembly.

<figure data-cad="assembly">
  <img src="/qmot-85-l2/assembly.webp" alt="The qMOT breadboard with the laser at front left, two modulator trays in the middle, the reference rail and trap at the rear, and cabled instruments on the right." />
</figure>

<div class="cad-downloads">
  <a href="https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/qMOT-85-L.2-CAD-preview.zip">Download CAD kit <small>ZIP · 27.8 MiB</small></a>
  <a href="https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/qMOT-85-L.step">Assembly <small>STEP · 25.9 MiB</small></a>
  <a href="https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/qMOT-85-L.glb">Color model <small>GLB · 39.5 MiB</small></a>
</div>

The kit contains all 16 models, the Python generator, routing tables and a [geometry report](/docs-assets/qmot-85-l2/geometry-check.txt). [Verify the ZIP](/docs-assets/qmot-85-l2/qMOT-85-L.2-CAD-preview.zip.sha256) with SHA-256.

> **Design preview.** Commercial hardware is shown with simplified shapes. Use the model to review space, mounting and routing. Check the modulator package and drive limits with the supplier. Physical fit, optical alignment and operation remain unverified.

## Follow the light

One DBR78TK laser feeds a 1 × 2 polarization-maintaining splitter. Each output goes to a 780 nm Covesion phase modulator. E1 sends light to the spectroscopy rail for the laser lock. E2 adds the repump sideband before the HSB78AP optical amplifier. A 1 × 3 splitter then feeds three retroreflected arms at the trap.

The Red Pitaya, two-channel Tabor LS3082B and Siglent SPD4121X are shown with their external connections. Allow space to the right of the board for the instrument shelf.

## Download individual models

The master assembly includes the five physical groups below. To inspect one group, open its STEP file on its own. To combine groups, keep their shared origin and turn off automatic centering. The beam axes are a separate overlay.

| STEP model | What to look for |
| --- | --- |
| [Source](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Source.step) | Laser, splitters, modulator trays, amplifier and instruments |
| [Reference](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Reference.step) | Spectroscopy rail and [vapor cell holder](printables/vapor-cell-holder.md) |
| [Trap](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Trap.step) | [Chamber holder](printables/chamber-holder.md), coils and [optomechanical rig](machinables/optomechanical-rig.md) |
| [Fibers](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Fibers.step) | Exposed leads, collars and elevated guides |
| [Cables](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Cables.step) | Jackets, plugs, terminations and inline components |
| [Beam axes](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-l.2-cad/L-Beams.step) | Nominal optical paths to overlay on the assembly |

The [four trial fixtures](printables/README.md) each have a STEP model and an STL mesh. See [Machinables](machinables/README.md) for the limits of the station models.

## Locate a component

Select a part in the 3D view and look up its reference in the [component table](/docs-assets/qmot-85-l2/occurrences.csv). Those coordinates mark the center of each part’s bounding box. Use the [mounting table](/docs-assets/qmot-85-l2/mounts.csv) for the 28 screw axes on the 1/4-20 UNC grid.

The origin is the top front left corner of the board. X runs right, Y toward the rear and Z up. STEP uses millimeters, with exactly 25.4 mm per inch. The GLB uses meters with Y up.

Trace the [13 fiber runs](/docs-assets/qmot-85-l2/fibers.csv) and [28 external connections](/docs-assets/qmot-85-l2/links.csv) by their IDs. The [cable lengths](/docs-assets/qmot-85-l2/reach.csv) include service allowances. Connections to the lab end at the bench boundary.

## Rebuild the CAD

The kit opens without any supplier models. To check the files and regenerate them, extract the ZIP and open a terminal in `qMOT-85-L.2-CAD-preview`. On macOS or Linux with Python 3.12, run the following commands.

```sh
shasum -a 256 -c MANIFEST.sha256
python3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python public_cad.py --verify
```

Use `.venv/bin/python public_cad.py --check` to check the layout without writing files. Run `.venv/bin/python public_cad.py` in a working copy to replace the generated models and schedules.

The original mechanical design, generator and documentation use [CERN-OHL-P-2.0](/docs-assets/qmot-85-l2/LICENSE.txt). Third-party products and dependencies retain their own terms.
