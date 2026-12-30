# Lab 06 - RF Receiver Budget and PA Design Review

## Objective
Build a datasheet-based RF receiver budget and review a PA integration risk.

## Part A - Receiver cascade
Choose real parts for:
- RF input filter
- LNA
- Mixer or frequency converter
- IF filter/amplifier

Record frequency range, gain/loss, noise figure, input/output return loss, P1dB, IIP3/OIP3 where provided, supply, and package.

Convert dB quantities to linear ratios before applying Friis' formula:

Ftotal = F1 + (F2 - 1)/G1 + (F3 - 1)/(G1*G2) + ...

Convert the final noise factor back to dB. Keep passive losses in the correct cascade position; a loss before the LNA degrades receiver noise figure directly.

## Part B - Blocker and linearity review
Identify likely out-of-band blockers. Compare expected input level with component input compression and linearity data. Explain why a low-noise first stage can still overload.

## Part C - PA review
For a selected PA, document output power, gain, PAE, harmonics, stability, load mismatch, bias sequencing, thermal resistance, and recommended layout.

Mark the vendor-recommended input/output matching networks, bypass capacitors, ground vias, heat-spreading copper, and RF connector launch.

## Part D - Test plan
Specify VNA tests, spectrum measurements, output power, harmonics, gain, and thermal measurements. Define power levels, loads, calibration, fixtures, and acceptance criteria from the project specification.

## Submission
- RF block diagram
- Gain/loss budget
- Friis noise calculation
- Blocker/linearity review
- PA layout annotation
- RF verification plan

**Pass condition:** Datasheet values are referenced to frequency, bias, temperature, and test conditions; calculations use linear units where required.