# Practical PCB Design Labs

These labs turn the lessons into repeatable engineering tasks. Use a consistent project folder and record the tool version, design revision, assumptions, and evidence for every lab.

## Foundation labs
1. [Board anatomy](00-board-anatomy.md) - Identify materials, pads, traces, vias, connectors, and mounting features.
2. [Datasheet and footprint verification](00-datasheet-footprint-verification.md) - Compare package, pin mapping, and recommended land pattern.
3. [Schematic capture and ERC](00-schematic-capture-erc.md) - Create a regulated power block and review electrical rule checks.
4. [Placement and routing review](00-placement-routing-review.md) - Build a small controller/sensor layout and inspect signal and return paths.

## Guided engineering labs
5. [KiCad: schematic to Gerber](01-kicad-from-schematic-to-gerber.md) - End-to-end CAD workflow, ERC/DRC, footprint checks, 3D review, and release outputs.
6. [Stack-up and impedance calculation](02-stackup-and-impedance-calculation.md) - Use fabricator data and a field solver for controlled impedance.
7. [SI reflection and VNA](03-signal-integrity-reflection-and-vna.md) - Calculate reflection coefficient and prepare an S-parameter test.
8. [PI and regulator layout](04-power-integrity-and-regulator-layout.md) - Calculate target impedance and inspect high di/dt loops.
9. [EMC cable/connector interface](05-emc-cable-connector-interface-review.md) - Perform source-path-victim and interface failure-mode analysis.
10. [RF receiver budget and PA review](06-rf-receiver-budget-and-pa-review.md) - Build a gain/noise budget and review PA integration.
11. [Prototype bring-up and release](07-prototype-bringup-and-release.md) - Plan safe first power-up, verification evidence, and configuration-controlled release.

## Suggested capstone
Design a low-voltage sensor/controller board with:
- Input protection and regulated power
- MCU or programmable logic
- Debug/programming interface
- At least one external cable or RF interface
- Defined mechanical outline and mounting
- A documented stack-up and critical-net strategy

Deliver requirements, block diagram, schematic, BOM, footprint verification, PCB source, ERC/DRC reports, stack-up, fabrication/assembly package, interface analysis, bring-up plan, test results, FMEA, and revision manifest.

## Lab evidence standard
Each submission should include:
- Requirement or learning objective
- Tool and version
- Source files and revision
- Datasheet/specification references
- Calculations with units and assumptions
- Screenshots or plots with labelled axes/conditions
- Pass/fail criteria and result
- Open issues and next action

## Safety and engineering limits
Use current-limited supplies for initial bring-up and follow approved lab safety procedures. Obtain qualified review before testing hazardous voltages, high power, or RF transmitters. Never substitute generic classroom values for contractual acceptance limits or manufacturer constraints.
