---
id: frontend-design-direction
name: Interface Design Direction
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Interface Design Direction

## Purpose

Set a deliberate design direction for production interface work — hierarchy, density, type and motion — before building screens. Use when a UI is technically correct but visually undecided.

## Application

- Building a page, dashboard or component without a direction.
- A UI looks generic and the reason is unclear.
- Reviewing a change that adds interface surface.

## Rules

### Decide the direction before the screen

State the hierarchy, the density and the type before writing layout. A screen built first and styled afterwards has no direction, only decoration.

### Use one hierarchy per screen

Each screen has one dominant element and a visible order beneath it. Everything emphasised is nothing emphasised.

### Judge by the decision the screen supports

Layout, density and copy serve what the reader must decide. A screen that looks modern but demands hunting has failed its purpose.

### Review the interaction, not the mockup

Review the states — empty, loading, error, long content — not just the filled happy path. A design that only exists with ideal content is not designed.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/frontend-design-direction/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor design system and research workflow references were removed; the direction is stated as reviewable rules.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `frontend-design-direction`
