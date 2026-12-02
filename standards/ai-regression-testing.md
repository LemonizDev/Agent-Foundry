---
id: ai-regression-testing
name: Regression Cover for Agent-Written Code
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Regression Cover for Agent-Written Code

## Purpose

Add regression coverage where agents write code, including the blind spots a model shares with itself. Use when the same model writes and reviews, or when a bug keeps returning.

## Application

- A bug was fixed and could return unnoticed.
- The same model writes and reviews a change.
- Tests are being added after the implementation.

## Rules

### Test where bugs were found

Every fixed bug gets a test that fails before the fix and passes after. A test written after the fix proves the fix only if it was seen to fail without it.

### Cover the blind spot explicitly

Name the assumption the model shares when writing and reviewing, and test that assumption against recorded data. A shared assumption survives any amount of self-review.

### Run the regression automatically

The regression check runs without being requested, and a failure blocks completion. A test that is run when convenient is not a gate.

### Propose the regression with the fix

Each fix arrives with the test that covers it. A fix with a promise to add tests later is a fix with no cover.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/ai-regression-testing/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor sandbox and API workflow were removed; the coverage strategy is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `ai-regression-testing`
