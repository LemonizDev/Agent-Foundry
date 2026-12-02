---
id: ai-first-engineering
name: Agent-Heavy Codebase Process
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Agent-Heavy Codebase Process

## Purpose

Set the process, review gates and ownership rules for a codebase where agents write much of the implementation. Use when most code arrives from agents and the old review process no longer holds.

## Application

- A large share of changes arrive from agents.
- Reviewers cannot keep up with the volume of diffs.
- Ownership is unclear for agent-generated code.

## Rules

### Review behaviour, not authorship

Review checks that the change does what it claims, whatever wrote it. A shortcut that trusts an agent because it usually behaves is a review failure.

### Require evidence with every change

Each change carries the check that ran and its result. A change reviewed only by reading the diff is unreviewed.

### Keep tests as the reviewer's tool

Tests state the intended behaviour and are written from it, not from the implementation. A test copied from the implementation only confirms it.

### Assign an owner to every area

Each area has a person accountable for its process, tests and interfaces. A codebase with no owner cannot notice that its behaviour drifted.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/ai-first-engineering/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor team process, hiring signals and tooling were removed; the operating model is stated for any team.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `ai-first-engineering`
