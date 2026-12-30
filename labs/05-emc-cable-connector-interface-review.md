# Lab 05 - EMC, Cable and Connector Interface Review

## Objective
Perform a source-path-victim analysis across a PCB, connector, cable, and enclosure.

## Scenario
A switching power converter operates near a sensitive RF receiver. The receiver connects to an external antenna through a coaxial interface. The enclosure has a metal chassis and multiple cable penetrations.

## Procedure
1. Identify noise sources and operating modes.
2. Identify conducted, capacitive, inductive, radiated, and common-impedance coupling paths.
3. Identify potential victims and their susceptibility.
4. Trace the RF path from PCB to connector shell, cable shield, and antenna.
5. Review shield termination and chassis bonding.
6. Check connector pin assignment, shell bonding, PCB launch, cable impedance, backshell, and strain relief.
7. Propose source, path, and victim controls.
8. Define verification tests from the contractual EMC and RF requirements.

## Failure-mode table
Create at least eight entries with:
- Failure mode
- Effect on system
- Cause
- Prevention/detection control
- Verification evidence
- Owner

Possible examples include shield pigtail inductance, interrupted reference plane, poor shell bonding, incorrect cable impedance, connector contact degradation, noisy converter loop, insufficient filtering, and cable routing near sensitive circuits.

## Submission
- Interface block diagram
- Source-path-victim matrix
- Connector/cable selection matrix
- FMEA table
- EMC/RF verification plan

**Pass condition:** The proposed mitigation addresses the complete interconnect, not only the PCB trace or cable in isolation.