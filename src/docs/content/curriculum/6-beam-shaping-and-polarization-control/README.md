# 6 - Beam-Shaping and Polarization Control

The fiber from Module 4 feeds a monolithic beam-launch rig, which produces the six MOT beams. This module measures and adjusts them (waists, powers, balance, circular polarization) and checks the anti-Helmholtz coils, leaving a system ready to trap in Module 7.

## Isolator and Signal Chain

An **optical isolator**, after spectroscopy and locking, protects the locked laser from back-reflections; OpenQuantum's dual-stage isolator gives about 60 dB. The **control-box signal chain** links optics and electronics: the photodetector feeds a bias-tee, which splits a DC path (the slow absorption signal) from an AC path (through an RF amplifier, carrying the modulation used for the error signal), and the modulation output returns to the laser board.

## The Monolithic Beam Launch

You do not build six free-space beam paths. You feed a designed launch rig and check that the incoming light has the right power, mode, polarization, and frequency. That simplifies alignment, but it means upstream mistakes (poor fiber coupling, wrong input polarization, low power, a bad lock, clipping) show up later as MOT problems.

## Why Beam Waist Matters

The MOT force depends on intensity, detuning, field gradient, and polarization. A Gaussian beam's peak intensity scales as $$1/w^2$$, so a small change in waist changes the saturation parameter a lot:

$$
s = \frac{I}{I_\text{sat}}
$$

where $$I_\text{sat}$$ is the transition's saturation intensity. Too low and scattering is weak; too high and power broadening and imbalance matter. The goal is balanced beams that capture reliably, not maximum intensity.

For the rubidium-85 cooling transition (F=3 &#8594; F'=4) with &#963;&#8314; light, $$I_\text{sat} = 1.67\text{ mW/cm}^2$$. Only correctly circular light drives the force efficiently, so an elliptical beam is effectively weaker than its measured power suggests.

<saturation-calculator></saturation-calculator>

For a Gaussian beam with power $$P$$ and 1/e² radius $$w$$, the peak intensity is

$$
I_0 = \frac{2P}{\pi w^2}.
$$

A factor of two error in radius is a factor of four in intensity, so note whether a quoted size is a radius, a diameter, a FWHM, or a 1/e² diameter.

## Gaussian Beams and Beam Size

What matters is the beam size at the atom cloud. Too small, and the capture volume shrinks and alignment becomes unforgiving; too large for the available power, and the intensity is too low. Measure the waist rather than trusting a lens label.

<docs-figure name="beam-expander" caption="A two-lens telescope changes the beam diameter and divergence."></docs-figure>

The Rayleigh range is

$$
z_R = \frac{\pi w_0^2}{\lambda},
$$

where $$w_0$$ is the waist radius. Within $$z_R$$ the beam size barely changes; MOT beams should be large and collimated across the trapping region.

## Circular Polarization

The MOT force relies on selection rules, so it needs circular polarization, with handedness defined relative to each beam's direction. Reflections reverse it. Never say "this is σ⁺" without the propagation direction and the field convention.

<docs-figure name="circular-handedness" caption="Handedness is defined relative to each beam's direction."></docs-figure>

To check a beam is circular, rotate a linear analyzer in it: the transmitted power should stay nearly constant. A strong sinusoidal variation means residual linear or elliptical polarization.

## Matching Field Polarity

The anti-Helmholtz coils make a quadrupole field, and reversing their current reverses its gradient. For a given polarity, each beam needs the handedness that pushes displaced atoms toward the center; get either wrong and the MOT anti-traps.

Bright vapor fluorescence does not prove a trapping force. A real MOT is localized at the field zero and responds strongly to coil current, detuning, repump, and polarization.

<polarity-match-explorer></polarity-match-explorer>

The anti-Helmholtz field is approximately linear near the trap center:

$$
B_i \approx b_i x_i,
$$

where $$b_i$$ is the gradient along each axis. Because $$\nabla\cdot B=0$$, the axial gradient is twice the radial one and opposite in sign (Module 7).

## Coil Winding and Field Target

OpenQuantum's coils are wound in-house: **100 turns of 22 AWG polyimide-insulated magnet wire per coil**, in series in the anti-Helmholtz sense (conventional current + &#8594; &#8722; counter-clockwise in both coils, viewed from the atoms). The two coils must match: a DC resistance difference over 200 m&#937; means a winding error, uneven turns, or a broken wire, to fix before mounting.

The gradient target is **10&#8211;15 G/cm**, at about 1 A. Before trusting any polarity result, move a small compass along the coil axis through the cell center. In anti-Helmholtz the axial field points toward the center from both sides (or away on both), so the needle flips as it passes through. If it points the same way on both sides, the coils are wired Helmholtz and will not trap.

## Review Questions

1. How does beam waist affect saturation parameter at fixed power?
2. Why is a larger beam not always better?
3. Why must circular polarization handedness be defined relative to propagation direction?
4. What changes when anti-Helmholtz coil polarity is reversed?
5. Why can beam power alone be a misleading measure of how well a beam will drive the cooling transition?

## The Lab

The endpoint is a characterized MOT optical system: six beams with measured waists, powers, and saturation parameters, verified circular polarization, confirmed anti-Helmholtz coils, and a written prediction of the search ranges Module 7 starts from.

**[Open the Lab &#8594;](lab.md)**
