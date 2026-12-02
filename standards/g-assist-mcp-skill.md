---
id: g-assist-mcp-skill
name: Assistant Tool Access Contract
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Assistant Tool Access Contract

## Purpose

Define what an assistant may do with each tool it can reach — the request shape, its inputs, and the conditions under which it must refuse. Written so a person can check the contract without running anything.

## Application

- An assistant is being given access to a new tool or service.
- A tool-backed request keeps failing or returning the wrong shape.
- You need to state which tool call a request maps to before it is made.

## Rules

### Match the request before choosing a tool

Read the request, name the capability it needs, then select the tool that offers exactly that capability. If two tools overlap, choose the narrower one and say why in one line. Never pick a tool because it is the only one the assistant can reach.

### Describe inputs and preconditions

Every tool in reach gets a short record: what it does, what it needs, what it returns, and what must be true before it may be called. A tool that requires credentials or a reachable service is documented as unusable until that precondition is met, not attempted optimistically.

### Refuse rather than guess

When the request, the inputs or the preconditions do not match a tool, stop and say which one is missing. A near-miss guess is worse than a refusal: it produces a plausible wrong result that nobody re-checks.

### Report the call, not the intention

State which tool was used, what it returned and how the result was checked. An assistant's summary of what it meant to do is not evidence that the call succeeded.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/g-assist-mcp-skill/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor assistant's setup, examples and troubleshooting were replaced by a host-agnostic access contract; connector names, installation steps and product prerequisites were dropped.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `g-assist-mcp-skill`
