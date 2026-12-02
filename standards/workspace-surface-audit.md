---
id: workspace-surface-audit
name: Workspace Capability Audit
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Workspace Capability Audit

## Purpose

Audit what an agent's workspace actually offers — repositories, tools, configuration and installed resources — and recommend what to use for a stated goal. Use when someone asks how to set up or what is available.

## Application

- An agent workspace is being set up.
- Capabilities are assumed rather than known.
- A recommendation must match what exists.

## Rules

### Inspect before recommending

List what exists — repositories, tools, configuration, installed resources — before suggesting anything. A recommendation for a capability the host does not have is a defect.

### Recommend against the goal

Each recommendation names the goal it serves and the resource that serves it. A recommendation that lists everything available is a catalogue, not advice.

### Rank by value

Recommend the few changes with the highest value first. A list of every possible improvement is a wish list.

### State what was not verified

Say which capabilities were assumed rather than checked. An assumption presented as a capability fails the first time it is relied on.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/workspace-surface-audit/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor host detection, plugin wiring and skill references were removed; the audit is stated without product dependencies.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `workspace-surface-audit`
