---
id: rules-distill
name: Distilling Recurring Principles into Rules
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Distilling Recurring Principles into Rules

## Purpose

Find a principle that keeps recurring across many resources and move it into one rule document, instead of repeating it everywhere. Use when the same guidance appears in several places.

## Application

- The same guidance appears in many resources.
- Two resources contradict each other on one principle.
- A resource is long because it repeats shared rules.

## Rules

### Match before creating

Search the existing rules before writing a new one. A duplicate rule means neither is authoritative.

### Extract only what recurs

A principle is distilled when it appears in several resources and is stable. A principle invented from one example is a preference.

### Record the verdict per resource

For each candidate, record whether it was appended, revised, created or excluded, with its reason. A distillation with no verdicts cannot be reviewed.

### Leave the source resources intact

Distilling adds a rule and points the resources at it; it does not silently delete their context. A resource that loses its example becomes unreadable.

### Require approval before changing rules

A distilled rule is proposed, not applied, until the owner approves it. A rule that appears in the collection without review is not a rule, it is a guess.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/rules-distill/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor scanning script and output format were removed; the method is stated as a review procedure.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `rules-distill`
