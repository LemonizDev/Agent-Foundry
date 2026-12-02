---
id: mcore-create-issue
name: Failing CI Job to Issue
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Failing CI Job to Issue

## Purpose

Turn a failing continuous-integration run into a reviewable issue that names the job, the failing step, the first useful error and the evidence attached. Use when a pipeline is red and the failure needs an owner instead of a retry.

## Application

- A CI run failed and the cause is not obvious from the summary line.
- The same job fails repeatedly and nobody owns the fix.
- A flaky test needs a tracked issue rather than a quiet retry.

## Rules

### Read the failure before writing it up

Open the failing job, find the first error that explains the rest, and read the log around it. Do not write an issue from the job name or from the last line of the log; neither identifies the cause.

### Name the runnable surface

The issue records the exact job, step, command and revision that failed, plus a link or path to the log. A reader must be able to reproduce the failure from the issue alone.

### One failure per issue

Separate unrelated failures into separate issues. An issue with three unrelated symptoms cannot be closed, because closing one leaves the others untracked.

### Attach evidence, not guesses

Include the log excerpt that shows the failure and the check that will prove the fix. A suspected cause is labelled as a suspicion and left out of the acceptance criteria.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/mcore-create-issue/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor repository's issue templates and CI product specifics were removed; the method is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `mcore-create-issue`
