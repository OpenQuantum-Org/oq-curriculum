# 4 - Fiber Coupling and Polarization Control

The locked laser sits on one part of the table and the MOT on another. OpenQuantum carries the light between them through an optical fiber, which also cleans up the beam and keeps its polarization fixed. This module explains why coupling into that fiber is hard, and how to do it.

<docs-figure name="gaussian-mode-match" caption="Matching the incoming beam's waist to the fiber mode."></docs-figure>

## How a Fiber Guides Light

**Light that meets a boundary at a shallow angle is reflected completely.** Light slows down in glass by a factor $$n$$, the refractive index. Passing from a higher index into a lower one, it bends away from the boundary's perpendicular, and past a certain shallow angle it cannot get out at all: it is reflected entirely. This is **total internal reflection**.

**A fiber is a glass core inside glass of slightly lower index.** Light traveling nearly along the core keeps hitting the boundary at a shallow angle, so it is reflected back in each time and follows the fiber around bends. Light entering at too steep an angle leaks out. The steepest angle that still stays in sets the fiber's acceptance cone, measured by its **numerical aperture**:

$$
\text{NA} = \sqrt{n_\text{core}^2 - n_\text{clad}^2}
$$

so light must arrive within an angle of about $$\arcsin(\text{NA})$$ of the axis.

<docs-figure name="fiber-guiding"></docs-figure>

## Why Single-Mode Fiber

**A narrow core allows only one pattern of light.** Light in the core is a wave, and it can travel down the fiber only in patterns that fit across the core, the way only whole numbers of wavelengths fit in Module 1's cavity. A wide core fits many patterns, called **modes**; a narrow one fits fewer; below a certain size it fits exactly one. How many fit is measured by the **V-number**,

$$
V = \frac{2\pi a}{\lambda}\,\text{NA}
$$

which compares the core radius $$a$$ with the wavelength. Below $$V = 2.405$$ (the exact value comes from solving for the mode shapes) only one mode fits, and its profile is very nearly a Gaussian bell.

At 780 nm that takes a core only about 4.5 µm across: with $$a = 2.25$$ µm and NA ≈ 0.13, $$V = 2\pi \times 2.25/0.78 \times 0.13 \approx 2.36$$, just under the limit. A multimode fiber with a 50 µm core and NA 0.2 has $$V \approx 40$$. The number of modes grows as about $$V^2/2$$, so it carries about 800, and its output is a speckle pattern that changes when you touch the fiber.

**One mode makes the fiber a filter.** Because only one pattern can travel:

* only the part of the input light that matches it is carried; the rest leaks out in the first few centimeters;
* so the output is always the same clean Gaussian beam, and misalignment costs power, not beam quality;
* and the output points wherever the fiber's end points, however the laser drifts.

**One mode also makes coupling hard.** The mode is about 5 µm across, so the focused beam must land on a target a few micrometers wide, at the right angle and with the right size. A beam that looks aligned by eye can couple almost nothing.

## Polarization

**Polarization is the direction the electric field shakes.** Light's field oscillates across the beam. If it shakes along one fixed line, the light is **linearly** polarized. If it turns in a circle, at constant strength, it is **circularly** polarized; anything in between is elliptical.

**Any polarization can be split into two perpendicular parts.** A field at angle $$\theta$$ to some axis is the sum of a part $$E\cos\theta$$ along the axis and $$E\sin\theta$$ across it. Every polarization optic works by treating those two parts differently.

**A waveplate delays one part.** A waveplate is a crystal in which light polarized along one axis, the **slow axis**, travels slightly slower than light along the other, the **fast axis**. After the plate, one part lags the other:

* **Half-wave plate.** A delay of half a cycle flips the sign of one part. A field at $$+\theta$$ to the axis comes out at $$-\theta$$, its mirror image: the polarization has turned by $$2\theta$$. Rotating the plate therefore rotates linear polarization to any angle.
* **Quarter-wave plate.** A delay of a quarter cycle puts the two parts out of step: one peaks while the other passes zero. With equal parts, input at 45°, the field's tip traces a circle: circular polarization.

<docs-figure name="waveplate-flip"></docs-figure>

**A mirror reverses circular handedness.** Handedness is defined looking along the beam, and a mirror reverses the beam's direction while the field keeps turning the same way in space. So polarization diagrams need arrows showing which way the beam goes.

## Beam Splitters and Power Control

**A polarizing beam splitter (PBS) separates the two parts.** It transmits light polarized along its axis and reflects the perpendicular part. For linear input at angle $$\theta$$ to the axis, the transmitted field is $$E\cos\theta$$, and since power goes as the field squared,

$$
P = P_0 \cos^2 \theta
$$

**So a half-wave plate before a PBS is a power dial.** Rotating the plate rotates $$\theta$$, which moves power smoothly between the two outputs without touching the laser.

<docs-figure name="pbs-waveplate-power" caption="A half-wave plate before a PBS sets the power in each output."></docs-figure>

A little leakage through the wrong port is normal. Much more points to dirty optics, stressed glass, a wrong waveplate angle, or a poorly collimated beam.

## Polarization-Maintaining Fiber

**Ordinary fiber scrambles polarization.** In a round, unstressed core, the two polarizations travel at exactly the same speed. Nothing distinguishes them, so any small bend, twist, or temperature change moves light freely between them, and the output polarization wanders.

**PM fiber makes the two polarizations travel at different speeds.** Two **strain rods**, made of glass that shrinks more on cooling than the fiber's silica, run alongside the core. As the hot fiber cools after drawing, the rods try to shrink more than the glass around them and cannot, so they squeeze the core along one direction. Squeezed glass has a slightly different index for light polarized along the squeeze than across it. The fiber now has a **slow axis** and a **fast axis**, like a waveplate miles long.

**Different speeds protect the polarization.** The two polarizations slip one full cycle relative to each other every **beat length**,

$$
L_B = \frac{\lambda}{\Delta n}
$$

where $$\Delta n$$ is their index difference. With $$\Delta n \approx 4 \times 10^{-4}$$, that is about 2 mm at 780 nm. To move light from one polarization to the other, a disturbance must keep in step with that slip, changing over millimeters. Bends and temperature changes vary over centimeters or more, so they cannot, and light launched on one axis stays on it.

**Light between the axes is not protected.** Launched at angle $$\theta$$ to the slow axis, the light splits into two parts, $$\cos^2\theta$$ of the power on one axis and $$\sin^2\theta$$ on the other. The two travel at different speeds, so their relative timing drifts with temperature and handling, and the output polarization wanders through elliptical states.

**The error is easy to miss.** A polarizer after the fiber passes at most the main part and at least the small one, so the ratio of maximum to minimum power, the **extinction ratio**, is

$$
\text{ER} = 10\log_{10}\frac{P_\text{max}}{P_\text{min}} = 10\log_{10}\frac{\cos^2\theta}{\sin^2\theta} = -20\log_{10}(\tan\theta)\ \text{dB}
$$

A 1° launch error still sends 99.97% of the power onto the main axis, so a power meter shows nothing wrong, yet it caps the extinction ratio at about 35 dB; 2° gives 29 dB and 5° about 21 dB. Only a polarizer shows it.

<docs-figure name="pm-fiber-axes" caption="Launching on one axis versus splitting between both."></docs-figure>

**So align by measuring extinction.** Launch linear polarization, rotate it while watching the output through a polarizer, and maximize the extinction ratio. The connector key holds the slow axis at a known angle, which makes the launch repeatable, but the measurement decides. If the extinction ratio changes when you move the fiber gently, the launch is off-axis or the fiber is stressed.

## Mode Matching

**Coupling efficiency is how well the incoming beam matches the fiber's one mode.** Six things must be right:

* the position at the fiber face;
* the angle into the fiber;
* the size of the focused spot;
* where along the beam the spot is smallest;
* the polarization, for PM fiber;
* clean optics and connector faces.

<docs-figure name="fiber-alignment-parameters" caption="Position, angle, waist size, and waist location errors."></docs-figure>

Lenses set the spot's size and location; steering mirrors upstream set its position and angle.

## Beam Walking: Why Two Mirrors

**Four things must be set, so it takes two mirrors.** With the spot size fixed, the beam's horizontal and vertical **position** at the fiber and its horizontal and vertical **angle** must all be right. A mirror mount has two knobs, so two mirrors give four knobs for four unknowns.

**One mirror cannot set position and angle separately.** Tilting a mirror pivots the beam about a point on its surface, changing the position and the angle at the fiber together, in a fixed ratio. Two mirrors at different distances break that link: the near mirror mostly changes the angle at the fiber, the far one mostly the position. The coupling lens then swaps the two: where the spot lands follows the beam's angle at the lens, and the angle it enters at follows the beam's position there.

<beam-walking-explorer></beam-walking-explorer>

### Why One Knob at a Time Fails

**The coupling peak is a narrow diagonal ridge.** A beam that is off-center but tilted back toward the core still couples fairly well, because the two errors partly cancel. So high coupling lies along a long, thin ridge running diagonally across the knobs, not at a round hilltop.

**Each knob alone only finds the ridge's crest.** Peaking one mirror climbs to the top of a cross-section through the ridge. At that point every knob reads as optimal, since turning any one alone lowers the power, while the true maximum lies far along the ridge.

### The Walk

**Moving two knobs as a pair travels along the ridge:**

1. Peak the coupled power using the second mirror alone. Note the value.
2. Turn one axis of the **first** mirror a small amount. The power drops.
3. Recover the peak using the **same axis** of the second mirror.
4. If the new peak is higher than the old one, you walked the right way: repeat step 2 in the same direction. If lower, walk the other way.
5. When that axis stops improving, repeat for the other axis, and shrink the steps as you converge.

Each pair keeps the beam near the core while turning its angle, the diagonal move single knobs cannot make. The rule: **your number should always be going up.** When it plateaus, walk the other axis, or revisit the collimation and spot size.

**Before first light, send a visible laser backward through the fiber.** A visual fault locator does this: its beam leaves the coupler along exactly the path your beam must follow in. Overlapping the two gets you to first light, the hardest step; from there the walk takes over.

## Two-Lens Diode-to-Fiber Coupling in OpenQuantum

**OpenQuantum uses two lenses: one to catch the diode's light, one to focus it into the fiber.** CM230 sits near the diode and CM240 near the fiber port.

**The first lens must be short and close.** The diode's light spreads fast, at roughly 8° × 32° (Module 1). A lens placed one focal length from it turns the spreading light into a parallel beam. A short focal length, about 4.5 mm, keeps the lens close enough to catch the wide spread and keeps the parallel beam a few millimeters across, small enough for standard optics.

**The second lens sets the spot size.** A lens focusing a parallel beam of radius $$w$$ cannot make a spot smaller than diffraction allows, about

$$
w_0' \approx \frac{f\lambda}{\pi w}
$$

so a longer focal length gives a larger spot. CM240's 8.0 mm makes the spot match the fiber's mode.

**Both are aspheric.** A lens with ordinary spherical surfaces focuses the outer part of a wide beam slightly closer than the center, smearing the spot. An asphere's surface is shaped to bring them all to one point, but only at the right distance: a misplaced collimating lens gives a visibly non-Gaussian beam.

**A sanity check on the best possible coupling.** Together, the two lenses image the diode's emitting spot onto the fiber, magnified by the ratio of their focal lengths:

$$
M \approx \frac{8.0\text{ mm}}{4.5\text{ mm}} \approx 1.8
$$

The diode's spot is about 0.5 µm × 1.5 µm in radius, so its image is about 0.9 µm × 2.7 µm, against a fiber mode about 2.5 µm in radius. The long side matches; the short side is too small. For two Gaussian bells of radii $$w_i$$ and $$w_f$$, the fraction that couples along one direction is $$2w_iw_f/(w_i^2 + w_f^2)$$, and the two directions multiply: about 64% before any aberration, misalignment, or reflection loss. Against that ceiling, OpenQuantum's target of about 53% is a good result.

*(These focal lengths are for the C230/C240 asphere family; check the exact part on your bill of materials, which sets the coating and mount.)*

## Review Questions

1. Why does a single-mode fiber reject most misaligned beams, and what does it do to the beam that *does* get through?
2. A fiber has $$V = 2.3$$ at 780 nm. What happens to its mode structure if the same fiber is used at 500 nm?
3. Why does an ordinary single-mode fiber fail to preserve polarization, and how do strain rods fix it?
4. A PM fiber is launched 2° off its slow axis. Why is this nearly invisible on a power meter but obvious on a polarizer?
5. What does a half-wave plate do to linear polarization, and why can a PBS plus half-wave plate control power?
6. Why is one steering mirror geometrically insufficient to couple into a fiber?
7. Every knob is at a local maximum but the coupling is poor. What is going on, and what do you do about it?

## The Lab

The endpoint is usable power out of a PM fiber, with a measured coupling efficiency and polarization extinction ratio. This output feeds the MOT beam launch in Module 6.

**[Open the Lab &#8594;](lab.md)**
