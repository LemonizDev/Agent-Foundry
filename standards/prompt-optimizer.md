---
id: prompt-optimizer
name: Request Diagnosis Before Answering
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Request Diagnosis Before Answering

## Purpose

Diagnose a vague request before acting: name the intent, the missing context and the resources that would help, then propose the improved request. Advisory only — it never executes the task.

## Application

- A request is too vague to act on.
- The right resource for a request is unclear.
- A request keeps producing the wrong kind of answer.

## Rules

### Diagnose before rewriting

State the intent you infer, the context that is missing and the resources that would cover it. A rewrite with no diagnosis changes the wording and not the meaning.

### Stay advisory

The output is a proposed request with its rationale; the task itself is not carried out. Answering instead of diagnosing hides the gap that caused the request.

### Keep the author's intent

The rewrite preserves what the author asked for and adds only the missing context. A rewrite that changes the goal is a different request.

### Do not optimise code requests

This applies to the request, not to the code or performance it mentions. A performance question is answered as a question.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/prompt-optimizer/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor command and skill matching, language triggers and output format were removed; the diagnosis is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `prompt-optimizer`
