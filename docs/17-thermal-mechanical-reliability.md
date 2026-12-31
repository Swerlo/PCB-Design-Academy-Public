# Module 17 - Thermal and Mechanical Reliability

## 1. Where heat comes from
Electronic components dissipate power. That heat moves through the package, solder joints, copper planes, vias, PCB laminate, enclosure, and surrounding air. The actual junction temperature depends on the complete thermal path and test conditions, not on one datasheet number alone.

## 2. Read thermal data carefully
Junction temperature is the temperature of the semiconductor junction. Thermal resistance values such as RθJA or RθJC are measured using defined test arrangements. They are useful for comparison and estimation, but they do not guarantee the temperature of a different PCB and enclosure.

## 3. PCB techniques
- Use copper area to spread heat where electrically appropriate.
- Use thermal vias to transfer heat between copper layers.
- Follow exposed-pad soldering recommendations.
- Keep heat-sensitive components away from hot devices when possible.
- Check airflow, enclosure contact, mounting, and ambient temperature.
- Confirm temperature by measurement on a representative prototype.

## 4. Mechanical reliability
Large connectors, heavy components, cables, mounting screws, vibration, and shock create mechanical loads. Provide suitable mounting and strain relief so that cable pull is not carried only by solder joints. Respect component height, board-edge clearance, keep-out zones, and enclosure tolerances.

## 5. Practical beginner review
Draw a regulator, the PCB copper beneath it, and three arrows showing heat spreading from the component into the copper and across the board. Separately draw a cable entering a connector and show where a clamp or strain relief carries the pulling force.

## 6. Review questions
1. Why is a datasheet thermal-resistance value not a guaranteed board temperature?
2. What do thermal vias help accomplish?
3. Why should cable pull be supported mechanically?

**Key takeaway:** Thermal and mechanical paths are part of PCB design and must be reviewed and verified on the real assembly.
