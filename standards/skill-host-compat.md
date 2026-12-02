---
id: skill-host-compat
name: Skill Portability Check
type: documentation
version: 0.1.0
portability: adaptable
status: draft
---
# Skill Portability Check

## Purpose

Check a skill before it is shared: which host capabilities it assumes, what its front matter declares and whether it works where the host does not provide them. Use when a skill is moved between projects.

## Application

- A skill is adopted by another project.
- A skill references capabilities the host may lack.
- A skill's front matter is being standardised.

## Rules

### Declare the assumptions

Each skill states the capabilities it needs and what it does when they are absent. An undeclared assumption fails silently on another host.

### Keep front matter portable

Front matter declares identity, type, dependencies and portability, with host-specific keys removed. A host-specific key is accepted by one host and ignored by the rest.

### Strip host-only substitutions

References to one host's directory layout, commands or hooks are replaced with the capability they need. A skill that only works in one tool is not portable.

### Test where it claims support

A portability claim names where the skill was tried. An untested claim is recorded as unverified.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/skill-host-compat/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor host names and linting rules were generalised to host-capability declarations.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `skill-host-compat`
