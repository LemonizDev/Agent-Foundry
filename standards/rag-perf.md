---
id: rag-perf
name: Retrieval Latency Measurement
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Retrieval Latency Measurement

## Purpose

Measure where time is spent in a deployed retrieval pipeline — under a stated load — and prove a latency or throughput claim with a recorded measurement. Use when retrieval is too slow, a speedup is being claimed or a pipeline is being sized for load.

## Application

- Retrieval latency is above the budget.
- A change is claimed to be faster.
- A pipeline is being sized for a load.

## Rules

### Measure before changing

Record the current latency per stage — ingestion, embedding, search, rerank, generation — before any optimisation. Optimising without a baseline cannot be shown to have helped.

### Separate the stages

Report latency per stage rather than as one number. A single total cannot tell whether search, rerank or generation is the cost.

### State the load and the data size

Every measurement records the query rate, the index size and the hardware it ran on. A latency figure without its conditions is not comparable.

### Benchmark the running service

Measurements are taken against the pipeline as it is actually deployed, with the profiling result and the load-test result reported separately. A figure taken on an idle instance or a stripped-down copy does not describe the service under load.

### Claim a speedup only with the measurement

A speedup claim cites the before and after figures under the same conditions. Without them the change is described as unmeasured.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/rag-perf/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor benchmark's service configuration and hardware instructions were removed; the measurement discipline is stated generically, including benchmarking the running service under a stated load.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `rag-perf`
