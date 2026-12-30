# Lab 03 - Signal Integrity: Reflection, S-Parameters and VNA

## Objective
Calculate ideal reflections and build a measurement plan for a real two-port PCB interconnect.

## Part A - Hand calculations
Use a 50-ohm transmission line and evaluate these ideal loads:
- 50 ohms
- 75 ohms
- 25 ohms

For each, calculate:

Gamma = (ZL - Z0) / (ZL + Z0)

Then calculate return loss:

RL = -20 log10(|Gamma|) dB

Explain the sign of Gamma and what it means for the reflected voltage wave.

## Part B - Channel sketch
Draw a source, PCB trace, via transition, board connector, cable, and load. Mark:
- Reference planes
- Impedance discontinuities
- Return-current path
- Potential stubs
- Connector launch geometry

## Part C - VNA plan
Write a test procedure that specifies:
1. DUT and revision.
2. Frequency range and points.
3. Port impedance.
4. Calibration method and calibration plane.
5. Cables, adapters, and fixtures.
6. Port power and IF bandwidth.
7. S11 and S21 acceptance criteria from the project requirement.
8. Data file naming and test configuration.

If a fixture is used, explain whether it is included in the DUT result or de-embedded. Do not invent an acceptance limit; use the applicable interface specification.

## Part D - Interpretation
Explain what S11, S21, S12, and S22 represent. Identify why a calibration performed at the instrument connector may not remove a board launch or fixture.

## Submission
- Calculation sheet
- Annotated channel diagram
- VNA test plan
- Example Touchstone file or clearly labelled simulated data
- Short interpretation report

**Pass condition:** All results state frequency range, reference impedance, calibration plane, and assumptions.