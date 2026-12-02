---
id: eval-harness
name: Eval-Driven Development
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Eval-Driven Development

## Purpose

Define how a task will be judged before coding it, then grade it by code, rule or human review and report reliability across runs. Use when pass/fail criteria for an agent task must be stated.

## Application

- An agent task has no stated pass criterion.
- A prompt change is claimed to be better.
- Reliability across runs matters more than one success.

## Rules

### Write the eval before the change

The capability eval states the task, the input and the pass condition before any instruction is edited. An eval written after the change measures the change.

### Use the cheapest sufficient grader

Prefer an automated check, then a rule, then human review. Reaching for a model grader where a deterministic check exists buys variance.

### Report reliability, not one run

Report the pass rate over repeated runs and the cases that are unstable. A single success is not reliability.

### Keep a regression suite

Every capability has a regression eval that must keep passing. A suite that only grows capability evals cannot notice a regression.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/eval-harness/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor installation, storage and integration patterns were removed; the eval discipline is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `eval-harness`
