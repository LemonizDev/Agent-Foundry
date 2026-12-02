# Resource Model

## Architecture

Agent Foundry separates reusable context into layers. The goal is progressive disclosure without duplicating project knowledge or loading every procedure into every request.

| Layer | Resource | Purpose |
|---|---|---|
| Identity and policy | Core instructions | Essential behaviour for agent sessions |
| Rules | Standards | Quality, safety and evidence requirements |
| Procedure | Skills | Detailed task methods consulted when relevant |
| Invocation | Commands | Thin request contracts where the host supports native invocation |
| Coordination | Workflows | Multi-step activities and quality gates |
| Responsibility | Profiles | Specialist roles without fictional permissions |
| Reusable output | Templates | Consistent records and response structures |
| Host adaptation | Integrations | Minimal host-specific context conventions |

## Resource contracts

Core instructions remain compact and point to detailed material. Standards define rules. Skills define bounded procedures with prerequisites, steps, outputs and failure handling. Commands define invocation intent but do not guarantee a host-native command exists. Workflows coordinate activities and gates. Profiles define responsibility, not tools or permissions. Templates define output structure.

## Presentation and interaction contracts

Standards govern how agents communicate and gather owner input as well as how they engineer. The response-presentation standard defines visual hierarchy and terminal-safe structured output. The conversational-interaction standard defines progressive, one-question-at-a-time input and approval gates. Commands reference canonical templates so recurring outputs stay consistent without duplicating procedures.

A presentation template defines output structure, not permission or business logic. Refining an existing template must preserve its required fields and evidence semantics unless the owner explicitly approves a substantive change.

## Registry

The canonical source catalog is registry/resources.yaml. It supports discovery and validation. A consuming project should not receive the entire registry by default. The coding agent selects resources explicitly requested, required by an agreed capability or approved by the owner.

### Repository-internal documents (non-installable)

The following documents are repository-internal references. They are intentionally not registered as resources because they are not consumable context for a project: they describe this repository's own model, distribution and bootstrap process.

- `docs/architecture/RESOURCE_MODEL.md`
- `docs/architecture/DISTRIBUTION_AND_VERSIONING.md`
- `bootstrap/INITIALIZE_PROJECT.md`

They are read in place by maintainers and by the bootstrap flow; they are never copied into a consuming project.

## Provenance and evidence

Every registry entry states where it came from. Authored resources carry `origin: foundry` explicitly; nothing infers an upstream source from a filename, and a missing origin is a validation failure rather than a silent default.

An adapted resource carries two separate records:

- **Provenance** is static fact — upstream repository, pinned commit, upstream path, SPDX licence, adaptation kind (`port` or `rewrite`) and a one-line summary of what changed. A branch reference is not accepted in place of a commit, because it would silently change the meaning of the record the next time upstream moved.
- **Evidence** is a claim about use — `ported-unverified` for a copied resource and `rewritten-unverified` for a re-authored one, until it has been applied to a real task, then `verified-in-use` with the project, task and observation recorded.

Provenance never implies evidence. A complete provenance record says where a file came from, not that it works. An adapted resource therefore cannot be `stable` while its evidence is only `ported-unverified`: breadth is not maturity, and twenty imported standards without recorded use are twenty drafts. The full transition criteria for `draft` → `stable` (and the other transitions) are defined in [DISTRIBUTION_AND_VERSIONING.md](DISTRIBUTION_AND_VERSIONING.md) § Resource status lifecycle, and recorded as ADR-0001 in `docs/adr/`.

The adaptation method and its drop log are in [SOURCING_ADAPTATIONS.md](../SOURCING_ADAPTATIONS.md); reviewed-but-excluded material is in [SOURCING_EXCLUSIONS.md](../SOURCING_EXCLUSIONS.md); attribution obligations are satisfied in [NOTICE.md](../../NOTICE.md). Provenance and evidence are recording concerns only — they add no runtime, installer or dependency.

## Installation and ownership

The consuming coding agent inspects the project, proposes a minimal selection and applies approved changes using native host capabilities. The project manifest records source revision, selected resources, paths and ownership hashes. Existing instructions and unlisted files remain user-owned.

## Progressive disclosure

Core context is available broadly. Management instructions are consulted only for Foundry management. Settings definitions are read when settings are inspected or changed. Skills and workflows are loaded only when relevant. Host-specific conventions are not treated as verified runtime behaviour until tested in the actual host version.

## Boundaries

Foundry is context, not infrastructure. It has no CLI, TUI, MCP server, daemon, API, dashboard, installer runtime or provider dispatcher. It is not a sandbox and cannot grant capabilities that the host does not expose.
