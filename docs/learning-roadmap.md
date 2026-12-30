# PCB Design Learning Roadmap

This roadmap progresses from fundamentals to an integrated PCB design, interface, and verification project.

## Stage 1 - Fundamentals
- Module 01: PCB purpose and design flow
- Module 02: Materials, copper layers, stack-up, THT and SMT
- Module 03: Components, datasheets, symbols, footprints, and 3D models

**Milestone:** Explain PCB construction and verify a component footprint against its datasheet.

## Stage 2 - Circuit design
- Module 04: Schematic symbols, nets, power, ERC, and readable schematics

**Milestone:** Create and review a small power-supply schematic.

## Stage 3 - Physical PCB design
- Module 05: Placement, routing, planes, return paths, thermal and mechanical constraints
- Module 06: DRC, DFM, DFA, fabrication outputs, and assembly data
- Module 13: Stack-up, laminate properties, controlled impedance, and fabricator coordination

**Milestone:** Complete a two- or four-layer layout with a supplier-confirmed stack-up and impedance geometry.

## Stage 4 - Electrical performance
- Module 07: Signal integrity, transmission lines, impedance, reflections, and S-parameters
- Module 08: Power integrity, PDN, decoupling, regulators, and current loops
- Module 09: EMI/EMC, shielding, grounding, filtering, and coupling paths
- Module 14: SI calculations, discontinuities, crosstalk, skew, and measurement
- Module 15: PDN target impedance, capacitor models, voltage drop, and regulator layout

**Milestone:** Produce SI and PI calculations, an annotated layout review, and a defensible measurement plan.

## Stage 5 - RF, cabling and advanced interfaces
- Module 10: RF/microwave structures, RF chains, PA/LNA, PIM, and VNA concepts
- Module 11: High-speed digital channels, differential pairs, skew, crosstalk, and via stubs
- Module 16: EMC, cable/connector integration, shielding, bonding, and defense-electronics interfaces
- Module 17: RF budgets, Friis noise figure, linearity, PA/LNA integration, VNA and spectrum measurements

**Milestone:** Deliver a reviewed RF chain budget and an end-to-end PCB/connector/cable interface analysis.

## Stage 6 - Verification, reliability and release
- Module 12: Design review, prototype bring-up, test equipment, change control, and release
- Module 18: Requirements traceability, FMEA, derating, thermal/environmental reliability, and configuration control

**Milestone:** Deliver a reproducible release package with requirements traceability and verification evidence.

## Practical labs
Complete the labs in [Practical PCB Design Labs](../labs/README.md). Save source design files, screenshots, calculations, test plans, reports, and review notes under version control.

## Completion criteria
The learner can:
1. Explain PCB materials, stack-up, and common construction features.
2. Select components and verify symbol-to-footprint mapping.
3. Create a readable schematic and interpret ERC results.
4. Place and route a board with deliberate signal and return paths.
5. Use actual fabricator data for design rules and impedance.
6. Perform first-order SI and PI calculations with correct units and assumptions.
7. Review EMC risks across PCB, connector, cable, and chassis.
8. Build an RF gain/noise budget and define VNA measurements.
9. Prepare a safe bring-up plan, FMEA, and controlled design release.

## Suggested tools
- KiCad for schematic capture, footprint review, PCB layout, ERC/DRC, 3D review, and manufacturing outputs.
- Manufacturer datasheets and reference designs for component selection and layout.
- Fabricator stack-up data and approved impedance calculators/field solvers.
- Spreadsheet or Python for calculations and traceable engineering worksheets.
- Oscilloscope, VNA, spectrum analyzer, current-limited supply, and appropriate fixtures for lab verification.

## Standards and source control
Use the standards, revisions, test levels, and workmanship criteria specified by the customer or contract. Record source, revision, assumptions, and applicability for every external engineering reference. Do not infer qualification compliance from a classroom exercise.
