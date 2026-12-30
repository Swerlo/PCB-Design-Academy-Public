# Lab 07 - Prototype Bring-up, Verification and Release

## Objective
Prepare a safe, reproducible first-power-up and engineering verification plan.

## Before power is applied
- Confirm board revision and assembly BOM.
- Inspect orientation, solder joints, contamination, and mechanical damage.
- Check resistance between power rails and ground.
- Verify connector pinout and polarity.
- Confirm jumper and configuration positions.
- Review expected input current and voltage limits.
- Prepare current-limited supply and appropriate probes.

## Bring-up sequence
1. Apply the approved input with a conservative current limit.
2. Monitor input current and stop if unexpected behavior occurs.
3. Measure each power rail against its tolerance.
4. Check reset, clock, and boot signals.
5. Verify interfaces one at a time.
6. Run functional tests by block.
7. Increase load only according to the test procedure.
8. Measure temperature under representative operating conditions.
9. Perform SI, PI, RF, and EMC tests where required.

Never probe high-energy or hazardous circuits without qualified procedures and suitable equipment.

## Evidence record
For each test capture:
- Test ID and requirement ID
- DUT serial number and hardware revision
- Firmware/software version
- Equipment model and calibration status
- Setup diagram and cable/fixture details
- Environmental and operating conditions
- Raw data and screenshots
- Acceptance criteria and result
- Deviations and corrective action

## Release package
Prepare source CAD, libraries, BOM, approved vendor list, Gerber/ODB++ or supplier-required manufacturing data, drill files, drawings, stack-up, assembly files, test procedure, test report, and revision manifest.

## Submission
A completed bring-up checklist, test evidence folder, issue list, and release manifest.

**Pass condition:** Another engineer can repeat the test and identify exactly which hardware, software, fixtures, and limits were used.