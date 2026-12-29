# 1 - Tunable, Narrow-Linewidth Lasers

Laser cooling needs light that stays within a few megahertz of an atomic resonance. An ordinary laser diode is too broad and drifts too much. OpenQuantum uses a [Photodigm DBR780 diode](https://photodigm.com/wp-content/uploads/2024/01/780.241-DBR-Spec-Sheet.pdf), which has a grating built into the chip that narrows and steadies its output.

## What Is A Laser?

A laser is a light amplifier with feedback. Light passing through it gains photons that are copies of the ones already there, and mirrors send it back through to be amplified again. The name says as much: **L**ight **A**mplification by **S**timulated **E**mission of **R**adiation. This section builds each piece from what Module 0 established about atoms and light.

<docs-figure name="lasing-chain" caption="Stimulated emission, resonator feedback, and the buildup of directional narrowband light."></docs-figure>

### Stimulated Emission: One Photon In, Two Out

[Module 0](../0-introduction-to-atomic-physics.md) covered two ways an atom and light exchange energy. In **absorption**, a photon with energy $$h\nu = E_e - E_g$$ is destroyed and the electron jumps up. In **spontaneous emission**, the electron falls back on its own about 26 ns later and emits a photon in a random direction.

There is a third, **stimulated emission**. A photon passes an atom that is already excited and makes it fall. The atom emits a second photon identical to the first: same frequency, direction, phase, and polarization.

<docs-figure name="light-matter-processes"></docs-figure>

**Why the copy is exact.** The argument takes five steps.

1. **The light pushes the electron.** Light is an oscillating electric field that arrives in photons, lumps of energy $$h\nu$$. As it passes the atom, the field pushes the electron back and forth along its own direction, at its own frequency. The atom's energy can change only by a whole photon.
2. **The electron sends out light of its own.** An electron moving back and forth is an oscillating charge, and an oscillating charge radiates at the frequency it moves. It radiates in many directions, but only the part traveling with the passing light overlaps it and can add to it. That part has the passing light's frequency, direction, and polarization, because the electron moves at the light's frequency and along its field.
3. **Its timing is locked to the passing light.** The electron follows the field, so the light it sends out keeps a fixed timing relative to the passing light. The part that exchanges energy lines up either crest for crest or crest on trough. (Any part a quarter cycle off exchanges no energy; it only shifts the light's timing slightly, which is what a refractive index is.)
4. **Energy decides which.** Overlapping waves add: crest on crest makes a stronger wave, crest on trough a weaker one. An atom in the ground state can only gain energy, so it must weaken the light: that is absorption. An excited atom can only lose energy, so it must strengthen the light: that is stimulated emission.
5. **What it adds is a copy.** Light that adds crest for crest, with the same frequency, direction, and polarization, cannot be told apart from the passing light. The energy it adds is one photon, $$h\nu$$, and that photon is a copy.

<docs-figure name="wave-addition"></docs-figure>

**A mode is one beam's worth of light.** Light with one frequency, direction, and polarization is called a **mode**. Stimulated emission adds photons to a mode that already holds light; spontaneous emission scatters them into every mode at random.

**The rates follow from the push.** The passing light is what pushes the electron, so the more photons there are, the harder it pushes and the faster the atom absorbs or emits. That is why Module 0's scattering rate rose with intensity. Absorption and stimulated emission are the same push on the same electron, so they share one rate. Spontaneous emission needs no light, so it adds a constant. Writing $$n$$ for the number of photons in one mode:

$$
\text{absorption from the mode} \propto n, \qquad \text{emission into the mode} \propto n + \underbrace{1}_{\text{spontaneous}}
$$

**The 1 is spontaneous emission that lands in the mode by chance.** It has the mode's frequency and direction, but a random phase, so it is not a copy. Spontaneous emission as a whole still goes in every direction; the 1 is only the share that happens to fall in this one.

**So copies win by numbers, not every time.** With one photon in the mode, $$n = 1$$, the two terms are equal: an excited atom adding a photon to the mode is as likely to add a random-phase photon as a copy. With $$n$$ photons, copies outnumber random photons $$n$$ to 1. A 10 mW diode's mode holds about $$10^5$$ photons (the estimate is at the end of this page), so only about one added photon in 100,000 has a random phase. (A single photon has no sharp phase at all; phase becomes definite only for many photons in one mode, which is why the argument above uses a passing wave rather than one photon.)

**This is the source of a laser's coherence.** A lamp or LED emits mostly spontaneously, so its photons are independent and its light spreads over many frequencies. In a laser almost every photon is a copy. The rare random ones never go away, though, and the end of this page shows that they set how narrow a laser can be.

### Population Inversion

**Amplification needs more atoms up than down.** Suppose $$N_2$$ atoms are excited and $$N_1$$ are in the ground state. By the rates above, each excited atom adds photons at the same rate each ground-state atom removes them. So the beam gains photons only if

$$
N_2 > N_1
$$

This is **population inversion**.

**Nature never provides it.** In a material left to itself, only heat can excite an atom, and heat is far too weak. At room temperature it gives an atom about $$k_BT = 0.025$$ eV on average. Reaching the excited state takes 1.59 eV, 62 times more, so heat almost never excites an atom. Practically every atom sits in the ground state, and a material left alone only absorbs.

**Light alone cannot invert two levels.** Try shining light on the material to lift atoms up. As $$N_2$$ approaches $$N_1$$, the light stimulates atoms down almost as fast as it lifts them up, since the two rates are equal. The net lifting falls to zero at $$N_2 = N_1$$, so the populations can approach equal but never pass it. Most lasers get around this with a third level: they pump atoms to a higher level with light of a different color, which cannot stimulate the laser transition, and those atoms quickly fall into the upper laser level.

**A diode is pumped by current.** In a crystal, the levels of neighboring atoms merge into broad **bands**. The lower band is full of electrons; the upper band is empty; the gap between them sets the photon energy, 1.59 eV here. An electron in the upper band plays the role of an excited atom, and an empty place in the lower band, a **hole**, plays the role of a ground state waiting to be filled. An electron dropping into a hole emits a photon.

**Current fills the levels without light.** Light could not invert two levels because the same light that lifts electrons up also stimulates them back down. Current uses no light: it carries electrons in and takes electrons out directly, so nothing undoes its work. This is the same trick as the third level, pumping by a route that does not use the laser transition.

**The junction brings both to one place.** A diode joins two kinds of semiconductor: an **n side** with spare electrons in the upper band, and a **p side** with holes in the lower band. A forward current pushes electrons in from the n side and holes in from the p side, and they meet in a thin layer at the junction. Light is made there, because an electron can drop only into a hole near it.

**More current tips the balance.** A photon passing through the layer can be absorbed, lifting a lower-band electron into an empty upper place, or it can stimulate an upper-band electron to drop into a hole. Each electron the current adds fills an empty upper place, and each hole empties a lower one. So every pair the current delivers adds to emission and takes away from absorption at once:

1. **At low current,** few pairs are present. Most lower places are full and most upper places empty, so absorption wins and the layer absorbs.
2. **As the current rises,** emission catches up. At one current the two balance, and the layer is transparent.
3. **Above that current,** emission wins: the layer is inverted and amplifies.

<docs-figure name="diode-bands"></docs-figure>

### The Cavity: Light Going Around

**A cavity traps light between two mirrors.** In a diode the mirrors are the chip's own two ends. Light traveling along the chip crosses it, hits an end, and part of it reflects back to cross again. The light circulates.

**Each end reflects 31% and lets 69% out.** Any boundary between two materials reflects some light. At the boundary the light wave must join up smoothly: the field, and its slope, must match on both sides. The slope of a wave scales with the refractive index $$n$$, so where $$n$$ jumps, the wave can join up only by sending part of itself back. Solving those two matching conditions gives the fraction of power reflected, for light hitting the boundary straight on:

$$
R = \left(\frac{n_1 - n_2}{n_1 + n_2}\right)^2
$$

With no jump, nothing reflects; the bigger the jump, the more does. Glass, at $$n = 1.5$$, reflects only 4% into air, which is why a window shows just a faint reflection. The chip's $$n = 3.5$$ gives

$$
R = \left(\frac{3.5 - 1}{3.5 + 1}\right)^2 = \left(\frac{2.5}{4.5}\right)^2 \approx 0.31
$$

and the rest, 69%, goes through. So at every bounce:

* **31% reflects** and keeps circulating;
* **69% leaves the chip.** That escaping light is the laser's output beam.

**Without help, the circulating light vanishes fast.** After a round trip, off both ends, $$0.31 \times 0.31 \approx 10\%$$ is still inside. After three round trips, a thousandth. A round trip of a half-millimeter chip takes about 12 ps, so light left to itself is gone within a few tens of picoseconds.

**A cavity alone makes no light.** Shine light in from outside, and within tens of picoseconds it has all leaked back out: you get back only what you put in. A laser must make its own light, and the only step that turns the current into light is stimulated emission, which turns one electron-hole pair into one new photon, a copy. Those copies are also what make the light narrow and coherent. The cavity's job is to send the light back through again and again, so copies can build on copies. Without a cavity, the chip makes light that passes once and leaves: a bright LED.

**Gain refills it.** Crossing the inverted chip multiplies the light, because photons are copied more often than absorbed; more current means a bigger multiplier, the **gain**. The circulating light holds steady only if the two crossings of each round trip make up for the 90% that leaks out. That takes a gain of about ×3.2 per crossing, since $$3.2 \times 0.31 \approx 1$$.

<docs-figure name="cavity-loop"></docs-figure>

### Threshold

**A laser works like microphone feedback.** Point a microphone at its own speaker. At low volume, a sound from the room comes out a little quieter, is picked up again even quieter, and dies: no squeal. Past a certain volume, each trip around the loop comes back louder, and a tiny noise grows into a squeal. The squeal does not grow forever; it grows until the amplifier is maxed out, then holds. In a laser, the chip is the amplifier, the cavity is the loop, and spontaneous emission is the noise. **Threshold** is the current at which the loop starts to build light instead of losing it. Nothing has to be shone in to start it: the chip's own spontaneous emission always sends a few photons along the chip, and above threshold one is enough.

**Follow 100 photons around the cavity** at three currents:

<docs-figure name="round-trips"></docs-figure>

1. **Low current, gain ×2:** fewer photons come back than set out, so any light along the chip dies away.
2. **Threshold, gain ×3.2:** the same 100 come back. The gain exactly replaces what leaks out.
3. **High current, gain ×4:** more come back every round trip, so the light builds up.

**Below threshold, nothing builds up.** Spontaneous photons heading along the chip fade within a few round trips, before they have been copied much. At any moment the cavity holds only a few fresh photons with random phases. The diode glows, like an LED.

**Above threshold, light builds up, then levels off.** At gain ×4, each round trip returns about 1.5 times the light, so a single spontaneous photon grows a hundred-thousandfold in about 27 round trips, a third of a nanosecond. Growth then stops: each copy uses up an electron-hole pair, and the growing light uses them faster than the current supplies them, so the gain falls back to ×3.2. The light is steady again, but now a huge number of photons circulate, almost all copies of the one that started it. By the $$n$$ to 1 rule, that is coherent laser light.

<docs-figure name="buildup"></docs-figure>

**Above threshold, extra current becomes light.** The gain stays at ×3.2 whatever the current, so the extra electron-hole pairs cannot raise it; they become extra circulating photons instead, and 69% of the light leaves at every bounce. The output is nearly zero below threshold and rises steeply above it: the kink you measure in the lab.

<docs-figure name="threshold-kink"></docs-figure>

Threshold takes more current than transparency. At transparency the gain is ×1, which only stops the chip absorbing; the ends still let 90% of the light out every round trip.

### Cavity Modes

**A cavity allows only certain frequencies.** Light that returns after a round trip out of step with itself cancels; light that returns in step builds up. So the round trip, twice the chip length $$L$$, must hold a whole number $$m$$ of wavelengths. Inside a material of index $$n$$ the wavelength is shortened to $$\lambda/n$$, so the allowed frequencies are

$$
\nu_m = m\,\frac{c}{2 n L}
$$

These are the cavity's **modes**. Neighbors differ by one in $$m$$, so they are spaced by $$c/2nL$$: 83 GHz for a 500 µm chip (using $$n \approx 3.6$$ for light traveling in the chip).

<docs-figure name="cavity-modes"></docs-figure>

**A leaky cavity gives broad modes.** A photon survives in the cavity for a time $$\tau_p$$, the **photon lifetime**, before it leaks out or is absorbed. A wave that dies away quickly cannot have a sharp frequency, the way a bell that is damped at once has no clear pitch. Each mode is about $$1/(2\pi\tau_p)$$ wide. A useful single number is the **finesse**: the mode spacing divided by the mode width, or how cleanly the modes are separated. Compared with a 30 cm helium-neon laser, whose mirrors reflect almost everything:

| Quantity | Diode chip (500 µm) | Helium-neon tube (30 cm) |
| --- | --- | --- |
| Mode spacing | ~83 GHz | ~500 MHz |
| Photon lifetime $$\tau_p$$ | ~3.6 ps | ~180 ns |
| Mode width | ~44 GHz | ~1 MHz |
| Finesse | ~2 | ~several hundred |

With a finesse of 2, the diode's modes are barely separated at all.

**A plain diode runs on many modes.** The semiconductor amplifies over a wide range of frequencies, about 10 THz. At 83 GHz apart, about a hundred modes fit in that range, and all of them see nearly the same gain. Nothing favors one, so a plain diode runs on several at once and jumps between them. Picking one is the grating's job.

### The Photodigm Diode

In the diode OpenQuantum uses, each of these takes a concrete form:

* **Gain medium:** a thin semiconductor layer whose band gap matches 780 nm.
* **Pumping:** forward current across the p-n junction. Above transparency the layer is inverted; above threshold it lases.
* **Cavity:** in a basic diode, the two ends of the chip are the mirrors. In the Photodigm DBR, one end and an on-chip Bragg grating form the cavity.
* **Threshold:** below it the diode glows dimly, like an LED; above it, laser output turns on. Photodigm specifies 30 to 60 mA, depending on the version; you find it in the lab's turn-on step.
* **Power:** above threshold, each extra milliamp adds 0.6 to 0.9 mW, the datasheet's slope efficiency. One electron makes at most one 1.59 eV photon, so 1 A could make at most 1.59 W; 0.9 W/A means about 57% of the extra photons leave as the beam, and the rest are lost inside the chip or leave through the grating end.
* **Beam:** the light travels in a channel about 1 µm × 3 µm. Light leaving an opening that small spreads quickly, and spreads more along the narrower side, giving the datasheet's 6° × 28° divergence. The beam is elliptical because of the channel, not misalignment; Module 4 collimates it.
* **Speed:** electron-hole pairs make photons and photons use up pairs, so after a sudden change in current the two overshoot and slosh back and forth, like a spring, about a billion times a second. The diode cannot follow current changes faster than that, which matters when Module 3 locks the laser through its current.

The grating does more than close the cavity: it is what makes the line narrow.

## What Makes A Laser Narrow?

**Spontaneous emission sets the floor.** Even a perfect laser has a finite linewidth, and the argument follows from the rates above:

1. The light in the lasing mode has a definite phase, because every stimulated photon joins it in step.
2. A few spontaneously emitted photons also land in the mode, each with a random phase. Each one nudges the mode's phase by a small random amount.
3. The nudges add up as a random walk, so the phase slowly wanders. A wave whose phase wanders is not one exact frequency but a narrow spread of them. The faster the phase wanders, the wider the line.
4. Two things set how fast it wanders. A nudge moves the phase less when the mode holds more photons, just as one random step moves a large crowd less than a small one. And the nudges arrive more often when the mode turns over its photons faster.

<docs-figure name="phase-walk"></docs-figure>

**The Bragg grating picks one mode and slows the walk.** A Bragg grating is a row of fine ridges etched into the chip beside the gain section. It replaces one of the chip's end mirrors with a mirror that reflects only one wavelength. The argument:

1. **Each ridge reflects a tiny fraction.** A ridge is a small step in refractive index, and by the reflection formula above, a small step reflects a tiny fraction of the light, far less than the 31% of a bare end.
2. **Reflections from successive ridges must add in step.** Light reflected by the next ridge travels an extra $$2\Lambda$$, there and back, where $$\Lambda$$ is the ridge spacing. If that extra path is exactly one wavelength in the material, every reflection returns in step, and thousands of tiny reflections add up to a strong one. That happens at $$\lambda = 2n\Lambda$$: for 780 nm in a material of index 3.5, ridges about 110 nm apart.
3. **At any other wavelength they cancel.** If the wavelength is off by one part in $$N$$, each ridge's reflection slips $$1/N$$ of a cycle behind the one before. Across $$N$$ ridges the slips add to a whole cycle, so every reflection meets another half a cycle out of step, and they cancel. A grating thousands of ridges long therefore reflects only within a fraction of a nanometer of $$2n\Lambda$$.

<docs-figure name="bragg-ridges"></docs-figure>

Two consequences follow:

* **One mode wins.** Of the hundred modes under the gain, only the one nearest the grating's wavelength gets strong feedback, so only it reaches threshold. The [datasheet](https://photodigm.com/wp-content/uploads/2024/01/780.241-DBR-Spec-Sheet.pdf) puts the others 40 dB down, 10,000 times weaker.
* **The photon lifetime grows.** Light travels some way into the grating before it is turned around, so the cavity acts longer than the gain section alone, photons stay longer, and by step 4 the mode is fuller and nudged less often, so the line narrows.

**The result is 500 kHz,** Photodigm's typical linewidth: twelve times narrower than rubidium's 6 MHz natural linewidth. That is the width over a short time; over seconds the whole line also drifts with temperature and current, which is why Module 3 locks it. An external-cavity laser, which uses a separate grating centimeters away, reaches about 100 kHz, but it needs alignment and is sensitive to vibration and sound. The DBR gives up some linewidth for a single chip with nothing to align.

<docs-figure name="dbr-feedback" caption="The on-chip Bragg grating gives wavelength-selective feedback and narrows the output spectrum."></docs-figure>

## How the Laser Tunes

**Tuning means changing $$nL$$.** The mode frequencies are $$\nu_m = mc/2nL$$. Nothing moves the ends of the chip, but warming the chip raises its refractive index and lengthens it slightly. Both increase $$nL$$, so every mode moves to a lower frequency. Anything that warms or cools the chip tunes the laser.

**The grating's wavelength moves too, but at a different rate.** The laser runs on the mode closest to the grating's wavelength, $$\lambda \approx 2n\Lambda$$. The ridge spacing $$\Lambda$$ is fixed, so the grating's wavelength moves only through the index of the grating section, while the modes move with the whole cavity. Because the two drift at different rates, the lasing mode slowly slides away from the grating's peak. Eventually its neighbor is closer, and the laser jumps to it.

<dbr-mode-explorer></dbr-mode-explorer>

### Current

**More current tunes the laser two ways.** It raises the output power, but it also heats the chip, which raises $$n$$, and it changes the number of electron-hole pairs, which also changes $$n$$. For slow changes, heating dominates. For fast ones, the chip cannot heat and cool quickly enough, and the electron-hole effect takes over. That is why the same current input serves both for slow tuning and for the fast modulation of Module 3.

**The datasheet gives 0.002 nm per mA.** Since $$\nu = c/\lambda$$, a small wavelength change $$\Delta\lambda$$ is a frequency change $$c\,\Delta\lambda/\lambda^2$$, so 0.002 nm is about 1 GHz. A microamp of current noise therefore moves the laser 1 MHz, a sixth of the atomic linewidth: the current source must be quiet.

Current is not only a frequency knob: it also changes the power, the mode stability, and the noise, and too much destroys the diode. Stay within the datasheet's current limit.

### Temperature

**Temperature tunes further, but slower.** The temperature controller warms or cools the whole mount, which changes $$n$$ and $$L$$ across the whole chip. The datasheet gives 0.06 nm per °C, about 30 GHz per degree, so a thousandth of a degree moves the laser five atomic linewidths and the range is large. The chip is made to 780.241 ± 0.6 nm, and 0.6 nm at 0.06 nm per degree is 10 °C: that is why Photodigm guarantees reaching the rubidium line within 10 °C of room temperature. But heat must spread through the mount before the chip settles, so each change takes seconds.

The controller can reach its setpoint before the chip itself is stable, so wait for the output to settle before trusting a feature. A tuning map should record power and stability as well as wavelength, because the range over which the material amplifies also drifts with temperature, and a mode far from its center is weaker and less stable.

### Mode Hops

**A hop is the jump to the neighboring mode** described above. On a wavemeter or a spectroscopy trace it appears as a sudden discontinuity, not a smooth drift.

A good operating point is therefore not merely "near 780 nm". It is one where the laser scans smoothly across the rubidium D2 features and can be held near a chosen transition. Module 2 needs exactly that: a hop in the middle of the rubidium spectrum breaks the trace.

## Review Questions

1. Why does a laser need population inversion, and how does forward current across the diode's p-n junction produce it?
2. Why can a strict two-level system never be inverted by optical pumping, no matter how hard you pump it?
3. Above threshold, why does the gain stop increasing with current even though the output power keeps rising?
4. Why does a longer photon lifetime make the line narrower?
5. A diode cavity has a finesse of about 2, versus several hundred for a HeNe. Why is a diode still a practical laser despite such a leaky resonator?
6. Why is a narrow-linewidth laser useful for laser cooling even though the atom has a finite natural linewidth?
7. Why can diode current change both optical power and optical frequency?
8. Why is temperature tuning usually slower than current tuning?
9. What would a mode hop look like in a scan across an atomic resonance?
10. What safety rules must be satisfied before the laser is powered?

## Further Reading

* Anthony E. Siegman, *Lasers* (University Science Books, 1986) — the standard graduate reference on laser physics, including what sets the linewidth.
* C. H. Henry, "Theory of the linewidth of semiconductor lasers," *IEEE Journal of Quantum Electronics* **18**, 259 (1982) — the origin of the $$(1 + \alpha_H^2)$$ linewidth enhancement factor.

## The Lab

**[Open the Lab &#8594;](lab.md)**
