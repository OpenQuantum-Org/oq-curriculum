# 8 - Trapped Atom Experiments

The MOT is also a source of cold atoms to measure. Here you measure its temperature: shutter the trapping beams, let the atoms fly ballistically, and image how fast the cloud spreads. Temperature is the spread of atomic velocities, so hotter clouds expand faster. The skills are general: acquire images with controlled timing, fit them honestly, and quantify the uncertainty.

## Imaging The Cloud

A camera records the cloud's fluorescence or absorption, along with background light, camera offsets, hot pixels, and scattered light. Subtract a background image, then fit the cloud, usually as a Gaussian whose width measures its size. Repeating after different release times gives the expansion.

<docs-figure name="gaussian-fit" caption="From raw image to fitted cloud width."></docs-figure>

A two-dimensional Gaussian fit has the form

$$
I(x,y)=I_\text{bg}+A\exp\left[-\frac{(x-x_0)^2}{2\sigma_x^2}-\frac{(y-y_0)^2}{2\sigma_y^2}\right].
$$

The center $$(x_0,y_0)$$ tracks the cloud's position and the widths $$\sigma_x, \sigma_y$$ its size; the amplitude relates to fluorescence or optical depth. Pixel size and magnification convert pixels to length.

## Time-of-Flight and Escape Velocity

In a time-of-flight measurement the trap is turned off for a controlled time before imaging, and the cloud expands according to its velocity distribution:

$$
\sigma^2(t) = \sigma_0^2 + \frac{k_B T}{m}t^2
$$

where $$\sigma(t)$$ is the width after expansion time $$t$$, $$\sigma_0$$ the initial size, $$T$$ the temperature, and $$m$$ the atomic mass.

The experiment can also be framed as escape: shutter the beams and watch how quickly atoms leave the imaging region. Either way, record the camera exposure, shutter delay, coil turn-off, and trigger sequence.

### Extracting a Temperature

Plot $$\sigma^2$$ against $$t^2$$ rather than $$\sigma$$ against $$t$$, and the model becomes a straight line,

$$
\sigma^2 = \sigma_0^2 + \left(\frac{k_B T}{m}\right)t^2
$$

with intercept $$\sigma_0^2$$ (the initial cloud size) and slope $$k_BT/m$$. Temperature comes from the slope alone:

$$
T = \frac{m}{k_B}\times\text{slope}
$$

A straight line is easy to check by eye, so a bad dataset shows itself. The initial size, a nuisance here, separates into the intercept instead of correlating with the temperature. And curvature in a plot that *should* be straight is direct evidence of a systematic error, most often a timing offset.

Clouds at long times are larger, dimmer, and fit worse, so weight each point by $$1/\delta\sigma^2$$ to keep the noisiest points from dominating the slope.

### Propagating the Uncertainty

Because temperature is proportional to a single fitted slope, the fractional uncertainties carry through:

$$
\frac{\delta T}{T} = \frac{\delta(\text{slope})}{\text{slope}}
$$

Two more inputs are easy to forget. Widths are measured in pixels, so temperature depends on the *square* of the magnification:

$$
\frac{\delta T}{T} \supset 2\,\frac{\delta M}{M}
$$

A 5% magnification error is a 10% temperature error. Calibrate against a known object at the cloud plane, not from a lens specification.

If the true expansion time differs from the programmed delay by a fixed offset $$t_\text{off}$$, every point shifts along the $$t^2$$ axis and the slope is biased, worst when $$t_\text{off}$$ is a sizable fraction of the shortest time. Measure over as long a lever arm as the signal allows.

Quote a temperature with its uncertainty and the number of points. One expansion image is not a measurement: it is one equation with two unknowns, $$\sigma_0$$ and $$T$$.

### Systematic Errors, and Which Direction They Push

Random noise averages down; systematics do not, and each biases the answer in a known direction:

| Effect | Mechanism | Bias on $$T$$ |
| --- | --- | --- |
| Unmeasured timing offset | true $$t$$ differs from programmed delay | either sign, depending on offset sign |
| Finite camera exposure | cloud expands *during* the exposure, blurring the image | too high |
| Saturated pixels | peak is clipped, so the Gaussian fit widens to compensate | too high |
| Background not subtracted | offset pedestal broadens the fitted wings | too high |
| Stray light / scattered beam | adds a broad component under the cloud | too high |
| Residual magnetic field | cloud is still weakly confined, so it expands more slowly | too low |
| Atoms leaving the field of view | truncated wings narrow the fitted width | too low |

Most imaging faults make the cloud look *bigger*, so the temperature reads too high. If yours is far below the 146 µK Doppler limit, check for residual field and for atoms leaving the frame before claiming sub-Doppler cooling.

### Judging the Fit

* **Plot the residuals**, not just the curve. An arc, or one side high and the other low, means a wrong model or a systematic; structureless scatter is what you want.
* **Check the intercept.** $$\sigma_0^2$$ should be positive and close to the cloud size at the shortest time. A negative intercept signals a timing offset.
* **Compare with expectation.** Far above the Doppler limit suggests heating or a bad fit; far below suggests residual confinement or clipping.
* **Repeat the measurement.** Two datasets that disagree by more than their uncertainties mean the uncertainty is underestimated, itself worth recording.

<time-of-flight-explorer></time-of-flight-explorer>

Use the actual free-expansion time, not the programmed delay: mechanical shutters, AOMs, camera triggers, and coil drivers all add delays.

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
