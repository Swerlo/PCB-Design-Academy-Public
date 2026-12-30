# Module 09 - EMI, EMC, Shielding and Grounding

EMI is unwanted electromagnetic disturbance. EMC is the ability of equipment to operate satisfactorily in its electromagnetic environment without causing or suffering unacceptable interference.

## Three-part model
1. Source: what generates the noise?
2. Coupling path: how does it travel?
3. Victim: which circuit or equipment is affected?

Reduce the source, control the path, or improve the victim's immunity.

## Coupling mechanisms
- Capacitive electric-field coupling
- Inductive magnetic-field coupling
- Common-impedance coupling
- Radiated coupling
- Cable and connector coupling

## PCB-level practices
- Minimize high di/dt loop area.
- Keep switching nodes compact.
- Maintain continuous reference planes.
- Separate noisy and sensitive functions where appropriate.
- Route differential signals as controlled pairs.
- Filter interfaces at entry points when required.
- Assign connector pins to provide suitable return paths.
- Bond shields and chassis intentionally.
- Avoid long shield pigtails when a low-inductance circumferential termination is required.

## Shielding and grounding
Shield performance depends on termination and the complete enclosure/cable interface. Consider frequency, connector shell bonding, cable construction, chassis bonding, and current paths.

Signal ground, power return, protective earth, and chassis are distinct concepts. Their connection strategy depends on safety, system architecture, frequency, and standards. Do not connect or split grounds by habit.

## Verification
Depending on product and market, testing may include conducted/radiated emissions, immunity, ESD, EFT/burst, surge, or other methods. Define requirements early and use qualified facilities for formal compliance.

## Exercise
For a switching supply next to a sensitive RF receiver, identify source, coupling paths, and victims. Propose mitigations and verification for each.

## Questions
1. What are source, path, and victim?
2. How do EMI and EMC differ?
3. Why can a shield pigtail be poor at high frequency?
4. Why are chassis and signal ground not interchangeable?

**Key takeaway:** EMC is a system property involving PCB, cables, connectors, enclosure, bonding, filtering, and testing.