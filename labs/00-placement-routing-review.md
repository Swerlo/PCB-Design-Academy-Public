# Lab 00 - Placement and Routing Review

## Objective
Create a compact two-layer board layout from a reviewed schematic and explain the placement and routing decisions.

## Preparation
Define board outline, mounting holes, connectors, maximum height, layer count, copper weight, fabricator rules, power currents, critical signals, and thermal constraints before placement.

## Procedure
1. Import schematic connectivity into PCB layout.
2. Draw the board outline and add mounting features.
3. Place connectors and mechanical constraints first.
4. Group components by functional block.
5. Place decoupling capacitors near IC power pins with short power/ground loops.
6. Place protection near the interface it protects where the topology requires it.
7. Route critical power and timing paths before low-priority nets.
8. Maintain continuous reference and return paths.
9. Avoid unnecessary stubs, vias, and long parallel runs near sensitive nets.
10. Add ground copper and inspect for isolated islands, narrow necks, and return-path breaks.
11. Run DRC and inspect every violation.
12. Review 3D clearance, silkscreen, polarity, assembly access, and test access.

## Required review
Annotate:
- Highest-current path
- Fastest-edge or most sensitive signal
- Return-current path
- Decoupling loops
- Connector/chassis interface
- Thermal concern
- Mechanical keep-outs

## Submission
PCB source, placement and routing screenshots, 3D view, DRC report, annotated critical nets, and a one-page design rationale.

**Pass condition:** Layout is electrically connected, mechanically plausible, DRC-reviewed, and has documented return-path reasoning. Passing DRC alone is not proof of good SI/EMC performance.