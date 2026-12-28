# Lab - Vacuum Chambers and UHV

## Objective

Clean, inspect, and assemble a vacuum chamber, then pump it down and bake it out. If the chamber arrives assembled, follow the same steps as an inspection.

## Safety Check

* Wear gloves when handling vacuum-facing parts.
* Do not touch knife edges, gasket sealing surfaces, or viewport faces.
* Follow local procedures for solvents, compressed gas, high voltage, hot surfaces, and heavy equipment.
* Confirm turbo-pump venting and backing-pump procedures before operating pumps.
* Treat ion pump controllers as high-voltage equipment.

## Apparatus

* Vacuum chamber body, viewports, flanges, and approved hardware
* Copper gaskets or appropriate seals
* Solvents and cleaning supplies approved by the instructor
* Clean gloves, wipes, foil, and covered staging area
* Torque wrench or flange-tightening tools
* Roughing pump, turbomolecular pump, gauges, and ion pump
* Rubidium dispenser assembly if used
* Bake-out heaters, thermocouples, insulation, and temperature controller

## Procedure

### 1. Prepare A Clean Work Area

Clear the bench, lay down clean foil, keep vacuum parts apart from ordinary tools, and put on clean gloves. One person records the order of parts; another checks cleanliness.

### 2. Inspect Parts

Inspect the viewports, flanges, knife edges, feedthroughs, dispenser mounts, and internal hardware, and record any scratches, particles, or stains. Do not repair a damaged knife edge without approval.

### 3. Clean Vacuum-Facing Components

OpenQuantum's parts arrive pre-cleaned; clean only parts you suspect, with the solvent sequence in the module background. Store cleaned parts covered, and keep fiber-shedding materials away from the chamber.

Record the cleaning order. A part that touches an unclean surface afterward is contaminated again.

### 4. Install Internal Components

Install the rubidium dispenser according to the wiring plan and confirm its electrical isolation. Record its type, location, lead routing, and activation current range. Do not power it during assembly.

### 5. Assemble Flanges

The knife edges bite into the copper gasket to make a metal seal, so a gasket is never reused. Bring the flanges together evenly and tighten in small steps in a star pattern; uneven tightening leaks or damages hardware. Use the manufacturer's torque, not feel: in OpenQuantum the angle valve takes 7 Nm. Record which flanges were opened, which gaskets replaced, and who checked each seal.

### 6. Pump Down In Stages

Rough the chamber first, and start the turbo only once the roughing pump has brought it into its range. Watch the pressure trend, not single readings. A pressure that stalls, rises, or reacts to touching a flange points to a leak, a virtual leak, or an outgassing source.

<docs-figure name="pumpdown-curve" caption="A pumpdown curve, stage by stage."></docs-figure>

For a rate-of-rise test, isolate the chamber from the pumps under supervision and record the pressure over time. A steady linear rise suggests a leak; a slope that flattens suggests outgassing running down. Do not close valves unless the procedure permits it.

### 7. Bake Out

Before heating, list the temperature limits of the viewports, feedthroughs, dispenser, magnets, adhesives, cables, and nearby optics. Follow the schedule in the module background: ramp to 200&#176;C at &#8804;0.5&#176;C/min, soak 72 hours, ramp down at &#8804;0.5&#176;C/min, with the pumps running and the pressure logged throughout. Remove the ion pump's magnets and power supply first: heat permanently weakens the magnets. The thermocouple must sit at the hottest point; loose or misplaced, it lets the controller overheat the chamber.

Pressure rises during the bake as water leaves the walls; that is expected. What matters is the pressure after cooling: a good bake lowers it and speeds recovery from small disturbances.

### 8. Transition To Ion Pump

Start the ion pump only below 10⁻⁸ Torr, which can take several hours of turbo pumping. Every molecule it captures uses up titanium, so starting it low spares its capacity for the years it must hold the vacuum. If the pressure is still above 10⁻⁸ Torr after 24 hours, do not start it: a persistent stall usually means a leak or contamination, not a slow pump.

Record its voltage, current, and the pressure. Its current tracks the gas load: not a calibrated gauge for every gas, but a high or rising current means too much gas. Compare it with the other gauges.

## Deliverables

* An assembly checklist of inspected parts and replaced gaskets.
* A sketch or annotated photo showing pump ports, viewports, dispenser, and gauges.
* A pumpdown and bake-out log with times, pressures, temperatures, and pump states.
* Suspected leaks, contamination risks, or handling mistakes.
* Why each pumping stage is needed.
* Which parts of the pressure curve are volume removal, outgassing, bake response, and UHV.
