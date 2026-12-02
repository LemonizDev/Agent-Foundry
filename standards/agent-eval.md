---
id: agent-eval
name: Agent Comparison by Measurement
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Agent Comparison by Measurement

## Purpose

Compare agent setups on the same tasks with pass rate, cost, time and consistency, instead of preferring the one that felt better. Use when choosing between setups or checking whether a change helped.

## Application

- Choosing between two agent setups.
- A change to instructions or tools is claimed to improve results.
- A setup must be shown to be reliable, not only capable.

## Rules

### Fix the tasks and the grading before comparing

The task set and the pass/fail rule are written down and reused. A comparison whose tasks or grading change between runs measures the change, not the setup.

### Report cost and time alongside the pass rate

A setup that passes more tasks by spending several times the effort is recorded as such. Pass rate alone hides the trade.

### Repeat the run

A result is reported with more than one run and its spread. A single run cannot distinguish an improvement from variance.

### Grade without preference

Grading uses stated automated or human criteria. The author of a setup does not grade its own output on the basis of quality they cannot define.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/agent-eval/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor comparison tooling, judge wiring and installation steps were removed; the measurement method is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `agent-eval`
