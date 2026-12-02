---
id: skillevaluator
name: Skill Benchmark Interpretation
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Skill Benchmark Interpretation

## Purpose

Run and read a skill benchmark honestly: what each command measures, how to read a verdict and an exit code, and when a result does not support a claim. Use when scoring a skill or gating one in CI.

## Application

- Scoring or comparing a skill's behaviour.
- Writing the test cases a benchmark runs.
- Gating a skill change in a pipeline.

## Rules

### Know what the command measures

Each benchmark command is documented with what it runs, what it compares and what it does not cover. A command whose scope is unclear produces a verdict nobody can defend.

### Write cases from the skill's contract

Test cases come from what the skill states it does, including the cases it says it refuses. Cases written from the implementation only confirm the implementation.

### Read the verdict with its evidence

A pass is reported with the cases that ran and the failures that did not. A percentage without the case set is not a result.

### A benchmark is not adoption evidence

Passing a benchmark records that the skill behaved in the test harness. Promotion to verified-in-use still needs a real task and an observation.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/skillevaluator/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor product's command names, configuration format and CI wiring were removed; the interpretation rules are stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `skillevaluator`
