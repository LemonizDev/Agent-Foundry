---
id: nemo-rl-auto-research
name: Research Loop with a Ledger
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Research Loop with a Ledger

## Purpose

Run directed experiments in a loop — hypothesise, run, record, decide — with an append-only ledger so a conclusion can be traced to the run that produced it. Use for exploratory work where each result shapes the next experiment.

## Application

- An open-ended question needs several experiments rather than one change.
- A result is being cited without a record of the run behind it.
- Work is branching into variants and the comparison is getting lost.

## Rules

### State the hypothesis before the run

Every experiment records the hypothesis, the variable it changes and what result would refute it. A run without a falsifiable expectation produces a number nobody can interpret.

### Ledger first, conclusions second

Results go into an append-only ledger — run, configuration, metric, observation. Conclusions cite ledger rows. A conclusion that cannot name its run is recorded as a guess.

### Change one thing

A run changes one variable against a recorded baseline. Two changes at once cannot be attributed, and the ledger has to record the comparison as inconclusive.

### Stop on a recorded trigger

The loop stops when a stated condition is met — budget, confidence, or a refuted hypothesis. Stopping because the results are repetitive is not a result.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/nemo-rl-auto-research/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor reinforcement-learning product, recipe names, environment wiring and tooling references were removed; the experiment loop is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `nemo-rl-auto-research`
