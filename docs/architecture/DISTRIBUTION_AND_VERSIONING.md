# Distribution and Versioning

## Distribution model

Agent Foundry is distributed as a Git repository containing context files and a resource registry. It is not an executable package. There is no CLI, TUI, MCP server, daemon, API, dashboard or separate runtime.

The user's existing coding agent reads the source repository, adapts selected resources to the current project and writes approved files using its native capabilities.

## First installation

The user asks the coding agent to read BOOTSTRAP.md and bootstrap/INITIALIZE_PROJECT.md. The agent inspects the project, selects a minimal resource set, presents exact file changes and waits for approval.

This path requires repository/network access and project filesystem write access. If unavailable, the user must make the source available through the host's supported repository workflow. Do not claim universal remote fetching.

## Reproducible source identity

A consuming project's .agent-foundry/manifest.json should record the canonical source repository, resolved release tag or immutable commit SHA, selected resource IDs and versions, installed paths and content hashes, ownership information, host adaptations and known limitations.

A branch name is mutable and must not be represented as an immutable version. If a SHA cannot be resolved, record the source as unpinned or unknown.

## Updating and removal

The coding agent compares source revisions and content hashes, previews changes and conflicts, and preserves local modifications. Removal is based on verified manifest ownership, not directory names alone. The agent previews affected files, preserves user-owned content, obtains approval and verifies the result.

## Repository maintenance

Node.js and js-yaml are development-time tooling for repository validation and tests only. They are not required by projects that consume Foundry. CI validates registry integrity, Markdown links, YAML and JavaScript syntax, and regression guards prevent the removed CLI surface from returning.

## Resource status lifecycle

A resource's `status` field in `registry/resources.yaml` records its maturity. It is separate from the `evidence.status` field, which records whether the resource has been used on a real task. Provenance and evidence are recording concerns only; they add no runtime.

### Statuses

- **`draft`** — default for every new or adapted resource. The resource exists and validates, but has not yet been promoted. This includes all `ported-unverified` and `rewritten-unverified` resources: breadth is not maturity.
- **`stable`** — promoted. The resource has been used on a real task, passes repository checks, has consistent documentation, and carries maintainer approval. An adapted resource cannot be `stable` without `verified-in-use` evidence (enforced by `scripts/validate-repository.js`).
- **`deprecated`** — retained for manifest-ownership compatibility but no longer recommended. Must state its replacement (if any) and removal guidance. Removal only after no consuming manifests reference it.

### Transitions

| From | To | Required criteria |
|---|---|---|
| `draft` | `stable` | `evidence.status` is `verified-in-use` with at least one `used_in` entry and observations; `npm run validate:repo` passes; `npm test` passes; documentation references are consistent (no stale paths or claims); host-verification evidence recorded where the resource advertises host-specific behaviour (RW-8); maintainer approval recorded in review; a migration note in `CHANGELOG.md` for any breaking change |
| `draft` | `deprecated` | Maintainer decision; record replacement id (or `none`) and reason; keep the registry entry so existing manifests resolve |
| `stable` | `deprecated` | Maintainer decision; record replacement id and a removal window; update dependent manifests |
| `deprecated` | removed | No consuming manifest references the resource (or migration complete); maintainer approval; deletion recorded in `CHANGELOG.md` |
| `stable` | `draft` (demotion) | Regression or invalidated evidence; record the reason; maintainer approval required |

### Evidence transitions (separate field)

- `ported-unverified` / `rewritten-unverified` → `verified-in-use`: requires application to a real task with `used_in` (task/branch) and `observations` recorded. This is the only path by which an adapted resource can later become `stable`.
- Evidence is never upgraded by provenance alone. A complete provenance record says where a file came from, not that it works.

### Governance

- Promotion and demotion are maintainer decisions recorded through review; they are not performed by automated tooling.
- `validate:repo` enforces the hard invariant (`stable` ⇒ `verified-in-use`); it does not grant `stable`.
- RW-7 applies this policy to promote the core resources.

## Versioning policy

Use Git tags for reviewed repository snapshots. A stable release requires passing repository checks, documentation and registry consistency, host acceptance evidence for advertised capabilities, and a reviewed migration note for breaking changes.

Do not publish a stable release or move a stable tag without explicit maintainer approval.
