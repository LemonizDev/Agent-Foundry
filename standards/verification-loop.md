---
id: verification-loop
name: Six-Phase Verification
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Six-Phase Verification

## Purpose

Verify finished work in order — build, type check, lint, tests, security grep, diff review — and report a pass or fail with evidence. Use after a feature, before a review or before declaring completion.

## Application

- A feature or refactor is finished.
- Work is about to be reviewed or handed over.
- A change is claimed to pass.

## Rules

### Run the phases in order

Build, types, lint, tests, security search, diff review. A later phase on a broken build reports noise.

### State the acceptance for each phase

Each phase has a stated pass condition before it runs. A phase that passes because nothing was checked is not a pass.

### Report pass or fail, not progress

The report states each phase's result and the evidence, or that it could not run. A summary that omits a failed phase is a false report.

### Review the diff last

The diff review checks that the change is what was intended and contains nothing unrelated. A change that passes every tool but contains an unrelated edit is not verified.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/verification-loop/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor continuous-mode hooks and integration wiring were removed; the loop is stated as instructions.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `verification-loop`
