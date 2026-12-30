# Module 08 - Power Integrity and Decoupling

Power integrity (PI) is the ability of the power-distribution network (PDN) to deliver voltage and current within component limits during steady-state and transient operation.

## PDN building blocks
Power source or regulator, PCB power and ground conductors, bulk capacitors, local decoupling capacitors, package parasitics, and dynamic loads.

## Decoupling capacitors
A decoupling capacitor supplies transient current locally and helps control supply noise. Performance depends on capacitance, ESR, ESL, mounting inductance, placement, and return path.

- Follow IC manufacturer recommendations.
- Place priority capacitors close to supply and ground pins.
- Minimize the complete current loop.
- Check voltage rating, DC-bias derating, tolerance, and temperature.
- More capacitors do not automatically mean better performance.

## Switching-converter layout
Switching converters contain high di/dt loops and noisy switch nodes. Follow the controller datasheet:
- Minimize hot-loop area.
- Keep switch-node copper only as large as necessary.
- Place input and output capacitors correctly.
- Keep feedback routing away from noisy nodes.
- Provide thermal paths for power components.

## Voltage drop and grounding
Trace resistance causes voltage drop and heating. Consider current, copper thickness, length, temperature rise, and reliability. Ground is a reference and return network, not a magical zero-voltage point. Avoid arbitrary ground splits.

## Exercise
Review a regulator reference layout. Mark input current loop, switch node, output loop, feedback path, and thermal copper. Compare with the manufacturer's guidance.

## Questions
1. What is a decoupling capacitor for?
2. Why does its placement matter?
3. What is a switching converter hot loop?
4. Why consider capacitor DC-bias derating?

**Key takeaway:** PI is a property of the complete power-distribution network.