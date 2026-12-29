# 3 - FM Spectroscopy and Laser Locking

Module 2 found rubidium's transitions as narrow spikes in a saturated absorption trace. This module uses one of them to hold the laser in place. OpenQuantum runs the whole loop on a **Red Pitaya** board with the open-source **Linien** software.

## Why the Laser Must Be Held

**A narrow laser still wanders.** The DBR780 is 500 kHz wide, narrow enough for the atoms, but where it sits drifts. Module 1 converts the datasheet's tuning rates: 30 GHz per degree and 1 GHz per mA. So a thousandth of a degree moves the laser five atomic linewidths, and a microamp of current noise moves it 1 MHz.

No controller holds a chip to a thousandth of a degree, so the laser must be compared with the atoms and corrected continuously. That is a lock.

## Why a Peak Cannot Steer the Laser

**A correction needs a direction.** To hold the laser on a peak, a feedback loop must know whether the laser has drifted too high or too low. The peak itself cannot say: the signal drops by the same amount whichever way the laser drifts, and at the very top it barely changes at all.

**The slope can.** On the low-frequency side of a peak the signal rises with frequency; on the high side it falls; at the top the slope is zero. A signal proportional to the slope is therefore zero exactly on the peak, positive on one side and negative on the other. That is an **error signal**: its size says how far the laser is off, and its sign says which way to push.

## Measuring the Slope by Wiggling

**Wiggle the laser's frequency and watch the signal wiggle.** Modulate the frequency back and forth by a small amount at a steady rate, the **modulation frequency** (3 MHz in OpenQuantum). The detector signal then wiggles at the same rate, and how it wiggles depends on where the laser sits:

1. **On the rising side,** the laser moving up makes the signal go up: the signal wiggles in step with the modulation.
2. **On the falling side,** the laser moving up makes the signal go down: the signal wiggles in opposite step.
3. **At the top,** moving either way lowers the signal, so there is no wiggle at the modulation rate at all.

The size of the wiggle grows with the steepness of the slope. So the wiggle's size and its step, in or opposite, carry exactly the slope.

<docs-figure name="dither-slope"></docs-figure>

**The modulation rate is chosen to dodge noise.** Slow drifts, mains hum, and the laser's own noise are strongest at low frequencies. Measuring at 3 MHz, far above them, leaves most of that noise behind. The rate must still be slow enough for the detector and electronics to follow.

## Lock-In Detection

**Multiply by the modulation and average.** A **lock-in amplifier** extracts the wiggle from the noisy detector signal. It multiplies the signal by a copy of the modulation, the **reference**, and averages the product:

* A wiggle in step with the reference makes a product that is always positive, so its average is positive.
* A wiggle in opposite step makes a product that is always negative.
* Noise at any other frequency drifts in and out of step with the reference, so its product averages to zero.

The output is the error signal: positive, negative, or zero, in proportion to the slope.

<docs-figure name="lockin-mixing" caption="Mixing with the reference, then filtering out the high-frequency term."></docs-figure>

**The reference must line up in time with the wiggle.** Cables, the detector, and the electronics delay the signal slightly. If the reference is shifted by a quarter cycle relative to the wiggle, the product is positive half the time and negative half the time, and the error signal disappears. The **demodulation phase** shifts the reference to undo that delay.

**Averaging longer means less noise but a slower answer.** The lock-in averages over a time set by its **low-pass filter**. A long average suppresses more noise, but the output then lags behind the laser, and during a sweep the lag smears the signal and shifts the zero crossings.

## The Error Signal

The error signal has three properties that matter for locking:

* a **lock point**, where it crosses zero;
* a **slope** there, which converts a frequency error into a voltage;
* a **capture range**, the span over which it has the right sign. Outside it, the loop cannot pull the laser back.

Below, the upper panel is a simulated rubidium-85 saturated absorption spectrum (CO marks a crossover) and the lower panel is the error signal the lock-in makes from it. Residual AM is the amplitude modulation that rides along with the frequency modulation, as a fraction of the signal.

<error-signal-explorer></error-signal-explorer>

* **Increase the modulation depth.** A small wiggle measures the local slope, giving a clean error signal. A wiggle wider than the peak averages over its whole shape: neighboring features merge into one broad signal with more capture range but less precision.
* **Rotate the phase with residual AM at zero.** The error signal shrinks and vanishes at 90°, the quarter-cycle misalignment above, but its zero crossing never moves.
* **Add residual AM and rotate again.** Wiggling the diode current also wiggles its power, so the detector sees a wiggle even where the slope is zero. That moves the zero crossing off the peak. Tuning the phase in the lab removes exactly this.

## Feedback

**The loop pushes against the error.** It measures the error signal, filters it, and sends a correction to the laser current: drift high, get pushed low. Three things must be right:

* **The sign.** With the wrong sign, the loop pushes the laser further away, and it runs off at once.
* **The gain.** Too little and slow drifts win; too much and the loop oscillates, as explained below.
* **The starting point.** The laser must start inside the capture range, so it is brought near the feature by hand first.

<docs-figure name="feedback-loop" caption="The feedback loop, from laser to actuator."></docs-figure>

**Delay is what makes high gain oscillate.** Every correction arrives a little late. For a slow wobble, a little late hardly matters. For a fast enough wobble, the delay equals half its period, so the correction arrives just as the wobble has reversed and pushes the wrong way, making it bigger. With high gain, each wrong push is bigger than the wobble it meets, so the wobble grows into oscillation. For example, if each correction arrives 50 µs late, a wobble with a 100 µs period, 10 kHz, gets pushed exactly the wrong way, so that loop can only be trusted well below 10 kHz. The faster the loop needs to respond, the less delay it can tolerate.

**The servo combines three kinds of correction (PID):**

* **Proportional (P)** pushes in proportion to the present error. To hold against a steady drift it must push steadily, and a steady push needs a steady error, so P alone always leaves a small offset.
* **Integral (I)** adds up the error over time and keeps pushing harder for as long as any error remains. It removes the offset.
* **Derivative (D)** pushes against how fast the error is changing, which damps ringing. But noise changes fastest of all, so D amplifies noise.

The simulator below runs a loop with a realistic delay and injects two disturbances, a step and a sharper kick:

<pid-servo-simulator></pid-servo-simulator>

Tune it in the order you would tune real hardware:

* **P alone.** The response gets faster, but an offset remains. Push P high and the loop rings, then oscillates.
* **Add I.** The offset disappears. Too much and the loop overshoots and hunts. If I drives the output onto its limit, it recovers slowly (wind-up, below).
* **Add D last, if at all.** In OpenQuantum, start at $$D = 0$$; it usually stays there.

## How the Loop Runs on the Red Pitaya

### Why an FPGA

**The delay must be short and the same every time.** By the argument above, delay limits how fast a loop can be, and a delay that varies makes the limit vary too. The Red Pitaya samples the detector every **8 nanoseconds**.

**A normal computer cannot promise that.** A program on a computer shares the processor with everything else, so its response time varies from microseconds to milliseconds, hundreds of thousands of samples.

**An FPGA is circuitry, not a program.** The Red Pitaya's chip holds a block of reconfigurable logic, an **FPGA**, beside an ordinary processor. Linien lays out the multiplier, filters, and PID as separate circuits on the FPGA. They all work at once, each producing a result on every 8 ns clock tick, so the delay through them is fixed. The processor runs only the interface:

| | FPGA | Processor |
| --- | --- | --- |
| Handles | demodulation, filtering, PID, output | interface, network, plotting, settings |
| Timescale | nanoseconds | milliseconds |
| Timing | fixed | varies |

Moving a gain slider in Linien writes a number the FPGA picks up on its next tick; the interface can be as slow as it likes without touching the loop.

### The PID, Sample by Sample

**On samples, the three terms become simple arithmetic.** With error samples $$e[n]$$ taken every $$T$$:

$$
u[n] = K_p\,e[n] \;+\; K_i T\sum_{k=0}^{n} e[k] \;+\; \frac{K_d}{T}\big(e[n] - e[n-1]\big)
$$

Proportional is one multiplication, integral is a running sum, and derivative is the difference from the previous sample. The FPGA does them in whole-number arithmetic, which is why Linien's gains are plain integers like $$P = 900$$, $$I = 30$$, meaningful only inside its own signal chain.

### What Limits the Speed

**The averaging filter, not the 8 ns clock.** Multiplying the signal by the 3 MHz reference also produces an unwanted ripple at 6 MHz, twice the reference. The filter must average over many cycles to remove it, and averaging is delay. In OpenQuantum the filters sit at 18 kHz and 9 kHz, so by the delay argument the loop can respond at a few kilohertz at most: thousands of times slower than the clock. Raising the filter frequencies buys speed but lets more ripple through.

### Integrator Wind-Up

**The running sum can grow too large.** If the laser sits far from the lock point, during acquisition or after a mode hop, the error stays large and one-signed and the sum keeps growing. When the laser finally arrives, the stored sum keeps pushing it past, and the loop overshoots or fails to catch. The fix is to cap the sum at what the laser current can actually deliver. The simulator uses the same cap, which is why a large integral gain drives its output onto the limit.

## Sideband Locking in OpenQuantum

**OpenQuantum needs two frequencies from one laser.** Module 0 showed that cooling drives F=3 &#8594; F'=4 and a repump must drive F=2 &#8594; F'=3. The two ground levels are 3.036 GHz apart, and the repump's upper level F'=3 sits 0.121 GHz below F'=4, so the repump is $$3.036 - 0.121 = 2.915$$ GHz above the cooling light. Rather than a second laser, OpenQuantum makes the repump light from the cooling laser.

**A wobbling phase makes new frequencies.** Add two steady waves whose frequencies differ by $$f$$: they drift into and out of step $$f$$ times a second, so their sum is one wave whose phase and strength wobble at $$f$$. Run that backward, and a wave whose phase wobbles at $$f$$ must contain steady waves spaced by $$f$$. OpenQuantum wobbles the laser's phase with a microwave oscillator (a **VCO**) at $$f_0 = 2.915$$ GHz, which splits the light into the **carrier**, at the original frequency, and **sidebands** $$f_0$$ above and below it. The size of the wobble, the **modulation index** $$\beta$$, sets how the power is shared: more wobble moves more light out of the carrier into the sidebands, so more repump means less cooling light. (The exact shares are Bessel functions of $$\beta$$.)

**The 3 MHz wiggle is the same thing on a small scale.** It too makes sidebands, only 3 MHz either side of the light it wiggles. On a line's center the two sidebands are absorbed equally and their effects cancel; off center one is absorbed more, and the imbalance is the error signal.

<docs-figure name="sidebands" caption="Carrier and FM sidebands scanned across an absorption line."></docs-figure>

**The upper sideband is locked to the repump line.** The carrier then sits at the repump frequency minus $$f_0$$:

$$
\nu_\text{carrier} = \nu(F{=}2\to F'{=}3) - f_0
$$

The transition frequency is fixed by nature, but $$f_0$$, set by the front-panel repump-frequency knob, is free. Turning the knob moves the carrier while the sideband stays locked, which changes the cooling detuning without unlocking. That is how Module 7 searches for the right detuning while acquiring a MOT.

**The 3 MHz wiggle is applied to the microwave, not the laser.** Wiggling the VCO frequency wiggles only the sideband across the repump feature, so the lock-in sees the repump feature's slope, while the carrier, which the wiggle does not move, contributes nothing.

<sideband-lock-explorer></sideband-lock-explorer>

## Review Questions

1. Why does a feedback loop need a signed error signal?
2. What is the physical meaning of the zero crossing?
3. Why does demodulation phase affect the error-signal shape?
4. What symptoms would indicate that the feedback sign is wrong?
5. Why can current modulation produce both frequency modulation and unwanted amplitude modulation?
6. Why is a delay that varies more damaging to a servo than one that is large but constant?
7. The FPGA processes a new sample every 8 ns, yet the servo responds only at a few kilohertz. What sets the real limit, and why?
8. Using the simulator above: raise P until the loop rings, then add I. What does the integral term fix that proportional gain alone cannot, and what new failure does it introduce?

## The Lab

The endpoint is a laser that stays locked to a chosen rubidium feature long enough for the fiber and MOT work that follows. Record both the locked signal and the failure modes you saw while tuning the loop.

**[Open the Lab &#8594;](lab.md)**
