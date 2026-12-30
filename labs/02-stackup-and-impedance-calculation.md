# Lab 02 - Stack-up and Controlled-Impedance Design

## Objective
Create a stack-up proposal for a four-layer board and obtain a defensible 50-ohm single-ended geometry from actual supplier data.

## Inputs
Request from the PCB fabricator:
- Finished board thickness and tolerance
- Copper weights and finished copper thickness
- Core and prepreg material names
- Dielectric thicknesses after pressing
- Dk/Df data and test frequency
- Copper roughness model, if available
- Controlled-impedance process and tolerance
- Minimum trace/space and via capabilities

## Procedure
1. Draw the layer stack-up with layer names, copper, dielectric, and thickness.
2. Assign a continuous reference plane to each critical signal layer.
3. Identify whether the trace is microstrip, stripline, or coplanar.
4. Enter actual geometry and material data into a fabricator-approved field solver.
5. Sweep trace width until target impedance is reached.
6. If differential, sweep pair gap and width for the target differential impedance.
7. Record geometry, impedance, tolerance, and solver assumptions.
8. Send the proposed geometry to the fabricator for confirmation.
9. Add impedance notes and test-coupon requirement to the fabrication drawing if required.

## Engineering questions
- Which plane is the return reference for each signal?
- What happens if the reference plane is split?
- How sensitive is impedance to dielectric thickness?
- Does solder mask change the microstrip result?
- Does the supplier quote finished or pre-etch copper thickness?
- How will impedance be verified on the production panel?

## Submission
- Stack-up drawing
- Supplier capability response
- Field-solver input/output
- Geometry table
- Fabricator confirmation
- Controlled-impedance drawing note

**Pass condition:** No assumed generic Dk or dielectric thickness is left undocumented. Geometry is confirmed against the proposed manufacturing stack-up.