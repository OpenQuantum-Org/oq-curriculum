# Lab - Absorption Spectroscopy

## Objective

Build rubidium saturated absorption spectroscopy and observe both the broad Doppler envelope and the narrow Doppler-free features that Module 3 locks to.

## Safety Check

* Block every beam after the vapor cell and after the retro-reflection.
* Treat the return beam as a full laser beam.
* Mount the vapor cell securely, without stressing the glass.
* Start with low optical power and low detector gain.

## Apparatus

* Tunable DBR laser from Module 1
* Optical isolator
* Rubidium vapor cell and mount
* Mirrors, irises, beam splitter or pickoff optics
* Retro-reflection mirror for double-pass geometry
* Half-wave plate, polarizing beam splitter, and quarter-wave plate
* Switchable-gain photodetector
* Oscilloscope or data-acquisition device
* Function generator or laser scan control, depending on hardware

## Optical Setup

OpenQuantum uses the light path below: **laser &#8594; isolator &#8594; half-wave plate &#8594; polarizing beam splitter &#8594; quarter-wave plate &#8594; rubidium vapor cell &#8594; retro-reflecting mirror**, with the return beam picked off by the beam splitter and sent to the photodetector.

<figure class="animation-figure">
<img src="/docs-assets/images/sas-optical-setup.svg" alt="Saturated absorption spectroscopy optical setup: laser, optical isolator, half-wave plate, polarizing beam splitter, quarter-wave plate, rubidium vapor cell, retro-reflecting mirror, and photodetector on the beam splitter reflection port" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>The saturated absorption beam path.</figcaption>
</figure>

### What Each Component Does

**Optical isolator: a one-way valve for light.** The retro-reflecting mirror sends light straight back toward the laser. Fed back into the diode, it competes with the DBR grating's feedback (Module 1) and causes mode hops, a broader line, or an output that will not sit still. The isolator blocks it.

**Half-wave plate (HWP): rotates linear polarization** by $$2\theta$$, for input at $$\theta$$ to its fast axis. Followed by the beam splitter, it sets how much power goes into the spectroscopy arm, without touching the laser current or the beam.

**Polarizing beam splitter (PBS): sorts light by polarization,** transmitting one linear polarization and reflecting the other. With the HWP it sets the power; it also separates the returning beam from the outgoing one and sends it to the detector.

**Quarter-wave plate (QWP): turns linear polarization circular** for input at 45° to its fast axis. The beam crosses it twice, out and back, and two quarter-wave passes make a half-wave pass: the return comes back rotated by 90°, so the PBS reflects it to the photodetector.

### Setting It Up

Rotate the half-wave plate for maximum power on the main path, then back off until about 1 mW reaches the spectroscopy arm. Start the photodetector at minimum gain; a railed signal early on is detector saturation, not misalignment.

## Procedure

### 1. Align Ordinary Absorption

Send a low-power beam through the cell onto the photodetector, with irises defining a straight path. Scan the laser current slowly across the rubidium region and look for broad absorption.

If none appears, check the laser wavelength, detector saturation, and that the beam clears the cell mount.

### 2. Set Photodetector Gain

High gain helps weak signals but saturates at high power, flattening peaks. Use enough gain to resolve the features while leaving headroom, and record the gain with every trace.

Read the detector with the beam blocked (electronic offset and noise floor) and unblocked off resonance (baseline transmission). If the output clips or responds slowly, reduce the power or gain first.

### 3. Add Counter-Propagating Pump Light

Retro-reflect the beam back through the cell along the incoming path. Use two irises spaced apart so the return overlaps the forward beam along its length, not just at one point. Overlap inside the cell is the core alignment requirement.

<docs-figure name="double-pass-alignment" caption="Good and bad overlap of the two passes."></docs-figure>

Record the waveplate angles.

### 4. Optimize Saturated Absorption Features

Scan across the line; narrow features should appear on the Doppler background. If they are weak:

* improve pump-probe overlap;
* check that the pump beam is not blocked on the return path;
* reduce detector saturation;
* adjust pump power;
* slow the scan if the signal is distorted by electronics or thermal lag.

Change one thing at a time: broad absorption with the pump blocked, then overlap with the pump on, then pump power, then detector gain. This order separates atomic-physics problems from measurement problems.

### 5. Record and Annotate A Trace

Save a trace showing the Doppler envelope and the Doppler-free features, labeled with scan direction, detector gain, laser settings, pump condition, and known transitions. Save a comparison trace with the pump blocked, where the narrow features disappear.

<docs-figure name="signal-buildup" caption="Narrow peaks appear when the pump is on."></docs-figure>

### 6. Estimate A Frequency Scale

Use the known spacings between identified features to estimate the scan's frequency axis. A rough megahertz-per-volt scale is enough to choose the modulation depth and lock point in Module 3.

First establish the scan direction: across the D2 line, the four Doppler groups appear in order of increasing frequency as rubidium-87 F=2, rubidium-85 F=3, rubidium-85 F=2, and rubidium-87 F=1. Within the rubidium-85 F=3 group, the features run F'=2, crossover, F'=3, crossover, crossover, F'=4, with the F'=3/F'=4 crossover 60 MHz below F'=4. The cooling transition F=3 &#8594; F'=4 is the highest-frequency feature in the group.

## Deliverables

* A sketch of the geometry, including pump, probe, detector, and beam blocks.
* A record of detector gain and optical power.
* A trace with the pump blocked and one with saturated absorption visible.
* The alignment adjustment that most improved the narrow features.
* A rough frequency calibration or labeled feature spacing.
