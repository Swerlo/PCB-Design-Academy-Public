# Lab 04 - Power Integrity and Regulator Layout

## Objective
Estimate a PDN target impedance and review a switching regulator layout.

## Part A - Target impedance
A load transient is 1.2 A and the allowed transient voltage deviation is 24 mV.

Calculate:

Ztarget = deltaV / deltaI

Show units and convert the result to milliohms. Explain why this is only a first-order target.

## Part B - Capacitor review
Choose a real capacitor from a manufacturer datasheet. Record:
- Nominal capacitance
- Voltage rating
- DC-bias derating curve
- ESR/ESL or impedance curve
- Temperature range
- Package size

Compare nominal capacitance with effective capacitance at operating bias.

## Part C - Layout inspection
Use a regulator vendor reference design or evaluation-board layout. Mark:
- Input capacitor hot loop
- Switch node
- Inductor
- Output capacitor current loop
- Feedback path
- Ground return
- Thermal copper and vias

List at least five layout risks and propose corrective actions.

## Part D - Measurement plan
Define load-step conditions, probe type, probe ground connection, bandwidth limit, measurement point, and pass/fail limits from the project specification.

## Submission
- Target-impedance calculation
- Datasheet extract and derating note
- Annotated layout
- Load-step measurement plan

**Pass condition:** The learner explains the complete transient-current loop and does not equate nominal capacitor value with effective PDN performance.