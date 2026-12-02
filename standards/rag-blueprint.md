---
id: rag-blueprint
name: Retrieval Pipeline Deployment Runbook
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Retrieval Pipeline Deployment Runbook

## Purpose

Operate a retrieval pipeline as a service: decide what to enable, deploy it, verify it and roll it back, with each change recorded. Use when a retrieval feature must be turned on, changed or removed.

## Application

- Enabling, changing or disabling a retrieval pipeline feature.
- Diagnosing a pipeline that answers badly or not at all.
- Rolling back a change that degraded retrieval quality.

## Rules

### Decide the intent before touching the service

Name what is being changed and why, in one line, before any command. A change made while diagnosing cannot be attributed when the result is worse.

### Change one component at a time

Ingestion, indexing, retrieval, ranking and generation are changed separately, each with its own verification. A change across several components cannot be rolled back cleanly.

### Verify with a query set, not a single query

Each change is verified against a recorded set of queries with expected sources. A single successful query proves the pipeline is reachable, not that retrieval quality held.

### Know the rollback before you start

Every change records how it is reversed and what state it returns to. A change with no rollback is a change nobody will dare to make twice.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/rag-blueprint/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor blueprint's product names, deployment commands and hardware restrictions were removed; the operational discipline is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `rag-blueprint`
