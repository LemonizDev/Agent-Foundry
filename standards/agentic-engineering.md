---
id: agentic-engineering
name: Agent-Executed Engineering Discipline
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Agent-Executed Engineering Discipline

## Purpose

Plan and run engineering work that agents carry out end to end: decompose, define the check first, route by capability and cost, and review the result as a reviewer would. Use when an agent will do the work.

## Application

- Work will be carried out by an agent rather than a person.
- A task is too large for one pass.
- Cost or review burden is growing without a plan.

## Rules

### Define the check before the work

Every task states the observation that will prove it done, before any file changes. Work with no check is finished when the agent stops, not when it is correct.

### Decompose to reviewable steps

Each step is small enough to be reviewed on its own and states its own acceptance. A single large step hides the point where behaviour changed.

### Route by capability and cost

Choose the cheapest capable worker for each step and record the choice. Routing the hardest step to the most expensive worker by default is not a plan.

### Review the output, not the transcript

Review reads the change and its evidence, not the agent's description of what it did. An agent's summary is a claim, not review.

### Measure with evals and regression checks

Define capability and regression evals before the work and re-run them after. A change that passes review but breaks an eval is not done.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/agentic-engineering/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor evaluation harness, model routing tables and tool integration were removed; the discipline is stated for any host.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `agentic-engineering`
