---
id: search-first
name: Search Before Building
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Search Before Building

## Purpose

Search for an existing tool or library before writing a new one, then adopt, extend or build with the decision recorded. Use when starting a feature or adding a dependency.

## Application

- A utility or integration is about to be written.
- A new dependency is being added.
- A capability may already exist in the project.

## Rules

### Search before writing

Search the project, then the package registries for the capability. Writing a utility that exists is a maintenance cost with no benefit.

### Record the decision

State what was found and whether the outcome was adopt, extend, compose or build. A search with no recorded decision is repeated by the next person.

### Choose adopt, extend, compose or build

Adopt when an existing tool matches and is maintained; extend it with a thin wrapper when it is a good foundation; compose two or three small packages when none alone suffices; build only when nothing suitable exists, informed by what was found. A build chosen before searching is a guess.

### Prefer the smallest addition

Prefer the existing dependency over a new one, and a small library over a framework. A new dependency is a commitment that must be maintained.

### Verify before adopting

Check the licence, the maintenance and the actual behaviour before adopting. A popular package that is abandoned is a liability.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/search-first/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor agent launch, command integration and registry shortcuts were removed; the workflow is stated as instructions.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `search-first`
