---
id: ml-adoption-playbook
name: Adding a Model Capability
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Adding a Model Capability

## Purpose

Add a machine-learning capability to a codebase that has none: frame the problem, check the data, decouple the integration and ship a baseline. Use when a model is being introduced.

## Application

- A product wants a model-backed capability.
- Data quality is unknown.
- A model is being wired directly into business logic.

## Rules

### Frame the decision the model supports

State what decision the output feeds, what happens when it is wrong and what the current behaviour is. A model added without a decision is a demonstration.

### Check the data before the model

Record what data exists, how it was collected and whether it represents the cases that matter. A model built on unrepresentative data is confidently wrong.

### Keep the model behind an interface

Business logic calls an interface, not a model library. A model called directly from business logic cannot be replaced or turned off.

### Ship a baseline before the improvement

A trivial baseline is deployed first and its result recorded. An improvement that is not compared with a baseline has no evidence.

### Check whether a simple rule solves it first

Before building a model, state the heuristic that would solve the problem and why it is insufficient. A model built where a rule would do is a cost with no benefit.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/ml-adoption-playbook/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor MLOps tooling and phase-specific scripts were removed; the adoption method is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `ml-adoption-playbook`
