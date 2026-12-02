---
id: recursive-decision-ledger
name: Repeated Rollout Ledger
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Repeated Rollout Ledger

## Purpose

Run repeated attempts at a decision and keep an append-only ledger of trials, marks and promotion gates, so repetition never auto-approves a consequential action. Use for search or exploration with a visible evidence trail.

## Application

- Repeated attempts are being compared.
- A decision needs a trail of trials.
- An automated loop could act on its own conclusion.

## Rules

### Every trial is recorded

Each attempt records its input, its result and its mark. A ledger of only the promoted attempt cannot show how it was chosen.

### Promotion is a separate, explicit step

A result is promoted by a recorded decision with its condition. Repetition that promotes the best-looking attempt automatically is an unreviewed action.

### Consequential actions need the owner

Trading, deployment and destructive actions are never approved by the loop. The ledger informs the owner; it does not authorise.

### State the coherence check

The ledger records how consistency between trials was judged and what would stop the loop. A loop with no stop condition runs until something breaks.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/recursive-decision-ledger/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor trading context and orchestration machinery were removed; the ledger discipline is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `recursive-decision-ledger`
