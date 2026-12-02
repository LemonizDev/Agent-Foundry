---
id: living-docs-governance
name: Long-Lived Project Documentation
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Long-Lived Project Documentation

## Purpose

Keep a long-lived project's documentation from rotting by assigning each document a role and wiring the active work to those canonical sources. Use when docs drift or removed material keeps reappearing.

## Application

- A long project's docs no longer match the code.
- Work is resumed and context is lost between sessions.
- Material that was intentionally removed keeps coming back.

## Rules

### Assign the roles

Each document is a constitution, a map, a status record or a history. A single document that tries to be all four is stale in three of them.

### Wire the work to the canonical source

The agent's starting context points at the canonical documents, so it reads them rather than reconstructing them. A canonical document that is not read is not canonical.

### Record intentional removals

What was deliberately deleted is recorded with the reason, so it is not reintroduced by a later change. An unrecorded removal is re-added by the next person who misses it.

### Prefer the existing layout

Adopt the project's current documentation structure over creating new root files. A new file for every concern makes the map worse.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/living-docs-governance/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor harness wiring and maintenance-phase tooling were removed; the governance rules are stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `living-docs-governance`
