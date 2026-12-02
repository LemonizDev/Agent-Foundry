---
id: mcore-testing
name: Golden-Value Test Discipline
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Golden-Value Test Discipline

## Purpose

Structure tests around golden values and explicit fixtures so a large codebase can be tested in batches and compared against known-good output. Use when adding tests to code whose correct output is numeric, generated or expensive to recompute.

## Application

- Adding unit or functional tests to a codebase with numeric output.
- A test is slow because it recomputes a value that would never change.
- A test batches several assertions and fails without saying which.

## Rules

### Separate unit, functional and integration tests

Unit tests check one component with no external dependency; functional tests check one feature end to end; integration tests check several features together. Do not put all three in one suite, because a slow test then hides the fast failure.

### Golden values are reviewed artefacts

A recorded value is committed with the test and reviewed like code. It is regenerated only when the behaviour intentionally changed, and the change says so in one line.

### One assertion per failure

A test that fails must identify the single check that failed. Batched assertions that compare whole structures are split until the failure names one value.

### Run the same filter as CI

Local test selection uses the same markers and filters as the pipeline. A test that only passes when run locally with a different filter is not passing in CI.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/mcore-testing/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor framework's test layout, recipe format and marker names were replaced by framework-agnostic test layers.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `mcore-testing`
