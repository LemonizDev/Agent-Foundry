---
id: hookify-rules
name: Event Guardrails Without a Runtime
type: documentation
version: 0.1.0
portability: adaptable
status: draft
---
# Event Guardrails Without a Runtime

## Purpose

Write the guardrails a project wants — blocked commands, protected files, forbidden debug code — as instructions the agent applies, and record where a host could enforce them automatically. Use when a rule must hold every time.

## Application

- A dangerous command must never be run by habit.
- Some files must not be edited.
- A project wants a rule that does not depend on the agent remembering.

## Rules

### Make the rule explicit and checkable

Each guardrail states the pattern it forbids, the reason and what to do instead. A rule remembered as an intention is applied when convenient.

### Name the host capability it needs

A guardrail states whether it is advisory or host-enforced, and which capability enforces it. Claiming enforcement the host does not provide is worse than an honest advisory rule.

### Prefer the narrowest rule

Forbid the specific command, path or pattern rather than a broad category. A broad rule is disabled the first time it blocks legitimate work.

### Record how the rule was verified

Each enforced rule records where it was tested. A rule assumed enforced is a rule that is not enforced.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/hookify-rules/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor hook rule format, event types and runtime behaviour were removed; the guardrails are stated as instructions with an explicit host-capability note.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `hookify-rules`
