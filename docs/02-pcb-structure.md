# Module 02 - PCB Structure and Layers

## Lesson 2: How is a PCB built?

A printed circuit board is made from insulating material and one or more layers of copper. Components are mounted on the board and connected through copper features.

## 1. Main PCB Materials

- **Substrate:** The insulating base material that provides mechanical support.
- **Copper foil:** Conductive copper used to create traces, pads, and planes.
- **Solder mask:** A protective coating that helps prevent solder bridges and protects exposed copper.
- **Silkscreen:** Printed markings such as component references, polarity marks, and logos.

A common rigid PCB material is FR-4, a glass-fibre reinforced epoxy laminate. Other materials are used when electrical, thermal, flexibility, or environmental requirements demand them.

## 2. Copper Layers

- **Single-sided PCB:** Copper is present on one side.
- **Double-sided PCB:** Copper is present on both sides.
- **Multilayer PCB:** Three or more conductive copper layers are laminated together with insulating dielectric material.

Typical multilayer stack-up terms:

- **Top layer:** Often used for components and routing.
- **Inner layers:** Often used for signal routing, ground, or power.
- **Bottom layer:** Often used for components and routing.
- **Dielectric:** Insulating material between copper layers.

## 3. Common PCB Features

| Feature | Meaning | Main purpose |
|---|---|---|
| Trace | Copper track | Carries electrical signals or current |
| Pad | Exposed copper area | Connects a component lead or terminal |
| Via | Plated hole or conductive interconnect | Connects copper layers |
| Plane | Large copper area | Ground or power distribution |
| Solder mask | Protective coating | Reduces accidental solder bridges |
| Silkscreen | Printed legend | Identifies components and markings |

## 4. Through-Hole and Surface-Mount

- **Through-hole technology (THT):** Component leads pass through drilled holes and are soldered to pads.
- **Surface-mount technology (SMT):** Components are soldered directly to surface pads.

Both technologies can be used on the same PCB.

## 5. Why Layer Stack-up Matters

The layer stack-up affects:

- Signal integrity and impedance
- Electromagnetic compatibility (EMC)
- Power distribution
- Thermal performance
- Manufacturing cost and reliability

The stack-up should be selected according to the electrical, mechanical, thermal, and manufacturing requirements of the product.

## Learning Questions

1. What is the function of the substrate?
2. What is the difference between solder mask and silkscreen?
3. Why might a designer choose a multilayer PCB?
4. What is the difference between THT and SMT?
5. Why does the PCB stack-up affect signal integrity?

## Practical Exercise

Find a PCB photograph or a physical board and identify:

- The substrate
- Solder mask
- Silkscreen markings
- Component pads
- Copper traces or planes, where visible
- Any visible through-hole components

Remember: copper layers inside a multilayer PCB are not normally visible from the outside.

## Key Takeaway

A PCB is a carefully engineered stack of conductive copper and insulating materials. Its layer structure is a major part of electrical and mechanical design.
