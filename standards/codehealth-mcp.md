---
id: codehealth-mcp
name: Structural Health Review
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Structural Health Review

## Purpose

Review structural health before and after a change: the complexity a file carries, the drift a change adds and the delta after the fix. Use when a codebase is getting harder to change.

## Application

- Reviewing a change that touches complex code.
- A file is avoided because nobody understands it.
- A refactor needs to show it reduced complexity.

## Rules

### Measure before and after

Record the health of the file before the change and after it. A change described as a cleanup without a measurement is a rename.

### Judge structure, not style

Look at the complexity a reader must hold — nested conditions, hidden state, duplicated paths. Formatting differences do not make a file healthier.

### Report the delta to the author

State the files whose health worsened and by how much, with the change that caused it. A repo-wide average hides the file that got worse.

### Keep the tooling optional

The review method stands without a service. If a service is available it is used for measurement; a review that cannot run without it is a dependency.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/codehealth-mcp/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor service, MCP wiring and command examples were replaced by a review method that works without a service.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `codehealth-mcp`
