---
id: intent-driven-development
name: Intent Before Implementation
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Intent Before Implementation

## Purpose

Turn an ambiguous or high-impact request into scoped, verifiable acceptance criteria before implementation. Use when the request is unclear or the change is risky.

## Application

- A request is ambiguous or open-ended.
- A change touches data, security or migration.
- Another agent must implement from your description.

## Rules

### State intent before scope

Write what the change must achieve and for whom, before listing what to build. A scope written first decides the goal.

### Write verifiable acceptance criteria

Each criterion is an observation that can be checked and can fail. A criterion that cannot fail is a description.

### Name the risks and the unknowns

Record what could break, what is assumed and what is unknown. An unknown treated as an assumption becomes a defect.

### Do not use this for trivial work

A clear, small change is implemented directly. Applying a process to every edit makes the process the work.

### Do not infer business constraints from code

Business rules, compliance, pricing and target users are stated by the owner or a product artefact, never read out of the repository. A constraint guessed from code is an assumption recorded as a fact.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/intent-driven-development/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor command invocation, revision log and templates were removed; the discipline is stated as instruction-only steps.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `intent-driven-development`
