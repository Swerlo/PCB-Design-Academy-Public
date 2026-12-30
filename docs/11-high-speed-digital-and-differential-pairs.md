# Module 11 - High-Speed Digital and Differential Pairs

High-speed design is driven by edge rate, channel loss, reflections, skew, crosstalk, jitter, and return-path continuity.

## Key terms
- Single-ended signal: measured relative to a reference.
- Differential signal: information represented by voltage difference between two conductors.
- Differential impedance: impedance associated with a differential pair.
- Skew: timing difference between related signals.
- Jitter: variation in transition timing.
- Crosstalk: unwanted coupling between channels.
- Eye diagram: visualization of signal quality over many bit periods.
- Via stub: unused via section that can create a discontinuity.

## Differential pair routing
- Route the pair together with consistent geometry.
- Use target impedance from the interface specification.
- Maintain spacing and symmetry where practical.
- Keep length mismatch within the allowed skew budget.
- Minimize layer changes and stubs.
- Ensure both traces have a suitable reference structure.
- Remember that equal visible length does not always mean equal electrical delay.

## High-speed review
Check connector and package pin assignments, reference-plane transitions, via structures, pair-to-pair spacing, crosstalk, clocks, and noisy power nodes. Use simulation and measurement for demanding channels.

## Exercise
Sketch a differential pair changing layers. Show how the reference-current path transitions and explain why the return path must remain continuous.

## Questions
1. What is differential signaling?
2. Why is pair symmetry important?
3. What is skew?
4. How can a via stub affect a fast signal?
5. Why is a continuous reference path important?

**Key takeaway:** A high-speed link is a channel comprising packages, vias, traces, connectors, and return paths.