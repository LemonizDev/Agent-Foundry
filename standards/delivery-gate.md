---
id: delivery-gate
name: Completion Gate
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Completion Gate

## Purpose

Block a declaration of completion until stated quality checks pass and the lessons from the work are recorded. Use when work is repeatedly declared finished before it is.

## Application

- Work is declared done before its checks run.
- The same mistake recurs across sessions.
- A definition of done exists but is not enforced.

## Rules

### Gate on evidence, not on wording

Completion requires the check output and the recorded result. A confident summary is not a check, and 'should be fine' never passes the gate.

### Require the lesson to be recorded

Each completed task records what was learned and where it was written. A lesson that exists only in the conversation is lost with it.

### Detect rationalisation explicitly

Name the phrases that precede a false completion — 'probably', 'should work', 'tests would pass' — and treat them as a failed gate. A gate that a persuasive summary can pass is not a gate.

### Keep the gate advisory in the product

Foundry states the gate as an instruction the agent applies to itself. A host that can enforce it mechanically does so through its own capability, which is host-specific and unverified here.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/delivery-gate/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor stop-hook implementation, learning-library paths and configuration were removed; the gate is stated as an instruction-only discipline.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `delivery-gate`
