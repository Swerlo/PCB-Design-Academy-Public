# Module 06 - Design Rules and PCB Manufacturing

Design rules translate electrical and manufacturing constraints into measurable limits. Use the selected fabricator's current capability data and product requirements; generic values are not guarantees.

## Common rules
- Clearance between conductive features
- Minimum and nominal trace width
- Drill diameter, pad diameter, and annular ring
- Copper-to-board-edge spacing
- Hole-to-hole spacing
- Solder-mask expansion and slivers
- Silkscreen line width and pad clearance
- Controlled-impedance geometry

## DFM: Design for Manufacturability
Review minimum spacing and width, drill sizes, annular rings, via structures, copper balance, board thickness, slots, edge clearance, solder mask, and stack-up availability.

## DFA: Design for Assembly
Review component spacing and orientation, polarity and pin-1 marks, reflow compatibility, fiducials, inspection access, rework access, and mechanical fit.

## Typical release outputs
- Gerber or supplier-approved image files
- NC drill files
- Board outline and fabrication drawing
- Stack-up and impedance notes
- BOM
- Assembly drawing
- Pick-and-place data
- Assembly and test notes

Confirm exact formats and naming with the supplier. Keep all files on the same revision.

## Exercise
Ask a sample fabricator for minimum track, spacing, drill, board thickness, copper weight, finish, and impedance capability. Record answers and configure CAD rules.

## Questions
1. What is the difference between DFM and DFA?
2. Why use fabricator capability data?
3. What does a drill file describe?
4. Why must silkscreen be checked near pads?

**Key takeaway:** A design must be manufacturable, assemblable, inspectable, and testable—not merely pass CAD checks.