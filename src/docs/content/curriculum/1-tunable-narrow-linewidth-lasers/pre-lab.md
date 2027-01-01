# Pre-Lab - Tunable, Narrow-Linewidth Lasers

## Why This Matters

A magneto-optical trap only works when the laser frequency is close to an atomic resonance and remains close while the experiment runs. A generic laser diode can produce plenty of optical power near 780 nm, but its free-running spectrum is usually too broad, too unstable, and too poorly controlled for laser cooling.

A distributed-Bragg-reflector (DBR) laser solves this by building wavelength-selective feedback into the laser chip. One mirror of its resonator is a Bragg grating: a periodic pattern etched into the semiconductor that reflects only a narrow band of wavelengths. In this course the DBR laser is a ready-to-use unit with its own current and temperature controller, so students adjust diode current and temperature, and there is no external cavity, separate grating, or piezo to align. The physics is the same as in any laser. The gain section emits light, a resonator selects which optical frequencies survive, and feedback narrows the output spectrum.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-01-LASING-CHAIN</code><span>Stimulated emission, resonator feedback, and the buildup of directional narrowband light.</span></div>

## What Makes A Laser Narrow?

Laser light is produced by stimulated emission. If one photon stimulates an excited atom or semiconductor carrier to emit another photon, the emitted photon has the same frequency, phase, direction, and polarization as the first. A resonator reinforces light that matches one of its allowed optical modes and suppresses light that does not.

In the DBR laser the wavelength-selective feedback comes from the Bragg grating. The period of the grating sets the wavelength it reflects, called the Bragg wavelength, so only a narrow range of wavelengths is fed back efficiently. That selected wavelength receives more gain and dominates the output. The result is a laser whose linewidth is much narrower than an ordinary LED or poorly controlled diode.

Linewidth matters because rubidium transitions are narrow. The natural linewidth of the D2 transition is only a few megahertz. Laser cooling does not require an infinitely narrow laser, but it does require the laser frequency to be well controlled on the scale of atomic linewidths and detunings.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-01-DBR-FEEDBACK</code><span>DBR laser chip showing the gain section, the Bragg grating in the same chip, output beam, and narrowed spectrum.</span></div>

## Cavity Modes and Feedback Selection

A laser cavity supports resonant optical modes. A simplified resonance condition is

$$
m\lambda = 2nL
$$

where $$m$$ is an integer mode number, $$\lambda$$ is wavelength, $$n$$ is refractive index, and $$L$$ is cavity length. In a DBR laser, the whole cavity lies inside the chip, with the Bragg grating acting as one of its mirrors. Changing temperature or current changes the refractive index and effective length, so it shifts the mode frequencies. Temperature also shifts the Bragg wavelength, because the grating is part of the same chip.

The gain curve of the diode is broad compared with an atomic transition. The wavelength-selective feedback narrows the competition by favoring one region of the gain curve. Good single-mode operation occurs when the gain peak, cavity mode, and feedback-selected wavelength overlap. Mode hops happen when another mode becomes more favorable.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-01-MODE-COMPETITION</code><span>Gain envelope, cavity modes, and feedback peak moving relative to each other until a different mode wins.</span></div>

## Current Tuning

Changing diode current changes several things at once. More current usually increases optical power, but it also changes carrier density and heating inside the diode. Those changes alter the refractive index and effective cavity length, which shifts the laser frequency.

Current tuning is useful because it can be relatively fast. It is also dangerous to treat current as just a frequency knob. Too much current can damage the diode, and current changes can also change power, mode stability, and noise. Students should always respect the current limit set by the instructor or hardware documentation.

Current tuning often has a small-signal frequency response that is useful for modulation and locking. At low frequencies, current changes heat the diode as well as changing carrier density. At higher frequencies, the thermal part cannot follow as strongly, and the response can be dominated by faster electronic and refractive-index effects. This is one reason the same current input can be used both for slow tuning and for the frequency sweep and lock feedback in Module 3.

## Temperature Tuning

Changing the laser temperature changes the semiconductor bandgap, refractive index, and cavity length. Temperature tuning is slower than current tuning, but it provides a larger coarse tuning range. A small temperature change can move the wavelength significantly over time.

Temperature tuning also introduces patience into the experiment. A setpoint change may appear to settle electronically before the optical module is fully thermally stable. When recording tuning behavior, wait for the output to settle before deciding whether a feature is real.

Temperature also shifts the gain curve. If the gain maximum moves away from the feedback-selected mode, output power and mode stability can change even when the controller reports a stable temperature. A practical tuning map should therefore record optical power and stability, not only wavelength.

## Mode Hops

The laser does not tune smoothly forever. As current or temperature changes, the preferred cavity mode can jump. This is called a mode hop. On a wavemeter, spectrometer, or spectroscopy signal, a mode hop appears as a sudden discontinuity rather than a smooth drift.

For later modules, students should learn to identify stable operating regions. A good operating point is not merely "near 780 nm"; it is a point where the laser can be scanned across spectroscopy features and then held near a chosen transition.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-01-CURRENT-TEMP-TUNING</code><span>Frequency and power response to current and temperature, including smooth tuning regions and a mode hop.</span></div>

## What The Next Module Needs

Saturated absorption spectroscopy needs a laser that can be scanned across the rubidium D2 features without repeatedly hopping away. The scan does not have to be perfectly linear, but it must be slow and continuous enough that broad absorption can be found and narrow saturated absorption features can be resolved. If the laser mode hops in the middle of the rubidium spectrum, the spectroscopy trace may look broken or misleading.

## Pre-Lab Questions

1. Why is a narrow-linewidth laser useful for laser cooling even though the atom has a finite natural linewidth?
2. Why can diode current change both optical power and optical frequency?
3. Why is temperature tuning usually slower than current tuning?
4. What would a mode hop look like in a scan across an atomic resonance?
5. What safety rules must be satisfied before the laser is powered?
