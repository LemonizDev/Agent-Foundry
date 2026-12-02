---
id: mcore-linting-and-formatting
name: Lint and Format Gate
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Lint and Format Gate

## Purpose

Run formatting and linting as one ordered gate before review, and know which tool owns which concern. Use when a change must pass a style and static-analysis check without arguments about preference.

## Application

- Adding or changing the formatting and linting configuration.
- A pull request fails a style check and the fix is unclear.
- Two tools disagree about the same rule.

## Rules

### One tool owns each concern

Formatting is owned by the formatter, imports by the import sorter, style and defect detection by the linter, and types by the type checker. When two tools disagree, change the configuration so one is authoritative; do not alternate between them.

### Run in a fixed order

Format, then sort imports, then lint, then type check. Running the linter first reports defects that formatting would have removed, which wastes a review round.

### Gate on the outcome, not the tool

The gate passes when the commands exit clean on the changed files, not when the tool reports nothing interesting. A skipped rule, an inline suppression or a widened ignore is a change to the gate and needs its own justification.

### Keep the configuration reviewable

Configuration lives in the repository, is versioned with the code and is changed in its own reviewed step. A local override that changes what CI accepts is not a fix.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/mcore-linting-and-formatting/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor project's script names, tool versions and CI group setup were replaced by tool-agnostic gate rules.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `mcore-linting-and-formatting`
