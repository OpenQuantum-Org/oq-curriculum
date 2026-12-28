---
description: >-
  Background pre-course reading on atomic, molecular, and optical (AMO) physics,
  atom-light interactions, and why neutral atoms can be cooled, trapped, and used
  as quantum systems.
---

# 0 - Introduction to AMO Physics

## Atomic, Molecular, and Optical Physics

This course sits inside the broader field of AMO physics:

* **A — Atomic:** the structure and dynamics of individual atoms — energy levels, quantum numbers, transitions. Most of this course rests on it.
* **M — Molecular:** how atoms bond and interact in molecules (a molecule is a group of atoms bonded together). Included for context; this course does not cover it.
* **O — Optical:** how light generates, probes, and controls atomic states — lasers, spectroscopy, feedback control. The other half of this course.

## 1. Atoms Absorb Light Only at Specific Frequencies

### Valence Electrons and the Periodic Table

<docs-figure name="alkali-valence"></docs-figure>

An atom's behavior is largely set by its valence electrons: the outermost, least tightly bound ones. Rubidium sits in group 1 of the periodic table, the alkali metals, so it has exactly one. That single electron gives rubidium a simple, hydrogen-like electronic structure, and therefore a simple optical spectrum. Two practical facts make rubidium the standard choice today: its 780 nm transition sits where inexpensive diode lasers are readily available, and at room temperature it evaporates enough to fill a glass vapor cell without heating.

There are two isotopes of rubidium found in nature: rubidium-85 (72%) and rubidium-87 (28%). Both have the same single valence electron, so their optical spectra are nearly identical, but their nuclei differ, which changes their hyperfine structure (below). OpenQuantum uses rubidium-85.

### Quantum Numbers

An atom can exist only in certain allowed states, each described by a set of quantum numbers. In rubidium the closed-shell core has no net angular momentum, so the quantum numbers describe just the valence electron and the nucleus:

* **$$n$$, the shell:** roughly how far the electron sits from the nucleus, which sets the coarse energy. Rubidium's valence electron is in $$n = 5$$.
* **$$l$$, the orbital angular momentum:** how much the electron circulates around the nucleus, which sets the shape of its orbital. It runs from $$0$$ to $$n - 1$$ and is written as a letter: $$S, P, D, F$$ for $$l = 0, 1, 2, 3$$. Rubidium's ground state is $$5S$$; the excited state the laser drives is $$5P$$.
* **$$s$$, the electron spin:** the electron's built-in angular momentum, always $$1/2$$.
* **$$j$$, the electron's total angular momentum:** orbit ($$l$$) and spin ($$s$$) combined. The spin lines up with the orbit or against it, so $$j = l \pm 1/2$$.
* **$$I$$, the nuclear spin:** fixed by the isotope: $$5/2$$ for rubidium-85, $$3/2$$ for rubidium-87.
* **$$F$$, the atom's total angular momentum:** electron ($$j$$) and nucleus ($$I$$) combined. A prime, $$F'$$, marks an excited-state level.
* **$$m_F$$, the orientation:** which way $$F$$ points relative to a magnetic field.

#### Reading a term symbol

Levels are named with a compact term symbol. Each part is one of the quantum numbers above:

<docs-figure name="term-symbol"></docs-figure>

Within one shell and orbital, the electron's orbit, its spin, and the nuclear spin can be arranged in several ways, and each arrangement has a slightly different energy. Click through the tree below to see each step for rubidium-85, from the largest energy differences to the smallest.

<rb85-level-tree></rb85-level-tree>

The diagram below shows the real spacings.

<figure class="animation-figure">
<img src="/docs-assets/images/rb85-hyperfine-structure.png" alt="Rubidium-85 D2 hyperfine structure diagram showing the 5S1/2 ground state split into F=2 and F=3 manifolds and the 5P3/2 excited state split into F'=1 through F'=4 manifolds, with transition frequencies labeled" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#FFFAF3;"/>
<figcaption>Rubidium-85 D2 hyperfine structure, from Daniel Steck's <a href="https://steck.us/alkalidata/rubidium85numbers.pdf">rubidium-85 data</a>. Cooling drives F=3 &#8594; F'=4; the repump drives F=2 &#8594; F'=3.</figcaption>
</figure>

### Quantized Energy Levels

Each allowed state has a definite energy, so an atom can absorb a photon only if the photon's energy matches the gap between two of them:

$$
E_e - E_g = h \nu
$$

where $$E_g$$ and $$E_e$$ are the ground and excited state energies, $$h$$ is Planck's constant, and $$\nu$$ is the optical frequency. The valence electron jumps to the higher level, stays briefly (26 ns for $$5P_{3/2}$$), and falls back, emitting a photon of the same frequency in a random direction. For rubidium's D2 line, $$\nu$$ is 384 THz, but the line is only 6 MHz wide. This is why a narrow-linewidth laser is needed.

## 2. Absorbed Light Pushes

Photons carry momentum. When an atom absorbs a photon from a laser beam, it receives momentum along the beam:

$$
p_\gamma = \hbar k
$$

The atom then emits a photon spontaneously, in a random direction. Over many scattering events the random emission kicks average to nearly zero, but the absorption kicks all point the same way. What survives is a force along the beam, proportional to the photon-scattering rate $$\Gamma_\text{scat}$$ (photons scattered per second, set by the beam's intensity and detuning):

$$
F = \hbar k \Gamma_\text{scat}
$$

<radiation-pressure-explorer></radiation-pressure-explorer>

One photon changes a rubidium atom's speed by only 6 mm/s. But an atom can scatter up to $$\Gamma/2 \approx 19$$ million photons per second, where $$\Gamma = 2\pi \times 6.07$$ MHz is the natural linewidth (the excited state's decay rate), so the maximum acceleration is

$$
a_\text{max} = \frac{\hbar k}{m} \frac{\Gamma}{2} \approx 1.1 \times 10^5\ \text{m/s}^2,
$$

about 12,000 times gravity. At that rate an atom moving at 300 m/s could be stopped in under 3 ms and 40 cm, after about 50,000 photons. Real beams fall short of this maximum, but light remains a strong force on an atom.

### Closing the Cycle: Dark States and Repumping

The push only lasts while the atom keeps scattering photons, which is why the cooling laser drives $$F = 3 \to F' = 4$$. Spontaneous decay can change $$F$$ by at most one, so from $$F' = 4$$ the atom can only fall back to $$F = 3$$: it returns to where it started, ready for the next photon. This is a *cycling transition*.

The cycle leaks. $$F' = 3$$ sits only 121 MHz below $$F' = 4$$, so every so often the cooling laser excites an atom to $$F' = 3$$ instead. From there the atom can decay to $$F = 2$$, which is 3 GHz below $$F = 3$$ and far outside the cooling laser's reach. The atom stops scattering: it is in a *dark state*. This happens roughly once every thousand to ten thousand photons, depending on the laser's intensity and detuning, so without help the atoms go dark within milliseconds.

The fix is the repump laser, tuned to $$F = 2 \to F' = 3$$. It lifts dark atoms back to $$F' = 3$$, from which some decay to $$F = 3$$ and rejoin the cooling cycle. Because it only has to rescue the occasional stray atom, the repump needs far less power than the cooling laser.

## 3. The Doppler Shift Turns the Push into Friction

Atoms in a room-temperature vapor move fast: about 270 m/s on average for rubidium. A moving atom sees laser light at a shifted frequency, the Doppler shift:

$$
\omega_\text{seen} = \omega_L - \mathbf{k} \cdot \mathbf{v}
$$

Moving toward a beam, the atom sees its light shifted up in frequency; moving away, shifted down. At 270 m/s the shift is about 350 MHz, nearly 60 times the 6 MHz natural linewidth.

Tune the lasers slightly *below* resonance (red detuning, typically one or two linewidths) and shine them from both directions. An atom moving toward one beam sees that beam shifted up, closer to resonance, so it scatters more photons from it, and those photons push against its motion. The beam behind it is shifted further from resonance and pushes less. Whichever way the atom moves, the net force opposes it: a friction force, $$F \approx -\beta v$$. Light used this way is called *optical molasses*.

In the figure, the detuning $$\delta$$ is how far the laser sits from resonance, in linewidths $$\Gamma$$; negative is red. Velocity is in units of $$\Gamma/k$$, about 4.7 m/s, the speed whose Doppler shift equals one linewidth.

<doppler-cooling-explorer></doppler-cooling-explorer>

Molasses has three limits:

* **It only grabs slow atoms.** The friction works where the Doppler shift is comparable to the detuning, a few meters per second, so it acts on just the slow tail of the vapor.
* **It cannot cool forever.** Every scattered photon also delivers a random recoil kick, which heats. The balance between friction and these kicks sets the *Doppler limit*, $$T_D = \hbar\Gamma / 2k_B \approx 146\ \mu\text{K}$$ for rubidium. (Real rubidium molasses can get colder still, through sub-Doppler mechanisms beyond the scope of this page.)
* **It does not trap.** Friction slows an atom down but never pushes it back toward the center. It stops wherever it happens to be.

## 4. A Magnetic Field Turns Friction into a Trap

Optical molasses only slows atoms. Nothing pushes a slow atom back toward the center, so it drifts out of the beams. To trap it, the force must also depend on position.

A magneto-optical trap (MOT) adds this with a magnetic-field gradient from a pair of anti-Helmholtz coils, and circularly polarized beams. The field is zero at the center and grows in every direction. Its Zeeman shift (the last column of the level tree above) tunes each atom's transitions by an amount that depends on where the atom is. An atom that drifts off center is shifted closer to resonance with the beam pointing back toward the middle, scatters more from it, and is pushed home.

A MOT still catches only the slowest atoms in the vapor. Module 7 covers the full mechanism and its numbers.

## Review Questions

1. Why does having a single valence electron give rubidium a simple optical spectrum?
2. Rubidium-85 and rubidium-87 have nearly identical optical spectra but different hyperfine structure. Why?
3. What does each part of the term symbol $$5P_{3/2}$$ tell you?
4. The D2 line is at 384 THz but only 6 MHz wide. Why does that call for a narrow-linewidth laser?
5. Spontaneous emission kicks the atom in a random direction. Why does the light still exert a net force along the beam?
6. Why does the cooling laser drive $$F = 3 \to F' = 4$$, and why is a repump laser still needed?
7. Why must the molasses beams be red-detuned? What happens if they are tuned blue?
8. Why can optical molasses slow atoms but not trap them, and what does a MOT add to fix this?

## References

* Christopher Foot, *Atomic Physics*
* Harold Metcalf and Peter van der Straten, *Laser Cooling and Trapping*
* Daniel Steck, [Rubidium 85 D Line Data](https://steck.us/alkalidata/rubidium85numbers.pdf)
