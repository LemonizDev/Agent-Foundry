---
id: tdd-workflow
name: Test-First Workflow
type: workflow
version: 0.1.0
portability: adaptable
status: draft
---
# Test-First Workflow

## Purpose

Write a failing test first, watch it fail, implement the smallest change to green, then refactor with coverage. Use when adding behaviour or fixing a defect.

## Application

- Adding a feature.
- Fixing a bug that could return.
- Refactoring code that has coverage.

## Rules

### See the test fail

A new test is run and observed to fail for the expected reason before implementation. A test written after the code proves the code, not the behaviour.

### Implement the smallest change

Change only what makes the failing test pass. Adding behaviour beyond the test leaves it uncovered.

### Refactor only on green

Structure changes happen with the suite passing, and the suite stays passing. Refactoring while red cannot tell a structure change from a behaviour change.

### Keep coverage at the stated level

Unit, integration and end-to-end tests are separate and each keeps its stated coverage, with 80% or higher as the default target. A coverage figure that counts untested paths is not coverage.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/tdd-workflow/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor command, hook and orchestration wiring was removed; the workflow is stated as steps any agent can follow.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `tdd-workflow`
