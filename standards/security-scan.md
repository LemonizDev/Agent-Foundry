---
id: security-scan
name: Agent Configuration Security Review
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Agent Configuration Security Review

## Purpose

Review an agent's configuration for injection and permission risks — instruction files, tool configuration, server declarations and credentials. Use when an agent's setup is being approved.

## Application

- An agent's configuration directory is being reviewed.
- A tool configuration declares servers or commands.
- Content from outside is loaded into instructions.

## Rules

### Treat configuration as untrusted input

Configuration files are read and reviewed, never executed to see what they do. A declaration that is run during review is the risk being reviewed.

### Check what can act

List the tools, commands and credentials the configuration makes reachable and the scope each has. A configuration reviewed only for syntax can still grant destructive access.

### Check what can read

List the paths, secrets and services the configuration can reach. Reading a credential is often enough to cause the harm.

### Rank by severity and record it

State each finding's consequence and severity, then record the review. A finding with no severity is not prioritised.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/security-scan/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor scanner, configuration paths and command usage were replaced by a configuration-neutral review method.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `security-scan`
