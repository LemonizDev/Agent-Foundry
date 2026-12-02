---
id: docs-governance
name: Documentation Role Contract
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Documentation Role Contract

## Purpose

Keep long-lived documentation from rotting by assigning each document a role — purpose, map, status or history — and routing requests to the one that owns the answer. Use when docs drift from the work.

## Application

- Docs contradict the code.
- Requests are answered from the wrong document.
- An audit of documentation integrity is needed.

## Rules

### One role per document

Each document states its role and its readers. A document that is both map and history is stale in one of the two roles.

### Route the request to the owner

A governance request is answered by naming the document that owns it, then reading it. Answering from a summary produces a second source of truth.

### Audit read-only

An integrity audit reports links, indexes and evidence references, and changes nothing. An audit that edits documents cannot be repeated.

### Prefer the existing structure

Adopt the project's current documentation layout before creating new root files. A new root file for every concern makes the navigation worse.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/docs-governance/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor skill routing and documentation tooling were removed; the role contract is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `docs-governance`
