# Module 16 - EMC, Cabling, Connectors and Defense-Electronics Integration

This module connects PCB-level EMC concepts to real equipment interfaces. Actual military or aerospace requirements must be taken from the contract, platform specification, approved standards revision, and qualification plan.

## 1. Source-path-victim analysis

For every EMC issue, document:
- Source: switching converter, clock, PA, motor, digital edge, or external field.
- Coupling path: conducted power, common impedance, cable radiation, capacitive coupling, inductive coupling, or enclosure aperture.
- Victim: RF receiver, sensor, data interface, control circuit, or external equipment.

Mitigate the source, interrupt the path, or improve victim immunity. Record the expected effect and verification method.

## 2. PCB-to-cable transition

A PCB connector launch is part of the electrical channel. Review:
- Signal pin and return pin assignment
- Connector shell and chassis bonding
- PCB reference plane continuity to the launch
- Shield termination geometry
- Pin-field crosstalk
- Cable impedance and pair construction
- Backshell and strain-relief arrangement
- Environmental sealing and mechanical retention

Do not evaluate a cable independently of its connector, backshell, PCB launch, enclosure, and bonding path.

## 3. Shield termination

A shield can be terminated with a low-inductance circumferential connection or with a pigtail. A long pigtail adds inductance and can reduce high-frequency shielding effectiveness. The right strategy depends on frequency, cable construction, safety, grounding architecture, and system-level current paths.

Distinguish:
- Cable braid/foil shield
- Connector shell
- Equipment chassis
- Signal reference
- Protective earth

These may be bonded together at defined points, but they are not automatically interchangeable. Follow system grounding and safety requirements.

## 4. Connector selection matrix

Evaluate:
- Electrical: impedance, current, voltage, bandwidth, insertion loss, VSWR, isolation, PIM where relevant.
- Mechanical: mating cycles, retention, vibration, shock, keying, size, mass, backshell.
- Environmental: temperature, sealing, corrosion, fluid exposure, altitude.
- Materials: contact plating, shell finish, galvanic compatibility.
- Integration: PCB footprint, panel cut-out, cable termination, tooling.
- Supply chain: approved manufacturer, traceability, lifecycle, counterfeit avoidance.

Contact plating selection must consider base material, environment, mating-cycle requirement, contact normal force, and manufacturer specification. Do not assume one plating is universally superior.

## 5. Cable construction

For a cable assembly, confirm:
- Conductor material and gauge
- Insulation and jacket material
- Shield type and coverage
- Pair twist and lay length
- Characteristic impedance and tolerance
- Capacitance and attenuation
- Temperature and flex rating
- Bend radius and installation route
- Termination and backshell details
- Qualification and traceability requirements

## 6. Differential and coaxial interfaces

Differential pairs need controlled pair geometry and a defined return structure through connector and cable. Coaxial paths require controlled impedance through the PCB launch, connector, cable, and termination. Avoid abrupt geometry changes and unverified adapters.

## 7. Verification strategy

Potential tests, as contractually applicable:
- Conducted and radiated emissions
- Conducted and radiated susceptibility/immunity
- ESD, EFT/burst, and surge
- Cable shield transfer or bonding assessment
- Connector contact resistance and insulation resistance
- Mechanical vibration and shock
- Thermal cycling and environmental exposure
- RF insertion/return loss and PIM
- Continuity, hipot, and functional tests

Use the exact test methods, levels, setup, acceptance criteria, and standards revision from the approved compliance matrix. This guide does not prescribe qualification limits.

## Exercise: interface design review

Select an RF or high-speed interface between a PCB and external cable. Build a review table with columns: requirement, PCB launch, connector, cable, shield/bonding, risk, verification evidence. Identify at least five failure modes and propose controls.

## Key takeaway

In aerospace and defense electronics, connector, cable, PCB, chassis, bonding, environmental qualification, configuration control, and traceability form one integrated interface.