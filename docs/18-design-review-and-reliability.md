# Module 18 - Design Review, Reliability and Configuration Control

## 1. Requirements traceability

Every critical requirement should map to:
- Design implementation
- Analysis or calculation
- Verification method
- Acceptance criterion
- Evidence artifact
- Revision and owner

Avoid requirements such as "low noise" without a measurable band, level, operating condition, and test setup.

## 2. Failure mode and effects analysis

A design FMEA identifies potential failure modes, effects, causes, and controls. Typical PCB-related failure modes include:
- Incorrect footprint or pin mapping
- Insufficient creepage/clearance
- Via or annular-ring manufacturing defect
- Excessive temperature rise
- Connector fretting or poor retention
- Shield termination failure
- ESD damage
- Power sequencing fault
- Component obsolescence or counterfeit risk

Score severity, occurrence, and detection according to the organization's approved process. Do not treat a risk-priority number as a substitute for engineering judgement.

## 3. Derating

Apply component derating rules from the project or customer standard. Review voltage, current, power, temperature, frequency, and mechanical stress. Derating limits vary by component technology, environment, mission profile, and applicable standard.

## 4. Thermal review

Estimate component dissipation and thermal path from junction to ambient or case. Use datasheet thermal metrics carefully: theta-JA depends strongly on test board and environment. For high-power components, use vendor models, thermal simulation, and measurement.

## 5. Environmental and mechanical reliability

Review temperature cycling, vibration, shock, humidity, corrosion, contamination, altitude, and enclosure sealing as applicable. Check component mass, support, connector retention, board flex, mounting points, and heavy-component anchoring.

## 6. Manufacturing quality

Define acceptance criteria for soldering, cleanliness, coating, workmanship, inspection, and electrical test. Requirements may reference IPC or customer workmanship standards, but the exact class and revision must be specified in the contract.

## 7. Configuration control

A released design should identify:
- Schematic and PCB revision
- CAD tool and library versions
- BOM and approved vendor list revision
- Fabrication drawing and stack-up
- Gerber/ODB++ and NC drill outputs
- Assembly drawing and pick-and-place
- Firmware or programmable logic version, if applicable
- Test procedure and results
- Deviations, waivers, and change history

Use immutable release tags and retain source files and generated outputs together.

## Final capstone acceptance

A capstone is complete only when:
1. Requirements are measurable and traceable.
2. Schematic and PCB pass reviewed ERC/DRC.
3. Datasheets and footprints are verified.
4. SI, PI, thermal, EMC, and mechanical risks are reviewed.
5. Fabrication and assembly data are revision-consistent.
6. Bring-up and verification plans have acceptance criteria.
7. Evidence and known limitations are documented.

**Key takeaway:** Reliability is designed into requirements, architecture, component selection, layout, manufacturing, testing, and configuration control.