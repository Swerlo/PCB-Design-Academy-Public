# Module 14 - Signal Integrity Engineering and Worked Examples

## 1. When does an interconnect behave as a transmission line?

A useful screening comparison is signal rise time against interconnect propagation delay. If the one-way flight time is a meaningful fraction of rise time, distributed effects should be considered. A common conservative screening trigger is when flight time exceeds roughly one-sixth of the signal rise time; this is a heuristic, not a compliance limit.

Example:
- Driver rise time: 500 ps
- Approximate propagation velocity: 150 mm/ns
- One-way flight time for a 75 mm trace: 0.5 ns
- The flight time is comparable to rise time, so transmission-line analysis is warranted.

Use actual stack-up velocity and driver edge rate, not clock frequency alone.

## 2. Reflection coefficient

At a load:

Gamma_L = (ZL - Z0) / (ZL + Z0)

For a 50-ohm line terminated in 75 ohms:

Gamma_L = (75 - 50) / (75 + 50) = 0.2

The reflected voltage wave is 20% of the incident voltage wave at that discontinuity, with positive polarity. A 25-ohm load would give Gamma = -1/3, a negative reflection.

The result applies to an ideal resistive termination. Real loads, packages, vias, connectors, and stubs are frequency-dependent.

## 3. Return loss and insertion loss

For a matched two-port with 50-ohm reference impedance:
- S11 describes input reflection.
- S21 describes forward transmission.
- Return loss is often expressed as -20 log10(|S11|) dB.
- Insertion loss is often expressed as -20 log10(|S21|) dB when normalized to the relevant reference.

Example: |S11| = 0.1 gives 20 dB return loss. |S21| = 0.891 gives approximately 1 dB insertion loss.

Always state reference impedance, calibration plane, frequency, and measurement setup.

## 4. Discontinuities

Common causes:
- Trace width or layer transition
- Connector launch
- Via barrel and via stub
- Pad capacitance
- Branch or test-point stub
- Reference-plane slot or void
- Poorly controlled return path

Mitigations include smooth geometry transitions, optimized via structures, back-drilling where justified, proper connector launch design, and continuous return planes.

## 5. Crosstalk

Near-end crosstalk (NEXT) is observed at the aggressor's near end; far-end crosstalk (FEXT) is observed at the far end. Coupling increases with parallel run length, closer spacing, stronger fields, and poor return-path control.

Mitigation:
- Increase spacing where possible.
- Reduce parallel exposure.
- Use continuous reference planes.
- Avoid routing sensitive nets beside noisy clocks or switch nodes.
- Use differential routing only where the interface and receiver support it.
- Validate with simulation or measurement for critical channels.

## 6. Differential-pair skew

Skew is the arrival-time difference between related signals. Length matching is only a proxy: propagation delay depends on layer, geometry, glass weave, and coupling. Use the interface's skew budget and consider package and connector contributions.

Avoid excessive serpentine tuning. Tight bends and close meanders can couple to themselves and alter delay.

## 7. S-parameter interpretation

S-parameters describe incident and reflected travelling waves at defined ports. For a two-port:
- S11: reflection at port 1
- S21: transmission from port 1 to port 2
- S12: reverse transmission
- S22: reflection at port 2

They are meaningful only with defined port impedance, calibration, frequency range, and fixture de-embedding assumptions.

## Lab-style analysis

Given a 50-ohm source and line, compare three ideal loads: 50 ohms, 75 ohms, and 25 ohms. Calculate Gamma for each. Then sketch a real PCB path containing a driver, trace, via, connector, and load. Mark likely impedance discontinuities and return paths.

## Review checklist

- [ ] Edge rate and route delay compared
- [ ] Driver and receiver models checked
- [ ] Target impedance and stack-up defined
- [ ] Return path continuous
- [ ] Branches and stubs minimized
- [ ] Crosstalk exposure reviewed
- [ ] Differential skew budget allocated
- [ ] Connector and via transitions reviewed
- [ ] Simulation/measurement plan defined

**Key takeaway:** SI analysis is about the complete channel, including the driver, package, PCB, connector, cable, and receiver.