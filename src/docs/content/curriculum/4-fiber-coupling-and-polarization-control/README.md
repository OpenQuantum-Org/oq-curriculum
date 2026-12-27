# 4 - Fiber Coupling and Polarization Control

The locked laser's light reaches the rest of the apparatus through a polarization-maintaining (PM) fiber. Coupling into it is hard for two reasons. A single-mode fiber accepts only light that matches its one spatial mode: the right position, angle, waist size, and wavefront curvature at the fiber face. And a PM fiber preserves polarization only if the input is aligned to one of its two principal axes; otherwise the output polarization drifts with temperature and handling.

<docs-figure name="gaussian-mode-match" caption="Matching the incoming beam's waist to the fiber mode."></docs-figure>

## How a Single-Mode Fiber Works

The fiber core has a slightly higher refractive index than the cladding around it, so a ray striking the boundary shallowly enough is totally internally reflected. That sets the acceptance cone, described by the numerical aperture:

$$
\text{NA} = \sqrt{n_\text{core}^2 - n_\text{clad}^2}
$$

Light steeper than $$\arcsin(\text{NA})$$ leaks into the cladding, so the focused beam's convergence angle must fit inside this cone.

The ray picture misses what makes single-mode fiber useful. The core is a waveguide, which supports a discrete set of **modes**: transverse field patterns that propagate without changing shape. Their number is set by the V-number:

$$
V = \frac{2\pi a}{\lambda}\,\text{NA}
$$

where $$a$$ is the core radius. Below $$V = 2.405$$, the first zero of the Bessel function $$J_0$$, the fiber supports exactly one guided mode, LP$$_{01}$$, whose profile is very nearly Gaussian.

At 780 nm that is demanding: a typical single-mode fiber has a 4–5 µm core and NA ≈ 0.13, giving $$V \approx 2.3$$, just under cutoff. A 50 µm multimode fiber has $$V \approx 40$$ and about a thousand modes; its output is speckle that changes when you touch the fiber.

The single mode makes the fiber a **spatial filter**:

* Only the part of the input that overlaps LP$$_{01}$$ is guided, however astigmatic or aberrated the beam. The rest radiates away in the first few centimeters.
* So the output is always the same clean, near-Gaussian mode. Misalignment costs *power*, not beam quality.
* The two ends are mechanically decoupled: the output points where the fiber port points, wherever the laser drifts.

The same fact makes the fiber ruthless about mismatch. The mode-field diameter here is about 5 µm, so the focused spot must land on a target a few micrometers across, at the right angle and with the right waist. A beam that looks aligned by eye can couple almost nothing.

## Polarization Basics

The electric field of a beam oscillates in the plane transverse to it. In linear polarization it oscillates along a fixed line; in circular polarization it rotates at constant magnitude; elliptical is the general case.

A half-wave plate rotates linear polarization: input at angle $$\theta$$ to its axis comes out rotated by $$2\theta$$. A quarter-wave plate turns linear polarization at 45° to its axes into circular.

As Jones vectors, horizontal and vertical polarization are

$$
\begin{pmatrix}1\\0\end{pmatrix}
\qquad\text{and}\qquad
\begin{pmatrix}0\\1\end{pmatrix}.
$$

A waveplate delays the field component along its slow axis relative to its fast axis: by $$\pi$$ for a half-wave plate, $$\pi/2$$ for a quarter-wave plate. The axes marked on the mount define which component is delayed.

## Mirrors and Polarizing Beam Splitters

A mirror reverses the handedness of circular polarization, because handedness is defined relative to the propagation direction, which the mirror reverses. Polarization diagrams therefore need arrows showing beam direction.

A polarizing beam splitter (PBS) transmits one linear polarization and reflects the other. A half-wave plate before it makes a variable power splitter.

<docs-figure name="pbs-waveplate-power" caption="A half-wave plate before a PBS sets the power in each output."></docs-figure>

For an ideal PBS, the transmitted power follows Malus's law in the angle between the input polarization and the PBS axis:

$$
P = P_0 \cos^2 \theta.
$$

A little leakage through the wrong port is normal. Poor extinction can also mean dirty optics, stress birefringence, a wrong waveplate angle, or a poorly collimated beam.

## PM Fiber and Strain Rods

An ordinary single-mode fiber does *not* preserve polarization. Its mode comes in two orthogonal polarizations with identical propagation constants in a round, unstressed core. Degenerate modes mix under any small perturbation, a bend, a twist, a temperature change, so the output polarization wanders.

A PM fiber breaks the symmetry with **strain rods**: two rods of boron-doped glass, which expands with heat much more than silica, embedded in the cladding on either side of the core. The fiber is drawn hot and stress-free. As it cools, the rods try to shrink more than the silica around them but cannot, freezing a strongly asymmetric stress across the core.

Glass is photoelastic, so that stress makes the index asymmetric: a **slow axis** (higher index) and a perpendicular **fast axis** (lower index). The two polarizations are no longer degenerate. Common rod geometries are PANDA (two round rods), bow-tie, and elliptical-clad.

The effect is measured by the beat length, over which the two axes slip one full wave of relative phase:

$$
L_B = \frac{\lambda}{\Delta n}
$$

With a typical $$\Delta n \approx 3\text{–}5 \times 10^{-4}$$, the beat length at 780 nm is a couple of millimeters. To mix the two modes, a perturbation must vary on that scale. Ordinary bends and thermal gradients are far too gradual, so light launched on one axis *stays* on it.

Only light on a principal axis is preserved. Launch at angle $$\theta$$ to the slow axis and the power splits, $$\cos^2\theta$$ and $$\sin^2\theta$$, into two components whose relative phase drifts, so the output wanders through elliptical states. The connector key holds the slow axis at a known orientation, so the launch angle is repeatable.

Misalignment is costly in extinction but cheap in power, which makes it easy to miss:

$$
\text{ER} = -20\log_{10}(\tan\theta)
$$

A 1° launch error still couples 99.97% of the power, so the power meter shows nothing wrong, but it caps the extinction ratio at about 35 dB; 2° gives 29 dB and 5° about 21 dB. Only an analyzer shows it.

To align to the slow axis, launch linear polarization, rotate it while watching the output through an analyzer, and maximize the extinction ratio. Axis marks help, but the measurement decides.

<docs-figure name="pm-fiber-axes" caption="Launching on one axis versus splitting between both."></docs-figure>

The extinction ratio is commonly expressed as

$$
\text{ER} = 10\log_{10}\left(\frac{P_\text{max}}{P_\text{min}}\right)\ \text{dB}.
$$

If the extinction ratio changes when you move the fiber gently, the launch is off-axis or the fiber is stressed.

## Mode Matching

Coupling efficiency is the overlap between the incoming mode and the fiber mode. In practice you optimize:

* lateral position at the fiber face;
* beam angle into the fiber;
* waist size;
* waist location;
* polarization alignment for PM fiber;
* cleanliness of optics and connector faces.

<docs-figure name="fiber-alignment-parameters" caption="Position, angle, waist size, and waist location errors."></docs-figure>

Lenses set the waist size and location; steering mirrors upstream set the position and angle.

## Beam Walking: Why Two Mirrors

With the waist set, four things must be right at once: the beam's horizontal and vertical **position** at the fiber face, and its horizontal and vertical **angle**. A kinematic mirror mount has two adjustments, so two mirrors give four for four. That is why fiber setups have exactly two mirrors before the coupler.

One mirror is not enough. Tilting it pivots the beam about a point on its surface, changing position and angle at the fiber **together**, in a fixed ratio. Two pivots separated along the beam break that link: the near mirror mostly changes the angle at the fiber, the far one mostly the position.

The coupling lens swaps the two: where the spot lands on the core follows the beam's angle at the lens, and the angle it enters at follows the beam's position there.

<beam-walking-explorer></beam-walking-explorer>

### Why Optimizing One Knob at a Time Fails

Peaking each knob in turn does not converge. In the four-dimensional space, the coupled-power peak is **narrow and diagonal**: an offset beam tilted back toward the core still couples fairly well, so position and angle errors partly cancel. The peak is a long, thin ridge running diagonally across the knobs.

Peaking one mirror climbs to the top of a *cross-section* of the ridge. Every knob then reads as optimal, since turning any one alone makes things worse, while the true maximum lies far along the ridge.

### The Walk

Beam walking moves two knobs as a pair, so each step travels *along* the ridge:

1. Peak the coupled power using the second mirror alone. Note the value.
2. Deliberately turn one axis of the **first** mirror a small amount. The power will drop.
3. Recover the peak using the **same axis** of the second mirror.
4. Compare the new peak with the old one. If it is higher, you walked the right way — repeat step 2 in the same direction. If it is lower, walk the other way.
5. When that axis stops improving, repeat for the other axis (horizontal, then vertical), and shrink the step size as you converge.

Each pair keeps the beam near the core while scanning the angle through it, the diagonal direction single-knob search cannot reach. The rule: **your number should always be going up.** When it plateaus, walk a different pair, or revisit the collimation and waist.

Before first light, send a visual fault locator (a visible laser) backward through the fiber. It emerges from the coupler along the exact axis your beam must follow. Overlapping the laser with it gets you to first light, the hardest step; from there the walk takes over.

## Two-Lens Diode-to-Fiber Coupling in OpenQuantum

OpenQuantum uses two mounted aspheric lenses: **CM230** near the diode captures its divergent output, and **CM240** near the fiber port focuses it into the fiber mode.

**Collimating the diode (CM230).** The diode emits from a tiny facet with a large, asymmetric divergence, roughly 8&#176; &#215; 32&#176; half-angle. To collimate a point source, the lens sits one focal length from it:

$$
d = f
$$

CM230 has a **short** focal length, about 4.5 mm, for two reasons: its NA must satisfy $$\text{NA}_\text{lens} \geq \sin\theta_\text{half-angle}$$ to catch the beam's wide wings, and the collimated diameter $$D \approx 2f\tan\theta$$ must stay small enough for 1" optics.

**Focusing into the fiber (CM240).** The second lens focuses the collimated beam into the fiber, whose NA (about 0.12) is much lower than the diode's. A collimated beam of waist $$w$$ through a lens of focal length $$f$$ focuses to about

$$
w_0' \approx \frac{f\lambda}{\pi w}
$$

CM240's **longer** focal length, about 8.0 mm, makes this spot match the fiber's mode-field diameter.

**Why aspheric.** At this NA a spherical lens adds spherical aberration: outer rays focus short of central ones. An asphere at the wrong distance does the same, which is why a misplaced collimating lens gives a visibly non-Gaussian beam, not just a soft one.

**Coupling efficiency** is the overlap integral of the two modes:

$$
\eta = \frac{\left|\int E_\text{beam}\,E_\text{fiber}^{*}\,dA\right|^2}{\int|E_\text{beam}|^2\,dA \int|E_\text{fiber}|^2\,dA}
$$

In practice it comes down to **mode-size matching**, set by CM240's focal length, and **alignment**, set by the steering mirrors.

**Sanity check.** The two lenses image the diode's emitting spot onto the fiber face, magnified by the ratio of their focal lengths:

$$
M \approx \frac{f_{\text{CM240}}}{f_{\text{CM230}}} \approx \frac{8.0\text{ mm}}{4.5\text{ mm}} \approx 1.8\times
$$

The diode's mode is roughly 0.5 µm × 1.5 µm in radius (Module 1), so its image is about 0.9 µm × 2.7 µm, against a fiber mode radius of about 2.5 µm. The long axis matches well; the short axis is undersized. For Gaussian profiles the overlap factorizes, $$\eta = \eta_x \eta_y$$ with $$\eta_i = \frac{2 w_i w_f}{w_i^2 + w_f^2}$$, giving about 64% before aberration, misalignment, or reflection loss. Against that ceiling, the OpenQuantum target of about 53% is a good result.

*(These focal lengths and NAs are for the C230/C240 asphere family; check the exact part suffix on your BOM, which sets the coating and mount.)*

## Review Questions

1. Why does a single-mode fiber reject most misaligned beams, and what does it do to the beam that *does* get through?
2. A fiber has $$V = 2.3$$ at 780 nm. What happens to its mode structure if the same fiber is used at 500 nm?
3. Why does an ordinary single-mode fiber fail to preserve polarization, and how do strain rods fix it?
4. A PM fiber is launched 2° off its slow axis. Why is this nearly invisible on a power meter but obvious on an analyzer?
5. What does a half-wave plate do to linear polarization, and why can a PBS plus half-wave plate control power?
6. Why is one steering mirror geometrically insufficient to couple into a fiber?
7. Every knob is at a local maximum but the coupling is poor. What is going on, and what do you do about it?

## The Lab

The endpoint is usable power out of a PM fiber, with a measured coupling efficiency and polarization extinction ratio. This output feeds the MOT beam launch in Module 6.

**[Open the Lab &#8594;](lab.md)**
