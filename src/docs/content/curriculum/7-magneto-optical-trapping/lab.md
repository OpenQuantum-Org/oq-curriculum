# Lab - Magneto-Optical Trapping

## Objective

Energize the quadrupole coils, release rubidium vapor into the chamber, and search systematically for a magneto-optical trap. Verify that what appears is a real trap rather than stray fluorescence, and record the operating parameters that produce it.

## Safety Check

* Block all MOT beams and retro-reflections outside their intended paths.
* Never look through the chamber along a beam axis.
* Confirm the coil current limits and cooling before energizing the coils.
* The dispenser can damage the vacuum: watch the ion-pump pressure the whole time it is on.

## Apparatus

* The MOT optical system from Module 6
* The locked laser with its repump sideband
* Anti-Helmholtz coils and current supply
* Rubidium dispenser and its current supply
* Ion-pump controller with pressure readout
* Camera or fluorescence viewing system

## Procedure

Start from the search ranges predicted at the end of Module 6. If the trap appears far outside them, something upstream is not what you think.

### 1. Energize The Coils

Bring the coils to about 1 A, for a gradient of 10&#8211;15 G/cm, and confirm the polarity recorded in Module 6 has not changed.

### 2. Start The Dispenser

Set the dispenser to 4 A, wait 30 seconds, and watch for a diffuse glow in the cell: fluorescence, not yet a trap. If none appears, raise it by 0.5 A and wait again, up to 7 A.

**Watch the ion-pump pressure at every step. If it rises above 10⁻⁷ Torr, turn the dispenser off at once**, let the pressure recover, and retry at a lower current.

Do not search until fluorescence is visible: without it there is nothing to trap, and no optics adjustment will help.

### 3. Search For The MOT

Scan detuning, coil current, and beam power around the predicted settings. A MOT is a localized bright cloud near the field zero, not a diffuse glow along the beams. Optimize gently:

* adjust cooling detuning;
* adjust repump power;
* tune coil current;
* rebalance beam powers;
* check polarization signs;
* verify vapor pressure or dispenser state.

Change one thing at a time, in this order: lock, repump, coil current near the expected gradient, cooling detuning, camera exposure, then power balance and polarization. A MOT found by turning many knobs at once is hard to reproduce.

**Detuning target:** 10&#8211;14 MHz red of the F=3 &#8594; F'=4 cooling transition. At zero detuning there is no damping; blue detuning heats.

### 4. Confirm It Is A Real Trap

A bright spot is not necessarily a trap. A real MOT responds to whatever makes its restoring force:

* **Block one beam.** The cloud should disappear, and return when the beam is restored.
* **Switch off the coils.** Without the field gradient there is no restoring force; the localized cloud should vanish, leaving at most diffuse fluorescence.
* **Vary the coil current.** The trap should visibly compress or expand as the gradient changes.

If the bright region survives all three tests unchanged, it is scattered light or vapor fluorescence rather than trapped atoms.

### 5. Record Operating Parameters

Record the settings as soon as a MOT appears. Then change one parameter at a time to learn its sensitivity (reduce the repump, reverse the coils if safe, detune, spoil a polarization), returning to the working settings after each.

## Deliverables

* An image of the first MOT.
* The trapping settings, compared with the ranges predicted in Module 6.
* The results of the three trap tests.
* Two deliberate failure cases and their symptoms.
* The dispenser current and the pressure response.

## Troubleshooting Reference

A MOT needs five things at once: the right laser frequency, enough intensity, the right polarization, the right magnetic field, and good vacuum with rubidium present. The symptoms of each failure look alike, so check them in this order, most common first.

**A. Laser frequency.** Is the laser on, and the repump? Without the repump sideband there is no error signal to lock to (Module 3). Does the spectroscopy show troughs? A flat signal near 0 V means the beam is missing the photodetector; a railed one means too much power on it. Once locked, the sideband should sit on F=2 &#8594; F'=3 and the carrier, one VCO frequency below, on F=3 &#8594; F'=4. Common failures: a **mode hop** (the spectrum vanishes; adjust the temperature slightly), a **lock to the wrong feature** such as a crossover (a stable lock but never a MOT; re-identify the peaks and relock), and **oscillation or frequent unlocking** (gains too high; reduce P first).

**B. Intensity and alignment.** Each arm needs well above $$I_\text{sat}$$: at least 3 mW in a ~1 cm beam. Only correctly circular light cools, so a beam with enough power but poor circularity is still too weak. Common failures: the half-wave plate before the spectroscopy splitter diverting too much power, low fiber coupling (Module 4: key misalignment, collimator position, a misplaced asphere), or one weak arm (a dirty fiber face or bad splitter connection).

**C. Polarization.** Check the PM fiber key is vertical at each port, and that every rotating optic really is a quarter-wave plate: parts get swapped in assembly, and a half-wave plate cannot make circular light at any angle. The beam along the coil axis should be LHCP; all others RHCP.

**D. Magnetic field.** Confirm about 1 A is flowing and the coils are anti-Helmholtz (the compass check in Module 6). A MOT should compress as the current rises; one that ignores the current suggests a disconnected or shorted coil.

**E. Vacuum and rubidium.** Confirm fluorescence before searching; without it there is nothing to trap. If the pressure will not recover below 10⁻⁸ Torr after the dispenser is off, suspect a leak rather than the dispenser.
