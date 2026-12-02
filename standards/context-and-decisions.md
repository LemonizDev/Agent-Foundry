---
id: context-and-decisions
name: Domain Language and Decision Records
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Domain Language and Decision Records

## Purpose

Keep the project's domain language and its decisions written down where the work happens, so a later reader can tell what a word means and why a choice was made. Use when terms drift or decisions are re-litigated.

## Application

- The same word means different things in different places.
- A decision is being re-argued with no record of the original.
- A new participant needs the project's vocabulary.

## Rules

### One canonical home per term

Each domain term has one definition in the project context, and other files point to it. A term defined in three places has three meanings.

### Challenge contradictions and split overloaded terms

When two sources disagree, or one term carries two meanings, the conflict is recorded and the term is split rather than averaged. A glossary that smooths over a contradiction loses the distinction it was meant to preserve.

### Record the decision with its reason

Each decision records what was chosen, what was rejected and why. A decision recorded without its alternatives is re-litigated immediately.

### Reuse the existing record capability

Extend the project's decision register rather than adding a parallel one. A second register means the first is no longer authoritative.

### Keep the language current

Terms and decisions are updated when the work changes them, in the same change. A vocabulary that is updated later is a vocabulary nobody trusts.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/context-and-decisions/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor ADR tooling and scheduling conventions were removed; the record discipline is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `context-and-decisions`
