# Lab - Tunable, Narrow-Linewidth Lasers

## Objective

Set up the Photodigm TO-8 DBR laser, map how it tunes with current and temperature, and choose a stable starting point for spectroscopy.

## Safety Check

Before powering the laser:

* Complete the local laser safety requirements.
* Install the beam blocks, and keep the beam below eye level.
* Confirm the current limit and temperature range with the instructor.
* Never view the beam directly, or through tools not rated for its wavelength and power.
* Disable the laser while changing mounts, cables, or beam-path hardware.
* Wear an ESD wrist strap whenever the diode is out of its mount: one static discharge can destroy it.

## Apparatus

* Photodigm TO-8 DBR laser diode module, 780 nm
* Low-noise current controller
* Temperature controller
* Power meter
* Wavemeter, spectrometer, or rubidium spectroscopy reference if available
* Mirrors, irises, beam blocks, and alignment card rated for near-IR use

## Procedure

### 1. Inspect and Document the Setup

Record the laser model and serial number, current limit, temperature range, and output type. Before turning on, sketch the beam path with every beam block and the expected output direction.

### 2. Turn On at a Conservative Setpoint

Enable temperature control first, at the given starting value, and let it settle: the current heats the chip, and without temperature control the chip, and with it the wavelength, drifts. Then enable the current low and raise it slowly to the starting value, recording where lasing begins.

### 3. Check Output Power and Beam Quality

Measure output power against current over the safe range, and note any change in beam position or shape. Check pointing stability with irises.

### 4. Map Current Tuning

At a fixed temperature, scan the current slowly over the approved range, recording current, power, and wavelength at each point. Without a wavemeter, record what you see now and repeat the scan once spectroscopy is built in Module 2.

Look for smooth regions, sudden jumps, and power steps: a stable region shows no beam jumps, power dropouts, or drift after each step. Do not chase an unstable point by raising the current further: more current moves you along the same pattern of hops and closer to the limit. With a wavemeter, plot frequency against current and note the local slope.

### 5. Map Temperature Tuning

At a safe current, step the temperature across the approved range, letting each setpoint settle; this can take minutes, so record the times. Note both the settled value and the drift while settling.

<docs-figure name="tuning-map" caption="A tuning map: stable regions, mode hops, and a starting point."></docs-figure>

Record whether the power and wavelength keep changing after the controller reaches its setpoint; this separates controller stability from optical stability. Slow thermal drift later shows up as a lock point that wanders or a servo output that walks to its rail.

### 6. Choose a Starting Operating Point

Choose a current and temperature with stable output near the rubidium D2 wavelength, and record why. Module 2 turns this approximate point into an atomic reference.

### 7. Estimate Tuning Sensitivity

Estimate the tuning sensitivities from the scans:

$$
\frac{\Delta \nu}{\Delta I}
\qquad\text{and}\qquad
\frac{\Delta \nu}{\Delta T}
$$

or their wavelength equivalents. They need not be precise: they set the scan amplitude in Module 2 and the modulation amplitude in Module 3. If the response is nonlinear, use the local slope at the chosen point, not an average over the range.

## Deliverables

* A labeled sketch or photo of the setup and beam path.
* Output power against current.
* The current and temperature tuning record, with mode hops and drift.
* The chosen starting point for spectroscopy.
* Why current and temperature are not interchangeable knobs.
* The local tuning sensitivities at the chosen point, if you could measure them.
