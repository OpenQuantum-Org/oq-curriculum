# Lab - Trapped Atom Experiments

## Objective

Measure the cloud's temperature: shutter the beams, image the cloud, and extract its expansion or escape from the images.

## Safety Check

* Keep the laser and coil interlocks active during automated sequences.
* Confirm the shutters fail safe, never leaving a beam open unexpectedly.
* Record every change to camera exposure or gain.
* Check the coil turn-off limits and inductive-load protection before fast switching.

## Apparatus

* Working MOT from Module 7
* Camera or imaging system
* Beam shutters or AOM controls for cooling and repump light
* Coil current control or trigger input if used
* Timing controller, function generator, or software trigger system
* Analysis software for background subtraction and Gaussian fitting

## Procedure

### 1. Acquire Reference Images

Take a MOT image at normal settings, then a background image with no atoms but the same exposure and, as far as possible, the same scattered light: subtraction removes only what the two images share. Record the camera gain, exposure, frame rate, lens settings, and region of interest.

### 2. Build A Timing Sequence

Build a sequence that loads the MOT, releases the atoms, waits a controlled time, and images them. Record its timing diagram, including the shutter and camera trigger delays, the exposure, and whether the coils stay on during release.

<docs-figure name="timing-sequence" caption="The release-and-image timing sequence."></docs-figure>

Measure the shutter delay, or the RF turn-off time for AOMs; if the coils are switched, note eddy currents and driver decay. Record both the commanded times and your best estimate of the real times at the atoms.

### 3. Take A Release Series

Take images at several release times, with repeats at the same delay if time allows. Hold the detuning, beam power, camera gain, and vapor steady through the series.

### 4. Analyze Cloud Size Or Escape

Subtract the background from each image and fit the cloud with a two-dimensional Gaussian (or one-dimensional slices) for its width, center, and integrated signal. For escape, define a region of interest and track how the signal leaves it.

<time-of-flight-explorer></time-of-flight-explorer>

Convert widths from pixels to meters with the calibrated magnification. Without a calibration, report camera units and call the temperature relative. Avoid saturated images, which clip the peak and widen the fit.

### 5. Estimate Temperature

For expansion, plot $$\sigma^2$$ against $$t^2$$ and take the temperature from the slope. For escape, compare the measured decay or escape threshold with the instructor's model. State your assumptions either way.

For a ballistic Gaussian cloud,

$$
T = \frac{m}{k_B}\frac{d\sigma^2}{dt^2}.
$$

Use the rubidium-85 mass. Calculate a temperature for each axis, or explain why one is more reliable; disagreement can mean anisotropy, a calibration error, residual forces during release, or fit artifacts.

### 6. Check Systematics

Repeat at least one timing point, and consider the main errors (see the module background for which way each pushes the result):

* camera saturation;
* changing background light;
* finite shutter closing time;
* magnetic fields remaining on during release;
* cloud not being Gaussian;
* fit region chosen too tightly;
* MOT moving during release;
* calibration error in pixel size.

### 7. Report The Result

Report the temperature with its uncertainty, the fitted slope, the pixel calibration, the release times, and the images used. If the result is implausible, do not hide it: name the likely systematic and the measurement that would settle it.

## Deliverables

* The timing diagram.
* The MOT and background images.
* The release or escape series.
* The fit results and temperature.
* The largest likely systematic error.
* The pixel calibration, or a note that the result is relative.
