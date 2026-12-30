# Module 05 - PCB Layout and Component Placement

PCB layout assigns physical positions to components and defines copper connections while respecting electrical, mechanical, thermal, and manufacturing constraints.

## Before placement
Confirm board outline, thickness, mounting holes, connectors, height limits, stack-up, copper weights, critical signals, current paths, thermal sources, and supplier capabilities.

## Placement priorities
1. Place fixed connectors and mechanical interfaces.
2. Place components with strict location or height constraints.
3. Group components by functional block.
4. Keep critical paths short and direct.
5. Place decoupling capacitors close to IC supply pins.
6. Separate noisy switching nodes from sensitive analog or RF circuits.
7. Provide sensible return-current paths.
8. Check assembly, inspection, and test access.

## Routing basics
- Prefer short, direct routes.
- Minimize unnecessary layer changes and vias.
- Size traces for current, temperature rise, and reliability.
- Respect spacing and voltage constraints.
- Maintain differential-pair geometry.
- Avoid routing critical signals over gaps in their reference plane.
- Review crosstalk and coupling risks.

## Ground planes
A continuous reference plane provides a low-impedance return path for many signals. A copper pour is not automatically a good plane: inspect neck-downs, slots, islands, and return paths.

## Mechanical and thermal review
Check component height, connector mating access, mounting hardware, enclosure clearance, airflow, copper spreading, and thermal vias.

## Exercise
Place a small controller board. Place connectors and holes first, then processor, decoupling capacitors, clock, and support circuitry. Explain your sequence.

## Questions
1. Why are connectors often placed early?
2. Why should decoupling capacitors be close to IC supply pins?
3. What happens when a fast signal crosses a reference-plane gap?
4. Why is 3D clearance checking important?

**Key takeaway:** Good layout is deliberate placement plus controlled routing of both signal and return paths.