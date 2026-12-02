---
id: skill-stocktake
name: Skill Library Audit
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Skill Library Audit

## Purpose

Audit a library of skills for quality and drift: quick scan for recent changes, full pass for everything, with recorded findings. Use when a collection has grown and nobody has reviewed it.

## Application

- A skill library has grown without review.
- Several skills overlap or contradict.
- A skill's evidence status is unclear.

## Rules

### Two modes, stated up front

A quick scan covers changed skills only; a full pass covers everything. Mixing them means the audit's coverage is unknown.

### Judge each skill on stated criteria

Check purpose, scope, boundaries, evidence status and duplication on every review. A review based on how a skill reads measures style.

### Record the findings in a schema

Each finding has a skill, a verdict, a reason and a next action. Findings scattered through a conversation are lost.

### Bound the pass

A full pass states its size before it starts. An audit with no bound is never finished, and its partial result is treated as complete.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/skill-stocktake/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor subagent batch evaluation and file templates were removed; the audit is stated as an instruction-only procedure.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `skill-stocktake`
