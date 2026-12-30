# Lab 00 - Datasheet and Footprint Verification

## Objective
Prove that one selected component's schematic symbol, PCB footprint, physical package, and datasheet pin numbering agree.

## Procedure
1. Select an exact manufacturer part number, including suffix.
2. Download the current manufacturer datasheet and record document revision/date.
3. Identify package code, pin count, pin-1 indicator, body dimensions, lead/pad dimensions, and recommended land pattern.
4. Open the CAD symbol and record each pin number and function.
5. Open the footprint and inspect pad numbering, pad dimensions, pitch, courtyard, solder mask, paste, and orientation.
6. Compare the CAD footprint to the manufacturer's recommended land pattern.
7. Inspect the 3D model for body dimensions, height, and pin-1 orientation.
8. Record source and license/usage constraints for any third-party library item.
9. If any mismatch exists, stop and correct the library item before layout.

## Verification table
Columns: reference designator, exact MPN, datasheet revision, package, pin number/function, footprint pad number, land-pattern source, discrepancy, disposition.

## Common traps
- Similar package names with different dimensions
- Pin numbering mirrored between top and bottom views
- Exposed thermal pad omitted or numbered incorrectly
- Connector footprints with incorrect mating orientation
- Generic footprint assigned to a part with a special land pattern

## Submission
Datasheet citation, symbol screenshot, footprint screenshot, 3D view, completed mapping table, and reviewer sign-off.

**Pass condition:** Every electrical pin maps to the correct physical pad and the land pattern matches the exact manufacturer recommendation or has a documented engineering deviation.