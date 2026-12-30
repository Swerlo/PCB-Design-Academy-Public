# Module 03 - Electronic Components, Symbols and Footprints

## Common component families
- Resistor: limits current, divides voltage, and sets bias.
- Capacitor: stores charge, filters noise, couples signals, and decouples supplies.
- Inductor: stores magnetic energy and is used in filters and converters.
- Diode: provides rectification, protection, clamping, or light emission.
- Transistor and MOSFET: switch or amplify signals and power.
- Integrated circuit: implements processing, conversion, amplification, or communication.
- Connector: provides an electrical and mechanical interface.
- Crystal or oscillator: provides a timing reference.

## Three representations
1. Schematic symbol: electrical function and pins.
2. Footprint: physical pads, holes, courtyard, and assembly outline.
3. 3D model: component body, height, and mechanical clearance.

The symbol-to-footprint pin mapping must be checked carefully. A footprint can look correct but have incorrect pad numbering.

## Datasheet verification checklist
- Exact manufacturer part number and suffix
- Pin numbering and pin functions
- Package dimensions and recommended land pattern
- Absolute maximum ratings and operating conditions
- Thermal resistance and power dissipation
- Temperature range and qualification
- Assembly and reflow limitations
- Lifecycle and approved sourcing

## Exercise
Choose an 8-pin IC. Find its datasheet, identify pin 1, package, supply and ground pins, and compare the recommended land pattern with a CAD footprint.

## Questions
1. How does a symbol differ from a footprint?
2. Why must pad numbering be checked?
3. Which datasheet section gives package dimensions?
4. Why is a 3D model useful?

**Key takeaway:** Never select a component by appearance alone. Verify the exact part, datasheet, pin mapping, and physical land pattern.