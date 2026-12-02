---
id: canary-watch
name: Post-Release Verification
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Post-Release Verification

## Purpose

Verify a released change from the outside: endpoints, streams, assets and console errors, before declaring it live. Use after a deploy, a merge or a dependency upgrade.

## Application

- A change was deployed and must be confirmed.
- A release is declared done by a successful pipeline.
- A dependency upgrade changed behaviour in production.

## Rules

### Verify from outside the pipeline

The check requests the deployed surface and inspects the response. A successful pipeline is not evidence that the deployed behaviour is correct.

### Check the paths people use

Verify the endpoints, assets and streams that real users reach, in the order they reach them. A health endpoint alone is not a release check.

### Record the observation

Each check records the status, the content type and the errors that appeared. A statement that it looks fine is not a record.

### Define what fails the release

State which findings block and which are noted. A check with no threshold cannot fail.

## Provenance

- Upstream concept: `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`, `skills/canary-watch/SKILL.md`
- Licence: MIT (`ECC`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor monitoring integration and scripts were removed; the verification method is stated generically.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `canary-watch`
