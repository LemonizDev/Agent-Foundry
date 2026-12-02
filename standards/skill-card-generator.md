---
id: skill-card-generator
name: Skill Governance Card
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Skill Governance Card

## Purpose

Write a short governance card for an existing skill: what it does, what it may change, what it must not do and how it is verified. Use when a skill is being reviewed or handed to someone else.

## Application

- A skill is being reviewed or adopted by another project.
- Two skills overlap and ownership is unclear.
- A skill's boundaries are being questioned after an incident.

## Rules

### Describe the skill, not the topic

The card states what the skill does when loaded, what it produces and what it requires. A card that summarises the subject area cannot be used to decide whether to load it.

### State the boundaries explicitly

The card names what the skill must not do and which decisions stay with the owner. A skill with no stated boundary is assumed to permit everything.

### Record the evidence status

The card says whether the skill has been used on a real task, and what was observed. A card that claims quality without a recorded use is a description, not evidence.

### One card per skill

The card lives with the skill and is updated when the skill changes. A separate document that drifts from the skill is worse than no card.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/skill-card-generator/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor generator's directory conventions, scripts and required inputs were removed; the card's contents are stated for any project.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `skill-card-generator`
