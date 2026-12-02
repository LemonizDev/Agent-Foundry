---
id: mcore-split-pr
name: Splitting an Oversized Pull Request
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Splitting an Oversized Pull Request

## Purpose

Split one large change into reviewable pull requests, each with a single concern, without losing the original intent. Use when a change touches too many reviewer areas to be reviewed honestly.

## Application

- A pull request needs more reviewer groups than can reasonably be asked at once.
- A change mixes a refactor with a behaviour change.
- Review is stalled because the diff cannot be read in one sitting.

## Rules

### Answer first

State the split before describing it: how many pull requests, what each one contains and in what order they must land. A reader should be able to approve the plan from the first paragraph.

### One concern per pull request

Mechanical changes, behaviour changes and test changes go in separate pull requests. A pull request that mixes them cannot be reviewed, because the reader cannot tell which line caused which effect.

### Keep every split buildable

Each pull request leaves the default branch green on its own. If a split cannot stand alone, it is an ordered pair and the description says so.

### Carry the intent across

Each split restates the original objective and links the others, so a reviewer sees the whole change without reconstructing it. The last pull request records that the set is complete.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/mcore-split-pr/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor repository's reviewer-group rules were generalised to any review process.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `mcore-split-pr`
