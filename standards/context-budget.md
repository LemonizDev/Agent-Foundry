---
id: context-budget
name: Context Budget Awareness
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Context Budget Awareness

## Purpose

Know what is consuming the context an agent has: the always-loaded instructions, the files it reads and the results it keeps. Use when an agent runs out of room or carries more overhead than it needs.

## Application

- An agent forgets earlier work.
- Always-loaded instructions have grown.
- A session reads files it does not need.

## Rules

### Separate overhead from work

Measure the always-loaded set and the per-task reads separately. A total figure cannot tell whether the overhead or the task is the cost.

### Prefer progressive disclosure

Load a full resource only when the task needs it. A resource that is always loaded is paid for on every task.

### Cut what does not affect the answer

Remove instruction sections that no task uses and reads that no decision depended on. Keeping something in case it helps pays for it always.

### Report the measurement honestly

A budget claim states what was measured and when. A claim based on an estimate is labelled as an estimate.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/context-budget/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor meter integration and audit commands were removed; the budget rules are stated as instructions only.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `context-budget`
