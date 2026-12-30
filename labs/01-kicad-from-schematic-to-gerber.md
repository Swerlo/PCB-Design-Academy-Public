# Lab 01 - KiCad: From Schematic to Fabrication Package

## Objective
Create a simple two-layer sensor/controller board and produce a reviewable fabrication package. This lab is tool-oriented; menu names can vary slightly by KiCad version.

## Suggested circuit
Use a low-voltage input connector, protection element, regulator, one MCU or simple logic IC, decoupling capacitors, status LED with resistor, programming/debug connector, and test points. Select real components only after reading their datasheets.

## Part A - Project setup
1. Create a new project and keep schematic, PCB, libraries, and outputs in one controlled folder.
2. Record KiCad version and project revision.
3. Set units, grid, and title block.
4. Create a requirements note: input voltage, output rails, board size, connector positions, mounting, environment, and interfaces.

**Evidence:** Project tree and requirements note.

## Part B - Schematic
1. Place symbols and assign reference designators.
2. Add values and exact manufacturer part numbers in fields.
3. Wire power, ground, signal, and debug nets.
4. Add net labels for important signals.
5. Mark intentionally unused pins.
6. Annotate and run ERC.
7. Resolve all errors; review every warning rather than blindly suppressing it.
8. Generate a schematic PDF.

**Evidence:** Schematic PDF and ERC report with reviewed exceptions.

## Part C - Footprint verification
For every non-generic component:
1. Open the manufacturer's datasheet.
2. Confirm package code and pin-1 orientation.
3. Compare pad numbering and recommended land pattern.
4. Check courtyard, solder mask, paste, and drill dimensions.
5. Review 3D model and component height.
6. Record datasheet revision and footprint source.

**Evidence:** Footprint verification table with part number, package, pin mapping, source, and reviewer.

## Part D - Board setup and placement
1. Update PCB from schematic.
2. Draw board outline on the correct edge layer.
3. Set layer count and net classes.
4. Add mounting holes and fixed connectors first.
5. Place functional blocks together.
6. Place decoupling capacitors close to IC supply pins.
7. Reserve test access and assembly clearance.
8. Inspect 3D view against enclosure assumptions.

**Evidence:** Placement screenshot and 3D view.

## Part E - Routing and checks
1. Define clearances and widths from fabricator capability and circuit current.
2. Route critical power and signal paths first.
3. Maintain reference-plane continuity.
4. Avoid unnecessary vias and stubs.
5. Add ground copper and inspect return paths.
6. Run DRC and review every violation.
7. Inspect silkscreen, polarity, pin-1 marks, and board edge clearance.

**Evidence:** Routed layout and final DRC report.

## Part F - Release outputs
Generate the fabricator-requested Gerber or ODB++ files, NC drill files, board outline, fabrication drawing, BOM, assembly drawing, and pick-and-place data. Confirm the selected layers and units before export.

Do not assume a default export preset matches the supplier. Ask the supplier which layers and formats are required.

## Submission checklist
- [ ] Requirements note
- [ ] Schematic source and PDF
- [ ] ERC report
- [ ] Datasheet/footprint verification table
- [ ] PCB source
- [ ] DRC report
- [ ] 3D review screenshot
- [ ] Fabrication and assembly outputs
- [ ] Revision manifest

**Pass condition:** Another engineer can reproduce the release and understand all design decisions without relying on undocumented assumptions.