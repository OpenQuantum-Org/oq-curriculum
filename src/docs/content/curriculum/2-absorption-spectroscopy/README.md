# 2 - Absorption Spectroscopy

Module 1 produced a laser that is narrow enough and can be tuned. To lock it to rubidium, we first need to see where rubidium's transitions are. This module sweeps the laser across them and watches the light that gets through a cell of rubidium vapor. The plain measurement hides the transitions inside a broad dip; [saturated absorption spectroscopy](https://en.wikipedia.org/wiki/Saturated_absorption_spectroscopy), part of the work recognized by the [1981 Nobel Prize in Physics](https://www.nobelprize.org/prizes/physics/1981/summary/), uncovers them.

## The Vapor Cell

**A sealed cell of rubidium holds a thin gas of atoms.** Any solid slowly sheds atoms from its surface, and rubidium sheds them readily: at 25 °C the gas above the metal reaches about $$4 \times 10^{-7}$$ Torr. Pressure counts atoms, $$n = P/k_BT$$ (Module 5), which here gives about $$10^{10}$$ atoms per cm³. That is a billionth of the density of air, but over a few centimeters of cell it is enough to absorb a measurable fraction of a resonant beam.

The cell holds natural rubidium, 72% rubidium-85 and 28% rubidium-87. Both absorb near 780 nm, so a full sweep shows both isotopes' features side by side.

## Setup

**Sweep the laser and record what gets through.** Ramping the diode current tunes the laser (Module 1), and a photodetector after the cell converts the transmitted light to a voltage. Where the atoms absorb, the voltage dips, so the recorded sweep is the absorption spectrum.

<figure class="animation-figure">
<img src="/docs-assets/images/absorption-spectroscopy-basic.svg" alt="Basic absorption spectroscopy beam path: laser through an optical isolator, through a rubidium vapor cell, onto a photodetector" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>The minimum absorption measurement.</figcaption>
</figure>

* **The optical isolator** passes light one way only. Light reflected back into the diode would act as unwanted feedback, competing with the grating that keeps it single-mode (Module 1).
* **The photodetector** converts transmitted power to a voltage.
* **Linien, on the Red Pitaya**, generates the sweep and records the detector against it. The same hardware closes the frequency lock in Module 3.

## Ordinary Absorption

**The beam fades exponentially through the cell.** By Module 0, atoms absorb only near a transition frequency. Each centimeter of vapor holds the same number of atoms, so it absorbs the same fraction of whatever light reaches it. If the first centimeter keeps half the light, the second keeps half of that, and three centimeters keep an eighth. This is Module 1's gain run backward: each pass divides instead of multiplying. It is called the Beer–Lambert law:

$$
I = I_0\, e^{-\alpha L}
$$

where $$I_0$$ is the light going in, $$I$$ the light coming out, $$L$$ the cell length, and $$\alpha$$ the fraction absorbed per centimeter. $$\alpha$$ is large near a transition and nearly zero away from it, so sweeping the laser traces out a dip.

<docs-figure name="beer-lambert" caption="Transmitted intensity dips as the scan crosses resonance."></docs-figure>

## Doppler Broadening

**Moving atoms see a shifted laser.** Module 0 showed that an atom moving at speed $$v$$ along the beam sees the laser shifted by $$v/\lambda$$. For 1 m/s at 780 nm that is $$(1\text{ m/s})/(780\text{ nm}) \approx 1.3$$ MHz, so every meter per second shifts the laser by 1.3 MHz. An atom absorbs when the shifted frequency it sees matches its transition.

**So different atoms absorb at different laser frequencies.** Set the laser slightly below the transition: atoms moving toward the laser see it shifted up into resonance, and they absorb. Set it further below, and faster atoms take over. As the sweep proceeds, each speed group takes its turn.

**The dip is as wide as the spread of speeds.** Temperature sets how fast atoms move: along the beam, the typical speed is $$\sqrt{k_BT/m} \approx 170$$ m/s for rubidium at room temperature, and the bell curve of speeds is about 2.4 times that, 400 m/s, wide at half its height. Multiplying by 1.3 MHz per m/s gives a dip about 500 MHz wide, set by temperature, not by the atom.

<docs-figure name="line-broadening" caption="A narrow natural line broadened into a thermal Doppler envelope."></docs-figure>

**That buries everything we need.** The transition itself is only 6 MHz wide, and the excited hyperfine levels $$F' = 1$$ to $$4$$ are 30 to 120 MHz apart. All of them sit inside one 500 MHz dip. The dip shows roughly where the line is, but not precisely enough to lock to.

## Saturated Absorption

**Send a second beam back through the same atoms.** In OpenQuantum a mirror retro-reflects the beam, so the cell holds two beams traveling in opposite directions. A mirror, rather than a second laser, guarantees the two beams have exactly the same frequency and cross the same atoms. The strong one is the **pump**; the weak one, whose transmission we record, is the **probe**.

**The two beams usually address different atoms.** An atom moving toward one beam is moving away from the other, so the two beams see opposite Doppler shifts. With the laser a little below the transition, the pump talks to atoms moving toward it, and the probe to atoms moving the other way. They never share atoms.

<docs-figure name="velocity-classes"></docs-figure>

**Except exactly on resonance.** When the laser sits on the transition, both beams talk to the same atoms: those with no velocity along the beam, which see no shift from either beam.

**There the pump hides the atoms from the probe.** The strong pump keeps exciting those atoms. An excited atom cannot absorb, so the pump leaves fewer ground-state atoms for the probe. This is **saturation**. The probe is absorbed less, and the detector shows a narrow spike of extra transmission on top of the broad dip.

**The spike is as narrow as the transition.** Only atoms slow enough to stay within one linewidth of resonance with both beams take part: a 6 MHz linewidth divided by 1.3 MHz per m/s is about 5 m/s, so only atoms within 5 m/s of standing still. The spike is therefore about as wide as the 6 MHz natural line, not the 500 MHz dip, and it sits exactly at the transition frequency. These **Doppler-free** features are what Module 3 locks to.

In the figure, the laser frequency is measured from the F=3 &#8594; F'=4 transition, and the pump intensity is $$s = I/I_\text{sat}$$, its intensity relative to the saturation intensity, where it starts to empty the ground state. CO marks a crossover, explained below.

<saturated-absorption-explorer></saturated-absorption-explorer>

**The probe must be weak and the pump moderate.** A probe strong enough to saturate atoms itself would empty its own atoms at every frequency, lowering the contrast. A pump that is too strong saturates atoms even somewhat off resonance, widening the spike. So the pump is set just strong enough to empty the resonant atoms.

## Crossovers

**Two transitions from the same ground level make an extra spike halfway between them.** Suppose a ground level can be excited to two levels, at frequencies $$\nu_1$$ and $$\nu_2$$. Set the laser halfway between them. Atoms moving at one particular speed see the pump shifted up to $$\nu_2$$ and the probe shifted down to $$\nu_1$$, by equal and opposite amounts. The pump empties their shared ground level, so the probe on $$\nu_1$$ finds fewer atoms and is absorbed less. The result is a spike at $$(\nu_1 + \nu_2)/2$$, a **crossover**.

<docs-figure name="crossover"></docs-figure>

Crossovers are real features, not mistakes, and often the largest ones. In the explorer above, set the laser to −60.4 MHz: the probe on F'=3 and the pump on F'=4 address the same moving atoms.

**Relative heights depend on the conditions.** The pump also moves atoms between hyperfine and magnetic sublevels, so the heights of the spikes change with intensity, polarization, beam overlap, and stray magnetic field. Their positions do not.

## Double-Pass Geometry

**The two passes must overlap along the whole cell.** The spikes come only from atoms both beams reach. If the return beam is tilted, the two beams drift apart along the cell, share fewer atoms, and the spikes shrink and vanish.

That is why alignment is checked at two irises far apart: two points fix a line, while overlap at one point says nothing about the angle. The isolator matters doubly here, since the retro-reflection points straight back at the laser.

## Reading A Trace

A real trace has several layers:

* the broad Doppler dip;
* narrow spikes at the true transitions;
* crossovers halfway between transitions that share a ground level;
* slopes and ripples from the sweep, power drift, reflections between surfaces, and detector offsets.

The first trace will not look like a textbook plot. The first task is to tell atomic features apart from detector saturation, sweep artifacts, and poor overlap.

## Review Questions

1. Why is ordinary absorption in a room-temperature vapor broader than the natural linewidth?
2. What makes saturated absorption Doppler-free?
3. Why does poor pump-probe overlap weaken the narrow peaks?
4. What is the difference between a true transition peak and a crossover resonance?
5. Why is a switchable-gain photodetector useful in this lab?

## The Lab

The endpoint is a stable saturated absorption trace in which you can identify the Doppler envelope, the Doppler-free features, photodetector saturation, poor beam overlap, and the effect of pump power.

**[Open the Lab &#8594;](lab.md)**
