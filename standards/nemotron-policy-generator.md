---
id: nemotron-policy-generator
name: Content Safety Policy Authoring
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Content Safety Policy Authoring

## Purpose

Turn rough intent into a reviewable content-safety policy: explicit categories, decision rules, allowed exceptions and the wording the classifier is prompted with. Use when a classifier needs a policy a person can audit.

## Application

- Defining what a content safety classifier must block, allow or escalate.
- Adding a category or exception to an existing policy.
- A policy decision cannot be explained to a reviewer.

## Rules

### Categories before wording

Define the categories, then the decision for each, then the wording that asks the classifier to apply it. Wording first produces a prompt nobody can audit against the intent.

### Every rule names its boundary

Each category states what is in scope, what is adjacent and allowed, and where the decision escalates. A category with no boundary expands until it blocks legitimate content.

### Escalate rather than guess

Ambiguous content routes to review, not to a confident block or pass. A policy that forces a binary decision on an ambiguous case hides its own uncertainty.

### Version the policy

Each change is a new version with the reason for the change and the cases that motivated it. Editing a live policy in place erases the reason a decision was made.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/nemotron-policy-generator/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor model names, taxonomy format and inference prompts were replaced by policy-authoring rules that name no model.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `nemotron-policy-generator`
