---
id: docker-patterns
name: Container Development Patterns
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---
# Container Development Patterns

## Purpose

Use containers for local development and for reproducible installer testing without confusing the development image with the shipped artefact. Use when writing a container definition or testing an install path.

## Application

- Writing or reviewing a container definition.
- Testing an install path across operating systems.
- Debugging a container that behaves differently from the host.

## Rules

### Separate development from delivery

The development container is not the delivered artefact: it is allowed to carry tools the product must not ship. A development image promoted to production carries everything it was convenient to install.

### Declare the network and the volumes

Services state the ports they expose and the volumes they mount, deliberately. A container that reaches the host filesystem or the network by default has no boundary.

### Run as a non-root user with fixed inputs

Images state the user they run as and pin what they install. A floating tag and a root user make the image both irreproducible and unsafe.

### Test the install path where it runs

An installer is tested on each operating system it claims to support, in a container when the host is unavailable. A claim of cross-platform support without a run is unverified.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/docker-patterns/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor CLI installer harness details and macOS/Windows script specifics were removed; the patterns are stated without product tooling.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `docker-patterns`
