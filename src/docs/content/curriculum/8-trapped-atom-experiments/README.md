# 8 - Trapped Atom Experiments

The MOT is also a source of cold atoms to measure. This module measures its temperature: switch off the trapping beams, let the atoms fly freely, and image how fast the cloud spreads. The skills carry over to any experiment: take images with controlled timing, fit them honestly, and say how uncertain the answer is.

## Why Spreading Measures Temperature

**Temperature is the spread of velocities.** Temperature measures how fast atoms move at random. In a gas at temperature $$T$$, the motion along any one direction carries, on average, a kinetic energy of $$\tfrac12 k_B T$$, where $$k_B$$ is Boltzmann's constant. Since kinetic energy is $$\tfrac12 m v^2$$, the spread of velocities, $$\sigma_v$$, satisfies

$$
\tfrac12 m\sigma_v^2 = \tfrac12 k_B T \quad\Longrightarrow\quad \sigma_v^2 = \frac{k_B T}{m}
$$

**Released atoms fly in straight lines.** With the beams and coils off, no force acts except gravity, which moves the whole cloud but does not spread it. An atom that starts at $$x_0$$ with velocity $$v$$ is at $$x_0 + vt$$ after a time $$t$$.

**The two spreads add.** Starting position and velocity are unrelated, and for unrelated random quantities, the squared spreads add. The spread of positions after time $$t$$ is therefore

$$
\sigma^2(t) = \sigma_0^2 + \sigma_v^2 t^2 = \sigma_0^2 + \frac{k_B T}{m}t^2
$$

where $$\sigma_0$$ is the cloud's starting size. A hot cloud spreads fast; a cold one barely grows. At the 146 µK Doppler limit (Module 7), $$\sigma_v = \sqrt{k_BT/m} \approx 12$$ cm/s, so in 10 ms the spread grows by 1.2 mm, about the size of the cloud itself. Release times from a few to a few tens of milliseconds therefore span the whole change from starting size to free flight.

<docs-figure name="tof-expansion"></docs-figure>

This is a **time-of-flight** measurement. It needs precise timing: record the camera exposure, shutter delay, coil switch-off, and trigger sequence.

## Imaging The Cloud

**A camera sees the cloud plus everything else.** The image contains the cloud's glow along with background light, camera offsets, hot pixels, and scattered laser light. Subtract a background image taken without atoms, then fit the cloud with a Gaussian bell whose width measures its size.

<docs-figure name="gaussian-fit" caption="From raw image to fitted cloud width."></docs-figure>

A two-dimensional Gaussian fit has the form

$$
I(x,y)=I_\text{bg}+A\exp\left[-\frac{(x-x_0)^2}{2\sigma_x^2}-\frac{(y-y_0)^2}{2\sigma_y^2}\right]
$$

where $$I_\text{bg}$$ is the leftover background, $$A$$ the peak brightness, $$(x_0,y_0)$$ the cloud's center, and $$\sigma_x, \sigma_y$$ its widths. The pixel size and the imaging magnification convert widths from pixels to meters.

## Extracting a Temperature

**Plot $$\sigma^2$$ against $$t^2$$, and the model becomes a straight line.** Its intercept is $$\sigma_0^2$$ and its slope is $$k_BT/m$$, so the temperature comes from the slope alone:

$$
T = \frac{m}{k_B}\times\text{slope}
$$

This plot does three jobs at once:

* **A straight line is easy to check by eye,** so a bad dataset shows itself.
* **The starting size separates out** into the intercept, instead of getting tangled with the temperature.
* **Curvature is evidence.** A plot that should be straight but bends points to a systematic error, most often a timing offset.

**Weight the points by how well they are measured.** At long times the cloud is larger and dimmer, so its width is less certain. Weight each point by $$1/\delta\sigma^2$$ so the noisiest points do not dominate the slope.

**One image is not a measurement.** A single width gives one equation with two unknowns, $$\sigma_0$$ and $$T$$. It takes several release times to separate them.

<time-of-flight-explorer></time-of-flight-explorer>

## How Uncertain Is It?

**The slope's uncertainty carries straight through.** Since $$T$$ is proportional to the slope,

$$
\frac{\delta T}{T} = \frac{\delta(\text{slope})}{\text{slope}}
$$

**Magnification counts twice.** Widths are measured in pixels and converted with the magnification $$M$$. The slope is a width squared, so an error in $$M$$ enters twice:

$$
\frac{\delta T}{T} \supset 2\,\frac{\delta M}{M}
$$

A 5% magnification error is a 10% temperature error. Calibrate with a known object placed where the cloud is, not from a lens specification.

**A timing offset bends the line.** The atoms are freed when the beams actually go dark, not when the program says. Shutters, camera triggers, and coil drivers all add delays. If the true flight time differs from the programmed one by a fixed $$t_\text{off}$$, every point slides along the $$t^2$$ axis by a different amount, so the line bends and its slope is biased. The bias is worst when $$t_\text{off}$$ is a large fraction of the shortest time, so measure over as long a range of times as the signal allows, and use the measured flight time, not the programmed delay.

Quote a temperature with its uncertainty and the number of points.

## Systematic Errors, and Which Way They Push

**Random noise averages down; systematic errors do not.** But each one pushes the answer in a known direction:

| Effect | Mechanism | Bias on $$T$$ |
| --- | --- | --- |
| Unmeasured timing offset | true flight time differs from the programmed delay | either sign, depending on the offset's sign |
| Finite camera exposure | cloud expands *during* the exposure, blurring the image | too high |
| Saturated pixels | the peak is clipped, so the fit widens to compensate | too high |
| Background not subtracted | a flat offset broadens the fitted wings | too high |
| Stray light | adds a broad glow under the cloud | too high |
| Leftover magnetic field | cloud is still weakly held, so it spreads more slowly | too low |
| Atoms leaving the image | cut-off wings narrow the fitted width | too low |

**Most faults make the cloud look bigger, so the temperature reads too high.** Almost anything that adds light or blur widens the fit. If yours is far below the 146 µK Doppler limit (Module 7), check for leftover field and for atoms leaving the frame before claiming cooling below it.

## Judging the Fit

* **Plot the residuals,** the data minus the fit, not just the curve. An arc, or one side high and the other low, means a wrong model or a systematic error; featureless scatter is what you want.
* **Check the intercept.** $$\sigma_0^2$$ should be positive and close to the cloud size at the shortest time. A negative intercept signals a timing offset.
* **Compare with expectation.** Far above the Doppler limit suggests heating or a bad fit; far below suggests leftover confinement or clipping.
* **Repeat the measurement.** Two datasets that disagree by more than their uncertainties mean the uncertainty is underestimated, which is itself worth recording.

## Review Questions

1. Why does cloud expansion reveal temperature?
2. Why plot $$\sigma^2$$ against $$t^2$$ rather than fitting $$\sigma(t)$$ directly?
3. Why can a single expansion image never yield a temperature?
4. A 5% error in magnification produces what fractional error in temperature, and why?
5. What timing signals must be recorded for a release-and-image experiment, and why does a late release (atoms freed later than the programmed time) pull the fitted intercept down, and below zero for a small cloud?
6. Why do most imaging systematics bias the temperature *upward* rather than in random directions?
7. Your measured temperature is well below the Doppler limit. What should you check before believing it?
8. What does structure in the fit residuals tell you that the fitted curve alone does not?

## The Lab

The endpoint is a temperature with a transparent analysis record: timing settings, images, background subtraction, fit model, uncertainty, and the dominant systematic errors.

**[Open the Lab &#8594;](lab.md)**
