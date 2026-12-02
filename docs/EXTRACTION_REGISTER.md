# Source Extraction Register

This register links source evidence to canonical Agent Foundry resources. The detailed inventory is in [REUSABLE_RESOURCE_INVENTORY.md](audit/REUSABLE_RESOURCE_INVENTORY.md).

## Source snapshots

| Source | Ref | Recursive tree | File blobs | Truncated |
|---|---|---:|---:|---|
| `LemonizDev/dhan-chatgpt-connector` | `foundation/final-trader-architecture` | 729 entries | 668 | No |
| `LemonizDev/futuristic-lively-wallpaper` | `main` | 179 entries | 168 | No |

## Confirmed source families

| Source family | Foundry resources | Status |
|---|---|---|
| Dhan `.kilo/commands/PROGRESS_REPORT_RULES.md` + Lively `rules/PROGRESS_REPORT_RULES.md` | progress-report skill, template and command contract | EXTRACTED_DRAFT |
| Dhan `.kilo/commands/TEACHING_AFTER_IMPLEMENTATION.md` + Lively equivalent | implementation-explanation skill and teach command | EXTRACTED_DRAFT |
| Dhan `AGENTS.md`, `docs/governance/DELEGATION_POLICY.md`, `.clinerules/*`, `.agents/*` | delegation skill, assignment/recovery templates, orchestration workflow, profile source family | PARTIALLY_EXTRACTED |
| Dhan `.kilo/agents/*`, `.agents/*` | canonical specialist profiles plus Kilo/FreeBuff adapters | INVENTORIED; deeper role-by-role extraction pending |
| Lively `.kilo/agent/*` | creative director, graphics engineer, performance QA and lighting profiles | PARTIALLY_EXTRACTED |
| Lively `AGENTS.md`, `.kilo/plans/awakening-master-plan.md` | atomic implementation, plan reconciliation, visual QA | EXTRACTED_DRAFT |
| Lively `tools/probe-*.mjs`, `tools/capture-*.mjs` | visual probe engineering patterns | EXTRACTED_DRAFT; source code not ported |
| Dhan `tests/telegram_regression/*` | privacy-safe evidence, test-spec/report schemas, regression workflow | PARTIALLY_EXTRACTED |
| Dhan `docs/operations/KILO_UNATTENDED_EXECUTION_THREAT_MODEL.md` | agent execution security skill | EXTRACTED_DRAFT |
| Dhan `docs/README.md`, governance and verification reports | documentation standard, decision/test/audit templates | PARTIALLY_EXTRACTED |
| Dhan `orchestration/*`, `AGENTS.md`, `docs/governance/DELEGATION_POLICY.md` | lead/orchestrator profile, task-aware delegation, durable campaign workflow, assignment/recovery records and campaign status | EXTRACTED_DRAFT |
| Lively `AGENTS.md`, `.kilo/plans/awakening-master-plan.md` | explicit plan-state taxonomy, phase gates, source-of-truth discipline and visual/technical acceptance practices | EXTRACTED_DRAFT |

## Current Agent Foundry resources

| Resource | Path | Status |
|---|---|---|
| Progress reporting | `skills/progress-reporting/SKILL.md` | DRAFT |
| Multi-agent delegation | `skills/multi-agent-delegation/SKILL.md` | DRAFT |
| Visual regression | `skills/visual-regression/SKILL.md` | DRAFT |
| Atomic implementation | `skills/atomic-implementation/SKILL.md` | DRAFT |
| Project state management | `skills/project-state-management/SKILL.md` | DRAFT |
| Plan reconciliation | `skills/plan-reconciliation/SKILL.md` | DRAFT |
| Implementation explanation | `skills/implementation-explanation/SKILL.md` | DRAFT |
| Visual probe engineering | `skills/visual-probe-engineering/SKILL.md` | DRAFT |
| Privacy-safe evidence | `skills/privacy-safe-evidence/SKILL.md` | DRAFT |
| Agent execution security | `skills/agent-execution-security/SKILL.md` | DRAFT |
| Multi-agent campaign | `workflows/multi-agent-campaign.md` | DRAFT |
| Lead engineer / orchestrator | `profiles/lead-engineer.md` | DRAFT |
| Campaign state and status | `templates/campaign-state.md`, `commands/campaign-status.md` | DRAFT |
| Host orchestration portability | `docs/architecture/ORCHESTRATION_PORTABILITY.md` | DRAFT |
| Contribution discovery | `skills/contribution-discovery/SKILL.md`, `commands/contribute.md` | DRAFT |
| Progress report | `commands/progress-report.md` | DRAFT |
| Teach implementation | `commands/teach-implementation.md` | DRAFT |
| Durable session learning | `skills/session-learning/SKILL.md` | DRAFT |
| Close session | `commands/close-session.md` | DRAFT |
| Foundry settings | `commands/settings.md` | DRAFT |
| Edit model roster | `commands/edit-model-roster.md` | DRAFT |
| Task-aware model delegation | `docs/architecture/MODEL_DELEGATION.md` | DRAFT |
| Existing-project integration | `docs/architecture/EXISTING_PROJECT_INTEGRATION.md` | DRAFT |
| User guide | `docs/USER_GUIDE.md` | DRAFT |
| Templates | `templates/` | DRAFT |
| Profiles | `profiles/` | DRAFT |

## Command discovery result

The inspected Dhan and Lively paths contain command/rule documents, not confirmed native slash-command definitions. In particular, `PROGRESS_REPORT_RULES.md` and `TEACHING_AFTER_IMPLEMENTATION.md` define behaviours but do not establish a native Kilo/Cline/FreeBuff slash-command invocation. Foundry therefore defines canonical command contracts and will implement host adapters only after confirming each tool's native format.

## Known gaps

- Read and normalise every specialist profile individually; avoid assuming same-named Kilo and FreeBuff roles are identical.
- Inspect the complete Telegram redaction implementation, test specifications, safety rules and tests before porting implementation code.
- Inspect high-value Dhan governance/verification documents individually before creating report templates from them.
- Inspect representative Lively probes in each family before creating portable probe templates.
- Capture immutable source commit SHAs for a validated extraction release.
- Add structural validators and scenario tests before changing any DRAFT to VALIDATED.


## Engineering resource expansion

The reusable library now also includes generic engineering procedures that generalise beyond the original two source projects:

| Resource family | Canonical resources |
|---|---|
| Repository understanding | `skills/repository-audit/SKILL.md`, `commands/audit.md` |
| Planning and architecture | `skills/implementation-planning/SKILL.md`, `skills/architecture-design/SKILL.md` |
| Debugging and verification | `skills/debugging/SKILL.md`, `skills/testing-and-verification/SKILL.md`, `commands/debug.md`, `commands/verify.md` |
| Independent quality review | `skills/code-review/SKILL.md`, `commands/review.md` |
| Continuity and recovery | `skills/session-recovery/SKILL.md`, `skills/documentation-maintenance/SKILL.md`, `commands/resume.md` |
| Engineering command interface | `commands/implement.md`, `commands/delegate.md`, `commands/next-task.md`, `commands/project-health.md` |

These are generalised operating practices, not claims that every procedure existed as a standalone source file in Dhan AI Trader or Rave Engine. Source-derived elements and newly authored generalisation are distinguished in the relevant resource frontmatter and audit notes.


## Context-first orchestration and contribution additions

The 0.6.0 context-first line adds a durable campaign-state template, a campaign-status command, a more explicit lead/orchestrator profile and a host capability map. These generalise the inspected Dhan campaign lifecycle and delegation policy while preserving the distinction between portable coordination and host-provided dispatch.

Lively's single-active-plan discipline, requirement status taxonomy and visual acceptance gates are documented as reusable planning/QA practices. Its renderer probes, Lively metadata, shaders and hardware-specific thresholds remain project-specific.

Contribution discovery is a newly authored Foundry capability rather than a source extraction: it provides an opt-in process for identifying reusable user-owned resources, ranking candidates, excluding sensitive material and obtaining separate approval before publication.

## External sourcing — ECC language layer

Sourcing from outside the original two projects began with `affaan-m/ECC` at `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`. It contributes what Foundry lacked: a language layer. Foundry had nine generic standards and nothing per-language.

| Source | Ref | Licence | Adapted | Excluded |
|---|---|---|---:|---:|
| `affaan-m/ECC` | `4adeee6` | MIT | 122 ports + 42 rewrites | 164 skipped |
| `NVIDIA/skills` | `593f333` (reviewed), `f34b53e` (inventoried) | Apache-2.0, CC-BY-4.0 | 0 ports + 14 rewrites | 508 |

The inventory triaged 836 canonical skills: 122 port, 56 rewrite, 658 skip. All 178 useful resources are now adapted: 122 ports (29 language standard packs plus 93 framework standard packs, engineering-process skills and general engineering standards) and 56 rewrites (42 ECC, 14 NVIDIA). A rewrite was re-authored from its concept rather than copied, because the upstream artifact assumes machinery Foundry does not have.

Adapted resources are listed one by one with their upstream paths in [NOTICE.md](../NOTICE.md), and the per-file drop log is in [SOURCING_ADAPTATIONS.md](SOURCING_ADAPTATIONS.md).

The method and the drop log are in [SOURCING_ADAPTATIONS.md](SOURCING_ADAPTATIONS.md); the excluded skills are in [SOURCING_EXCLUSIONS.md](SOURCING_EXCLUSIONS.md); attribution is in [NOTICE.md](../NOTICE.md). All 178 are unverified: the 122 ports are `ported-unverified` and the 56 rewrites are `rewritten-unverified`. They have provenance but no record of use.
