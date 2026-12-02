---
id: recsys-pipeline-architect
name: Selection Pipeline Design
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Selection Pipeline Design

## Purpose

Design a pipeline that picks the top items for a user and context in explicit stages — candidate source, enrichment, filter, scoring, selection, side effects — and make the trade-offs visible. Use for feeds, ranking or triage.

## Application

- A system must choose what to show a user.
- Ranking quality is being tuned without a structure.
- A feed mixes retrieval, filtering and ranking.

## Rules

### Name the six stages

Source, enrich, filter, score, select and act. A pipeline that merges them cannot say which stage lost the right item.

### Decide the trade-offs explicitly

State the choice between freshness and cost, breadth and latency, and personalisation and safety. A default chosen silently is a trade-off nobody owns.

### Evaluate the stages separately

Measure recall of the candidates, precision of the filter and quality of the order on their own. One end-to-end metric cannot locate the failure.

### Keep side effects last and gated

Notification and write actions happen after selection and are approved. A pipeline that acts while it ranks cannot be re-run safely.

### Filter in order of cost

Cheap, universal filters run before expensive, personalised ones. Scoring candidates that will be dropped wastes the most expensive stage.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/recsys-pipeline-architect/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor algorithm references and source code links were removed; the design method is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `recsys-pipeline-architect`
