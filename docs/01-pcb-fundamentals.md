# Module 01 - PCB Fundamentals

## What is a PCB?
A printed circuit board mechanically supports electronic components and electrically connects them using patterned copper. PCB design combines electrical, mechanical, thermal, manufacturing, and reliability decisions.

## Main functions
- Support components mechanically.
- Connect component terminals electrically.
- Route signals and distribute power and ground.
- Help manage heat and integrate with an enclosure.

## Essential terms
| English | Turkish | Meaning |
|---|---|---|
| Trace / Track | İletken yol | Copper conductor |
| Pad | Lehim pedi | Component terminal land |
| Via | Katman geçişi | Conductive connection between layers |
| Substrate | Altlık | Insulating structural material |
| Net | Elektriksel ağ | Electrically connected pins |
| Footprint | Baskı deseni | Physical component land pattern |

## Typical design flow
1. Define requirements and interfaces.
2. Draw the schematic.
3. Select components and verify datasheets.
4. Assign and check footprints.
5. Define board outline and stack-up.
6. Place components and route connections.
7. Run ERC and DRC, then review exceptions.
8. Generate fabrication and assembly outputs.
9. Build, test, document, and revise the prototype.

## Design trade-offs
Smaller boards can be harder to route and cool. More layers can improve routing and return paths but add cost. Trace width affects resistance, heating, and area. Decisions must follow requirements and verified constraints.

## Exercise
Choose an electronic product. Identify its power input, signals, connectors, major components, mounting points, and likely thermal constraints. Draw a simple block diagram.

## Questions
1. What is the difference between a schematic and a PCB layout?
2. What is a net?
3. Why does every signal need a return-current path?
4. Why should requirements be defined before layout?

**Key takeaway:** PCB design begins with requirements and circuit intent; routing is only one part of the engineering process.