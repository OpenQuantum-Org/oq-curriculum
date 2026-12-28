# 1 - Tunable, Narrow-Linewidth Lasers

Laser cooling needs light that stays within a few megahertz of an atomic resonance. An ordinary laser diode is too broad and drifts too much. OpenQuantum uses a [Photodigm DBR780 diode](https://photodigm.com/wp-content/uploads/2024/01/780.241-DBR-Spec-Sheet.pdf), which has a grating built into the chip that narrows and steadies its output.

## What Is A Laser?

A laser is a light amplifier with feedback. Light passing through it gains photons that are copies of the ones already there, and mirrors send it back through to be amplified again. The name says as much: **L**ight **A**mplification by **S**timulated **E**mission of **R**adiation. This section builds each piece from what Module 0 established about atoms and light.

<docs-figure name="lasing-chain" caption="Stimulated emission, resonator feedback, and the buildup of directional narrowband light."></docs-figure>

### Stimulated Emission: One Photon In, Two Out

[Module 0](../0-introduction-to-atomic-physics.md) covered two ways an atom and light exchange energy. In **absorption**, a photon with energy $$h\nu = E_e - E_g$$ is destroyed and the electron jumps up. In **spontaneous emission**, the electron falls back on its own about 26 ns later and emits a photon in a random direction.

There is a third, **stimulated emission**. A photon passes an atom that is already excited and makes it fall. The atom emits a second photon identical to the first: same frequency, direction, phase, and polarization.

<docs-figure name="light-matter-processes"></docs-figure>

**Why the copy is exact.** The argument takes four steps.

1. Light is an oscillating electric field. As it passes the atom, it pushes the electron back and forth at the light's own frequency, in step with the light.
2. An electron moving back and forth is an oscillating charge, and an oscillating charge sends out light of its own. Because the electron follows the passing light, the light it sends out has the same frequency and direction and is locked in step with the passing light, either matching it crest for crest or exactly opposite.
3. Two waves that overlap add. Crest on crest, they make a stronger wave; crest on trough, a weaker one. So the atom either strengthens the passing light or weakens it, and energy decides which. An atom in the ground state can only gain energy, so it must weaken the light: that is absorption. An excited atom can only lose energy, so it must strengthen the light: that is stimulated emission.
4. Light that strengthens a wave crest for crest has that wave's frequency, direction, phase, and polarization. The extra energy is one photon, $$h\nu$$, and that photon is a copy.

<docs-figure name="wave-addition"></docs-figure>

**How often it happens.** The same picture gives the rates. The passing light is what pushes the electron, so the more light there is, the harder it pushes and the faster the atom absorbs or emits. That is why Module 0's scattering rate rose with intensity. Absorption and stimulated emission are the same push on the same electron, so they share one rate. Spontaneous emission needs no light at all. Writing $$n$$ for the number of photons in the passing beam:

$$
\text{absorption rate} \propto n, \qquad \text{emission rate} \propto n + \underbrace{1}_{\text{spontaneous}}
$$

The light in one beam, with one frequency, direction, and polarization, is called a **mode**. Stimulated emission adds photons to a mode that already holds light; spontaneous emission scatters them into every mode at random.

Stimulated emission is the source of a laser's coherence. A lamp or LED is dominated by spontaneous emission, so its photons are independent and its light spreads over many frequencies. A laser's photons are copies of one another. Spontaneous emission never goes away, though, and the end of this page shows that it sets how narrow a laser can be.

### Population Inversion

**Amplification needs more atoms up than down.** Suppose $$N_2$$ atoms are excited and $$N_1$$ are in the ground state. By the rates above, each excited atom adds photons at the same rate each ground-state atom removes them. So the beam gains photons only if

$$
N_2 > N_1
$$

This is **population inversion**.

**Nature never provides it.** Heat is the only thing that excites atoms in a material left to itself, and at room temperature it carries about $$k_BT = 0.025$$ eV per atom. A 780 nm photon carries 1.59 eV, about 62 times more. The chance of heat supplying that much falls off as $$e^{-62} \approx 10^{-27}$$, so practically every atom sits in the ground state, and a material left alone only absorbs.

**Light alone cannot invert two levels.** Try shining light on the material to lift atoms up. As $$N_2$$ approaches $$N_1$$, the light stimulates atoms down almost as fast as it lifts them up, since the two rates are equal. The net lifting falls to zero at $$N_2 = N_1$$, so the populations can approach equal but never pass it. Most lasers get around this with a third level: they pump atoms to a higher level with light of a different color, which cannot stimulate the laser transition, and those atoms quickly fall into the upper laser level.

**A diode is pumped by current.** In a crystal, the levels of neighboring atoms merge into broad **bands**. The lower band is full of electrons; the upper band is empty; the gap between them sets the photon energy, 1.59 eV here. An electron in the upper band plays the role of an excited atom, and an empty place in the lower band, a **hole**, plays the role of a ground state waiting to be filled. An electron dropping into a hole emits a photon.

Forward current across the diode's p-n junction pushes electrons in from one side and holes from the other into the same thin layer. At low current, a passing photon more often lifts an electron than meets an electron-hole pair, so the layer absorbs. As the current rises, more pairs pack in, and above a certain current the layer is inverted and amplifies.

<docs-figure name="diode-bands"></docs-figure>

### Gain and Threshold

**Light grows exponentially in an inverted medium.** By the rates above, the number of new photons made in each slice of material is proportional to the number already passing through. So every centimeter multiplies the light by the same factor, the way compound interest multiplies money:

$$
I(z) = I(0)\,e^{g z}
$$

where $$g$$, the **gain**, is the fractional growth per centimeter. It is larger the more strongly the medium is inverted.

**Mirrors turn the amplifier into a laser.** Light bouncing between two mirrors is amplified on every pass, but each mirror lets some of it out and the material absorbs a little. Three cases follow:

1. If one round trip returns more light than it started with, the light grows.
2. If it returns less, the light dies away.
3. A steady laser sits exactly between: one round trip returns the same light. Gain exactly replaces loss. The current at which the gain first reaches this point is the **threshold**.

**A diode's mirrors come free.** Its mirrors are just the ends of the chip. Any surface between two materials reflects some light, and the more the refractive index changes, the more it reflects. The semiconductor's index of about 3.5 against air's 1 makes each end reflect about 31%. That is a very leaky mirror, so each round trip loses most of the light. The diode makes up for it with enormous gain: half a millimeter of material is enough to replace the loss.

**Above threshold the gain stops rising.** Suppose more current pushed the gain above threshold. Then the light would grow on every round trip, and every new photon uses up one electron-hole pair. The growing light would drain the pairs faster than the current adds them, pulling the gain back down. So the gain stays pinned at threshold, and every extra electron the current supplies becomes a photon. The output is nearly zero below threshold and rises steeply and linearly above it: the kink you measure in the lab.

<docs-figure name="threshold-kink"></docs-figure>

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
* **Pumping:** forward current across the p-n junction. Above threshold there are enough electron-hole pairs to invert the layer.
* **Cavity:** in a basic diode, the two ends of the chip are the mirrors. In the Photodigm DBR, one end and an on-chip Bragg grating form the cavity.
* **Threshold:** below it the diode glows dimly, like an LED; above it, laser output turns on. You find it in the lab's turn-on step.
* **Beam:** the light travels in a channel about 1 µm × 3 µm. Light leaving an opening that small spreads quickly, and spreads more along the narrower side, giving the datasheet's 8° × 32° divergence. The beam is elliptical because of the channel, not misalignment; Module 4 collimates it.
* **Speed:** electron-hole pairs make photons and photons use up pairs, so after a sudden change in current the two overshoot and slosh back and forth, like a spring, about a billion times a second. The diode cannot follow current changes faster than that, which matters when Module 3 locks the laser through its current.

The grating does more than close the cavity: it is what makes the line narrow.

## What Makes A Laser Narrow?

**Spontaneous emission sets the floor.** Even a perfect laser has a finite linewidth, and the argument follows from the rates above:

1. The light in the lasing mode has a definite phase, because every stimulated photon joins it in step.
2. A few spontaneously emitted photons also land in the mode, each with a random phase. Each one nudges the mode's phase by a small random amount.
3. The nudges add up as a random walk, so the phase slowly wanders. A wave whose phase wanders is not one exact frequency but a narrow spread of them. The faster the phase wanders, the wider the line.
4. Two things set how fast it wanders. A nudge moves the phase less when the mode holds more photons, just as one random step moves a large crowd less than a small one. And the nudges arrive more often when the mode turns over its photons faster.

<docs-figure name="phase-walk"></docs-figure>

Both depend on the photon lifetime. The mode holds about $$P\tau_p/h\nu$$ photons, the output power times how long each one stays, divided by one photon's energy. At threshold, gain replaces loss, so the mode gains photons at a rate of about one per photon per lifetime; by the $$n + 1$$ rule, the spontaneous photons landing in it arrive at about the same rate, $$1/\tau_p$$. The linewidth is roughly the nudge rate divided by the number of photons:

$$
\Delta\nu \;\sim\; \frac{1/\tau_p}{P\tau_p/h\nu} \;=\; \frac{h\nu}{P\,\tau_p^{2}}
$$

This is the **Schawlow–Townes limit** (exact forms differ by factors near one). Two lessons follow:

* **More power narrows the line**, because a fuller mode is nudged less.
* **A longer photon lifetime narrows it quadratically**: it fills the mode and slows the nudges at once, so doubling $$\tau_p$$ narrows the line fourfold. Every narrowing technique works this way or by sensing the frequency and correcting it, which is what locking to rubidium in Module 3 does.

**Diodes pay an extra penalty.** In a diode, the number of electron-hole pairs sets both the gain and the refractive index. A spontaneous photon changes the number of photons, which changes how fast pairs are used up, which changes the index, which by $$\nu_m = mc/2nL$$ changes the frequency. So each nudge comes with a second, larger one. Henry measured this coupling as a factor $$\alpha_H$$ of about 2 to 6, which multiplies the linewidth by $$1 + \alpha_H^2$$: 5 to 37 times. A gas laser like helium-neon has no such coupling. Between its short photon lifetime and this penalty, a plain diode is tens of megahertz wide, wider than the rubidium features it must resolve.

**The Bragg grating fixes this.** A Bragg grating is a row of fine ridges etched into the chip, each reflecting a little light. Like the cavity, the reflections add only when they return in step, which happens only when the ridge spacing $$\Lambda$$ is half a wavelength in the material: $$\lambda \approx 2n\Lambda$$. At every other wavelength the reflections cancel. Two consequences follow from what came before:

* **One mode wins.** Only the cavity mode closest to the grating's wavelength is reflected back strongly, so it is the only one with enough gain to lase. The laser runs on a single frequency, with the other modes typically a thousand to ten thousand times weaker.
* **The photon lifetime grows.** Light travels some way into the grating before it is turned around, so the cavity acts longer than the chip's gain section, photons stay longer, and by the Schawlow–Townes result the line narrows quadratically.

The result is about 1 MHz or better, well inside rubidium's 6 MHz natural linewidth. An external-cavity laser, which uses a separate grating centimeters away, reaches about 100 kHz, but it needs alignment and is sensitive to vibration and sound. The DBR gives up some linewidth for a single chip with nothing to align.

<docs-figure name="dbr-feedback" caption="The on-chip Bragg grating gives wavelength-selective feedback and narrows the output spectrum."></docs-figure>

## How the Laser Tunes

**Tuning means changing $$nL$$.** The mode frequencies are $$\nu_m = mc/2nL$$. Nothing moves the ends of the chip, but warming the chip raises its refractive index and lengthens it slightly. Both increase $$nL$$, so every mode moves to a lower frequency. Anything that warms or cools the chip tunes the laser.

**The grating's wavelength moves too, but at a different rate.** The laser runs on the mode closest to the grating's wavelength, $$\lambda \approx 2n\Lambda$$. The ridge spacing $$\Lambda$$ is fixed, so the grating's wavelength moves only through the index of the grating section, while the modes move with the whole cavity. Because the two drift at different rates, the lasing mode slowly slides away from the grating's peak. Eventually its neighbor is closer, and the laser jumps to it.

<dbr-mode-explorer></dbr-mode-explorer>

### Current

**More current tunes the laser two ways.** It raises the output power, but it also heats the chip, which raises $$n$$, and it changes the number of electron-hole pairs, which also changes $$n$$. For slow changes, heating dominates. For fast ones, the chip cannot heat and cool quickly enough, and the electron-hole effect takes over. That is why the same current input serves both for slow tuning and for the fast modulation of Module 3.

Current is not only a frequency knob: it also changes the power, the mode stability, and the noise, and too much destroys the diode. Stay within the datasheet's current limit.

### Temperature

**Temperature tunes further, but slower.** The temperature controller warms or cools the whole mount, which changes $$n$$ and $$L$$ across the whole chip. A fraction of a degree moves the wavelength by many atomic linewidths, so the range is large. But heat must spread through the mount before the chip settles, so each change takes seconds.

The controller can reach its setpoint before the chip itself is stable, so wait for the output to settle before trusting a feature. A tuning map should record power and stability as well as wavelength, because the range over which the material amplifies also drifts with temperature, and a mode far from its center is weaker and less stable.

### Mode Hops

**A hop is the jump to the neighboring mode** described above. On a wavemeter or a spectroscopy trace it appears as a sudden discontinuity, not a smooth drift.

A good operating point is therefore not merely "near 780 nm". It is one where the laser scans smoothly across the rubidium D2 features and can be held near a chosen transition. Module 2 needs exactly that: a hop in the middle of the rubidium spectrum breaks the trace.

## Review Questions

1. Why does a laser need population inversion, and how does forward current across the diode's p-n junction produce it?
2. Why can a strict two-level system never be inverted by optical pumping, no matter how hard you pump it?
3. Above threshold, why does the gain stop increasing with current even though the output power keeps rising?
4. Laser linewidth scales as $$1/\tau_p^2$$. Explain why that quadratic dependence makes wavelength-selective feedback such an effective way to narrow a diode laser.
5. A diode cavity has a finesse of about 2, versus several hundred for a HeNe. Why is a diode still a practical laser despite such a leaky resonator?
6. Why is a narrow-linewidth laser useful for laser cooling even though the atom has a finite natural linewidth?
7. Why can diode current change both optical power and optical frequency?
8. Why is temperature tuning usually slower than current tuning?
9. What would a mode hop look like in a scan across an atomic resonance?
10. What safety rules must be satisfied before the laser is powered?

## Further Reading

* Anthony E. Siegman, *Lasers* (University Science Books, 1986) — the standard graduate reference on laser physics, from stimulated emission to the Schawlow–Townes limit.
* C. H. Henry, "Theory of the linewidth of semiconductor lasers," *IEEE Journal of Quantum Electronics* **18**, 259 (1982) — the origin of the $$(1 + \alpha_H^2)$$ linewidth enhancement factor.

## The Lab

**[Open the Lab &#8594;](lab.md)**
