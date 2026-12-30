# Module 15 - Power Integrity Engineering and Worked Examples

## 1. Power-distribution network

The PDN includes regulator output impedance, capacitors, planes, vias, packages, and load pins. The goal is to keep supply noise within the device's allowed voltage window during static and transient conditions.

A simplified target impedance is:

Ztarget = allowed ripple / transient current

Example:
- Allowed ripple budget: 30 mV
- Load transient: 1.5 A
- Ztarget = 0.030 / 1.5 = 0.020 ohm = 20 milliohms

This is a first-order target across a frequency range, not a complete PDN design. Regulator control-loop behavior, capacitor parasitics, plane resonances, and package inductance must also be considered.

## 2. Capacitor non-ideal behavior

A practical capacitor model includes capacitance, equivalent series resistance (ESR), and equivalent series inductance (ESL).

At low frequency, capacitance dominates. Around resonance, impedance is near its minimum. Above self-resonant frequency, ESL dominates and the component behaves inductively.

Check:
- Effective capacitance under DC bias
- Tolerance and temperature
- ESR and ESL
- Package size and mounting inductance
- Voltage rating and derating guidance
- Manufacturer impedance curves

Do not assume multiple identical capacitors always reduce impedance at every frequency; anti-resonance can create peaks.

## 3. Decoupling placement

The critical quantity is the complete high-frequency current loop: IC power pin -> capacitor -> ground return -> IC ground. Minimize loop area and via inductance.

Practical guidance:
- Follow IC vendor reference layouts.
- Place local capacitors close to relevant supply pins.
- Use short, wide connections.
- Keep power and ground vias close to capacitor pads.
- Avoid routing a long narrow trace between capacitor and pin.
- Consider package and plane inductance.

## 4. Voltage drop and copper resistance

For a simple conductor:

R = rho * L / (w * t)

where rho is resistivity, L length, w width, and t thickness. For copper at 20 C, rho is approximately 1.72e-8 ohm metre. Resistance rises with temperature.

Example:
- Copper trace length 100 mm
- Width 1 mm
- Thickness 35 um
- Approximate resistance at 20 C: 0.049 ohm
- At 1 A, voltage drop is about 49 mV and dissipation about 49 mW.

This simplified calculation ignores etch geometry, copper roughness, temperature rise, and current spreading. Use a validated trace calculator and thermal assumptions for design release.

## 5. Switching regulator layout

Identify the hot loop from the input capacitor through the switching device and return. Keep it compact. Keep the switch node small and away from sensitive feedback and RF paths. Follow the regulator manufacturer's recommended placement and grounding scheme.

## 6. Measurement

Measure ripple with a suitable probe connection and short ground spring or coaxial method. A long probe ground lead can create misleading ringing. State bandwidth limit, probe type, load condition, and measurement point.

## Exercise

A digital load changes by 1.2 A and its allowed transient voltage deviation is 24 mV. Calculate first-order target impedance. Then inspect a regulator reference layout and annotate the input loop, switch node, output loop, feedback path, and local decoupling.

## Review checklist
- [ ] Allowed DC and transient voltage window documented
- [ ] Load-step profile known
- [ ] Target impedance estimated
- [ ] Capacitor effective values checked
- [ ] Anti-resonance risk considered
- [ ] High di/dt loops minimized
- [ ] Plane and via paths reviewed
- [ ] Thermal limits checked
- [ ] Measurement method documented

**Key takeaway:** Power integrity is a frequency-dependent network problem, not a capacitor-counting exercise.