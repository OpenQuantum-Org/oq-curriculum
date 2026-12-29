# 7 - Magneto-Optical Trapping

Every subsystem now runs at once: the locked laser sets the detuning, the fiber and launch rig deliver six polarized beams, the coils supply the magnetic field, and the vacuum keeps the gas thin enough for cold atoms to survive. This module builds on the scattering force, molasses, and repumping of [Module 0](../0-introduction-to-atomic-physics.md) and explains the trap itself: how the field adds a restoring force, which atoms get caught, and how the cloud fills up.

## From Molasses To A Trap

**Molasses slows atoms but does not hold them.** Module 0's six red-detuned beams push against an atom's motion, giving a friction force $$F \approx -\alpha v$$. The force depends only on velocity, not on position, so a slowed atom still drifts at random and eventually wanders out of the beams. A trap needs a force that also depends on *where* the atom is, pushing it back toward the center.

**The field makes the push depend on position.** The anti-Helmholtz coils make a field that is zero at the center and grows in proportion to distance from it. Near the center,

$$
\vec{B} \approx b\,(x\,\hat{x} + y\,\hat{y} - 2z\,\hat{z})
$$

where $$z$$ is along the coil axis. The $$-2$$ is not a design choice. Magnetic field lines never start or end, so whatever field flows in across the two radial directions must flow out along the axis: the three gradients add to zero, and with two equal radial gradients the axial one is twice as large. So a quoted gradient must say which axis it means; the trap is about twice as stiff along the coil axis as across it.

## How the Field Pushes Atoms Back

The argument, along one axis:

1. **A magnetic field shifts the excited state's energy.** The excited state splits into sublevels, labeled $$m=+1$$ and $$m=-1$$, whose energies shift up and down in proportion to the field: the **Zeeman effect**.
2. **Here the field grows with distance, so the shift does too.** An atom displaced to $$+z$$ has its $$m=-1$$ sublevel pulled down in energy, toward the red-detuned laser; its $$m=+1$$ sublevel is pushed further away. At $$-z$$ the field reverses, and the roles swap.
3. **Each beam can drive only one sublevel.** Circular light drives one sublevel or the other according to its handedness (Module 6). The beams are set up so that the beam traveling toward $$-z$$ drives $$m=-1$$, and the beam traveling toward $$+z$$ drives $$m=+1$$.
4. **So the displaced atom scatters mostly from the beam that pushes it back.** At $$+z$$, the $$m=-1$$ sublevel is nearest resonance, so the atom absorbs mostly from the beam traveling toward $$-z$$, and each absorbed photon kicks it toward the center. At $$-z$$ the same happens in mirror image.

<docs-figure name="zeeman-trap"></docs-figure>

This is why handedness must match the field direction (Module 6): swap either and every step 4 pushes atoms outward.

**Motion and position enter the same way.** Each beam's light is shifted relative to the atom by the Doppler effect, $$kv$$, and by the Zeeman shift, $$\mu' b z/\hbar$$, where $$\mu'$$ measures how strongly the transition responds to the field. The two add:

$$
\delta_\pm = \delta \mp \left(kv + \frac{\mu' b z}{\hbar}\right)
$$

Molasses turned a velocity $$v$$ into a friction force $$-\alpha v$$. Since a displacement $$z$$ enters exactly like a velocity $$\mu' b z/\hbar k$$, it turns into a restoring force by the same rule:

$$
F \approx -\alpha v - \kappa z, \qquad \kappa = \frac{\mu' b}{\hbar k}\,\alpha
$$

**So the spring and the friction cannot be tuned separately.** Both are proportional to $$\alpha$$, which is set by detuning and intensity. Changing the detuning or the coil current changes both at once.

**The cloud creeps back rather than oscillating.** In a real MOT the friction is much stronger than the spring. A displaced atom does not swing back and forth through the center; it slides slowly back, like a ball in honey. That is why the cloud looks like a still ball, and why it tolerates sizable beam imbalances: friction drags the atoms to wherever the forces balance.

## Cooling and Repump Light

**Without the repump there is no MOT.** [Module 0](../0-introduction-to-atomic-physics.md) explains how atoms occasionally fall into the F=2 ground state, where the cooling light cannot reach them. The repump returns them. Without it, every atom goes dark within milliseconds and the trap empties.

## Which Atoms Get Caught

**A MOT does not cool a gas; it picks from one.** An atom is caught only if the beams can stop it before it crosses them. The largest push the light can give is one photon kick per scattering event at the fastest possible scattering rate, $$\Gamma/2$$, a deceleration of $$a_\text{max} = \hbar k\Gamma/2m \approx 1.1\times10^5$$ m/s² for rubidium-85. An atom slowing at a constant rate from speed $$v$$ stops in a distance $$v^2/2a$$. Setting that equal to the beam diameter $$d$$ gives the fastest atom that can be caught, the **capture velocity**:

$$
v_c \approx \sqrt{2\,a_\text{max}\,d}
$$

For a 1 cm beam, $$v_c \approx 50$$ m/s. That is an upper limit, since the atom is near resonance for only part of its crossing; a full simulation gives about half.

**The catchable atoms are rare.** The most common speed in room-temperature vapor is about 240 m/s. An atom is caught only if its whole speed is below $$v_c$$, which means landing inside a small sphere of velocities, so the fraction caught grows as $$(v_c/240\text{ m/s})^3$$. For $$v_c = 50$$ m/s that is about 0.7%; for the simulated 25 m/s, under 0.1%.

**So beam size matters more than it seems.** The number of atoms caught per second grows with beam size in three ways:

1. **More surface.** Atoms enter through the beams' surface, which grows as $$d^2$$.
2. **A faster cutoff.** The capture velocity grows as $$\sqrt{d}$$.
3. **Many more atoms below the cutoff.** A slow atom must be slow in all three directions at once, and slow atoms also cross the surface less often, so the number of catchable atoms arriving grows as $$v_c^4$$, which is $$d^2$$.

Together, loading grows roughly as $$d^4$$. (The simulation below grows a little more slowly, because the real capture velocity rises more slowly than $$\sqrt{d}$$.) Doubling the beam diameter is worth far more than doubling the intensity.

**Detuning trades number against temperature.** Further red detuning lets faster atoms be Doppler-shifted into resonance, so more are caught. But the final temperature is set by cooling against the random kicks of spontaneous emission (Module 0), and that balance is coldest at $$\delta = -\Gamma/2$$, the **Doppler limit**:

$$
T_D = \frac{\hbar\Gamma}{2k_B} \approx 146\ \mu\text{K}
$$

for rubidium-85. Far red catches more atoms but leaves them hotter; near $$-\Gamma/2$$ is coldest but catches fewer. OpenQuantum's 10–14 MHz, about $$-2\Gamma$$, is on the catching side, because for a first MOT a bright cloud is worth more than a cold one. (Effects beyond this simple picture often cool below $$T_D$$, to tens of microkelvin; Module 8 measures it.)

<mot-capture-explorer></mot-capture-explorer>

## How the Cloud Fills

**Atoms arrive at a steady rate and leave in proportion to how many are there.** Atoms are caught at a constant rate $$R$$, set by the vapor density and the capture velocity. Each trapped atom is knocked out by a background-gas collision after an average time $$\tau$$ (Module 5), so atoms leave at a rate $$N/\tau$$:

$$
\frac{dN}{dt} = R - \frac{N}{\tau}
$$

**The cloud stops growing when the two rates balance.** Setting $$dN/dt = 0$$ gives the final number, $$N_\infty = R\tau$$. On the way there, the gap to the final number shrinks by the same fraction each moment, so the cloud fills exponentially:

$$
N(t)=N_\infty\left(1-e^{-t/\tau}\right)
$$

**Rubidium appears on both sides.** A hotter dispenser raises $$R$$, but the extra rubidium is also background gas, which shortens $$\tau$$. That is why a vapor-cell MOT fills in about a second, not the minutes Module 5 estimates from the leftover gas alone: the rubidium it loads from is what knocks it out. Past the best setting, adding rubidium *dims* the MOT, often after a bright flare. Maximize the product $$R\tau$$, not either factor.

## What A Good MOT Looks Like

* **Small and sharply bounded:** a compact ball about a millimeter across with a clear edge. A large, soft glow filling the beam overlap is glowing vapor, not a trap.
* **At the field zero,** not at the beam crossing. A cloud sitting off to one side means unbalanced beams.
* **Responsive to coil current:** more current visibly squeezes it, because a steeper gradient makes the spring stiffer. A bright spot that ignores the coils is stray light.
* **Bright:** $$10^6$$ to $$10^8$$ atoms, easy to see on a camera and often faintly by a dark-adapted eye.
* **Stable** over seconds to minutes, filling in about a second. A trap that appears and vanishes within a second is being destroyed, usually by lock drift or a pressure burst from the dispenser.

A marginal MOT is dim, oversized, drifting, and hypersensitive to every setting: one of the conditions above is barely met.

## Review Questions

1. Why does optical molasses cool atoms but not trap them?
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
