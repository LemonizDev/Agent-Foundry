---
id: agent-introspection-debugging
name: Reproducible Agent Failure Diagnosis
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Reproducible Agent Failure Diagnosis

## Purpose

Diagnose an agent failure from a captured run — what it saw, decided and used — instead of retrying and hoping. Use when a run failed and the cause must be reproducible.

## Application

- An agent run failed and a retry behaves differently.
- A failure cannot be reproduced on demand.
- A recovery action must be shown to be contained.

## Rules

### Capture before retrying

Preserve the input, the context that was present, the tools that were called and the output that resulted. A retry destroys the evidence of the first failure.

### State one hypothesis at a time

Each diagnosis names one cause and the observation that would confirm it. Several simultaneous hypotheses cannot be told apart when the behaviour changes.

### Contain the recovery

A recovery action is attributed to the change that was made, not to the retry. An unbounded retry loop is not a diagnosis.

### Write down what was learned

The diagnosis ends with the cause, the fix and how to recognise it again. A failure that is fixed but not recorded returns with the next change.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/agent-introspection-debugging/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor self-debug report format and integration steps were replaced by a host-neutral diagnosis record.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `agent-introspection-debugging`
