---
id: mcp-dependency-review
name: Tool Configuration Review
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Tool Configuration Review

## Purpose

Review a project's tool and MCP configuration statically, before approval or CI, without executing anything it declares. Use when reviewing tool configuration that can pull mutable code.

## Application

- A configuration file declares servers or tools.
- A dependency is referenced by a mutable version.
- A tool configuration is about to be approved.

## Rules

### Review without executing

Read the configuration and classify what it declares without running it. Executing an unreviewed server to see what it does is the risk being reviewed.

### Reject mutable references

A reference to a branch, a floating tag or an unpinned package is a finding. A pinned version or commit is the minimum for approval.

### Classify each entry

Every entry is pinned, unpinned, local or unknown, with the reason for its class. An unclassified entry is treated as unpinned.

### Record the decision

The review records what was approved, what was rejected and why. An approval with no record cannot be checked later.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/mcp-dependency-review/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor tool names and configuration formats were generalised; no product names remain.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `mcp-dependency-review`
