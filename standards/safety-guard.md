---
id: safety-guard
name: Destructive Action Guardrails
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Destructive Action Guardrails

## Purpose

Prevent destructive operations by stating them in advance — irreversible commands, writes outside the workspace, migrations and deploys — with the mode and the approval each requires. Use on production systems, migrations or unattended runs.

## Application

- Work touches production or a shared database.
- An agent runs unattended.
- Writes must be limited to one directory.

## Rules

### Name the destructive operations

List the commands and actions that are irreversible or hard to reverse — force operations, deleted data, dropped tables, published state. A guardrail that names only the obvious ones misses the ones people run by habit.

### Confine writes when asked

A freeze limits edits to one stated directory tree while reads stay unrestricted, and a change that would need to leave the tree is explained rather than made. The confinement ends only when the owner lifts it. A freeze with no stated path, or one that quietly widens, is not a limit.

### Require approval with the effect shown

The owner approves the exact command and its effect, not the intent. Approval for one operation does not extend to the next.

### Keep the guard advisory unless a host enforces it

Foundry states the guard as an instruction the agent applies; a host that can block commands does so through its own capability, which is unverified here. Claiming enforcement that does not exist is worse than an honest advisory rule.

### Provide the safe alternative

Each guardrail names what to do instead. A prohibition with no alternative is bypassed the first time it blocks the work.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/safety-guard/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor mode implementation and integration wiring were removed; the three protections — named destructive operations, directory confinement and approval — are stated as instructions with an explicit enforcement note.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `safety-guard`
