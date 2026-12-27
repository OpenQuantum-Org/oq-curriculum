# Lab - Fiber Coupling and Polarization Control

## Objective

Couple the locked laser into a polarization-maintaining fiber, align the input polarization to the fiber slow axis, and document transmission and polarization quality.

## Safety Check

* Cap or block fiber outputs until you know where they point.
* Treat a fiber output as a laser beam; it can emerge at an unexpected height or angle.
* Couple at low power first.
* Never touch fiber faces or optics with bare fingers.

## Apparatus

* Locked laser output from Module 3
* Half-wave plate and polarizing beam splitter
* Steering mirrors
* Fiber coupling lens or objective
* PM fiber patch cable and mount
* Power meter for input and output power
* Linear polarizer or analyzer for extinction measurement
* Optional camera or beam profiler

### Hardware and Targets

OpenQuantum's coupler uses two lenses, CM230 near the diode and CM240 near the fiber port (see "Two-Lens Diode-to-Fiber Coupling in OpenQuantum"), feeding a 1&#215;3 fiber splitter. Coupling target: **about 53%, at least 40%**. Each of the three MOT beam arms then needs **at least 3 mW after splitter losses**. The connector key must align with the input polarization, vertical in OpenQuantum. A key rotated 90&#176; still couples power but does not maintain polarization.

## Procedure

### 1. Prepare Input Polarization

Set the power and a clean linear polarization with the half-wave plate and PBS, and measure the power before the coupler. Align the polarization roughly with the slow-axis mark if there is one; otherwise optimize it after coupling.

Measure both PBS ports while rotating the waveplate, to confirm both optics behave, and record the angle used for the first launch.

### 2. Establish A Clean Beam Into The Coupler

Steer the beam with the two mirrors so it is centered on the coupling lens, roughly normal to the fiber face, and unclipped. Irises before the coupler separate upstream pointing errors from coupler adjustments.

Record the lens position before moving it. The lens sets the waist size and location; the mirrors set position and angle. Keeping them separate makes the optimization reproducible.

### 3. Find First Light

With a power meter at the fiber output and low power in, adjust coarsely until any light appears; the visual fault locator trick from the module background helps. Then work gently: large random turns lose the signal.

### 4. Optimize Coupling

**Walk the beam** between the two mirrors (the module background explains why single knobs stall):

1. Peak the coupled power using the second mirror alone, and note the value.
2. Turn one axis of the first mirror slightly. The power drops.
3. Recover the peak using the same axis of the second mirror.
4. If the new peak is higher than the old one, keep walking that way; if lower, reverse direction.
5. When that axis stops improving, switch to the other axis, and shrink the step size as you converge.

Check periodically that the beam is still centered on the lens and unclipped. If the power plateaus well below target, revisit the collimation and waist instead of turning the same knobs harder.

### 5. Align To The PM Fiber Axis

Put a linear analyzer after the fiber and rotate the input half-wave plate for the best extinction, meaning nearly all light is on one axis. Record that angle and whether you think the axis is the slow one.

To measure extinction, rotate the analyzer for the maximum and minimum output, with the input fixed. If the minimum is near the noise floor, report a lower bound.

### 6. Record Transmission And Stability

Measure the power before the coupler and after the fiber, and calculate the coupling efficiency. Watch the output for a few minutes for drift, and check whether moving the fiber gently changes the polarization or power.

High power with poor extinction means fixing the polarization and axis alignment, not more coupling. High extinction with low power means the polarization is fine and the mode matching needs work.

## Deliverables

* A sketch with mirrors, waveplate, PBS, coupler, and fiber.
* Input power, output power, and coupling efficiency.
* The best waveplate angle for the PM-axis launch.
* The extinction ratio after the fiber.
* The adjustments that most improved coupling.
* Which settings optimized power and which optimized extinction.
