# 5 - Vacuum Chambers and UHV

**A trapped atom is lost to a single collision.** Module 7's trap holds atoms with less than a kelvin of depth. A gas molecule at room temperature carries about 300 K worth of energy, hundreds of times more, so one hit knocks a trapped atom out. However good the lasers and fields, collisions with leftover gas decide how long atoms stay. The experiment therefore needs **ultrahigh vacuum (UHV)**, reached by careful assembly, three kinds of pump, and a bake-out.

## How Empty Is Empty Enough

**Pressure counts molecules.** For a gas at temperature $$T$$, pressure is proportional to the number of molecules per volume:

$$
n = \frac{P}{k_B T}
$$

Air at atmosphere holds $$2.5 \times 10^{19}$$ molecules per cm³. Vacuum spans about fifteen orders of magnitude below that:

| Regime | Pressure (Torr) | Molecules per cm³ | Mean free path |
| --- | --- | --- | --- |
| Atmosphere | 760 | 2.5 × 10¹⁹ | ~70 nm |
| Rough | 760 – 1 | 10¹⁹ – 10¹⁶ | ~50 µm at 1 Torr |
| Medium | 1 – 10⁻³ | 10¹⁶ – 10¹³ | ~5 cm at 10⁻³ Torr |
| High vacuum (HV) | 10⁻³ – 10⁻⁸ | 10¹³ – 10⁸ | ~50 m at 10⁻⁶ Torr |
| Ultrahigh vacuum (UHV) | 10⁻⁸ – 10⁻¹² | 10⁸ – 10⁴ | ~500 km at 10⁻¹⁰ Torr |

**The mean free path is how far a molecule flies between collisions.** A molecule of diameter $$d$$ moving through the gas sweeps out a tube of cross-section $$\pi d^2$$. It hits something once that tube contains one other molecule, after a distance of about $$1/(n\pi d^2)$$. Including the other molecules' motion adds a factor $$\sqrt{2}$$:

$$
\lambda = \frac{1}{\sqrt{2}\,\pi d^2 n} = \frac{k_B T}{\sqrt{2}\,\pi d^2 P}
$$

For air at room temperature this becomes a handy rule: $$\lambda\,[\text{cm}] \approx 5\times10^{-3} / P\,[\text{Torr}]$$.

**The same argument gives the trap lifetime.** A trapped atom sits still, but background molecules fly at it at speed $$v$$, so it is hit at a rate of about $$n\sigma v$$, where $$\sigma$$ is the effective size of the target:

$$
\frac{1}{\tau} \sim n\sigma v \propto P
$$

Halving the pressure doubles the lifetime, so the pressure gauge is a lifetime meter. OpenQuantum operates below 10⁻¹⁰ Torr. There are still $$2.5\times10^{19} \times 10^{-10}/760 \approx 3\times10^{6}$$ molecules per cm³, but each flies about 500 km between collisions. With $$v \approx 500$$ m/s and $$\sigma \approx 2\times10^{-14}$$ cm² for a rubidium atom, a trapped atom is hit about once every five minutes, so background gas allows lifetimes of minutes.

<vacuum-pressure-explorer></vacuum-pressure-explorer>

## Why One Pump Is Not Enough

**What matters is the mean free path compared with the chamber.** That ratio is the **Knudsen number**,

$$
\mathrm{Kn} = \frac{\lambda}{D}
$$

where $$D$$ is the chamber or tube diameter. It sorts gas into two behaviors:

* **Viscous flow, $$\mathrm{Kn} < 0.01$$.** Molecules hit each other far more often than the walls, so they push one another along and the gas flows like a fluid toward low pressure. For a 5 cm chamber, this holds above about 0.1 Torr.
* **Molecular flow, $$\mathrm{Kn} > 1$$.** Molecules almost never meet; each flies straight from wall to wall. For a 5 cm chamber, this holds below about 10⁻³ Torr, the whole HV and UHV range.

In between, the transitional range, neither picture is clean.

**In molecular flow, gas does not flow toward a pump.** Flow needs molecules pushing on each other, and here they never touch. Each one bounces between the walls in a random walk and reaches the pump only by chance. A pump cannot suck; it can only wait for molecules to wander in, and stop them wandering out.

<docs-figure name="molecular-flow"></docs-figure>

**Two consequences follow.** First, a narrow tube throttles even a big pump, because a wandering molecule rarely finds a small opening. Second, no single pump covers the whole range: a mechanism that pushes a fluid is useless on molecules that never touch, and the reverse. So three pumps hand off to each other.

<docs-figure name="pumping-stages" caption="Pressure ranges of the roughing, turbo, and ion pumps."></docs-figure>

### 1. Roughing Pump: Squeeze and Exhaust (760 → 10⁻³ Torr)

**It works while the gas still flows.** A roughing pump traps a volume of gas at its inlet, compresses it, and pushes it out to the room. That works only in viscous flow, when gas flows into the inlet on its own. As the pressure falls and flow stops, the pump stalls around 10⁻² to 10⁻³ Torr. It is the only stage that exhausts to atmosphere. Dry scroll pumps are preferred, because oil-sealed pumps can let oil vapor drift back into the chamber, where it is very hard to remove.

### 2. Turbo Pump: Knock Molecules Downstream (10⁻³ → 10⁻¹⁰ Torr)

**Fast blades bias the random walk.** A turbo pump is a stack of angled blades spinning at 20,000 to 90,000 rpm, with blade tips moving at several hundred meters per second, comparable to a nitrogen molecule's 470 m/s. A molecule that hits a fast-moving angled blade picks up some of the blade's motion and is knocked toward the exhaust. Each row tips the odds slightly downstream; dozens of rows in series multiply into a strong pump.

* **It needs molecular flow.** A knocked molecule must fly freely to the next row. In a fluid, collisions erase the kick at once, and the spinning blades churn the gas, overheat, and can wreck the bearings. So the roughing pump must go first.
* **It cannot exhaust to atmosphere.** It raises the pressure by a fixed factor from inlet to exhaust, so something must keep its exhaust at rough vacuum: the roughing pump, still running behind it.

**Hydrogen is what it handles worst.** A light molecule moves fast: hydrogen at room temperature averages about 1,800 m/s, several times faster than the blades. A blade's kick is then small compared with the molecule's own speed, so the pump compresses hydrogen ten thousand to ten million times less than nitrogen. Hydrogen also seeps slowly out of the stainless steel itself, so it is the main gas left in a well-baked UHV chamber.

### 3. Ion Pump: Capture and Bury (10⁻⁶ Torr and below)

**It traps molecules instead of moving them.** With no flow to work with, the last pump captures molecules and holds them in its own walls. Inside, a high voltage and a strong magnet make electrons circle in long spirals, so even at 10⁻¹⁰ Torr each one eventually knocks an electron off a gas molecule, turning it into an ion. The ion is then pulled into a titanium plate, where:

* it is **buried** in the metal;
* its impact **sputters** fresh titanium onto nearby surfaces, and that reactive film grabs nitrogen, oxygen, carbon monoxide, and water chemically.

Noble gases such as argon cannot react, so they can only be buried, and later sputtering can dig them back up: the pressure then burps upward now and then.

<docs-figure name="ion-pump" caption="Inside an ion pump: ionization, sputtering, burial, and trapping."></docs-figure>

**Why it is the pump that runs during experiments.** It has no moving parts, so it adds no vibration beside the MOT, uses no oil, and runs silently for years.

**Why it cannot start the job.** At high pressure it ionizes so many molecules that its current overheats it and the titanium is used up fast. Above about 10⁻⁵ Torr it cannot cope, so the turbo must first reach high vacuum.

**It is also a gauge.** Its current is proportional to the number of molecules it ionizes, and so to the pressure.

Ion pumps run at several kilovolts. Treat the pump and controller as live, and follow lockout procedures before touching any connection.

### The Handoff

The roughing pump takes the chamber from atmosphere to about 10⁻² Torr. The turbo, backed by it, works down into high vacuum, and the bake-out happens during this stage, when the remaining gas is water leaving the walls. Once the chamber is clean, cool, and low enough, the angle valve is closed, the turbo and roughing pump are removed, and the ion pump holds UHV alone.

## Rubidium Dispensers

**Rubidium is added after the chamber is sealed.** A dispenser holds a rubidium compound that releases rubidium vapor when current heats it. Too little vapor makes the MOT load slowly; too much raises the pressure, coats the windows, and shortens the trap lifetime.

**It responds slowly, because it works by heating.** After a current change, the dispenser takes time to reach its new temperature. Change the current in small steps and wait, recording current, time, pressure, and the MOT's response.

## Cleaning, Outgassing, and Bake-Out

**The walls themselves release gas.** Every surface exposed to air holds a thin layer of water, and fingerprints, oils, and plastics release gas slowly too. This **outgassing**, not leaks, usually limits a clean chamber.

**Heating empties the walls quickly.** A water molecule stuck to a wall stays for a time that falls steeply as the wall gets hotter. At room temperature the walls would take years to empty; at 200 °C the molecules leave in days, and the turbo carries them away. That is a **bake-out**: heat the chamber while pumping, then let it cool with far less gas left to release.

<docs-figure name="outgassing-bakeout" caption="Water leaving the chamber walls during bake-out."></docs-figure>

**Every part has a temperature limit, and fast changes crack glass.** Cables, magnets, seals, the dispenser, and the windows all have a maximum bake temperature, and a window heated unevenly expands unevenly and can crack.

**A leak and outgassing look alike on a gauge, but not over time.** Close the chamber off from the pumps and watch the pressure rise. A leak lets gas in from outside at a steady rate, so the pressure rises in a straight line. Outgassing releases gas already inside, and it slows as the walls empty, so the rise flattens. Baking cures outgassing; it does nothing for a bad seal.

## Bake-Out Schedule and Cleanliness

OpenQuantum's bake-out schedule, a good starting point for any build:

| Phase | Target temp | Rate / Duration | Notes |
| --- | --- | --- | --- |
| Ramp up | 200&#176;C | &#8804; 0.5&#176;C/min | Slowly: thermal shock can crack the glass cell |
| Soak | 200&#176;C | 72 hours | Pump continuously; watch the pressure throughout |
| Ramp down | Room temp | &#8804; 0.5&#176;C/min | Slowly, for the same reason |

**The thermocouple must sit at the hottest point,** directly against the heater tape. The controller only knows the temperature where its sensor is; anywhere cooler, it overheats the chamber before it sees the real peak.

OpenQuantum's vacuum parts arrive pre-cleaned to a standard manual cleaning cannot match, so cleaning them again adds risk. If contamination is suspected, sonicate 5 minutes each in acetone (or methanol), IPA, then deionized water, wearing clean nitrile gloves. Tighten flanges in a star pattern, opposite bolts in turn, so the gasket is squeezed evenly.

## Safety and Fragility

Vacuum chambers are damaged by surprisingly ordinary mistakes:

* touching knife edges;
* over-tightening or unevenly tightening flanges;
* scratching windows;
* trapping dust or lint on seals;
* venting too quickly;
* exposing a hot turbo pump to air;
* heating a window unevenly;
* running dispenser current without watching the pressure.

## Review Questions

1. Why does a MOT require UHV rather than merely low pressure?
2. At 10⁻¹⁰ Torr there are still millions of molecules per cm³. Why is that acceptable when a single collision ejects a trapped atom?
3. What is the Knudsen number, and what changes physically when it crosses 1?
4. In molecular flow there is no pressure gradient to push gas toward a pump. How does each of the three pumps deal with that?
5. Why is a roughing pump needed before a turbo pump? What actually goes wrong if you start a turbo at atmosphere?
6. Why can an ion pump maintain UHV but not pump from atmosphere?
7. Why is hydrogen the main gas left in a well-baked UHV system?
8. Why is an ion pump, rather than a turbo, used to hold the pressure during MOT operation?
9. What does bake-out remove from the chamber walls, and why is it done while the turbo is still attached?
10. Name three actions that could damage or contaminate a vacuum chamber.

## The Lab

The endpoint is a cleanly assembled chamber and a pumpdown record. If the chamber arrives assembled, still practice inspection, safe handling, pump sequencing, and reading the pressure.

**[Open the Lab &#8594;](lab.md)**
