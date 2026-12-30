# Module 13 - PCB Materials, Stack-up and Impedance Engineering

This module extends the introductory stack-up lesson into engineering decisions. Numerical examples are illustrative; final geometry must use the actual laminate data, copper profile, fabrication process, and field solver or fabricator-approved calculator.

## 1. PCB laminate construction

A multilayer PCB is built from copper foil, core laminates, and prepreg bonding layers. FR-4 is a family of glass-reinforced epoxy materials, not one universal dielectric.

Important properties:
- Relative permittivity (Dk): affects propagation velocity and impedance.
- Dissipation factor (Df): dielectric-loss contribution.
- Glass weave: can create local Dk variation and skew.
- Resin content and thickness: influence finished dielectric spacing.
- Copper thickness and roughness: affect resistance and high-frequency conductor loss.
- Tg, Td, and CTE: influence thermal reliability and plated-through-hole stress.

Use the exact material grade and frequency-dependent data when available. A generic FR-4 Dk value is not adequate for demanding RF or high-speed work.

## 2. Stack-up design process

1. Establish layer count, board thickness, copper weights, and manufacturing constraints.
2. Assign reference planes adjacent to critical signal layers.
3. Decide which layers carry high-speed, RF, power, and low-speed nets.
4. Specify dielectric thicknesses and material family.
5. Review symmetry, copper balance, and manufacturability.
6. Calculate controlled-impedance geometry using the proposed stack-up.
7. Obtain fabricator confirmation before layout freeze.

A four-layer starting concept might be:
- L1: components and critical signals
- L2: continuous ground reference
- L3: power distribution and slower signals
- L4: signals, with L2 or L3 as the relevant reference depending on geometry

This is only a starting architecture, not a universal prescription. Keep critical signal reference planes continuous.

## 3. Characteristic impedance

For a transmission line, characteristic impedance is determined by distributed inductance and capacitance per unit length:

Z0 = sqrt(L'/C')

Propagation velocity is approximately:

vp = 1/sqrt(L'C')

For a homogeneous dielectric, vp is approximately c/sqrt(Er). PCB structures are inhomogeneous, so effective permittivity (Dk_eff) is used.

For a rough first-order estimate:
- Higher trace width generally lowers impedance.
- Greater distance to the reference plane generally raises impedance.
- Higher effective dielectric constant generally lowers impedance.
- Copper thickness, solder mask, and adjacent ground affect the result.

Do not use a simple calculator as final sign-off for a critical channel. Use the actual stack-up and a validated 2D/3D field solver or fabricator impedance tool.

## 4. Worked design workflow

Requirement: a nominal 50-ohm single-ended interface.

Inputs to collect:
- Target impedance and tolerance from interface specification
- Signal-layer position
- Finished dielectric thickness to reference plane
- Dk and Df at relevant frequency
- Finished copper thickness and roughness
- Solder-mask assumptions
- Fabricator etch compensation and impedance process capability

Workflow:
1. Ask the fabricator for a proposed stack-up.
2. Enter exact values into the field solver.
3. Sweep trace width and spacing if coplanar.
4. Check impedance tolerance across material and process variation.
5. Ask the fabricator to confirm the geometry and test method.
6. Document target, geometry, layer, reference plane, and tolerance on the fabrication drawing.

## 5. Differential impedance

Differential impedance depends on each trace's odd-mode behavior and mutual coupling. It is not simply twice an arbitrary single-ended impedance. Trace width, pair gap, dielectric height, Dk, copper thickness, and reference structure all matter.

Keep the pair geometry consistent. Avoid abrupt gap changes, asymmetric vias, reference-plane interruptions, and unnecessary stubs.

## 6. Design review checklist

- [ ] Stack-up approved by fabricator
- [ ] Material grade and Dk/Df documented
- [ ] Signal layers have continuous reference planes
- [ ] Impedance geometry calculated on actual stack-up
- [ ] Differential pair geometry and tolerance documented
- [ ] Via transitions reviewed
- [ ] Copper balance and board symmetry reviewed
- [ ] Controlled-impedance test coupon defined if required

## Exercise

Create a four-layer stack-up proposal for a mixed digital/RF controller. Identify the reference plane for each critical signal layer. Request a fabricator stack-up and calculate a 50-ohm trace using the actual dielectric thickness and Dk.

## Knowledge check

1. Why is FR-4 not a single fixed Dk?
2. Why does reference-plane distance affect impedance?
3. Why is differential impedance not simply twice single-ended impedance?
4. Which process variables should be confirmed with the PCB fabricator?

**Engineering rule:** A controlled-impedance requirement is a contract between circuit design, stack-up, geometry, fabrication process, and verification.