# Lab - FM Spectroscopy and Laser Locking

## Objective

Generate a frequency-modulated absorption signal, demodulate it to produce a zero-crossing error signal, and use that signal to lock the laser to a rubidium spectroscopy feature.

## Safety Check

* Keep the spectroscopy beams blocked and enclosed as in Module 2.
* Stay within the approved modulation amplitude and current limits.
* Confirm the feedback output cannot drive the laser outside safe operation.
* Make changes slowly while the loop is closed.

## Apparatus

* Saturated absorption setup from Module 2
* Laser current modulation input or equivalent actuator
* Function generator or modulation source
* Lock-in amplifier or software demodulation system
* Servo controller or feedback electronics
* Oscilloscope with at least two channels
* Optional frequency counter, wavemeter, or diagnostic photodiode

### Hardware

In OpenQuantum the loop runs on a Red Pitaya with Linien and locks a microwave sideband to the F=2 &#8594; F'=3 repump feature (see "Sideband Locking in OpenQuantum" in the module background). Starting parameters: modulation 3 MHz at 0.6 Vpp, sweep 59 Hz, filters 18000 Hz (1st order) and 9000 Hz (2nd order), and gains P = 900, I = 30, D = 0. Tune from there with Linien's noise-analysis tool.

## Procedure

### 1. Recover Saturated Absorption

Start with the Module 2 spectroscopy working, and record a trace before adding modulation. It is the baseline for telling whether later changes come from modulation, demodulation, or feedback.

### 2. Apply A Small Frequency Modulation

Apply a small sinusoidal modulation and watch the detector while scanning. It should be visible without washing out the feature or sweeping across several resonances. Record its frequency, amplitude, and input, and note any visible amplitude modulation.

Using the Module 2 frequency scale, keep the excursion small compared with the spacing between neighboring features; too large, and the error signal distorts or mixes several resonances.

### 3. Demodulate The Signal

Demodulate the detector signal against the reference. Set the low-pass filter so the output is smooth but still follows the scan, and tune the phase for a clean dispersive shape around the chosen feature.

<docs-figure name="phase-rotation" caption="In-phase and quadrature signals as the demodulation phase turns."></docs-figure>

Record both quadratures. A strong quadrature component points to a phase error, residual amplitude modulation, or a delay in the detection chain. The right phase gives a steep zero crossing with little offset drift.

### 4. Choose The Lock Point

Pick a zero crossing with a steep, clean slope and enough capture range, adjusting the offset so it sits at zero volts. Record the unlocked error signal and its absorption trace.

### 5. Close The Loop

Close the loop at low gain and watch the error signal. If it runs away at once, open the loop and reverse the sign. Raise the gain gradually until the error is held near zero without oscillating.

Watch the actuator output too. A locked error signal is not enough if the actuator is quietly drifting toward its limit; a healthy lock leaves correction range for future disturbances.

### 6. Stress Test The Lock

Disturb the system gently: tap the table away from the optics, or nudge the offset. Check that the lock recovers. Record the failure modes with gain too low, gain too high, and the laser starting too far from the lock point.

### 7. Measure Short-Term Lock Quality

Record the locked error signal for a fixed interval and estimate its peak-to-peak and RMS noise. Compare how far the laser drifts over the same time with the loop open and closed. No full noise spectrum is needed, only evidence that feedback improves stability on the timescales the next modules need.

## Deliverables

* The saturated absorption trace before modulation.
* The error signal, with modulation settings and demodulation phase.
* The locked error signal.
* Feedback sign, gain range, and failure modes.
* Why you chose that zero crossing.
* Lock stability, or drift with the loop open versus closed.
