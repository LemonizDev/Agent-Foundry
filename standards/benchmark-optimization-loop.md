---
id: benchmark-optimization-loop
name: Measured Optimisation Loop
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Measured Optimisation Loop

## Purpose

Optimise something measurable in a loop: baseline, one variant, comparison, promote or discard, with every trial recorded. Use when a claim of improvement needs evidence.

## Application

- A change is claimed to make something faster or smaller.
- Several variants need comparing.
- A regression appeared after an optimisation.

## Rules

### Establish the baseline first

Record the current measurement under stated conditions before any variant. An optimisation without a baseline cannot be shown to have helped.

### Change one factor per trial

Each trial changes one parameter and keeps the rest recorded. Several simultaneous changes cannot be attributed.

### Require a promotion gate

A variant replaces the baseline only when it wins under the same conditions, and the result is recorded. A variant promoted on one lucky run is an unmeasured change.

### Record every trial, including failures

The loop keeps the discarded trials. A record of only the winners cannot show whether the gain was real.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/benchmark-optimization-loop/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor tool requirements and scripted loop were removed; the loop is stated as a method with no tooling.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `benchmark-optimization-loop`
