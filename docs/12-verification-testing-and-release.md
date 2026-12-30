# Module 12 - Verification, Testing and Design Release

Verification checks whether the design meets specified requirements. Validation checks whether the resulting product satisfies its intended use. Plan both before layout is complete.

## Review stages
Schematic: verify part numbers, values, pin mapping, power, reset, clocks, protection, and ERC exceptions.
Layout: review placement, routing, return paths, critical nets, DRC exceptions, thermal and mechanical clearances, and stack-up.
Manufacturing: verify fabrication outputs, drill data, board outline, stack-up, finish, BOM, assembly drawing, and revision consistency.

## Prototype bring-up
1. Visual inspection and assembly review.
2. Unpowered short-circuit and resistance checks.
3. Current-limited initial power-up.
4. Power-rail voltage and ripple checks.
5. Clock, reset, and interface checks.
6. Functional tests for each circuit block.
7. Thermal checks under representative load.
8. SI, PI, EMC, or RF measurements as required.

Use appropriate lab safety procedures and equipment limits. Do not energize an unknown assembly without a reviewed test plan.

## Typical equipment
Digital multimeter, oscilloscope and suitable probes, logic analyzer, current-limited bench supply, electronic load, spectrum analyzer, VNA, thermal camera, and qualified EMC equipment as applicable.

Probe selection, grounding, bandwidth, calibration, and fixtures can affect measurements.

## Change control
Record board and schematic revision, CAD source version, BOM revision, fabrication and assembly data, test results, deviations, known issues, and corrective actions. A release must be reproducible.

## Final project
Design a simple two-layer sensor or controller board. Deliver requirements, block diagram, schematic, BOM, footprint checks, layout, stack-up, ERC/DRC reports, manufacturing outputs, assembly drawing, bring-up plan, and design review summary.

## Questions
1. How do verification and validation differ?
2. Why use current-limited initial power-up?
3. Why must all release files share a revision?
4. What setup errors can distort measurements?

**Key takeaway:** A design is complete when its requirements, source design, manufacturing package, assembly, and verification evidence are controlled and reviewed.