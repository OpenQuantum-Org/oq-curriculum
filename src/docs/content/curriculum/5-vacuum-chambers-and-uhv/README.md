# 5 - Vacuum Chambers and UHV

A trap holds atoms with less than a kelvin of depth, and one collision with a room-temperature gas molecule carries far more energy than that. However good the lasers and fields, background-gas collisions set the trap lifetime. The experiment therefore needs ultrahigh vacuum (UHV), reached by careful cleaning and assembly, staged pumping, and a bake-out.

## Pressure Ranges

Vacuum spans about fifteen orders of magnitude, and the physics changes along the way:

| Regime | Pressure (Torr) | Number density (cm⁻³) | Mean free path |
| --- | --- | --- | --- |
| Atmosphere | 760 | 2.5 × 10¹⁹ | ~70 nm |
| Rough / low vacuum | 760 – 1 | 10¹⁹ – 10¹⁶ | ~50 µm at 1 Torr |
| Medium vacuum | 1 – 10⁻³ | 10¹⁶ – 10¹³ | ~5 cm at 10⁻³ Torr |
| High vacuum (HV) | 10⁻³ – 10⁻⁸ | 10¹³ – 10⁸ | ~50 m at 10⁻⁶ Torr |
| Ultra-high vacuum (UHV) | 10⁻⁸ – 10⁻¹² | 10⁸ – 10⁴ | ~500 km at 10⁻¹⁰ Torr |

OpenQuantum operates below 10⁻¹⁰ Torr. There are still a few million molecules per cubic centimeter, but each travels about 500 km before hitting another.

<vacuum-pressure-explorer></vacuum-pressure-explorer>

For an ideal gas, number density is

$$
n = \frac{P}{k_B T}
$$

and the mean free path, the average distance between collisions, is

$$
\lambda = \frac{k_B T}{\sqrt{2}\,\pi d^2 P}
$$

where $$d$$ is the molecular diameter. For air at room temperature this reduces to a useful rule of thumb: $$\lambda\,[\text{cm}] \approx 5\times10^{-3} / P\,[\text{Torr}]$$.

Trap lifetime follows from the collision rate,

$$
\frac{1}{\tau} \sim n\sigma v
$$

where $$\sigma$$ is an effective collision cross section and $$v$$ the relative speed. Lifetime scales inversely with pressure, so read the pressure gauge as a lifetime predictor.

## Flow Regimes: Why One Pump Is Not Enough

Gas behaves differently at different pressures. What matters is the mean free path relative to the apparatus, the **Knudsen number**:

$$
\mathrm{Kn} = \frac{\lambda}{D}
$$

where $$D$$ is a tube or chamber diameter. Three regimes follow:

**Viscous flow, $$\mathrm{Kn} < 0.01$$.** Molecules collide mostly with *each other*, so the gas acts as a fluid and *flows* toward low pressure. For a 5 cm chamber this holds above about 0.1 Torr.

**Transitional flow, $$0.01 < \mathrm{Kn} < 1$$.** Neither description is clean; conductance formulas here are empirical.

**Molecular flow, $$\mathrm{Kn} > 1$$.** Molecules almost never meet; they fly ballistically from wall to wall. For a 5 cm chamber this holds below about 10⁻³ Torr, the entire HV and UHV range.

This is the most important idea in the module. **In molecular flow, gas does not flow toward a pump.** With no intermolecular collisions there is no pressure gradient to push it. Each molecule random-walks between wall collisions and reaches the pump only by chance. A pump cannot suck; it can only wait for molecules to wander in and stop them wandering out.

Two consequences follow. Conductance becomes purely geometric: a narrow tube throttles a big pump however good the pump is. And no single pump spans the whole range, because a mechanism that works on a fluid is useless on a random walk.

## Pumping Stages

Three pumps, three mechanisms, three regimes, each handing off to the next.

<docs-figure name="pumping-stages" caption="Pressure ranges of the roughing, turbo, and ion pumps."></docs-figure>

### 1. Roughing Pump — Positive Displacement (760 → 10⁻³ Torr)

A roughing pump (rotary vane, scroll, or diaphragm) traps a volume of gas at its inlet, compresses it, and exhausts it to air. It works in **viscous flow**, where gas flows into the inlet on its own, and it is the only stage that exhausts to atmosphere.

As pressure falls the flow turns transitional and stops flowing in; with finite compression, leakage past the seals, and (in oil pumps) oil vapor, the pump stalls around 10⁻² – 10⁻³ Torr. Dry scroll pumps are preferred, because oil-sealed pumps can backstream hydrocarbons that are very hard to remove.

### 2. Turbomolecular Pump — Momentum Transfer (10⁻³ → 10⁻¹⁰ Torr)

A turbo pump is a stack of angled rotor blades spinning at 20,000–90,000 rpm, between fixed stator blades. The blade tips move at several hundred meters per second, comparable to the molecules' own thermal speed (about 470 m/s for nitrogen). A molecule hitting a fast angled blade picks up momentum along the blade's motion and is knocked toward the exhaust. Each stage biases the random walk slightly downstream; dozens in series give a large compression ratio.

* **It needs molecular flow.** The kick survives only if the molecule flies ballistically to the next row. At atmosphere, collisions randomize it; worse, the rotor churns viscous gas, overheats, and can destroy its bearings. So the roughing stage is mandatory.
* **It cannot exhaust to atmosphere.** It holds a compression *ratio*, so the backing pump must keep its exhaust at rough vacuum.

The compression ratio rises steeply with molecular mass: 10⁸–10⁹ for nitrogen but only 10²–10⁴ for hydrogen. Hydrogen, which also diffuses out of stainless steel, is therefore the dominant residual gas in a well-baked UHV system.

### 3. Ion Pump — Capture (10⁻⁶ Torr and below)

An ion pump has no moving parts and moves no gas. It captures molecules and holds them in its own walls, the only strategy that works without flow.

Inside is a Penning cell: an anode at several kilovolts, titanium cathode plates, and a strong magnetic field from permanent magnets. The field forces electrons into long helical orbits, so even at 10⁻¹⁰ Torr each one eventually ionizes a molecule. The ion is accelerated into the titanium cathode, where:

* it is **buried** in the metal;
* its impact **sputters** fresh titanium onto nearby surfaces, and that reactive film chemically traps nitrogen, oxygen, carbon monoxide, and water.

Noble gases such as argon and helium cannot be trapped chemically, only buried, and later sputtering can uncover them again. Pressure then periodically burps upward: the "argon instability".

No moving parts means **no vibration**, which a turbo beside the MOT would add, and no oil to coat the glass cell. It runs silently and indefinitely.

It cannot start at high pressure: above about 10⁻⁵ Torr its discharge current overheats it and the gas load overwhelms the titanium. A turbo must first bring the chamber into high vacuum. Its capacity is finite, so its history matters.

Its discharge current is roughly proportional to the number of molecules ionized, so the controller reads pressure from it: the pump is its own gauge.

### The Handoff

The roughing pump takes the chamber from atmosphere to about 10⁻² Torr. The turbo, backed by it, works down into high vacuum, and the bake-out happens in this stage, because the gas load is now water leaving the walls rather than air. Once the chamber is clean, cool, and low enough, the angle valve is closed, the turbo and roughing pumps are removed, and the ion pump holds UHV alone.

At every stage, conductance through tubes, valves, and apertures limits how fast gas reaches the pump. A fast pump behind a narrow tube pumps far more slowly than its rating, which matters when reading pressure curves and placing gauges.

Ion pumps use high voltage. Treat the pump and controller as energized, and follow lockout procedures before touching any pump connection.

<docs-figure name="ion-pump" caption="Inside an ion pump: ionization, sputtering, burial, and trapping."></docs-figure>

## Rubidium Dispensers

Rubidium enters through a dispenser, a rubidium chromate source that releases rubidium vapor when current heats it. It can be fired after the chamber is sealed, but overdriven it contaminates.

Too little vapor makes loading slow; too much raises the background pressure, coats the viewports, and shortens the trap lifetime.

The dispenser responds thermally, with a delay. Change the current in small steps and wait, recording current, duration, pressure, and MOT response.

## Cleaning, Outgassing, and Bake-Out

Besides leaks, chambers are limited by outgassing: water, solvents, oils, fingerprints, plastics, and trapped volumes release gas slowly. Cleaning removes contaminants before assembly; bake-out heats the chamber to drive adsorbed gas, mostly water, off the walls while the pumps remove it.

Temperature gradients stress viewports, and every component, including cables, magnets, seals, and dispensers, has a maximum bake temperature.

<docs-figure name="outgassing-bakeout" caption="Water leaving the chamber walls during bake-out."></docs-figure>

A leak and outgassing look alike on a gauge. A leak admits gas from outside; outgassing releases gas already inside. Bake-out cures outgassing, not a bad seal. A leak check or rate-of-rise test tells them apart.

## Bake-Out Schedule and Cleanliness

OpenQuantum's bake-out schedule, a good starting point for any build:

| Phase | Target temp | Rate / Duration | Notes |
| --- | --- | --- | --- |
| Ramp up | 200&#176;C | &#8804; 0.5&#176;C/min | Do not rush; thermal shock can crack the glass cell |
| Soak | 200&#176;C | 72 hours | Pump continuously; monitor pressure throughout |
| Ramp down | Room temp | &#8804; 0.5&#176;C/min | Do not rush; thermal shock can crack the glass cell |

The thermocouple must sit directly against the heater tape, at the **hottest** point of the assembly, or the controller overheats the chamber before it sees the real peak.

OpenQuantum's vacuum parts arrive pre-cleaned to a standard manual cleaning cannot match, so cleaning them again adds risk. If contamination is suspected, sonicate 5 minutes each in acetone (or methanol), IPA, then DI water, wearing clean nitrile gloves. Tighten flanges in a star pattern, opposite bolts in sequence, for an even seal.

## Safety and Fragility

Vacuum chambers can be damaged by surprisingly ordinary mistakes:

* touching knife edges;
* over-tightening or unevenly tightening flanges;
* scratching viewports;
* trapping dust or lint on seals;
* venting too quickly;
* exposing a hot turbo pump to atmosphere;
* heating a viewport unevenly;
* running dispenser current without pressure monitoring.

## Review Questions

1. Why does a MOT require UHV rather than merely low pressure?
2. At 10⁻¹⁰ Torr there are still millions of molecules per cm³. Why is that acceptable when a single collision ejects a trapped atom?
3. What is the Knudsen number, and what changes physically when it crosses 1?
4. In molecular flow there is no pressure gradient to push gas toward a pump. How does each of the three pumps deal with that?
5. Why is a roughing pump needed before a turbo pump — what actually goes wrong if you start a turbo at atmosphere?
6. Why can an ion pump maintain UHV but not pump from atmosphere?
7. Why is hydrogen the dominant residual gas in a well-baked UHV system?
8. Why is an ion pump, rather than a turbo, used to hold pressure during MOT operation?
9. What does bake-out remove from chamber walls, and why is it done while the turbo is still attached?
10. Name three actions that could damage or contaminate a vacuum chamber.

## The Lab

The endpoint is a cleanly assembled chamber and a pumpdown record. If the chamber arrives assembled, still practice inspection, safe handling, pump sequencing, and reading the pressure.

**[Open the Lab &#8594;](lab.md)**
