---
id: dashboard-builder
name: Operator Dashboard Design
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Operator Dashboard Design

## Purpose

Build a dashboard that answers the questions an operator actually asks, with the signals, thresholds and next action on one screen. Use when a dashboard is being created or is ignored.

## Application

- An operator needs to see whether a system is healthy.
- A dashboard exists but is not consulted.
- An incident review found the signal was missing.

## Rules

### Start from the question

Each panel answers one question the operator asks during work. A panel that shows a number nobody acts on is decoration.

### State the threshold and the action

Every signal shows what is normal, what is alarming and what to do. A graph with no threshold cannot be read under pressure.

### One screen per decision

Related signals that are read together live together. A dashboard that requires three tabs to make one decision is three dashboards.

### Retire panels that nobody uses

A panel that has not changed a decision is removed. A growing dashboard that nobody reads is worse than a small one that is read.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/dashboard-builder/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor platform configuration and example panels were removed; the design rules are stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `dashboard-builder`
