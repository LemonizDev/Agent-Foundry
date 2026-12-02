# ADR-0001: Resource status lifecycle (draft → stable)

**Date**: 2026-12-02
**Status**: accepted
**Deciders**: Agent Foundry maintainer (via RW-6)

### Context

Agent Foundry's registry carries a `status` field on every resource, but until now only `draft` and `deprecated` were defined and no `stable` resource existed. The sourcing work added 178 adapted resources, all marked `draft` with unverified evidence. Without an explicit progression policy, promotion to `stable` would be ad hoc, and the `stable` label would be meaningless. The validator already enforces that an adapted resource cannot be `stable` without `verified-in-use` evidence; what was missing was the human-facing criteria for each transition.

### Decision

Adopt a three-status lifecycle — `draft`, `stable`, `deprecated` — with explicit transition criteria documented in `docs/architecture/DISTRIBUTION_AND_VERSIONING.md` under "Resource status lifecycle". Promotion to `stable` requires verified-in-use evidence, passing repository checks and tests, consistent documentation, host-verification evidence where applicable, maintainer approval, and a migration note for breaking changes. Evidence upgrades are recorded separately and are never granted by provenance alone.

### Alternatives Considered

#### Alternative 1: Reuse evidence status as the only maturity signal
- **Pros**: One field instead of two; simpler registry.
- **Cons**: Evidence tracks "was it used on a real task"; status tracks "is it promoted for general use". Conflating them loses the distinction between "used once" and "approved for stable use", and makes demotion/audit harder.
- **Why not**: The validator already separates `status` and `evidence.status`; keeping both preserves auditability.

#### Alternative 2: Add an intermediate `reviewed` status
- **Pros**: Finer-grained progression.
- **Cons**: Adds a state with no distinct gate; `draft` + evidence already captures "reviewed but not promoted".
- **Why not**: No transition criteria distinct from `draft` → `stable` would be defined for it; unnecessary complexity.

#### Alternative 3: Promote resources automatically when evidence is recorded
- **Pros**: Less manual work.
- **Cons**: Removes maintainer judgement; contradicts "no automated promotion" governance; risk of unstable resources being labelled stable.
- **Why not**: Promotion is a maintainer decision per the versioning policy.

### Consequences

#### Positive
- `stable` now has a defined, auditable meaning.
- RW-7 has a clear checklist to apply.
- The validator's existing invariant (`stable` ⇒ `verified-in-use`) is contextualised by documented criteria.

#### Negative
- Promotion remains manual and requires maintainer attention per resource.

#### Risks
- Criteria may be applied inconsistently without a checklist; mitigated by RW-8 (host-verification checklist) and RW-7's per-resource review.

### Related

- Policy: `docs/architecture/DISTRIBUTION_AND_VERSIONING.md` § Resource status lifecycle
- Evidence model: `docs/architecture/RESOURCE_MODEL.md` § Provenance and evidence
- Follow-up: RW-7 (apply `stable` to core resources), RW-8 (host-verification checklist)