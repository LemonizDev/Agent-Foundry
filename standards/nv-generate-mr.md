---
id: nv-generate-mr
name: Synthetic Volume Generation
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Synthetic Volume Generation

## Purpose

Generate synthetic sample data for a pipeline or model when real data cannot be used, and keep the synthetic set clearly separated from anything that looks like production data. Use when a pipeline needs fixtures.

## Application

- A pipeline or model needs input data that cannot be shipped.
- Test fixtures are needed at a known shape and size.
- A dataset must be provably synthetic.

## Rules

### Label it as synthetic everywhere

Generated data is named and marked as synthetic in its path, its metadata and its documentation. A generated file that looks like production data will eventually be treated as production data.

### Generate to a stated shape

The generator records the intended dimensions, value ranges and limitations. Data with no recorded shape cannot be validated, only used.

### Never for training claims

Synthetic data is not used to support a claim about real-world quality. A benchmark on generated data is labelled as such in the result.

### Keep it out of the product

Generated data lives outside the product tree, or in an explicitly marked fixtures directory. It is never committed where it could be mistaken for real input.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/nv-generate-mr/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor tool, scripts and hardware preconditions were removed; the generation discipline is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `nv-generate-mr`
