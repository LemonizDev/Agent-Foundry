---
id: nemo-rl-session-memory
name: Durable Work Session Memory
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Durable Work Session Memory

## Purpose

Keep a working session recoverable across interruptions by writing a small, durable record of goal, subtask, decisions and blockers under the project's session directory. Use when work spans a disconnect, a restart or a handoff.

## Application

- Long-running work must survive a restart or a disconnect.
- Work is handed to another agent or another session.
- Context is being rebuilt from memory at the start of every session.

## Rules

### Write the recoverable minimum

The record holds the goal, the current subtask, decisions with their reasons, open questions and blockers. It does not hold a transcript: a dump of the conversation is not a record of state.

### Write at natural boundaries

Update the record when a subtask finishes, a decision is made or a blocker appears — not on a timer. A checkpoint written mid-step records a state nobody can resume from.

### Update rather than append

Each field holds the current truth, with a short dated history where a decision changed. Appending every version makes the record unreadable exactly when it is needed.

### Recover before continuing

On resumption, read the record, confirm its state against the repository, and correct it before starting work. A record that disagrees with the code is a stale record, not a plan.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/nemo-rl-session-memory/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor framework's directory conventions and file templates were generalised to any project session directory.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `nemo-rl-session-memory`
