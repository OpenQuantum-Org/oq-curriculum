# Lab - Beam-Shaping and Polarization Control

## Objective

Feed the locked light into the beam-launch rig, measure and adjust the six MOT beams (waists, powers, balance, circular polarization), and verify the anti-Helmholtz coils, leaving the system ready to trap in Module 7.

## Safety Check

* Block or contain every beam into and out of the launch rig.
* Treat every launch output as a live beam once light is coupled in.
* Adjust only the launch rig's designated controls.
* Use low power for profiling and polarization checks.
* Never look through the chamber along a beam axis.
* Confirm the coil current limits and cooling before energizing the coils.

## Apparatus

* Locked laser with its repump sideband (Module 3)
* PM fiber output from Module 4
* Monolithic MOT beam-launch rig and its input coupler
* Power meters for input and launch outputs
* Beam profiler or camera-based beam-size tool
* Quarter-wave plates or built-in polarization controls
* Polarization analyzer optics
* Anti-Helmholtz coils and current supply
* Beam cards, irises, and camera viewer rated for the wavelength
* Vacuum chamber

## Procedure

### 1. Confirm Laser Frequency State

Confirm the laser is locked, and record the lock status, error signal, VCO frequency, and modulation settings.

Write down the detuning sign convention: whether turning the repump-frequency knob up moves the cooling light toward or further below resonance. An ambiguous sign makes MOT optimization impossible to reproduce.

### 2. Confirm Fiber Output

Measure the power and polarization after the PM fiber and compare the power with the MOT budget.

Verify the isolator: rotate it for maximum forward transmission (some clipping at the aperture is normal), then reverse it and measure the transmitted power both ways. The isolation is

$$
\text{Isolation (dB)} = 10\log_{10}\left(\frac{P_\text{forward}}{P_\text{backward}}\right)
$$

OpenQuantum's dual-stage isolator should give about 60 dB. Adjusting it can shift the upstream alignment, so re-check the spectroscopy retro-reflection afterward.

### 3. Couple Into The Beam-Launch Rig

Connect the PM fiber to the launch input and optimize the coupled power with the designated controls only, without touching the lock. Measure each output and note any imbalance.

<docs-figure name="launch-feed" caption="From the PM fiber into the beam launch."></docs-figure>

The input polarization changes the split ratios and the circular polarization downstream. Rotate only the upstream waveplate while watching the outputs, and record the setting that gives the intended balance.

### 4. Check Output Paths

At low power, check that each beam passes through the intended region of the chamber. A beam that misses the center cannot help trap, and later its misalignment looks like a power imbalance.

### 5. Measure Beam Powers

Measure the power in each beam, allowing for known losses before the chamber. The MOT depends on each beam's intensity, not the total: plenty of total power still fails if one axis is weak or clipped. If power is low, find where it goes: before the fiber, in it, at the launch input, or inside the rig.

### 6. Estimate Beam Waists

Measure each beam's size near the trap region, or at accessible planes and propagate. Calculate each beam's intensity and saturation parameter.

<docs-figure name="beam-waist-measurement" caption="Measuring a beam waist."></docs-figure>

Note what the tool reports, Gaussian σ, 1/e² radius, or FWHM, and convert before calculating intensity. With a camera, subtract the background and avoid saturated pixels.

### 7. Balance The MOT Beams

Balance each counter-propagating pair with the launch controls. Perfect equality is not needed, but a strong imbalance pushes the cloud and reduces capture.

### 8. Circularize The Beams

Set each beam circular and check it with an analyzer, recording the waveplate settings. Handedness is defined along each beam's own direction.

<docs-figure name="polarization-checkout" caption="Telling linear, elliptical, and circular polarization apart."></docs-figure>

For a retro-reflected beam, account for the reflection and the double pass through the waveplate: the polarization at the atoms can differ from what you measured before the mirror.

### 9. Verify Coil Configuration

Energize the coils within their limits. Record the coil current, polarity convention, and beam handedness together: only their *combination* decides whether the force points in or out.

The target is 10&#8211;15 G/cm at about 1 A (see the module background for the winding). Check the anti-Helmholtz condition with a compass along the coil axis: the needle should flip as it passes through the center. If it points the same way on both sides, the coils are wired Helmholtz and will not trap.

### 10. Readiness Checklist

Before leaving the module, record:

* laser current and temperature;
* spectroscopy lock point and lock status;
* fiber coupling efficiency;
* launch input power and launch output powers;
* per-beam waist and saturation parameter;
* polarization handedness per beam and coil polarity convention;
* any observed clipping or unstable outputs.

Then write down the first search ranges for cooling detuning, repump, coil current, and beam power, worked out from the measured power budget and the lock point. Module 7 starts from them.

## Deliverables

* A diagram of the feed from laser to fiber to launch rig.
* Powers at the fiber output, launch input, and launch outputs.
* Each beam's power, waist (with its definition), intensity, and saturation parameter.
* The polarization and coil-polarity record.
* The lock status and frequency settings.
* The predicted first MOT search ranges for detuning, coil current, and beam power.
