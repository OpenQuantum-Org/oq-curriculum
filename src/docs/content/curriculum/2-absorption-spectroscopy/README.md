# 2 - Absorption Spectroscopy

Sweep a laser across rubidium's D2 line and watch the light that gets through a vapor cell: the atoms absorb only at specific frequencies, the energy levels of [Module 0](../0-introduction-to-atomic-physics.md) made visible. This module first observes that broad absorption, then builds [saturated absorption spectroscopy](https://en.wikipedia.org/wiki/Saturated_absorption_spectroscopy) to reveal the narrow features hidden inside it. The technique, part of the work recognized by the [1981 Nobel Prize in Physics](https://www.nobelprize.org/prizes/physics/1981/summary/) (Bloembergen and Schawlow), turns a room-temperature vapor cell into a precise frequency reference.

## Background

A sealed glass cell of rubidium metal is not empty. At 25 °C some of the metal evaporates to a **vapor pressure** of about $$10^{-7}$$ Torr, roughly $$10^{10}$$ atoms per cm³: thin, but over a few centimeters enough to absorb a measurable fraction of a resonant beam.

The atoms move in every direction, at hundreds of meters per second. Each one sees the laser Doppler-shifted by its own velocity component along the beam, $$\Delta\omega \approx -k v_z$$ (see [Module 0](../0-introduction-to-atomic-physics.md)). Almost everything in this module follows from that.

## Setup

The laser frequency is swept by ramping the diode current (Module 1) while a photodetector watches the light that makes it through the cell. Where the atoms absorb, the detector voltage dips, so the recorded sweep traces out the absorption spectrum.

<figure class="animation-figure">
<img src="/docs-assets/images/absorption-spectroscopy-basic.svg" alt="Basic absorption spectroscopy beam path: laser through an optical isolator, through a rubidium vapor cell, onto a photodetector" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>The minimum absorption measurement.</figcaption>
</figure>

* **The vapor cell** holds natural rubidium, 72% rubidium-85 and 28% rubidium-87. Both absorb near 780 nm, so a full sweep shows both isotopes' features interleaved.
* **The optical isolator** keeps reflections from traveling back into the laser, where they would destabilize the diode.
* **The photodetector** converts transmitted power to a voltage.
* **Linien, on the Red Pitaya FPGA**, generates the sweep and records the detector against it. The same hardware closes the frequency lock in Module 3.

## Ordinary Absorption

Near an allowed transition the atoms absorb, and the transmitted intensity drops. A simple model is the Beer–Lambert law:

$$
I = I_0 e^{-\alpha L}
$$

where $$I_0$$ is the incident intensity, $$I$$ the transmitted intensity, $$\alpha$$ the absorption coefficient, and $$L$$ the path length. $$\alpha$$ depends strongly on laser frequency.

<docs-figure name="beer-lambert" caption="Transmitted intensity dips as the scan crosses resonance."></docs-figure>

## Doppler Broadening

Every atom sees a different frequency, and the detector sums them all. Set the laser slightly *off* resonance: some velocity class is Doppler-shifted into resonance and absorbs. Move further off and a faster class takes over. The atoms take turns absorbing as the sweep proceeds.

So the absorption dip is **broad**. Its width reflects the spread of thermal velocities, not the sharpness of the transition. This Doppler broadening is about 500 MHz for rubidium at room temperature.

<docs-figure name="line-broadening" caption="A narrow natural line broadened into a thermal Doppler envelope."></docs-figure>

Compare that with the 6 MHz natural linewidth and the 30 to 120 MHz spacings between the excited hyperfine levels $$F' = 1$$ to $$4$$. **The entire excited-state hyperfine structure is buried inside one broad dip.** The Doppler envelope shows roughly where the line is, but it is useless as a precision frequency reference.

## Saturated Absorption

The trick is a second, counter-propagating beam through the same atoms. In OpenQuantum, a mirror retro-reflects the beam back through the cell.

The two beams Doppler-shift in opposite senses: an atom moving toward one is moving away from the other. **At almost every laser frequency, the two beams address different velocity classes.**

The exception is the true transition frequency. There, the resonant atoms are the ones with *zero* velocity along the beam, and they are resonant with both beams at once. The strong beam (the pump) **saturates** them, leaving few ground-state atoms, so the weak beam (the probe) is absorbed *less*.

On the detector this is a narrow spike of extra transmission on top of the broad Doppler dip, sitting exactly at the **true transition frequency**. These Doppler-free peaks (with the crossovers below) are what Module 3 locks the laser to.

If the two passes do not overlap inside the cell, they never address the same atoms and the narrow peaks vanish, leaving only the Doppler background.

In the figure, the laser frequency is measured from the F=3 &#8594; F'=4 transition, and the pump intensity is $$s = I/I_\text{sat}$$, its intensity relative to the saturation intensity, where it starts to empty the ground state. CO marks a crossover, explained below.

<saturated-absorption-explorer></saturated-absorption-explorer>

The probe should be weaker than the pump: a probe that saturates the transition itself broadens the features and lowers contrast. The pump must be strong enough to change the population, but too much power-broadens the features.

Optical pumping among hyperfine and Zeeman sublevels also changes the line strengths, so relative peak heights depend on intensity, polarization, beam overlap, and magnetic field.

## Double-Pass Geometry

OpenQuantum uses a double-pass geometry: the beam crosses the cell, reflects from a mirror, and crosses back. One direction acts as the pump, the other as the probe.

It is compact but alignment-sensitive. A small angular error separates the two passes along the cell and erases the Doppler-free signal.

To check alignment, make the return beam pass back through two irises spaced far apart; overlap at one iris is not enough. Also check that the return beam is not feeding back into the laser.

## Cross-Over Resonances

When two transitions share a ground level and lie within the Doppler width, saturated absorption also shows a **crossover** halfway between them. Atoms at one particular velocity see the pump resonant with one transition and the probe with the other. Crossovers are expected, not mistakes. In the explorer above, set the laser to −60.4 MHz: the probe on F'=3 and the pump on F'=4 address the same moving atoms, and their crossover is one of the largest features in the spectrum.

## Reading A Saturated Absorption Trace

A trace has several layers:

* the broad Doppler envelope;
* narrow peaks where pump and probe address the same atoms;
* crossovers between true transitions;
* sloped backgrounds from scan nonlinearity, power drift, etalons, or detector offsets.

The first trace will not look like a textbook plot. The first goal is to tell atomic structure apart from detector saturation, scan artifacts, and poor beam overlap.

## Review Questions

1. Why is ordinary absorption in a room-temperature vapor broader than the natural linewidth?
2. What makes saturated absorption Doppler-free?
3. Why does poor pump-probe overlap weaken the narrow peaks?
4. What is the difference between a true transition peak and a cross-over resonance?
5. Why is a switchable-gain photodetector useful in this lab?

## The Lab

The endpoint is a stable saturated absorption trace in which you can identify the Doppler envelope, the Doppler-free features, photodetector saturation, poor beam overlap, and the effect of pump power.

**[Open the Lab &#8594;](lab.md)**
