# Software

OpenQuantum Controls is the desktop app that runs the magneto-optical trap (MOT). One window sets the laser current and temperature, locks the laser to the rubidium spectroscopy signal, tunes the repump, and drives the MOT coils and the rubidium dispenser.

## Download

**[Download the latest release](https://github.com/OpenQuantum-Org/oq-controls/releases/latest)**, or pick your system:

| System | File | Then open |
| --- | --- | --- |
| Windows | [OpenQuantumControls-windows.zip](https://github.com/OpenQuantum-Org/oq-controls/releases/latest/download/OpenQuantumControls-windows.zip) | `OpenQuantumControls.exe` |
| macOS, Apple silicon | [OpenQuantumControls-macos.zip](https://github.com/OpenQuantum-Org/oq-controls/releases/latest/download/OpenQuantumControls-macos.zip) | `OpenQuantumControls.app` |
| Linux, built on Ubuntu 24.04 | [OpenQuantumControls-linux.tar.gz](https://github.com/OpenQuantum-Org/oq-controls/releases/latest/download/OpenQuantumControls-linux.tar.gz) | `OpenQuantumControls` |

Unpack the file anywhere and open the app. Python is not needed. The builds are not signed, so the system warns you the first time:

* **Windows:** choose **More info**, then **Run anyway**.
* **macOS:** try to open the app once, then go to **System Settings → Privacy & Security** and choose **Open Anyway**.
* **Linux:** there is no warning, but USB serial access needs `sudo usermod -a -G dialout $USER` and a new login.

The source code, and instructions for running from it, are on [GitHub](https://github.com/OpenQuantum-Org/oq-controls).

## Hardware

The app controls four devices:

* **Laser controller** (USB): laser diode current, temperature, and on/off.
* **Red Pitaya STEMlab 125-14** (network): the spectroscopy signal, the laser lock, and the repump.
* **Coil supply** (USB): the current in the MOT coils.
* **Dispenser supply** (USB): the timed current pulse that releases rubidium.

A USB camera pointed at the trap is optional. **Show USB Camera** puts it below the plot.

## First start

1. Write the [Red Pitaya SD card image](https://drive.google.com/file/d/1MeA-5p24I17UWWBJZgCF1BPtkCxQM__l/view?usp=sharing) to a card with a tool such as balenaEtcher, and start the Red Pitaya from it.
2. Connect the Red Pitaya to the same network as the computer, and the other three devices by USB.
3. Open the app. In the **Devices** card, open **Manual setup**, enter the Red Pitaya's hostname, and press **Connect**. The hostname has the form `rp-xxxxxx.local` and is printed on a sticker on the board. The app remembers it.
4. Wait for the card to read **DEVICES 4/4**. The app identifies the USB devices itself.

If a device shows **Error**, hover over its row for the reason, then press **Auto-connect**. A Red Pitaya that was just switched on can take a minute or two to answer.

**Do not connect the standard Linien app to this Red Pitaya.** It can replace the modified server on the card, and the repump frequency control then stops working.

## Controls

The spectroscopy plot is on the left and the control cards are on the right. Each card's header shows its state, so a closed card can still be read. To set a value, drag its slider, or type a number and press Enter.

### Sweep

The app sweeps the laser frequency back and forth and plots the error signal against the sweep voltage. The slider above the plot sets the range, **Sweep Center** sets its middle, and **Sweep Speed** sets the repetition rate.

Holding the sweep parks the laser at Sweep Center. In v1.0.0, choose **0 Hz (hold)** under Sweep Speed. Later versions have a **Pause Sweep** button instead.

### Laser

**Current** runs from 50 to 100 mA and **Temperature** from 16 to 38 °C. Both are locked at startup so that a stray drag cannot move them. Tick **Unlock setpoints** to change them. Switching the laser off also releases the lock and switches off the repump and the modulation.

### Repump

**Frequency** sets the repump oscillator, and the button below it switches the repump on or off. The displayed frequency comes from the oscillator's typical tuning curve, so expect it to be a few MHz off. To search for the trap, **Sweep ±10 MHz** moves the frequency slowly around its present value. Press it again to stop where it is.

### Error signal and lock

Modulating the laser current produces the error signal that the lock uses. **Mod Amplitude**, **Mod Freq**, and **Mod Phase** shape that signal, and two filters remove noise from it. The same card holds the lock buttons, the PID gains (**Set PID...**), and a noise measurement of the locked laser (**Measure Lock PSD...**).

### Coils

**Current**, up to 5 A, sets the magnetic field gradient. **Voltage**, up to 10 V, is only a limit. If the supply's own protection shuts it off, the header reads **COILS TRIP**.

### Dispenser

**Fire Dispenser** drives the set current for the set time, then switches the supply off. The defaults are 7.5 A and 30 s, and a fire can last at most 120 s. Press the button again to stop early.

* **The timer runs in the app, not in the supply.** If the computer or the USB cable fails during a fire, switch the supply off by hand.
* **Nothing limits how often you fire.** Each fire uses up rubidium and raises the chamber pressure, so leave time between them.

### Config and log

**Save Config As...** stores every setpoint in a file, and **Load Config...** restores them. Loading never switches an output on or off, but new setpoints do reach a laser or lock that is already running. The card also shows the event log.

## Locking the laser

Both methods need the Red Pitaya connected and the laser, the repump, and the modulation switched on.

**To lock to a spectral line:**

1. Set the sweep so that the line is visible in the plot.
2. Press **Select target line**, then drag across the line.

**To lock at a chosen point,** such as the frequency where the trap appears:

1. Move **Sweep Center** to that point and hold the sweep.
2. Press **Optimize phase**. It sets Mod Phase for the steepest error signal there, which takes about 3 seconds.
3. Press **Lock at center**.

The card's header reads **LOCKED** when the lock holds. If the app reports that the signal is too flat, move Sweep Center by 1 to 2 mV and try again. [Module 3](../curriculum/3-fm-spectroscopy-and-laser-locking/README.md) explains how the error signal and the lock work.

## Closing the app

If anything is still on, the app lists it and switches it off as it closes. Untick an output to leave it running. A dispenser fire is always stopped.
