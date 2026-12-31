export const sourceLessonsExtra = {
"docs/03-component-datasheet-footprint-engineering.md": `# Module 03 - Components, Datasheets and Footprint Engineering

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

**Key takeaway:** A component is not selected until electrical limits, package geometry, thermal behavior, sourcing and layout guidance are all reviewed.`,
"docs/10-rf-microwave-fundamentals.md": `# Module 10 - RF and Microwave Fundamentals

## 1. RF system view
An RF chain may contain an antenna, connector, transmission line, filter, switch, attenuator, low-noise amplifier (LNA), mixer, local oscillator, power amplifier (PA) and receiver/transmitter. Each interface has frequency, impedance, power and linearity constraints.

## 2. Frequency and wavelength
Wavelength in free space is lambda = c/f. At 2.4 GHz, free-space wavelength is approximately 125 mm. Guided wavelength on a PCB is shorter and depends on effective dielectric constant. This is why millimetre-scale layout details matter at microwave frequencies.

## 3. 50-ohm systems
50 ohms is a widely used RF system impedance for instruments, coaxial cables and many RF modules. It is not a universal value for every circuit. The board trace, connector launch, cable and load must form a controlled transition. A 50-ohm trace does not guarantee a good match if pads, vias, stubs or connectors create discontinuities.

## 4. Transmission-line structures
- Microstrip: outer-layer trace over a reference plane.
- Stripline: inner-layer trace between reference planes.
- Coplanar waveguide (CPWG): trace with adjacent ground conductors.
Geometry depends on actual stack-up, Dk/Df, copper thickness/roughness, solder mask and manufacturing process. Use the fabricator's field solver or approved calculator.

## 5. Matching and S-parameters
Reflection coefficient Gamma = (ZL - Z0)/(ZL + Z0). Return loss is -20 log10(|Gamma|) dB. S11 represents input reflection; S21 represents forward transmission. Matching networks use L/C elements or transmission-line sections, but must be designed for the actual source/load impedance and frequency band.

## 6. RF receiver concepts
An LNA improves receiver sensitivity by adding gain while contributing as little noise as practical. Noise figure (NF) describes degradation of signal-to-noise ratio. Gain, NF, input/output match, stability, compression and blocker tolerance must be considered together.

## 7. PA concepts
A PA delivers RF output power. Review output power, gain, efficiency, linearity, harmonics, stability, load mismatch and thermal dissipation. A high-gain PA is not automatically suitable: spectral mask, modulation quality, heat and supply-current demands matter.

## 8. PCB integration rules
Keep RF paths short and continuous, preserve reference planes, avoid stubs, use appropriate ground stitching, follow the RF IC/module reference layout, and keep switching power nodes away from sensitive RF input paths. Connector launch and antenna keep-out are part of the RF design.

## 9. Practical exercise
Draw a 2.4 GHz module-to-U.FL-to-coax-to-antenna block. Identify each 50-ohm interface, the mechanical keep-out, the reference plane and the possible measurement reference plane. List what must be confirmed from the module datasheet.

## Review questions
1. Why is guided wavelength shorter than free-space wavelength?
2. What does S11 measure?
3. Why does a pad or via disturb a microwave line?
4. What parameters matter when selecting an LNA or PA?

**Key takeaway:** RF performance belongs to the complete interconnect and system, not to the trace width alone.`
,"docs/04-kicad-project-and-libraries.md": `# Module 04 - KiCad Project and Library Discipline

## 1. What a KiCad project contains
A KiCad project groups the schematic, PCB layout, project settings, symbol/footprint library tables, and supporting files. Keep the project in one clearly named folder and use version control or dated releases so that schematic and PCB revisions do not drift apart.

## 2. Symbol, footprint, and 3D model
A symbol describes electrical pins and function. A footprint describes copper pads, holes, solder mask, courtyard, and assembly outline. A 3D model helps check height and mechanical fit. These are related representations, not interchangeable drawings.

## 3. A safe beginner workflow
1. Create a new project in a dedicated folder.
2. Add one simple component to the schematic.
3. Confirm its reference designator and value.
4. Assign a footprint only after checking the manufacturer package drawing.
5. Compare symbol pin numbers with footprint pad numbers.
6. Update the PCB from the schematic and inspect the footprint.
7. Save a project copy before changing library assignments.

## 4. Library checks
Prefer maintained KiCad libraries or a controlled project library. Record the source, revision, manufacturer part number, and any local modifications. Never assume that a footprint is correct just because it appears in the library browser.

## 5. Common beginner mistakes
- Editing a global library when a project-specific library was intended.
- Choosing a footprint by package name alone.
- Ignoring pin-1 orientation or exposed thermal pads.
- Renaming or moving project files outside the project manager.
- Updating the PCB without checking whether the schematic changed.

## Practical exercise
On paper, draw a symbol with pins 1 and 2 and a matching two-pad footprint. Label both ends 1 and 2. Then write one sentence explaining why matching pad numbers matters.

## Review
1. What does a symbol describe?
2. What does a footprint describe?
3. Which manufacturer document should be checked before accepting a footprint?

**Key takeaway:** A clean project and verified libraries prevent simple documentation mistakes from becoming real assembly faults.`,
"docs/17-thermal-mechanical-reliability.md": `# Module 17 - Thermal and Mechanical Reliability

## 1. Where heat comes from
Electronic components dissipate power. That heat moves through the package, solder joints, copper planes, vias, PCB laminate, enclosure, and surrounding air. The actual junction temperature depends on the complete thermal path and test conditions, not on one datasheet number alone.

## 2. Read thermal data carefully
Junction temperature is the temperature of the semiconductor junction. Thermal resistance values such as RθJA or RθJC are measured using defined test arrangements. They are useful for comparison and estimation, but they do not guarantee the temperature of a different PCB and enclosure.

## 3. PCB techniques
- Use copper area to spread heat where electrically appropriate.
- Use thermal vias to transfer heat between copper layers.
- Follow exposed-pad soldering recommendations.
- Keep heat-sensitive components away from hot devices when possible.
- Check airflow, enclosure contact, mounting, and ambient temperature.
- Confirm temperature by measurement on a representative prototype.

## 4. Mechanical reliability
Large connectors, heavy components, cables, mounting screws, vibration, and shock create mechanical loads. Provide suitable mounting and strain relief so that cable pull is not carried only by solder joints. Respect component height, board-edge clearance, keep-out zones, and enclosure tolerances.

## 5. Practical beginner review
Draw a regulator, the PCB copper beneath it, and three arrows showing heat spreading from the component into the copper and across the board. Separately draw a cable entering a connector and show where a clamp or strain relief carries the pulling force.

## 6. Review questions
1. Why is a datasheet thermal-resistance value not a guaranteed board temperature?
2. What do thermal vias help accomplish?
3. Why should cable pull be supported mechanically?

**Key takeaway:** Thermal and mechanical paths are part of PCB design and must be reviewed and verified on the real assembly.`

} as const;
