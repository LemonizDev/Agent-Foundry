---
id: blueprint
name: Multi-Session Construction Plan
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Multi-Session Construction Plan

## Purpose

Turn a one-line objective into ordered, self-contained steps for work that spans several sessions or pull requests, with dependencies, parallel steps and a review gate. Use for large plans, not single changes.

## Application

- An objective needs several sessions or pull requests.
- Steps have dependencies that must be ordered.
- A plan is being handed to someone else.

## Rules

### One reviewable step at a time

Each step is sized to one review and states its own acceptance and context. A step that needs a briefing to review is too large.

### State the dependencies and the parallel steps

Each step names what must finish before it and what can run alongside. An unstated dependency is discovered by whoever is blocked by it.

### Give each step a self-contained brief

A step carries the context, files and decisions needed to start it without reading the whole plan. A plan that must be read end to end to start step four is not a plan.

### Provide a mutation protocol

The plan states how it changes when a step reveals a wrong assumption, and who approves the change. A plan that cannot change is abandoned at the first surprise.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/blueprint/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor installation steps, agent orchestration and source links were removed; the planning method is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `blueprint`
