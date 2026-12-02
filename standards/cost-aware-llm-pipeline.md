---
id: cost-aware-llm-pipeline
name: Capability and Cost Routing
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Capability and Cost Routing

## Purpose

Route work to the cheapest capable model, track spend against a budget and cache what is stable. Use when model spend needs to come down without lowering the result.

## Application

- Spend is rising while the work is unchanged.
- Tasks of different difficulty are all routed to the same model.
- A budget must be enforced rather than observed.

## Rules

### Route by the difficulty of the task

Classify the task before choosing the model, and send the easy ones to the cheaper tier. Sending everything to the strongest model is a routing failure, not a quality choice.

### Cache what is stable

Put the stable instruction text first and the variable content last, so the stable part is reused. Changing the stable part on every call pays for it every time.

### Track spend against a stated budget

Record the spend per task and compare it with a stated limit. A budget that is only reported after it is exceeded is not a budget.

### Do not trade quality silently

A cheaper route is accepted only when the result passes the same check. Lowering the check to lower the cost is a different change.

### Retry only on transient failures

Retry network, rate-limit and server errors with backoff; fail immediately on authentication or validation errors. Retrying a permanent failure spends budget on a request that cannot succeed.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/cost-aware-llm-pipeline/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor pricing table and API wiring were removed; the routing rules are stated without a provider.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `cost-aware-llm-pipeline`
