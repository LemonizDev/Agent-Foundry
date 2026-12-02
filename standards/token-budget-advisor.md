---
id: token-budget-advisor
name: Response Depth Control
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Response Depth Control

## Purpose

Let the owner choose how deep an answer is — short, standard or thorough — and answer at that depth without losing the conclusion. Use when output length is the problem.

## Application

- An answer is longer than the question deserves.
- A short summary is needed for a decision.
- The owner asks for a brief response.

## Rules

### Answer first at every depth

The conclusion comes first and the depth changes what follows it. A short answer that omits the conclusion is not an answer.

### State the depth that was used

The response says which depth it is at, or names the choice it inferred. An owner who cannot tell the depth cannot ask for a different one.

### Do not skip the evidence a claim needs

A shorter answer drops detail, not the observation behind a claim. A claim in a short answer still cites the check.

### Ask only when the choice matters

Choose a depth from context when the request is routine. Ask when the depth changes the decision, and then ask one question.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/token-budget-advisor/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor command, hook and budget estimates were removed; the depth control is stated as instruction-only behaviour.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `token-budget-advisor`
