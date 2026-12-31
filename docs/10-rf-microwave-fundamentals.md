# Module 10 - RF and Microwave Fundamentals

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

**Key takeaway:** RF performance belongs to the complete interconnect and system, not to the trace width alone.