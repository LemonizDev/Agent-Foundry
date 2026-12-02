---
id: iterative-retrieval
name: Iterative Context Retrieval
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Iterative Context Retrieval

## Purpose

Refine what is retrieved until it is enough: ask, read, judge the gap, refine the request. Use when the first retrieval does not contain what is needed.

## Application

- A worker lacks the context it needs.
- A search returns too much and too little at once.
- A task fails because it was given the wrong files.

## Rules

### State what is needed before searching

Each retrieval names the question it must answer and the evidence that would answer it. A search without a question collects material.

### Judge the gap after each pass

After reading, state what is still missing and narrow or widen the next request. Repeating the same search produces the same result.

### Stop when the evidence is sufficient

Stop retrieving when the question is answered, not when the passes are used up. Continuing to retrieve adds context that must then be read.

### Prefer narrow over broad

Ask for the specific file, symbol or section before the whole directory. A broad read must be read in full to find the part that mattered.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/iterative-retrieval/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor subagent wiring was removed; the retrieval loop is stated for any delegated or direct work.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `iterative-retrieval`
