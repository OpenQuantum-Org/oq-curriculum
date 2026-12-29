# 6 - Beam-Shaping and Polarization Control

The fiber from Module 4 feeds a beam-launch rig that makes the six MOT beams. This module measures and adjusts them (size, power, balance, and circular polarization) and checks the magnetic coils, leaving a system ready to trap atoms in Module 7.

## Isolator and Signal Chain

**Light reflected back into the laser disturbs it.** A diode laser is an amplifier with feedback (Module 1), so stray light returning into it acts as unwanted extra feedback and can make it hop or broaden. An **optical isolator** lets light pass forward and blocks it coming back; OpenQuantum's two-stage isolator cuts the returning light by about 60 dB, a factor of a million.

**The control box splits the detector signal in two.** The photodetector feeds a **bias-tee**, which separates the slowly changing part of the signal (the absorption trace of Module 2) from the fast part at the 3 MHz modulation (which the lock-in of Module 3 turns into the error signal). The fast part is amplified before it reaches the Red Pitaya.

## The Monolithic Beam Launch

**You check the input, not six beam paths.** The launch rig is a single machined block that already splits and points the six beams. That makes alignment simple, but it also means mistakes made earlier, such as poor fiber coupling, wrong input polarization, low power, a bad lock, or a clipped beam, show up later as MOT problems. So the work here is measuring what arrives.

## Why Beam Size Matters

**What the atoms respond to is intensity, not power.** An atom scatters light according to how much power falls on each square centimeter around it. Module 0 measured that against the transition's **saturation intensity**, $$I_\text{sat}$$, with the saturation parameter

$$
s = \frac{I}{I_\text{sat}}
$$

For rubidium-85's cooling transition (F=3 &#8594; F'=4) driven with circular light, $$I_\text{sat} = 1.67\text{ mW/cm}^2$$.

**Spreading the same power over a wider beam lowers the intensity fast.** A laser beam is brightest at its center and fades toward the edge in a Gaussian bell. Its size is given by the radius $$w$$ where the intensity has fallen to $$1/e^2$$ (about 14%) of the peak. The power $$P$$ is spread over an area that grows as $$w^2$$, so the peak intensity is

$$
I_0 = \frac{2P}{\pi w^2}
$$

The factor 2 comes from the bell's shape: the peak is twice the average over a circle of radius $$w$$. For example, 5 mW in a beam of radius 5 mm gives $$I_0 = 2 \times 5/(\pi \times 0.5^2) \approx 13$$ mW/cm², so $$s \approx 8$$. Doubling the radius to 10 mm cuts that by four, to $$s \approx 2$$. So check whether a quoted size is a radius, a diameter, or a full width at half maximum: mixing them up gives a factor-of-four error.

<saturation-calculator></saturation-calculator>

**There is a balance, not a maximum.** A small beam is intense but traps atoms from only a small region and is unforgiving to align. A large beam captures from a big volume, but with limited power its intensity drops and the atoms scatter too little. Too much intensity also causes problems: the line broadens (Module 0) and small differences between beams push the cloud sideways. The goal is six balanced beams that capture reliably.

**Only correctly circular light counts.** The trap works by driving one particular transition with circular light (below). Any light in the wrong polarization drives a different transition, so an elliptical beam pushes more weakly than its measured power suggests.

## Beam Size Along the Beam

**A beam stays nearly the same size for a distance set by its waist.** No beam is perfectly parallel: diffraction makes it spread. The narrowest point is the **waist**, $$w_0$$, and the beam stays within $$\sqrt2$$ of that size for the **Rayleigh range**,

$$
z_R = \frac{\pi w_0^2}{\lambda}
$$

A wide waist spreads slowly: for $$w_0 = 5$$ mm at 780 nm, $$z_R$$ is about 100 m, so a MOT beam is effectively parallel across the cell. A narrow waist spreads quickly, which is why the fiber's 5 µm mode must be widened.

**Two lenses change a beam's size.** A short lens followed by a longer one, spaced by the sum of their focal lengths, makes a telescope that widens a parallel beam by the ratio of the focal lengths. Measure the result rather than trusting a lens label.

<docs-figure name="beam-expander" caption="A two-lens telescope changes the beam diameter and divergence."></docs-figure>

## Circular Polarization

**Handedness only means something relative to the beam's direction.** Circular light's field turns either clockwise or counterclockwise, but which one depends on whether you look along the beam or toward it. So each beam's handedness is stated relative to its own direction of travel. A mirror reverses the direction of travel while the field keeps turning the same way in space, so it reverses the handedness. Never say "this is σ⁺" without the beam's direction.

<docs-figure name="circular-handedness" caption="Handedness is defined relative to each beam's direction."></docs-figure>

**A rotating polarizer shows whether a beam is circular.** Circular light has a field that points equally in every direction over a cycle, so a polarizer passes the same power at every angle. Linear light passes fully at one angle and not at all 90° away. Rotate a polarizer in the beam: nearly constant power means circular; a strong rise and fall means some linear or elliptical light remains.

## Matching Field Polarity

**The trap needs each beam's handedness to match the magnetic field's direction.** Module 7 explains the mechanism: the coils make a field that is zero at the center and grows outward, and an atom displaced from the center is pushed back only if the beam facing it has the right handedness for the field's direction there. Reverse the coil current and the field flips, so every beam then has the wrong handedness and pushes atoms outward instead.

**Bright glow is not proof of a trap.** Rubidium vapor glows wherever the beams cross it. A real MOT is a small, bright spot at the field's zero, and it responds strongly to coil current, detuning, repump, and polarization.

<polarity-match-explorer></polarity-match-explorer>

**Near the center the field grows in proportion to distance.** Along each axis,

$$
B_i \approx b_i x_i
$$

where $$b_i$$ is the gradient along that axis. Because the field has no sources or sinks ($$\nabla\cdot B=0$$), the three gradients must add to zero: with equal radial gradients, the axial one is twice as large and opposite in sign (Module 7).

## Coil Winding and Field Target

**Both coils must be the same, wound in opposite senses.** OpenQuantum's coils are wound in-house: **100 turns of 22 AWG polyimide-insulated magnet wire per coil**, connected in series in the anti-Helmholtz sense: current running from + to &#8722; flows counterclockwise in both coils as viewed from the atoms. Matched coils put the field's zero at the center. If their resistances differ by more than 200 m&#937;, one has a winding error, uneven turns, or a broken strand; fix it before mounting.

**The target is 10&#8211;15 G/cm at about 1 A.**

**Check the wiring with a compass before anything else.** In the anti-Helmholtz arrangement, the field along the coil axis points toward the center from both sides (or away from it on both), so a compass moved along the axis flips as it passes through the center. If the needle points the same way on both sides, the coils are wired Helmholtz: the field is uniform at the center, with no zero, and will not trap.

<docs-figure name="coil-compass"></docs-figure>

## Review Questions

1. How does beam size affect the saturation parameter at fixed power?
2. Why is a larger beam not always better?
3. Why must circular polarization handedness be defined relative to the direction of travel?
4. What changes when the anti-Helmholtz coil polarity is reversed?
5. Why can beam power alone be a misleading measure of how well a beam will drive the cooling transition?

## The Lab

The endpoint is a characterized MOT optical system: six beams with measured sizes, powers, and saturation parameters, verified circular polarization, confirmed anti-Helmholtz coils, and a written prediction of the search ranges Module 7 starts from.

**[Open the Lab &#8594;](lab.md)**
