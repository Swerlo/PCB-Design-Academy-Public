# Module 07 - Signal Integrity and Controlled Impedance

Signal integrity (SI) concerns whether signals arrive with acceptable timing, amplitude, and shape. Fast edge rates can make PCB interconnects behave as transmission lines even when clock frequency appears modest.

## Key terms
- Rise/fall time: duration of a signal transition.
- Transmission line: interconnect with distributed inductance and capacitance.
- Characteristic impedance: voltage-to-current ratio of a travelling wave.
- Reflection: part of a travelling wave returned by an impedance discontinuity.
- Termination: technique used to control reflections.
- Crosstalk: unwanted coupling between conductors.
- Return path: path taken by current back to its source.
- Eye diagram: overlay used to assess timing and voltage margin.

## Common structures
- Microstrip: outer-layer trace over a reference plane.
- Stripline: trace embedded between reference planes.
- Differential pair: coupled conductors carrying complementary signals.
- Coplanar waveguide: trace with adjacent ground conductors.

Geometry, dielectric properties, copper thickness, solder mask, and reference arrangement affect impedance.

## Practical rules
Define critical nets and target impedance from interface specifications. Use the actual stack-up and supplier-supported calculations. Keep reference planes continuous, minimize stubs and unnecessary vias, preserve differential geometry, and place termination according to topology. Simulate and measure when required.

## S-parameters
- S11: reflection at port 1.
- S21: forward transmission from port 1 to port 2.
- S12: reverse transmission from port 2 to port 1.
- S22: reflection at port 2.

They vary with frequency and depend on reference impedance and calibration.

## Exercise
Sketch microstrip and stripline cross-sections. Label trace, dielectric, copper planes, and return current. Explain the effect of a reference-plane interruption.

## Questions
1. Why can a low-frequency clock still have SI issues?
2. What causes a reflection?
3. How do microstrip and stripline differ?
4. What does S11 represent?
5. Why is a continuous return path important?

**Key takeaway:** SI depends on edge rate, geometry, impedance continuity, and return current—not just clock frequency.