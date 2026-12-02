# Sourcing Adaptations

How an external resource becomes a Foundry resource, and the record of what changed on the way.

This is a procedure, not a tool. Nothing here runs at install time: a port is a reviewed file whose provenance is written into the registry alongside it.

## Source of record

| Field | Value |
|---|---|
| Repository | [`affaan-m/ECC`](https://github.com/affaan-m/ECC) |
| Licence | MIT |
| Pinned commit | `4adeee6732a12d1540f49a4d50a38ce8c97f9a53` |
| Inventory | Sourcing inventory `BF-2026-12-02_untitled` — 836 canonical skills triaged, measured 2026-12-01 |

Adapted material is pinned to a commit, never to a branch. A branch reference would change the meaning of every provenance record the next time upstream commits, and the drop log would stop describing the file anyone can actually read.

## The recipe

Every adaptation follows the same five steps. It is the same order in every record, so a reviewer can check a port without re-deriving the method.

1. **Import** — read the pinned upstream file in full. Do not start from a summary of it, and do not infer its content from its name.
2. **Compare** — decide whether Foundry already covers the knowledge. If a Foundry resource already answers the same question, merge into it or record a rejection; do not add a second document with the same job.
3. **Improvise** — decide what Foundry's model cannot carry: host machinery, packaging, runtime assumptions, vendor framing, product operations. Everything removed here goes into the drop log.
4. **Refine** — restructure what remains into Foundry's resource shape, keeping the rules, thresholds and examples that carry the knowledge.
5. **Author** — write the Foundry file and its registry entry together, with provenance, evidence and a drop log row.

Authority stays with the owner: an adaptation is proposed, reviewed and merged like any other change.

## Registry record

An adapted resource carries two records. They are different claims and are never merged:

```yaml
origin:
  repository: affaan-m/ECC
  commit: 4adeee6732a12d1540f49a4d50a38ce8c97f9a53
  path: skills/python-patterns/SKILL.md
  licence: MIT
  adaptation: port          # port | rewrite
  changes: "Restructured into Purpose / Application / Rules; ..."
evidence:
  status: ported-unverified # ported-unverified | verified-in-use
  used_in: []
  observations: []
```

- **Origin** is static fact: where the file came from, at which commit, under which licence, and what changed.
- **Evidence** is a claim about use: whether the resource has actually been applied to a task, where, and what was observed.

`scripts/validate-repository.js` enforces the shape: a provenance record needs every field, a pinned commit, a known SPDX licence and a known adaptation kind; an adapted resource needs an evidence record; `verified-in-use` requires at least one recorded use; and an adapted resource cannot be `stable` while its evidence is only `ported-unverified`.

Authored resources carry `origin: foundry` explicitly. Nothing infers an upstream source from a filename.

## Resource shape

An adapted standard keeps Foundry's standard shape:

```text
---
id: <registry id>
name: <title>
type: standard
version: 0.1.0
portability: universal
status: draft
dependencies: [engineering-principles]
---

# <Title>

## Purpose        — what the standard is for
## Application    — when to load it (from upstream's activation section)
## Rules          — the knowledge itself, one heading level deeper
## Provenance     — upstream path, commit, licence, adaptation, evidence, drop log
```

The `## Provenance` section is what makes a port reviewable: it is the pointer a reviewer follows to diff the Foundry file against the upstream one.

## Drop log

The drop log records what was deliberately removed, so "we dropped something" is never a guess. Three kinds of removal are logged:

| Kind | What it is | Treatment |
|---|---|---|
| Front matter | Upstream `name`, `description`, `metadata.origin` | Replaced by Foundry front matter and a registry entry |
| Activation section | Upstream `## When to Activate` / `## When to Use` | Moved into `## Application` |
| Host machinery | Lines referencing `.claude/`, hooks, subagents, `agent.yaml`, `configure-ecc`, `.cursor/`, `.kiro/`, `AGENTS.md`, `CLAUDE.md`, or ECC itself | Removed, because Foundry has no such runtime |
| Dead links | Markdown links to upstream-relative paths | Link text kept, target removed — Foundry links must resolve inside this repository |

Nothing else is removed. No rule, threshold, example or caveat is trimmed to shorten a file.

## Drop log — first batch (20 language standards)

Measured 2026-12-01 against ECC `4adeee6`.

| Standard | Upstream path | Activation section | Machinery lines | Link targets |
|---|---|---|---:|---:|
| `python-patterns` | `skills/python-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `python-testing` | `skills/python-testing/SKILL.md` | When to Activate | 0 | 0 |
| `typescript-patterns` | `skills/typescript-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `golang-patterns` | `skills/golang-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `golang-testing` | `skills/golang-testing/SKILL.md` | When to Activate | 0 | 0 |
| `rust-patterns` | `skills/rust-patterns/SKILL.md` | When to Use | 0 | 0 |
| `rust-testing` | `skills/rust-testing/SKILL.md` | When to Use | 0 | 0 |
| `java-coding-standards` | `skills/java-coding-standards/SKILL.md` | When to Use | 0 | 0 |
| `kotlin-patterns` | `skills/kotlin-patterns/SKILL.md` | When to Use | 0 | 0 |
| `kotlin-coroutines-flows` | `skills/kotlin-coroutines-flows/SKILL.md` | When to Activate | 0 | 0 |
| `kotlin-testing` | `skills/kotlin-testing/SKILL.md` | When to Use | 0 | 0 |
| `swiftui-patterns` | `skills/swiftui-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `swift-concurrency-6-2` | `skills/swift-concurrency-6-2/SKILL.md` | When to Activate + When to Use | 0 | 0 |
| `swift-actor-persistence` | `skills/swift-actor-persistence/SKILL.md` | When to Activate + When to Use | 0 | 0 |
| `cpp-coding-standards` | `skills/cpp-coding-standards/SKILL.md` | When to Use | 0 | 0 |
| `cpp-testing` | `skills/cpp-testing/SKILL.md` | When to Use | 0 | 0 |
| `dotnet-patterns` | `skills/dotnet-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `dart-flutter-patterns` | `skills/dart-flutter-patterns/SKILL.md` | When to Use | 1 | 0 |
| `perl-patterns` | `skills/perl-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `perl-testing` | `skills/perl-testing/SKILL.md` | When to Activate | 0 | 0 |

Every file also dropped its ECC front matter (three fields). The single machinery line removed was in `dart-flutter-patterns`: a pointer to `rules/dart/`, an ECC-internal directory that does not exist here.

Two upstream skills (`swift-concurrency-6-2`, `swift-actor-persistence`) carry both a `When to Activate` and a `When to Use` section with partly overlapping bullets. Both were merged into `## Application`; the overlap was kept as recorded rather than silently deduplicated, because narrowing a trigger changes when the standard gets loaded.

## Drop log — second batch (9 language standards)

Measured 2026-12-01 against ECC `4adeee6`. This batch completes the language layer: 29 of the 29 language standard packs in the inventory's port list, 20 in the first batch and 9 here.

| Standard | Upstream path | Activation section | Machinery lines | Link targets |
|---|---|---|---:|---:|
| `android-clean-architecture` | `skills/android-clean-architecture/SKILL.md` | When to Activate | 0 | 0 |
| `compose-multiplatform-patterns` | `skills/compose-multiplatform-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `csharp-testing` | `skills/csharp-testing/SKILL.md` | When to Activate | 0 | 0 |
| `flutter-dart-code-review` | `skills/flutter-dart-code-review/SKILL.md` | — (no activation section upstream) | 0 | 0 |
| `fsharp-testing` | `skills/fsharp-testing/SKILL.md` | When to Activate | 0 | 0 |
| `kotlin-exposed-patterns` | `skills/kotlin-exposed-patterns/SKILL.md` | When to Use | 0 | 0 |
| `kotlin-ktor-patterns` | `skills/kotlin-ktor-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `perl-security` | `skills/perl-security/SKILL.md` | When to Activate | 0 | 0 |
| `swift-protocol-di-testing` | `skills/swift-protocol-di-testing/SKILL.md` | When to Activate + When to Use | 0 | 0 |

All nine dropped their ECC front matter (three fields). No host machinery line or dead link was found in this batch.

`flutter-dart-code-review` has no activation section upstream, so its `## Application` lists come from the description's "Use when" clause alone. `swift-protocol-di-testing` has both sections, merged into `## Application` with the overlap kept as recorded.

**Every inventory port is now adapted** — 122 of 122: the 29 language standard packs plus 93 framework standard packs, engineering-process skills and general engineering standards (see the drop log below). What is still open is the 56 rewrites: 42 from ECC and 14 from NVIDIA. A rewrite cannot be carried across by this recipe, because its value is in an idea whose artifact assumes machinery Foundry does not have, so each one is re-authored instead of ported. Nothing from NVIDIA is adapted yet.

## Reviewing a port

1. Read the `## Provenance` section of the Foundry file to get the upstream path and commit.
2. Read the same path at that commit in `affaan-m/ECC`.
3. Compare the `## Rules` body against the upstream body one heading at a time.
4. Confirm every difference is accounted for by the drop log rules above. An unexplained difference is a defect in the port, not a stylistic choice.
5. Confirm the registry entry's provenance matches the file exactly — path, commit, licence, and the `changes` summary.

## Evidence gate

Adapted resources are created with `evidence.status: ported-unverified`. That is a deliberate statement that no one has applied them yet.

Promotion to `verified-in-use` requires a recorded use — a project, task and observation — in the registry's `evidence.used_in` and `evidence.observations`. Only then may an adapted resource be considered for `stable`. Breadth is not evidence: twenty unverified standards are twenty drafts, not a mature library.

## Adding the next batch

The remaining ports and the 56 rewrites follow this same recipe. A `port` keeps the upstream body; a `rewrite` re-authors the idea without the machinery it arrived in and records `adaptation: rewrite` with a `changes` summary describing what was re-authored. Skills triaged out of scope stay recorded in [`SOURCING_EXCLUSIONS.md`](SOURCING_EXCLUSIONS.md) and are not re-litigated one file at a time.

## Drop log — remaining ports

Measured 2026-12-01 against ECC `4adeee6`. Every remaining inventory port follows the same method and the same drop log rules as the language batches.

| Standard | Upstream path | Activation section | Machinery lines | Link targets |
|---|---|---|---:|---:|
| `accessibility` | `skills/accessibility/SKILL.md` | When to Use | 0 | 0 |
| `angular-developer` | `skills/angular-developer/SKILL.md` | When to Activate | 0 | 36 |
| `api-connector-builder` | `skills/api-connector-builder/SKILL.md` | When to Use | 1 | 0 |
| `api-design` | `skills/api-design/SKILL.md` | When to Activate | 0 | 0 |
| `architecture-decision-records` | `skills/architecture-decision-records/SKILL.md` | When to Activate | 0 | 0 |
| `backend-patterns` | `skills/backend-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `benchmark` | `skills/benchmark/SKILL.md` | When to Use | 0 | 0 |
| `benchmark-methodology` | `skills/benchmark-methodology/SKILL.md` | When to Activate | 0 | 0 |
| `brownfield-retrospective` | `skills/brownfield-retrospective/SKILL.md` | When to Activate | 3 | 0 |
| `browser-qa` | `skills/browser-qa/SKILL.md` | When to Use | 0 | 0 |
| `bun-runtime` | `skills/bun-runtime/SKILL.md` | When to Use | 0 | 0 |
| `change-impact` | `skills/change-impact/SKILL.md` | When to Activate + When to Use | 0 | 0 |
| `click-path-audit` | `skills/click-path-audit/SKILL.md` | When to Use | 0 | 0 |
| `clickhouse-io` | `skills/clickhouse-io/SKILL.md` | When to Activate | 0 | 0 |
| `code-tour` | `skills/code-tour/SKILL.md` | When to Use | 0 | 0 |
| `codebase-onboarding` | `skills/codebase-onboarding/SKILL.md` | When to Use | 14 | 0 |
| `coding-standards` | `skills/coding-standards/SKILL.md` | When to Activate | 3 | 0 |
| `content-hash-cache-pattern` | `skills/content-hash-cache-pattern/SKILL.md` | When to Activate + When to Use | 0 | 0 |
| `contract-first` | `skills/contract-first/SKILL.md` | When to Activate | 0 | 0 |
| `conventional-commit-review` | `skills/conventional-commit-review/SKILL.md` | When to Activate | 0 | 0 |
| `data-scraper-agent` | `skills/data-scraper-agent/SKILL.md` | When to Activate | 0 | 0 |
| `database-migrations` | `skills/database-migrations/SKILL.md` | When to Activate | 0 | 2 |
| `deep-research` | `skills/deep-research/SKILL.md` | When to Activate | 0 | 0 |
| `deployment-patterns` | `skills/deployment-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `design-system` | `skills/design-system/SKILL.md` | When to Use | 0 | 0 |
| `django-celery` | `skills/django-celery/SKILL.md` | When to Activate | 0 | 3 |
| `django-patterns` | `skills/django-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `django-security` | `skills/django-security/SKILL.md` | When to Activate | 0 | 0 |
| `django-tdd` | `skills/django-tdd/SKILL.md` | When to Activate | 0 | 0 |
| `django-verification` | `skills/django-verification/SKILL.md` | When to Activate | 0 | 0 |
| `documentation-lookup` | `skills/documentation-lookup/SKILL.md` | When to use | 0 | 0 |
| `e2e-testing` | `skills/e2e-testing/SKILL.md` | — | 0 | 0 |
| `error-handling` | `skills/error-handling/SKILL.md` | When to Activate | 0 | 0 |
| `fastapi-patterns` | `skills/fastapi-patterns/SKILL.md` | — | 0 | 0 |
| `frontend-a11y` | `skills/frontend-a11y/SKILL.md` | When to Activate | 0 | 0 |
| `frontend-patterns` | `skills/frontend-patterns/SKILL.md` | When to Activate | 3 | 0 |
| `frontend-slides` | `skills/frontend-slides/SKILL.md` | When to Activate | 0 | 0 |
| `git-workflow` | `skills/git-workflow/SKILL.md` | When to Activate | 2 | 0 |
| `github-ops` | `skills/github-ops/SKILL.md` | When to Activate | 1 | 1 |
| `godot-patterns` | `skills/godot-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `godot-testing` | `skills/godot-testing/SKILL.md` | When to Activate | 0 | 0 |
| `hexagonal-architecture` | `skills/hexagonal-architecture/SKILL.md` | When to Use | 0 | 0 |
| `i18n-sync` | `skills/i18n-sync/SKILL.md` | When to Activate | 3 | 2 |
| `inherit-legacy-style` | `skills/inherit-legacy-style/SKILL.md` | When to Activate + When to Use | 15 | 0 |
| `issue-review` | `skills/issue-review/SKILL.md` | When to Activate | 3 | 0 |
| `jpa-patterns` | `skills/jpa-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `kubernetes-patterns` | `skills/kubernetes-patterns/SKILL.md` | When to Activate + When to Use | 0 | 0 |
| `laravel-patterns` | `skills/laravel-patterns/SKILL.md` | When to Use | 0 | 0 |
| `laravel-plugin-discovery` | `skills/laravel-plugin-discovery/SKILL.md` | When to Use | 0 | 0 |
| `laravel-security` | `skills/laravel-security/SKILL.md` | When to Activate | 0 | 0 |
| `laravel-tdd` | `skills/laravel-tdd/SKILL.md` | When to Activate | 0 | 0 |
| `laravel-verification` | `skills/laravel-verification/SKILL.md` | When to Use | 0 | 0 |
| `latency-critical-systems` | `skills/latency-critical-systems/SKILL.md` | — | 0 | 0 |
| `liquid-glass-design` | `skills/liquid-glass-design/SKILL.md` | When to Activate + When to Use | 0 | 0 |
| `make-interfaces-feel-better` | `skills/make-interfaces-feel-better/SKILL.md` | When to Use | 0 | 0 |
| `mcp-server-patterns` | `skills/mcp-server-patterns/SKILL.md` | When to Use | 0 | 1 |
| `mle-workflow` | `skills/mle-workflow/SKILL.md` | When to Activate | 2 | 0 |
| `motion-advanced` | `skills/motion-advanced/SKILL.md` | When to Activate | 6 | 0 |
| `motion-foundations` | `skills/motion-foundations/SKILL.md` | When to Activate | 3 | 0 |
| `motion-patterns` | `skills/motion-patterns/SKILL.md` | When to Activate | 4 | 0 |
| `mybatis-patterns` | `skills/mybatis-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `mysql-patterns` | `skills/mysql-patterns/SKILL.md` | — | 0 | 0 |
| `nestjs-patterns` | `skills/nestjs-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `nextjs-turbopack` | `skills/nextjs-turbopack/SKILL.md` | When to Use | 0 | 0 |
| `nuxt4-patterns` | `skills/nuxt4-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `postgres-patterns` | `skills/postgres-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `prisma-patterns` | `skills/prisma-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `production-audit` | `skills/production-audit/SKILL.md` | When to Use | 1 | 0 |
| `prompt-caching-strategy` | `skills/prompt-caching-strategy/SKILL.md` | When to Activate | 1 | 0 |
| `pytorch-patterns` | `skills/pytorch-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `quarkus-patterns` | `skills/quarkus-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `quarkus-security` | `skills/quarkus-security/SKILL.md` | When to Activate | 0 | 0 |
| `quarkus-tdd` | `skills/quarkus-tdd/SKILL.md` | When to Use | 0 | 0 |
| `quarkus-verification` | `skills/quarkus-verification/SKILL.md` | When to Activate | 0 | 0 |
| `rails-patterns` | `skills/rails-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `rails-security` | `skills/rails-security/SKILL.md` | When to Activate | 0 | 0 |
| `react-native-patterns` | `skills/react-native-patterns/SKILL.md` | When to Activate | 6 | 0 |
| `react-patterns` | `skills/react-patterns/SKILL.md` | When to Activate | 7 | 6 |
| `react-performance` | `skills/react-performance/SKILL.md` | When to Activate | 2 | 6 |
| `react-testing` | `skills/react-testing/SKILL.md` | When to Activate | 8 | 7 |
| `redis-patterns` | `skills/redis-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `regex-vs-llm-structured-text` | `skills/regex-vs-llm-structured-text/SKILL.md` | When to Activate + When to Use | 0 | 0 |
| `repo-scan` | `skills/repo-scan/SKILL.md` | When to Use | 1 | 0 |
| `security-review` | `skills/security-review/SKILL.md` | When to Activate | 0 | 0 |
| `springboot-patterns` | `skills/springboot-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `springboot-security` | `skills/springboot-security/SKILL.md` | When to Activate | 0 | 0 |
| `springboot-tdd` | `skills/springboot-tdd/SKILL.md` | When to Use | 0 | 0 |
| `springboot-verification` | `skills/springboot-verification/SKILL.md` | When to Activate | 0 | 0 |
| `terraform-patterns` | `skills/terraform-patterns/SKILL.md` | When to Activate + When to Use | 0 | 0 |
| `vite-patterns` | `skills/vite-patterns/SKILL.md` | When to Use | 2 | 0 |
| `vue-patterns` | `skills/vue-patterns/SKILL.md` | When to Activate | 0 | 0 |
| `web-perimeter-owasp-2025-audit` | `skills/web-perimeter-owasp-2025-audit/SKILL.md` | When to Activate | 0 | 0 |
| `windows-desktop-e2e` | `skills/windows-desktop-e2e/SKILL.md` | When to Activate | 0 | 0 |

## Rewrites — the second adaptation kind

A rewrite is not a port. The inventory marks a resource `rewrite` when the idea is valuable but the artefact assumes something Foundry does not have: a runtime, an event hook system, an eval harness, subagents, an MCP server, or a vendor product. Copying one of those would import the assumption silently, which is worse than having no resource at all.

So a rewrite has no drop log in the porting sense. Its equivalent record is the authoring decision, and the rules are:

| Rule | Meaning |
|---|---|
| Author, do not diff | The document is written for Foundry's instruction-only model. No upstream text is carried across, so a line-by-line comparison is not the review method. |
| Name the concept, not the machinery | The `## Purpose` states the transferable idea. The machinery the upstream assumed appears nowhere in the rules. |
| Keep the discipline | Thresholds, gates, failure modes and refusals survive; product names, commands, configuration formats and installation steps do not. |
| State the enforcement honestly | Where a concept originally relied on a hook or a service, the rewrite says the rule is advisory and names the host capability that would enforce it. It never claims enforcement that does not exist. |
| Record what was re-authored | Each file's `## Provenance` carries a one-line account of what replaced what; the registry `origin.changes` holds the same line. |
| Evidence stays separate | A rewrite is created `rewritten-unverified`. Being re-authored is not evidence of being useful. |

The 56 rewrites are 42 from ECC at `4adeee6` and 14 from NVIDIA. The NVIDIA source was read at `593f3338948442f15d74a23dd87b9367bdc0531d` rather than the inventory's `593f333` parent `f34b53e`, because the pin moved after the inventory was measured; that difference is recorded here rather than hidden, and it matters less for a rewrite than a port, because no upstream text is reproduced. **No NVIDIA text exists in this repository.**

### Rewritten resources

| Foundry resource | Source | Upstream path | Licence |
|---|---|---|---|
| `agent-architecture-audit` | `affaan-m/ECC` | `skills/agent-architecture-audit/SKILL.md` | MIT |
| `agent-eval` | `affaan-m/ECC` | `skills/agent-eval/SKILL.md` | MIT |
| `agent-introspection-debugging` | `affaan-m/ECC` | `skills/agent-introspection-debugging/SKILL.md` | MIT |
| `agent-security-hardening` | `affaan-m/ECC` | `skills/agent-security-hardening/SKILL.md` | MIT |
| `agent-self-evaluation` | `affaan-m/ECC` | `skills/agent-self-evaluation/SKILL.md` | MIT |
| `agentic-engineering` | `affaan-m/ECC` | `skills/agentic-engineering/SKILL.md` | MIT |
| `ai-first-engineering` | `affaan-m/ECC` | `skills/ai-first-engineering/SKILL.md` | MIT |
| `ai-regression-testing` | `affaan-m/ECC` | `skills/ai-regression-testing/SKILL.md` | MIT |
| `benchmark-optimization-loop` | `affaan-m/ECC` | `skills/benchmark-optimization-loop/SKILL.md` | MIT |
| `blueprint` | `affaan-m/ECC` | `skills/blueprint/SKILL.md` | MIT |
| `canary-watch` | `affaan-m/ECC` | `skills/canary-watch/SKILL.md` | MIT |
| `codehealth-mcp` | `affaan-m/ECC` | `skills/codehealth-mcp/SKILL.md` | MIT |
| `context-and-decisions` | `affaan-m/ECC` | `skills/context-and-decisions/SKILL.md` | MIT |
| `context-budget` | `affaan-m/ECC` | `skills/context-budget/SKILL.md` | MIT |
| `cost-aware-llm-pipeline` | `affaan-m/ECC` | `skills/cost-aware-llm-pipeline/SKILL.md` | MIT |
| `dashboard-builder` | `affaan-m/ECC` | `skills/dashboard-builder/SKILL.md` | MIT |
| `delivery-gate` | `affaan-m/ECC` | `skills/delivery-gate/SKILL.md` | MIT |
| `docker-patterns` | `affaan-m/ECC` | `skills/docker-patterns/SKILL.md` | MIT |
| `docs-governance` | `affaan-m/ECC` | `skills/docs-governance/SKILL.md` | MIT |
| `eval-harness` | `affaan-m/ECC` | `skills/eval-harness/SKILL.md` | MIT |
| `frontend-design-direction` | `affaan-m/ECC` | `skills/frontend-design-direction/SKILL.md` | MIT |
| `g-assist-mcp-skill` | `NVIDIA/skills` | `skills/g-assist-mcp-skill/SKILL.md` | Apache-2.0 |
| `hookify-rules` | `affaan-m/ECC` | `skills/hookify-rules/SKILL.md` | MIT |
| `intent-driven-development` | `affaan-m/ECC` | `skills/intent-driven-development/SKILL.md` | MIT |
| `iterative-retrieval` | `affaan-m/ECC` | `skills/iterative-retrieval/SKILL.md` | MIT |
| `living-docs-governance` | `affaan-m/ECC` | `skills/living-docs-governance/SKILL.md` | MIT |
| `mcore-create-issue` | `NVIDIA/skills` | `skills/mcore-create-issue/SKILL.md` | Apache-2.0 |
| `mcore-linting-and-formatting` | `NVIDIA/skills` | `skills/mcore-linting-and-formatting/SKILL.md` | Apache-2.0 |
| `mcore-split-pr` | `NVIDIA/skills` | `skills/mcore-split-pr/SKILL.md` | Apache-2.0 |
| `mcore-testing` | `NVIDIA/skills` | `skills/mcore-testing/SKILL.md` | Apache-2.0 |
| `mcp-dependency-review` | `affaan-m/ECC` | `skills/mcp-dependency-review/SKILL.md` | MIT |
| `ml-adoption-playbook` | `affaan-m/ECC` | `skills/ml-adoption-playbook/SKILL.md` | MIT |
| `nemo-rl-auto-research` | `NVIDIA/skills` | `skills/nemo-rl-auto-research/SKILL.md` | Apache-2.0 |
| `nemo-rl-session-memory` | `NVIDIA/skills` | `skills/nemo-rl-session-memory/SKILL.md` | Apache-2.0 |
| `nemotron-policy-generator` | `NVIDIA/skills` | `skills/nemotron-policy-generator/SKILL.md` | Apache-2.0 |
| `nv-generate-mr` | `NVIDIA/skills` | `skills/nv-generate-mr/SKILL.md` | Apache-2.0 |
| `opensource-pipeline` | `affaan-m/ECC` | `skills/opensource-pipeline/SKILL.md` | MIT |
| `prompt-optimizer` | `affaan-m/ECC` | `skills/prompt-optimizer/SKILL.md` | MIT |
| `rag-blueprint` | `NVIDIA/skills` | `skills/rag-blueprint/SKILL.md` | Apache-2.0 |
| `rag-eval` | `NVIDIA/skills` | `skills/rag-eval/SKILL.md` | Apache-2.0 |
| `rag-perf` | `NVIDIA/skills` | `skills/rag-perf/SKILL.md` | Apache-2.0 |
| `recsys-pipeline-architect` | `affaan-m/ECC` | `skills/recsys-pipeline-architect/SKILL.md` | MIT |
| `recursive-decision-ledger` | `affaan-m/ECC` | `skills/recursive-decision-ledger/SKILL.md` | MIT |
| `rules-distill` | `affaan-m/ECC` | `skills/rules-distill/SKILL.md` | MIT |
| `safety-guard` | `affaan-m/ECC` | `skills/safety-guard/SKILL.md` | MIT |
| `search-first` | `affaan-m/ECC` | `skills/search-first/SKILL.md` | MIT |
| `security-scan` | `affaan-m/ECC` | `skills/security-scan/SKILL.md` | MIT |
| `skill-card-generator` | `NVIDIA/skills` | `skills/skill-card-generator/SKILL.md` | Apache-2.0 |
| `skill-host-compat` | `affaan-m/ECC` | `skills/skill-host-compat/SKILL.md` | MIT |
| `skill-scout` | `affaan-m/ECC` | `skills/skill-scout/SKILL.md` | MIT |
| `skill-stocktake` | `affaan-m/ECC` | `skills/skill-stocktake/SKILL.md` | MIT |
| `skillevaluator` | `NVIDIA/skills` | `skills/skillevaluator/SKILL.md` | Apache-2.0 |
| `tdd-workflow` | `affaan-m/ECC` | `skills/tdd-workflow/SKILL.md` | MIT |
| `token-budget-advisor` | `affaan-m/ECC` | `skills/token-budget-advisor/SKILL.md` | MIT |
| `verification-loop` | `affaan-m/ECC` | `skills/verification-loop/SKILL.md` | MIT |
| `workspace-surface-audit` | `affaan-m/ECC` | `skills/workspace-surface-audit/SKILL.md` | MIT |

## Coverage after both batches

| Inventory verdict | Count | Adapted |
|---|---:|---:|
| port | 122 | 122 |
| rewrite | 56 | 56 |
| skip | 658 | 0 — recorded in [`SOURCING_EXCLUSIONS.md`](SOURCING_EXCLUSIONS.md) |
| **Total triaged** | **836** | **178** |

Every adapted resource is `draft` and unverified. The next useful step is not more sourcing: it is using some of these on a real task and recording what was observed, which is the only thing that moves a resource out of the unverified state.
