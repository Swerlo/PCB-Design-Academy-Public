# Module 03 - Components, Datasheets and Footprint Engineering

## 1. Component families
Passive components include resistors, capacitors, inductors, ferrites and crystals. Semiconductors include diodes, MOSFETs, regulators, logic devices, MCUs, transceivers and RF ICs. Electromechanical parts include connectors, switches, relays and sensors. Selection begins with electrical function and operating environment, not package appearance.

## 2. Read a datasheet systematically
1. Confirm exact manufacturer and full part number, including suffixes.
2. Check recommended operating conditions separately from absolute maximum ratings.
3. Read electrical characteristics at the intended supply, temperature and load.
4. Review package drawing, pinout, land pattern and thermal pad instructions.
5. Review application circuit, layout guidance, startup, protection and derating.
6. Check lifecycle, availability, qualification and approved alternatives.

Absolute maximum ratings are stress limits, not design targets. A device can be damaged or degraded by operation near a limit over time.

## 3. Selection parameters
- Resistor: resistance, tolerance, power, voltage coefficient, temperature coefficient, pulse rating and package.
- Capacitor: effective capacitance, voltage rating, DC-bias loss, ESR, ESL, temperature and dielectric.
- Inductor: inductance, saturation current, RMS current, DCR, core loss and self-resonant frequency.
- MOSFET: VDS, ID, RDS(on) at actual gate voltage, SOA, gate charge, thermal impedance and avalanche rating.
- Connector: current per contact, voltage, mating cycles, contact resistance, vibration, sealing, termination and cable compatibility.

## 4. Symbol, footprint and pin mapping
A schematic symbol describes electrical pins; a footprint describes physical pads and mechanical geometry. Verify every pad number against the manufacturer's package drawing and recommended land pattern. Check pin-1 marker, exposed pad, thermal vias, courtyard, solder mask and paste. Never trust a library association solely because the names look similar.

## 5. Worked selection example
For a 3.3 V MCU bypass capacitor, begin with the MCU datasheet recommendation. Select dielectric and voltage rating, then check effective capacitance under DC bias and temperature. Place close to the supply pin with a short ground return. The nominal printed capacitance is not necessarily the capacitance present in circuit.

## 6. Exercise
Choose one regulator, one MCU and one connector. Create a selection table containing manufacturer, MPN, operating range, absolute maximum, package, footprint source, lifecycle, risks and verification evidence.

## Review questions
1. Why is absolute maximum not a normal operating target?
2. Which document verifies a footprint?
3. Why can an MLCC deliver less than its nominal capacitance?
4. Which inductor current rating is relevant to saturation?

**Key takeaway:** A component is not selected until electrical limits, package geometry, thermal behavior, sourcing and layout guidance are all reviewed.