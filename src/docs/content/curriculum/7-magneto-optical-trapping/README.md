# 7 - Magneto-Optical Trapping

Every subsystem now runs at once: the locked laser sets the detuning, the fiber and launch rig deliver six polarized beams, the coils supply the quadrupole field, and the vacuum holds rubidium vapor thin enough for cold atoms to survive. This page builds on the scattering force, molasses, and repumping of [Module 0](../0-introduction-to-atomic-physics.md) and covers the trap itself: the quadrupole field, capture velocity, and loading.

## From Molasses To A Trap

Optical molasses gives a damping force $$F \approx -\alpha v$$, with $$\alpha$$ set by the detuning, intensity, and linewidth. It ignores *where* an atom is, so a slow atom drifts out of the beams. Trapping needs a scattering rate that depends on position too, which the magnetic field supplies.

Anti-Helmholtz coils produce a quadrupole field that vanishes at the center and grows linearly outward. Near the trap center,

$$
\vec{B} \approx b\,(x\,\hat{x} + y\,\hat{y} - 2z\,\hat{z})
$$

The factor of $$-2$$ on the axial component is not a design choice — it is forced by $$\nabla\cdot\vec{B} = 0$$. With cylindrical symmetry the two radial gradients are equal, so the axial gradient must be twice as large and opposite in sign. A gradient quoted as "10–15 G/cm" therefore needs to say which axis it refers to; the trap is roughly twice as stiff along the coil axis as across it.

The field shifts the excited-state magnetic sublevels by the Zeeman effect, and because that shift is proportional to $$|B|$$, it is proportional to displacement. Take the simplest useful model — a $$J=0 \to J=1$$ transition along one axis, with $$\sigma^+$$ light from one side and $$\sigma^-$$ from the other. An atom displaced to $$+z$$ has its $$m = -1$$ sublevel Zeeman-shifted *toward* resonance with the beam propagating in $$-z$$, and its $$m=+1$$ sublevel shifted away. Selection rules mean the $$\sigma^-$$ beam — the one pushing the atom back toward center — is the one that becomes resonant. The atom scatters preferentially from the beam that returns it to the origin.

Both effects enter through the same detuning term. Each beam sees an effective detuning

$$
\delta_\pm = \delta \mp \left(kv + \frac{\mu' b z}{\hbar}\right)
$$

where the $$kv$$ term is the Doppler shift and the $$\mu' b z$$ term is the Zeeman shift. Expanding the two-beam force to first order in both small quantities gives the damped-harmonic-oscillator form:

$$
F \approx -\alpha v - \kappa z, \qquad \kappa = \frac{\mu' b}{\hbar k}\,\alpha
$$

The spring constant and the damping coefficient are not independent — they are set by the same scattering physics, related by the ratio of the Zeeman gradient to the Doppler sensitivity. This is why coil current and detuning cannot be optimized separately: changing either moves both $$\alpha$$ and $$\kappa$$.

A real MOT is strongly overdamped. An atom displaced from center does not oscillate about the trap center; it creeps back, its motion dominated by the damping term. This is why the cloud looks like a static ball rather than a sloshing one, and why a MOT tolerates surprisingly large imperfections in beam balance — the damping drags atoms back to wherever the force balances.

## Cooling and Repump Light

[Module 0](../0-introduction-to-atomic-physics.md) explains why atoms leak into the dark F=2 state and how the repump returns them. Without it the MOT is weak or absent: the repump is not an optional brightness enhancer, but what keeps the scattering cycle running.

## Capture Velocity and Loading

A MOT does not cool a gas; it *selects* from one. An atom is captured only if it can be stopped before it crosses the beams. Setting the stopping distance to the beam diameter $$d$$ gives the capture velocity:

$$
v_c \approx \sqrt{2\,a_\text{max}\,d}
$$

For $$a_\text{max} \approx 1.1\times10^5\ \text{m/s}^2$$ and a 1 cm beam, $$v_c \approx 50$$ m/s. That is an upper bound, since the atom is near resonance for only part of the crossing; a full simulation gives about half. The most probable speed in room-temperature vapor is $$v_p = \sqrt{2k_BT/m} \approx 240$$ m/s, so the MOT fishes in the far slow tail: well under one percent of atoms are below $$v_c$$.

So beam diameter matters more than it seems. Capture velocity grows only as $$\sqrt{d}$$, but loading is the flux of slow-tail atoms through the capture surface: the area grows as $$d^2$$ and, for small $$v_c$$, the slow-tail flux as $$v_c^4 \propto d^2$$, so loading grows as roughly $$d^4$$. (The simulation below grows a little more slowly, because real capture velocity rises more slowly than $$\sqrt{d}$$.) Doubling the beam diameter is worth far more than doubling the intensity.

Detuning is a trade-off. More red detuning raises the capture velocity, since faster atoms can still be Doppler-shifted into resonance. But the final temperature, set by Doppler cooling against the heating from random emission kicks, is lowest at $$\delta = -\Gamma/2$$, giving the Doppler limit

$$
T_D = \frac{\hbar\Gamma}{2k_B} \approx 146\ \mu\text{K}
$$

for rubidium-85. Far red loads more atoms but leaves them hotter; near $$-\Gamma/2$$ is coldest but catches fewer. OpenQuantum's 10–14 MHz, about $$-2\Gamma$$, sits on the loading side, because for a first MOT a bright cloud is worth more than a cold one. (Sub-Doppler mechanisms often beat $$T_D$$, giving tens of microkelvin; Module 8 measures it.)

<mot-capture-explorer></mot-capture-explorer>

The loading curve is often described by

$$
N(t)=N_\infty\left(1-e^{-t/\tau}\right),
$$

where $$N_\infty$$ is the steady-state atom number and $$\tau$$ the loading time. Atoms enter at a constant rate $$R$$, set by the vapor density and capture velocity, and leave at a rate proportional to how many are there:

$$
\frac{dN}{dt} = R - \frac{N}{\tau} \quad\Longrightarrow\quad N_\infty = R\tau
$$

The loss time $$\tau$$ is set by background-gas collisions, so it scales inversely with pressure: the reason for Module 5's vacuum work.

Rubidium vapor appears in *both* terms. A hotter dispenser raises $$R$$, but the extra rubidium is background gas too, lowering $$\tau$$. Past the optimum, adding rubidium *dims* the MOT, often after a bright flare. Maximize the product $$R\tau$$, not either factor.

## What A Good MOT Looks Like

* **Small and sharply bounded:** a compact ball about a millimeter across with a clear edge. A large, soft glow filling the beam overlap is fluorescing vapor, not a trap.
* **At the field zero,** not at the beam intersection. A cloud sitting off to one side means imbalanced beams.
* **Responsive to coil current:** more current visibly compresses it. A bright spot that ignores the coils is stray light.
* **Bright:** $$10^6$$ to $$10^8$$ atoms, easy to see on a camera and often faintly by a dark-adapted eye.
* **Stable** over seconds to minutes, loading in about a second. A trap that appears and vanishes within a second is being destroyed, usually by lock drift or a dispenser pressure burst.

A marginal MOT is dim, oversized, drifting, and hypersensitive to every parameter: one of the five conditions in the troubleshooting reference is barely met.

## Review Questions

1. Why does optical molasses cool atoms but not trap them spatially?
2. Why is the axial field gradient necessarily twice the radial one, and what does that imply for trap stiffness?
3. Why can coil current and detuning not be optimized independently?
4. A MOT captures well under 1% of the vapor. Why does doubling the beam diameter help far more than doubling the intensity?
5. Why does detuning further to the red load more atoms but produce a hotter cloud?
6. Increasing dispenser current makes the MOT dimmer. What is happening, and what sets the optimum?
7. Why is repump light needed for rubidium-85?
8. You see a large diffuse glow that does not respond to coil current. What is it, and what would you check?

## The Lab

The endpoint is a visible, verified MOT with recorded operating parameters. Record the settings that trap and at least two that deliberately weaken or destroy the trap; those failure cases are often the best diagnostics.

**[Open the Lab &#8594;](lab.md)**
