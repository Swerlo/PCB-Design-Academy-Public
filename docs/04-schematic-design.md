# Module 04 - Schematic Design

A schematic describes electrical connectivity and circuit function; it is not a physical placement drawing.

## Core concepts
- Symbol: graphical representation of a component.
- Pin: electrical terminal.
- Net: electrically connected set of pins.
- Net label: named connection.
- Power symbol: named supply or ground connection.
- No-connect marker: intentionally unused pin.
- Reference designator: unique identifier such as R12, C4, or U2.

## Workflow
1. Divide the circuit into functional blocks.
2. Place symbols and assign reference designators.
3. Connect pins and name important nets.
4. Add power and ground connections.
5. Add values and key part numbers.
6. Mark intentionally unused pins.
7. Annotate and run electrical rule checks.
8. Review against requirements and datasheets.

## Readability
Use consistent signal flow, descriptive net names, clear power distribution, functional grouping, and notes for special requirements. Avoid unnecessary crossings and ambiguous connections.

## ERC
Electrical Rule Check can flag unconnected pins, incompatible pin types, undriven power inputs, and unmarked unused pins. ERC is a screening tool, not proof of circuit correctness. Review every warning.

## Exercise
Draw a regulated power-input block with connector, protection, regulator, capacitors, and test points. Label input, output, and ground nets; run ERC and explain warnings.

## Questions
1. What does a net represent?
2. Why is a schematic not a placement drawing?
3. What can ERC detect?
4. Why should unused pins be marked intentionally?

**Key takeaway:** A schematic should communicate circuit intent clearly and unambiguously.