---
id: opensource-pipeline
name: Preparing a Private Project for Release
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Preparing a Private Project for Release

## Purpose

Take a private project to public release: fork, strip secrets and history, and package it so the published repository contains no private material. Use before making a repository public.

## Application

- A private project is about to be open-sourced.
- A repository's history may contain secrets.
- A published project needs packaging and licence information.

## Rules

### Strip secrets and history, not just files

Check the working tree and the history for credentials, private hosts and internal identifiers. Deleting a file does not remove it from history.

### Publish a deliberate subset

Each file in the published tree is included for a stated reason. A wholesale copy publishes what nobody reviewed.

### State the licence and provenance

The published repository carries its licence and the attribution it owes. A release without licence information is not releasable.

### Verify before publishing

Search the published tree for the identifiers that must not appear, and record the search. A review by eye is not a search.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/opensource-pipeline/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor agent chain and command triggers were removed; the release protocol is stated as steps a person or agent can follow.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `opensource-pipeline`
