---
id: rag-eval
name: Retrieval Quality Evaluation
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Retrieval Quality Evaluation

## Purpose

Measure whether a retrieval pipeline returns the right material — with a fixed query set, expected sources and recorded metrics — instead of judging answers by reading a few examples. Use when retrieval quality is in question.

## Application

- Changing an ingestion, chunking or ranking setting.
- A pipeline answers plausibly but cites the wrong sources.
- A model or index version is being compared with another.

## Rules

### Fix the query set first

The evaluation uses a committed set of queries with the sources that should be returned. A query set chosen after seeing the results measures nothing.

### Score retrieval separately from generation

Recall of the right source and quality of the written answer are measured on their own. A single end-to-end score cannot tell which stage failed.

### Record the configuration with the score

Every result names the index, the chunking, the ranking and the model it was measured with. A score without its configuration cannot be compared with anything.

### Report failures, not only averages

The evaluation lists the queries that failed, not just the mean. An average hides the category of query the pipeline cannot handle.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/rag-eval/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor benchmark's scripts, service names and deployment steps were removed; the evaluation method is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `rag-eval`
