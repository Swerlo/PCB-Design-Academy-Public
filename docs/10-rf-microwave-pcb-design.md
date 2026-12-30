# Module 10 - RF and Microwave PCB Design

RF and microwave design treats interconnects as transmission lines and considers frequency-dependent loss, impedance, coupling, grounding, and component behavior. The terms RF and microwave overlap; exact frequency boundaries vary by context.

## Core parameters
- Frequency and wavelength
- Characteristic impedance
- Insertion loss
- Return loss
- Isolation
- Passive intermodulation (PIM)

## Common PCB structures
Microstrip, stripline, grounded coplanar waveguide, and differential transmission lines. Select based on frequency, loss, stack-up, shielding, routing density, and manufacturing capability.

## RF layout practices
- Define target impedance and stack-up before routing.
- Confirm controlled impedance with the fabricator.
- Keep RF paths short and avoid abrupt discontinuities.
- Use ground stitching vias appropriately.
- Avoid unnecessary stubs and layer changes.
- Maintain continuous reference planes.
- Follow component vendor land-pattern and layout guidance.
- Separate RF paths from noisy digital and switching circuitry.
- Treat connector launches as part of the RF path.

## Example receiver chain
Antenna or RF connector -> protection/filtering -> low-noise amplifier (LNA) -> mixer or frequency conversion -> IF filtering/amplification -> ADC -> digital processing.

## Transmitter chain
Digital source -> DAC or modulator -> frequency conversion -> driver -> power amplifier (PA) -> output filtering -> antenna interface. Architectures vary.

## PA and LNA selection
PA: output power, gain, efficiency, linearity, stability, thermal performance, and load mismatch tolerance.
LNA: noise figure, gain, linearity, stability, matching, and blocker tolerance.
Both require careful biasing, grounding, thermal design, and matching.

## Measurement
A vector network analyzer measures network behavior such as S-parameters. A spectrum analyzer displays power versus frequency. A signal generator provides stimulus. Calibration and fixtures are essential.

## Exercise
Draw a 50-ohm RF path from connector through filter to amplifier. Mark reference planes, matching networks, ground vias, and test points. Treat dimensions as stack-up dependent.

## Questions
1. Why is an RF trace a transmission line?
2. What does insertion loss describe?
3. What do S11 and S21 tell a designer?
4. Why does a PA need thermal and stability review?

**Key takeaway:** RF performance depends on the full path: component, footprint, launch, trace, dielectric, plane, connector, and measurement setup.