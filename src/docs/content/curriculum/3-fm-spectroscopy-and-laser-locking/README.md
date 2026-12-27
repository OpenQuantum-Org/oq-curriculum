# 3 - FM Spectroscopy and Laser Locking

A saturated absorption peak from Module 2 marks an atomic frequency, but it cannot steer a laser. At the top of a peak the signal barely changes with frequency, and on either side it changes in opposite directions. Feedback needs an **error signal**: zero at the lock point, with a sign that says which way to correct. FM spectroscopy makes one by dithering the laser frequency and measuring how the spectroscopy signal responds, and lock-in detection rejects most of the slow technical noise along the way.

OpenQuantum runs the loop on a **Red Pitaya FPGA board** with the open-source **Linien** software, which handles modulation, demodulation, PID, and lock-point selection. It locks a microwave-generated sideband rather than the carrier; the last section explains what that means for the lock point.

## Sidebands and Frequency Modulation

A sinusoidally modulated laser is a carrier plus sidebands offset by the modulation frequency. For small modulation depth, most of the power stays in the carrier.

Modulating the diode current is convenient and fast, but it also modulates the power, so the measured signal is never a perfect textbook derivative.

<docs-figure name="sidebands" caption="Carrier and FM sidebands scanned across an absorption line."></docs-figure>

A frequency-modulated optical field can be written schematically as

$$
E(t)=E_0 \cos\left(\omega_0 t+\beta \sin \omega_m t\right)
$$

where $$\omega_0$$ is the carrier frequency, $$\omega_m$$ the modulation frequency, and $$\beta$$ the modulation index. For small $$\beta$$, only the first sidebands matter.

The modulation frequency should be high enough to escape slow technical noise, low enough for the detector, lock-in, and laser to follow, and away from electronic pickup.

## Lock-In Detection

A lock-in amplifier multiplies the detector signal by a reference at the modulation frequency, $$\cos(\omega_m t+\phi)$$, then low-pass filters the product. Only the part of the signal coherent with the reference survives; broadband noise is strongly reduced.

The demodulation phase $$\phi$$ matters: set wrong, the useful signal moves into the other quadrature or mixes with amplitude modulation.

<docs-figure name="lockin-mixing" caption="Mixing with the reference, then filtering out the high-frequency term."></docs-figure>

The low-pass time constant trades noise for speed. Too long, and during a scan it smears the signal and shifts the zero crossings.

## From Dither To Error Signal

For small modulation, the lock-in output is proportional to the local slope of the absorption signal: positive on one side of a resonance, negative on the other, and zero at the lock point. This is the error signal. It has:

* a **lock point**, where it crosses zero;
* a **slope**, which converts frequency error into voltage;
* a **capture range**, outside which it no longer corrects.

The derivative picture breaks down for large modulation, saturated absorption, amplitude modulation, or asymmetric lines. Judge an error signal by whether it gives a clean, reproducible zero crossing at the frequency you want.

Below, the upper panel is a simulated rubidium-85 saturated absorption spectrum (CO marks a crossover) and the lower panel is the error signal the lock-in makes from it. Residual AM is the amplitude modulation that rides along with the frequency modulation, as a fraction of the signal.

<error-signal-explorer></error-signal-explorer>

* **Increase the modulation depth.** At a few megahertz the error signal is a clean derivative. Past the linewidth it broadens and neighboring features merge: more slope and capture range, less resolution.
* **Rotate the phase with residual AM at zero.** The signal scales by $$\cos\phi$$ and vanishes at 90°. Pure FM can get the size wrong, never the shape.
* **Add residual AM and rotate again.** This is the realistic case, since current modulation also modulates power. An absorption-shaped term leaks in and pushes the zero crossing off line center. Tuning the phase in the lab nulls exactly this.

## Feedback and Laser Locking

The loop measures the error signal, filters it, and sends a correction to the laser: drift high, get pushed low. The sign must be right. Too little gain and the lock drifts away; too much and it oscillates. An offset locks to the wrong point, and a small capture range means bringing the laser near the feature by hand first.

<docs-figure name="feedback-loop" caption="The feedback loop, from laser to actuator."></docs-figure>

The servo is a filter between the error signal and the actuator. Proportional gain reacts to the present error, integral gain removes long-term offsets, and derivative gain can damp ringing but amplifies noise. What matters most is sign and bandwidth: push toward the zero crossing, and do not try to correct faster than the actuator and measurement respond.

The simulator below runs a closed loop with a realistic delay and injects two disturbances, a step and a sharper kick:

<pid-servo-simulator></pid-servo-simulator>

Tune it in the order you would tune real hardware:

* **P alone.** The response gets faster, but an offset remains: proportional gain needs a non-zero error to produce any output. Push P high and the loop rings, then oscillates, because the correction arrives late.
* **Add I.** The integral keeps pushing until the error is zero, removing the offset. Too much and the loop overshoots and hunts. If I drives the output onto its rail, the integrator has wound up and recovers slowly.
* **Add D last, if at all.** It damps ringing but multiplies high-frequency noise. In OpenQuantum, start at $$D = 0$$; it usually stays there.

The high-gain instability comes from the loop delay, the subject of the next section.

## How the PID Runs on the FPGA

The servo is neither an analog circuit nor a program on a normal computer: it is a digital loop built into FPGA logic on the Red Pitaya.

### Why an FPGA

The Red Pitaya STEMlab 125-14 is built around a Xilinx Zynq chip, which holds a dual-core ARM CPU and a block of reconfigurable FPGA fabric. It samples at 125 MS/s with 14-bit resolution, a new sample every **8 nanoseconds**.

A CPU running Linux cannot keep up. Its interrupt latency and scheduling jitter span microseconds to milliseconds, hundreds to hundreds of thousands of sample periods, and the delay varies. Delay is phase shift, and enough phase shift turns negative feedback positive, so a loop with jittery latency has a jittery stability margin.

An FPGA is not a processor. The design is laid down as digital circuitry: the mixer, filters, PID arithmetic, and sweep generator are separate hardware blocks working **simultaneously**, each producing a result on every clock edge. The latency through the chain is a fixed number of clock cycles, the same on every sample.

The two halves of the Zynq split the work:

| | FPGA fabric | ARM CPU |
| --- | --- | --- |
| Handles | demodulation, filtering, PID, DAC output | GUI, network, plotting, parameter changes |
| Timescale | nanoseconds | milliseconds |
| Timing | deterministic, fixed latency | jittery, best-effort |

Nothing time-critical happens on the CPU. Dragging a gain slider in Linien writes an integer into a register, which the FPGA uses on its next clock cycle; the interface can be as slow as it likes without touching the loop.

### The Discrete-Time PID

The textbook controller is continuous:

$$
u(t) = K_p\,e(t) + K_i\!\int_0^t\! e(t')\,dt' + K_d\,\frac{de}{dt}
$$

The FPGA works on samples, with sample period $$T$$:

$$
u[n] = K_p\,e[n] \;+\; K_i T\sum_{k=0}^{n} e[k] \;+\; \frac{K_d}{T}\big(e[n] - e[n-1]\big)
$$

In hardware, **proportional** is one multiply, **integral** is an accumulator that adds the error once per clock, and **derivative** is one subtraction against the previous sample.

It is all fixed-point integer arithmetic: each gain is an integer multiply followed by a bit shift. That is why Linien's gains are dimensionless integers like $$P = 900$$, $$I = 30$$, meaningful only within this signal chain.

### What Actually Limits the Bandwidth

A 125 MHz sample rate does not give a 125 MHz servo.

The bottleneck is the demodulation low-pass filter. Mixing with the 3 MHz reference produces the wanted near-DC term *and* a term at 6 MHz, twice the modulation frequency, which the filter must reject. Rejecting it means averaging over many cycles, and averaging is delay. In OpenQuantum the filters sit at 18 kHz and 9 kHz, so the servo bandwidth is a few kilohertz at best, four to five orders of magnitude below the sample rate.

The laser adds its own limit: its response to current shifts from fast carrier effects to slow heating as frequency drops.

Raising the filter cutoffs buys bandwidth but lets more 6 MHz ripple onto the error signal; lowering them cleans the signal but slows the loop.

### Integrator Wind-Up

If the laser sits far from the lock point, during acquisition or after a mode hop, the error stays large and one-signed and the integrator keeps growing. When the laser finally reaches the lock point, the stored integral keeps driving it past, and the loop overshoots or fails to catch.

The fix is to clamp the accumulator to what the actuator can deliver and stop integrating while the output is saturated. The simulator uses the same clamp, which is why a large integral gain drives its control trace onto the rail.

## Sideband Locking in OpenQuantum

The picture above locks the carrier directly. OpenQuantum instead locks a **microwave-generated sideband** to the repump transition, and the carrier frequency follows from that lock.

**Sideband generation.** A microwave voltage-controlled oscillator (VCO), free-running near $$\Omega_0 \approx 2\pi \times 2.915\text{ GHz}$$, phase-modulates the diode's optical output. Modeling the field under this modulation and expanding with the Jacobi&#8211;Anger identity:

$$
E(t) = E_0\exp\!\big[i\omega_c t + i\beta\sin(\Omega_0 t)\big] = E_0\sum_n J_n(\beta)\,e^{i(\omega_c+n\Omega_0)t}
$$

gives a carrier ($$n=0$$) near the rubidium-85 F=3 &#8594; F'=4 cooling transition, and an $$n=1$$ sideband offset by $$\Omega_0$$ near the F=2 &#8594; F'=3 repump transition. Spectroscopy and locking act on the sideband.

**The 3 MHz dither modulates the microwave, not the laser.** The lock dithers the VCO's tuning input:

$$
\Omega(t) = \Omega_0 + \delta\Omega\cos(\omega_d t), \qquad \omega_d = 2\pi \times 3\text{ MHz}
$$

so the sideband wobbles across the repump feature at 3 MHz: FM spectroscopy applied to the sideband instead of the whole laser.

**Demodulation still extracts a slope.** Expanding the detector response $$S(\delta)$$ around the sideband's mean detuning $$\delta_0$$ gives a term at $$\omega_d$$ proportional to $$S'(\delta_0)$$. Demodulating at 3 MHz extracts this error signal and rejects the carrier, which the dither does not move.

**The loop sets the carrier through the offset.** The servo holds

$$
\omega_c + \Omega_0 = \nu(F{=}2\to F'{=}3) \quad\Longrightarrow\quad \omega_c = \nu(F{=}2\to F'{=}3) - \Omega_0
$$

The transition frequency is fixed by nature, but $$\Omega_0$$, set by the front-panel repump-frequency knob, is free. Turning the knob moves the carrier, changing the cooling detuning without unlocking. That is how Module 7 searches for the right cooling detuning while acquiring a MOT. The modulation index $$\beta$$ sets how the power is shared: the carrier gets $$J_0(\beta)^2$$ and each first sideband $$J_1(\beta)^2$$, so more repump light means less cooling light.

<sideband-lock-explorer></sideband-lock-explorer>

## Review Questions

1. Why does a feedback loop need a signed error signal?
2. What is the physical meaning of the zero crossing?
3. Why does demodulation phase affect the error-signal shape?
4. What symptoms would indicate that the feedback sign is wrong?
5. Why can current modulation produce both frequency modulation and unwanted amplitude modulation?
6. Why is *jitter* in loop latency more damaging to a servo than latency that is merely large but constant?
7. The FPGA processes a new sample every 8 ns, yet the servo bandwidth is only a few kilohertz. What sets the real limit, and why?
8. Using the simulator above: raise P until the loop rings, then add I. What does the integral term fix that proportional gain alone cannot, and what new failure mode does it introduce?

## The Lab

The endpoint is a laser that stays locked to a chosen rubidium feature long enough for the fiber and MOT work that follows. Record both the locked signal and the failure modes you saw while tuning the loop.

**[Open the Lab &#8594;](lab.md)**
