# Lab 00 - Schematic Capture and ERC

## Objective
Create a clear schematic for a low-voltage input and regulated supply block.

## Functional blocks
- Input connector
- Reverse-polarity or input protection selected from a datasheet
- Regulator
- Input and output capacitors
- Power indicator with current-limiting resistor
- Test points
- Output connector

Do not copy arbitrary component values. Calculate or select them using the regulator datasheet, input/output range, load, stability requirements, and component ratings.

## Procedure
1. Create a new CAD project and define the project/revision.
2. Place symbols and assign unique references.
3. Add exact manufacturer part numbers and values.
4. Connect the circuit using named nets.
5. Add power flags/symbols as required by the CAD tool.
6. Mark intentionally unused pins.
7. Annotate the schematic and run ERC.
8. Review every warning and error against the circuit intent.
9. Cross-check regulator pin functions and capacitor requirements against the datasheet.
10. Export a readable PDF and retain the editable source.

## Review questions
- Is input polarity unambiguous?
- Are voltage and current ratings adequate?
- Is regulator stability dependent on capacitor type/ESR?
- Are test points accessible?
- Are all unused pins intentionally treated?
- Does ERC reflect electrical intent or merely symbol conventions?

## Submission
Schematic source, PDF, ERC report, BOM extract, and a list of design assumptions.

**Pass condition:** No unexplained ERC errors or warnings; all critical parts and values trace to datasheets or calculations.