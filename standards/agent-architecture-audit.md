---
id: agent-architecture-audit
name: Agent Stack Audit
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Agent Stack Audit

## Purpose

Audit an agent feature layer by layer — instruction scope, context, tool use, memory and output — and report severity-ranked findings a person can act on. Use when an agent misbehaves and the failing layer is unknown.

## Application

- An agent gives plausible but wrong output.
- An agent loop repeats or escalates.
- An agent is about to ship and nobody has reviewed its stack.

## Rules

### Name the layer before the symptom

Each layer owns a distinct failure: instructions own scope, context owns what is present, tools own what is permissible, memory owns what is recalled, output owns what is rendered. Diagnose from the layer, not from the most recent change.

### Rank findings by consequence

State what each finding causes and how severe it is, before the fix. A list of observations with no severity cannot be prioritised.

### Fix the cause, not the symptom

A repair changes the instruction, context rule or tool contract that produced the wrong behaviour. A retry, a longer prompt or a looser check that hides the symptom leaves the cause in place.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/agent-architecture-audit/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the twelve-layer diagram, runtime hooks and renderer details were replaced by instruction-layer analysis without a runtime.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `agent-architecture-audit`
