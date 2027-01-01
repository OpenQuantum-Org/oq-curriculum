# 1 - Tunable, Narrow-Linewidth Lasers

This module introduces the optical source used throughout the platform: a tunable narrow-linewidth distributed-Bragg-reflector (DBR) diode laser near the rubidium D2 line. In a DBR laser the wavelength-selective element is a Bragg grating etched into the semiconductor chip itself, so there is no external cavity to build or align. Students tune the laser using its temperature and current controls, observe how those controls affect wavelength and power, and connect the behavior to the atomic-physics requirement for laser cooling.

The practical endpoint is a safely operating laser whose output can be routed into spectroscopy. The conceptual endpoint is more important: students should understand why a laser for a MOT is not just "a bright 780 nm diode." It must be close to an atomic transition, narrow enough to resolve useful structure, and stable enough that the rest of the experiment can be built around it.

## Learning Goals

By the end of this section, students should be able to:

* Explain how stimulated emission, optical feedback, and a resonator produce narrowband light.
* Describe the role of the Bragg grating, the wavelength-selective feedback element built into a DBR laser chip.
* Predict qualitatively how diode current and temperature affect output power and optical frequency.
* Explain why frequency tuning can include smooth tuning regions and mode hops.
* Operate the laser module safely and record a usable current-temperature tuning map.
* Explain why narrow linewidth and tunability are prerequisites for saturated absorption, locking, and laser cooling.

## Module Pages

* [Pre-Lab](pre-lab.md) introduces lasing, Bragg-grating feedback, current and temperature tuning, linewidth, and the laser-cooling requirement.
* [Lab](lab.md) walks through safe turn-on, output power checks, current and temperature scans, and basic documentation of operating points.

## Hardware Assumption

This module assumes the laser of the [qMOT 85](../../blueprints/full-system-cad.md), the rubidium-85 trap documented under Blueprints: a DBR laser bought as a ready-to-use unit with its current and temperature controller and a polarization-maintaining fiber output (an optical fiber that preserves the polarization of the light it carries). It is the Thorlabs DBR78TK in the [bill of materials](../../blueprints/full-system-cad/bill-of-materials.md). A DBR laser has no piezo actuator. Diode current is the fast tuning control, also used later for the frequency sweep and the lock feedback, and temperature is the slow, coarse one. This one laser supplies the light for both optical frequencies that the trap needs.
