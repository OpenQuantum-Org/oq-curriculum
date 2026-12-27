# 1 - Tunable, Narrow-Linewidth Lasers

Laser cooling needs a laser that sits within a few megahertz of an atomic resonance and stays there. An ordinary laser diode gives plenty of power near 780 nm, but its spectrum is too broad and too unstable. This module explains why, and how the diode OpenQuantum uses fixes it.

## What Is A Laser?

**LASER** stands for **L**ight **A**mplification by **S**timulated **E**mission of **R**adiation. Every laser needs three ingredients:

* A **gain medium with population inversion**: more carriers in an upper energy state than a lower one. Without it, a passing photon is more likely to be absorbed than to stimulate a matching photon, and nothing is amplified.
* An **optical cavity**: reflective boundaries that send light back through the gain medium, so amplification builds over many passes.
* A way to **couple light out**: one boundary is only partially reflective, leaking a usable beam.

<docs-figure name="lasing-chain" caption="Stimulated emission, resonator feedback, and the buildup of directional narrowband light."></docs-figure>

In the OpenQuantum diode:

* **Gain medium:** the semiconductor active region, a direct-bandgap III-V material that emits near 780 nm.
* **Pumping:** forward current across the p-n junction injects electrons and holes. Above a threshold current there are enough of them to invert the population, electrically.
* **Cavity:** in a basic Fabry-Perot diode, the chip's cleaved facets act as partial mirrors, forming a cavity a few hundred microns long. In the Photodigm DBR used here, one facet and an on-chip Bragg grating form the cavity.
* **Threshold:** below it, spontaneous emission dominates and the diode glows like an LED: dim, broad, incoherent. Above it, stimulated emission takes over and coherent output turns on. You find this threshold in the lab's turn-on step.

The sections below follow the framework of Siegman's *Lasers*.

### The Three Einstein Processes

A two-level system in a radiation field of spectral energy density $$\rho(\nu)$$ has exactly three processes available, and everything a laser does follows from their competition:

| Process | Rate per unit volume | What happens |
| --- | --- | --- |
| Absorption | $$B_{12}\,\rho(\nu)\,N_1$$ | photon destroyed, carrier promoted to the upper state |
| Stimulated emission | $$B_{21}\,\rho(\nu)\,N_2$$ | one photon in, **two identical photons out** |
| Spontaneous emission | $$A_{21}\,N_2$$ | photon emitted at a random time, phase, and direction |

Here $$N_1$$ and $$N_2$$ are the populations of the lower and upper states, and $$A_{21}$$, $$B_{12}$$, $$B_{21}$$ are the Einstein coefficients. Requiring these rates to balance for a system in thermal equilibrium with blackbody radiation fixes the relationships between them:

$$
g_1 B_{12} = g_2 B_{21}, \qquad \frac{A_{21}}{B_{21}} = \frac{8\pi h \nu^3 n^3}{c^3}
$$

where $$g_1, g_2$$ are the state degeneracies and $$n$$ is the refractive index. Two consequences matter for everything that follows.

**Stimulated emission produces a clone.** The new photon shares the frequency, phase, direction, and polarization of the one that triggered it. This is the entire source of laser coherence. A lamp or LED is dominated by spontaneous emission, so its photons are independent and its output is broadband.

**Spontaneous emission grows as $$\nu^3$$.** The ratio of random to coherent emission climbs steeply with frequency, which is why the maser (microwave) preceded the laser (optical) by several years. Spontaneous emission into the lasing mode is also the noise floor that sets how narrow any laser can be, as shown below.

### Population Inversion: Why It Is Hard

Net amplification requires stimulated emission to beat absorption, which from the table above means $$N_2 > (g_2/g_1) N_1$$. That condition is called population inversion, and thermal equilibrium never provides it. Boltzmann statistics give

$$
\frac{N_2}{N_1} = \frac{g_2}{g_1}\exp\!\left(-\frac{E_2-E_1}{k_B T}\right)
$$

For the rubidium D2 photon energy of 1.59 eV at room temperature, $$(E_2-E_1)/k_BT \approx 62$$, so the excited state holds about $$10^{-27}$$ of the population. In thermal equilibrium, a medium at optical frequencies only absorbs. Inversion is a non-equilibrium state, sometimes called a "negative temperature" because it would need $$T < 0$$ to fit the Boltzmann expression.

**A strict two-level system cannot be inverted by optical pumping.** The field that pumps atoms up stimulates them back down at the same rate (up to degeneracy), so pumping harder only approaches transparency, $$N_2 = (g_2/g_1)N_1$$. Real lasers use three- or four-level schemes: the pump fills a state that decays into the upper laser level, and the lower laser level empties quickly.

A semiconductor diode sidesteps this. It has conduction and valence *bands* instead of discrete levels, and it is pumped by current instead of light. Electrons and holes are injected fast enough that each band reaches its own equilibrium, but the two bands are not in equilibrium with each other: each has its own quasi-Fermi level, $$E_{Fc}$$ and $$E_{Fv}$$. Gain at photon energy $$h\nu$$ requires the **Bernard–Duraffourg condition**:

$$
E_{Fc} - E_{Fv} > h\nu > E_g
$$

Below the current that meets this condition, the diode absorbs at its own wavelength; above it, the same structure amplifies.

### Gain

Light traveling through an inverted medium grows exponentially, the sign-flipped version of Beer–Lambert absorption:

$$
\frac{dI}{dz} = \gamma I \quad\Longrightarrow\quad I(z) = I(0)\,e^{\gamma z}, \qquad \gamma(\nu) = \Delta N\,\sigma(\nu)
$$

The gain coefficient $$\gamma$$ (cm⁻¹) is the inversion density $$\Delta N = N_2 - (g_2/g_1)N_1$$ times the **stimulated emission cross section** $$\sigma(\nu)$$. The cross section is fixed by the same physics as spontaneous emission: roughly $$\lambda^2/(2\pi)$$ times the fraction of the linewidth that is radiative.

Two corrections matter for a real diode:

* **Confinement factor.** The optical mode is larger than the thin active layer, so only a fraction $$\Gamma$$ of it overlaps the gain. What matters is the *modal* gain $$\Gamma\gamma$$, and $$\Gamma$$ is often well below 1.
* **Gain bandwidth.** A semiconductor's gain curve is tens of nanometers wide, roughly 10 THz at 780 nm, because it comes from a continuum of band states. About a hundred cavity modes fit under it at once, so an unaided diode tends to run multimode and hop between modes. This is why wavelength-selective feedback is essential.

### Threshold: Turning an Amplifier into an Oscillator

A gain medium alone is an amplifier; feedback makes it an oscillator. In one round trip of a cavity of length $$L$$, with mirror reflectivities $$R_1, R_2$$, modal gain $$\Gamma\gamma$$, and internal loss $$\alpha_i$$, the intensity is multiplied by

$$
R_1 R_2 \exp\!\left[2(\Gamma\gamma - \alpha_i)L\right]
$$

Oscillation begins when this factor reaches 1, gain exactly replacing loss. That defines the **threshold gain**:

$$
\Gamma\gamma_\text{th} = \alpha_i + \underbrace{\frac{1}{2L}\ln\!\frac{1}{R_1R_2}}_{\text{mirror loss }\alpha_m}
$$

A diode's cleaved facets need no coating: the index step from semiconductor ($$n \approx 3.5$$) to air gives $$R = \left(\frac{n-1}{n+1}\right)^2 \approx 31\%$$ by Fresnel reflection. For a 500 µm cavity that is a mirror loss of about 23 cm⁻¹, comparable to internal losses of about 10 cm⁻¹.

Threshold causes **gain clamping**, the kink you will see in the lab. Below threshold, more current means more carriers and more gain. Once gain reaches $$\gamma_\text{th}$$ it cannot rise further: any excess would grow the photon density exponentially, and those photons consume carriers faster than the current supplies them. Carrier density, and with it the gain, pins at the threshold value, and every extra electron becomes a photon in the lasing mode. So the light-versus-current curve is nearly flat below threshold and steeply linear above it.

### Cavity Modes, Photon Lifetime, and Q

The cavity supports only frequencies whose round trip is a whole number of wavelengths. Neighboring longitudinal modes are separated by the **free spectral range**

$$
\Delta\nu_\text{FSR} = \frac{c}{2 n_g L}
$$

using the group index $$n_g$$, because the material is dispersive. How long a photon survives before being absorbed or leaking out is the **photon lifetime**:

$$
\frac{1}{\tau_p} = \frac{c}{n_g}\left(\alpha_i + \alpha_m\right)
$$

It sets the cavity linewidth $$\Delta\nu_c = 1/(2\pi\tau_p)$$, the quality factor $$Q = \nu/\Delta\nu_c$$, and the finesse $$\mathcal{F} = \Delta\nu_\text{FSR}/\Delta\nu_c$$. For a 500 µm diode cavity ($$n_g \approx 3.6$$, $$\alpha_i \approx 10\ \text{cm}^{-1}$$, $$\alpha_m \approx 23\ \text{cm}^{-1}$$) and a 30 cm helium-neon tube with high-reflectivity mirrors:

| Quantity | Diode chip (500 µm) | HeNe tube (30 cm) |
| --- | --- | --- |
| Mode spacing $$\Delta\nu_\text{FSR}$$ | ~83 GHz | ~500 MHz |
| Photon lifetime $$\tau_p$$ | ~3.6 ps | ~180 ns |
| Cavity linewidth $$\Delta\nu_c$$ | ~44 GHz | ~1 MHz |
| Quality factor $$Q$$ | ~10⁴ | ~10⁸ |
| Finesse $$\mathcal{F}$$ | ~2 | ~several hundred |

A short cavity with 31% facets is a very leaky resonator. In exchange, the diode has enormous gain per unit length, enough to reach threshold in half a millimeter, and it tunes electrically. The photon-lifetime row matters most: laser linewidth depends on it *quadratically*.

### The Transverse Mode and the Beam You Actually Get

Longitudinal modes set the frequency; the transverse mode sets the beam shape. The active region is a waveguide roughly 1 µm × 3 µm, small enough to support only the fundamental transverse mode, so the beam is clean and single-lobed.

An aperture that small also diffracts hard. The far-field half-angle is about $$\theta \approx \lambda/\pi w_0$$, so the ~0.5 µm direction diverges by roughly 30° and the ~1.5 µm direction by roughly 10°. That matches the 8° × 32° divergence quoted for this diode: the beam is elliptical because of the waveguide, not misalignment. Module 4 deals with collimating and mode-matching it.

### Dynamics: Rate Equations and Relaxation Oscillations

The carrier density $$N$$ and photon density $$S$$ are coupled, since carriers create photons and photons consume carriers:

$$
\frac{dN}{dt} = \frac{I}{qV} - \frac{N}{\tau_n} - v_g\,g(N)\,S, \qquad
\frac{dS}{dt} = \Gamma v_g\,g(N)\,S - \frac{S}{\tau_p} + \Gamma\beta\frac{N}{\tau_n}
$$

The terms are injection, spontaneous carrier decay, and stimulated recombination; then modal gain, cavity loss, and the small fraction $$\beta$$ of spontaneous emission that lands in the lasing mode (the seed that starts oscillation, and the noise that limits linewidth). Above threshold, the steady state pins $$g(N)$$ at the loss: gain clamping.

They also predict a resonance. Disturbed, carriers and photons trade energy back and forth at the **relaxation oscillation frequency**, of order gigahertz in a diode, set by the two lifetimes and how far above threshold the laser runs. The diode's response to current modulation is flat only up to this resonance, which matters when Module 3 closes a feedback loop through the current.

## What Makes A Laser Narrow?

The width of a laser line traces back to the one process that cannot be engineered away: spontaneous emission into the lasing mode. Each such photon adds a small random phase to the circulating field. Accumulated, these make the phase random-walk, and a diffusing phase means a frequency that is not perfectly sharp. The result is the **Schawlow–Townes limit**:

$$
\Delta\nu_\text{ST} \;\sim\; \frac{2\pi h\nu\,(\Delta\nu_c)^2}{P_\text{out}}\,n_\text{sp}
$$

where $$n_\text{sp} \ge 1$$ is the spontaneous emission factor, near 1 for a fully inverted medium. Prefactor conventions vary; the scaling is what matters:

* **Linewidth falls as $$1/P_\text{out}$$.** With more photons in the mode, each random kick moves the total phase less.
* **Linewidth scales as $$(\Delta\nu_c)^2$$, so as $$1/\tau_p^2$$.** Doubling the photon lifetime narrows the line fourfold. Every narrowing technique in this course (the on-chip Bragg grating, an external cavity, locking to an atomic reference in Module 3) buys effective photon lifetime or frequency discrimination.

Semiconductor lasers pay an extra penalty. Carrier density changes both the gain *and* the refractive index, so each spontaneous emission event that disturbs the photon number also shifts the index, and with it the phase. **Henry's linewidth enhancement factor** $$\alpha_H$$, the ratio of index change to gain change, measures this coupling and multiplies the linewidth:

$$
\Delta\nu = \Delta\nu_\text{ST}\left(1 + \alpha_H^2\right)
$$

Typical values are $$\alpha_H \approx 2$$–$$6$$, broadening the line 5 to 37 times beyond the Schawlow–Townes floor; a HeNe has $$\alpha_H \approx 0$$. Between its low Q and this factor, a bare Fabry–Perot diode runs tens of megahertz wide, wider than the rubidium features it must resolve.

The Bragg grating fixes this. A DBR's grating reflects only wavelengths near $$\lambda \approx 2n_\text{eff}\Lambda$$, where $$\Lambda$$ is the grating period. It buys three things:

* **Single-mode selection.** Of the ~100 modes under the gain curve, only the one inside the grating's narrow reflection band gets strong feedback, giving single-frequency output with typically 30–40 dB of side-mode suppression.
* **Longer effective cavity.** Light penetrates some depth into the grating before turning around, so the cavity acts longer than the gain section, raising $$\tau_p$$, a quadratic lever on linewidth.
* **Dispersive feedback.** Near the Bragg condition the reflection phase varies steeply with frequency, which resists frequency excursions.

The result is about 1 MHz or better, versus tens of megahertz for a bare diode, and well inside rubidium's 6 MHz natural linewidth. An external-cavity laser (ECL) reaches ~100 kHz with a centimeter-scale cavity, at the cost of alignment and mechanical and acoustic sensitivity. The DBR gives up some linewidth for a monolithic device with nothing to align.

<docs-figure name="dbr-feedback" caption="The on-chip Bragg grating gives wavelength-selective feedback and narrows the output spectrum."></docs-figure>

## Cavity Modes and Feedback Selection

The resonance condition $$m\lambda = 2nL$$ explains how this laser tunes. Nothing moves the facets; current and temperature change the refractive index and, slightly, the length. Since the mode frequencies depend on $$nL$$, either one drags the whole comb of modes across the spectrum.

Three things move as you tune, at different rates:

* the **cavity modes**, spaced by the free spectral range, dragged by changes in $$nL$$;
* the **gain curve**, whose peak follows the semiconductor bandgap and shifts mainly with temperature;
* the **Bragg reflection peak**, set by $$\lambda \approx 2n_\text{eff}\Lambda$$ — fixed by the fabricated grating period $$\Lambda$$, and moving only through the index $$n_\text{eff}$$.

Clean single-mode operation needs all three to overlap: a cavity mode inside the grating's reflection band, near enough the gain peak to win. As they drift apart, a neighboring mode takes over and the laser hops. That is why tuning is piecewise-continuous rather than smooth.

<dbr-mode-explorer></dbr-mode-explorer>

## Current Tuning

More current raises the optical power, but it also changes the carrier density and heats the diode. Both shift the refractive index, and so the frequency.

Current is not just a frequency knob: it also changes power, mode stability, and noise, and too much damages the diode. Always respect the current limit in the hardware documentation.

Current tuning is fast. At low frequencies it works mostly by heating; at higher frequencies the heat cannot follow and faster carrier effects dominate. That is why the same input serves both for slow tuning and for the small, fast modulation of Module 3.

## Temperature Tuning

Temperature changes the bandgap, the refractive index, and the cavity length. It tunes more slowly than current but over a larger range: a fraction of a degree moves the wavelength by many atomic linewidths.

The controller may report a settled temperature before the diode is thermally stable. Wait for the output to settle before deciding whether a feature is real.

Temperature also moves the gain curve. If its peak drifts away from the grating-selected mode, power and mode stability change even at a steady setpoint, so a tuning map should record power and stability, not only wavelength.

## Mode Hops

As current or temperature changes, the favored cavity mode eventually jumps: a mode hop. On a wavemeter or a spectroscopy trace it appears as a sudden discontinuity, not a smooth drift.

A good operating point is not merely "near 780 nm". It is one where the laser scans continuously across the rubidium D2 features and can be held near a chosen transition. Module 2's spectroscopy needs exactly that: a hop in the middle of the rubidium spectrum makes the trace look broken or misleading.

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

* Anthony E. Siegman, *Lasers* (University Science Books, 1986) — the standard graduate reference for everything in the "What Is A Laser?" section above. Chapters 1–4 cover the Einstein processes and atomic rate equations, 7 and 10–13 cover gain, pumping, threshold, and oscillation dynamics, 11 and 14–16 cover resonators, photon lifetime, and cavity Q, and 24–25 cover the Schawlow–Townes linewidth limit.
* C. H. Henry, "Theory of the linewidth of semiconductor lasers," *IEEE Journal of Quantum Electronics* **18**, 259 (1982) — the origin of the $$(1 + \alpha_H^2)$$ linewidth enhancement factor.

## The Lab

**[Open the Lab &#8594;](lab.md)**
