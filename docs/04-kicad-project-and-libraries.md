# Module 04 - KiCad Project and Library Discipline

## 1. What a KiCad project contains
A KiCad project groups the schematic, PCB layout, project settings, symbol and footprint library tables, and supporting files. Keep the project in one clearly named folder and use version control or dated releases so that schematic and PCB revisions do not drift apart.

## 2. Symbol, footprint, and 3D model
A symbol describes electrical pins and function. A footprint describes copper pads, holes, solder mask, courtyard, and assembly outline. A 3D model helps check height and mechanical fit. These are related representations, not interchangeable drawings.

## 3. A safe beginner workflow
1. Create a new project in a dedicated folder.
2. Add one simple component to the schematic.
3. Confirm its reference designator and value.
4. Assign a footprint only after checking the manufacturer package drawing.
5. Compare symbol pin numbers with footprint pad numbers.
6. Update the PCB from the schematic and inspect the footprint.
7. Save a project copy before changing library assignments.

## 4. Library checks
Prefer maintained KiCad libraries or a controlled project library. Record the source, revision, manufacturer part number, and any local modifications. Never assume that a footprint is correct just because it appears in the library browser.

## 5. Common beginner mistakes
- Editing a global library when a project-specific library was intended.
- Choosing a footprint by package name alone.
- Ignoring pin-1 orientation or exposed thermal pads.
- Renaming or moving project files outside the project manager.
- Updating the PCB without checking whether the schematic changed.

## Practical exercise
On paper, draw a symbol with pins 1 and 2 and a matching two-pad footprint. Label both ends 1 and 2. Then write one sentence explaining why matching pad numbers matters.

## Review
1. What does a symbol describe?
2. What does a footprint describe?
3. Which manufacturer document should be checked before accepting a footprint?

**Key takeaway:** A clean project and verified libraries prevent simple documentation mistakes from becoming real assembly faults.
