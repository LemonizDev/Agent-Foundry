# Agent Foundry User Guide

Agent Foundry is a context-file system managed through your existing AI coding agent. It provides reusable instructions, standards, skills, workflows, settings definitions and management guidance. It does not provide a separate application or installer.

## 1. First installation

Open the coding agent in your project and ask it to install Agent Foundry from the official repository. It should read BOOTSTRAP.md and bootstrap/INITIALIZE_PROJECT.md, inspect the project and host conventions, recommend only relevant resources, show exact file changes and wait for approval.

Installation depends on the host's repository access and filesystem tools. If those are unavailable, make the repository source available using the host's supported workflow. The agent must report this limitation instead of pretending it fetched files.

## 1A. What to expect during installation

The agent starts with read-only discovery. It inspects existing instructions, architecture, tests, conventions and host support before asking for information. If owner input is required, it asks one consequential question per turn, records the answer and continues from the next unresolved decision. It does not send a batch questionnaire or ask for facts already present in the repository.

Before writing, the agent presents the complete plan: each selected resource by name and type, what it actually contains, why it is relevant, dependencies, destination paths, existing-file changes, conflicts and verification. It waits for explicit approval. After installation, it reports each resource by name, purpose, contents and actual outcome, not just a category label or filename.

## 2. Managing Foundry in chat

Use natural language: "Show my Foundry configuration", "Make reviews stricter", "Show available Foundry resources", "Update Foundry", "Check my Foundry setup" or "Remove Foundry from this project".

For management requests, the agent consults foundry/MANAGEMENT.md, foundry/SETTINGS_SPEC.md and foundry/RESPONSE_TEMPLATES.md from the source context or their installed copies. It must inspect the actual project manifest and settings before describing state.

## 3. Settings

The authoritative supported settings are defined in foundry/SETTINGS_SPEC.md. They are deliberately limited. The project settings file is owner-editable; unknown keys and comments should be preserved.

The agent distinguishes explicit values from defaults, validates requested values, previews material changes and verifies edits by re-reading the file. Increasing autonomy requires explicit approval.

## 4. Project-specific resources

Foundry's registry is a discovery catalog, not an installation bundle. The agent assesses project structure, technology, existing instructions, tests, documentation and host conventions. It installs only selected resources and their required dependencies.

Do not duplicate an existing project capability merely because a similarly named Foundry resource exists. Link to or adapt existing authoritative documentation where possible.

## 5. Updates and removal

Updates compare source revisions and local content hashes. The agent previews conflicts and preserves custom instructions. Removal uses the manifest to identify Foundry-managed files and never deletes unrelated user content.

## 6. Host compatibility

See integrations/README.md. Documented file conventions are not proof of runtime discovery. Verify the exact host version and report unsupported behaviour honestly.

## 6A. Multi-host onboarding

During installation, identify the active coding-agent host and version when evidence is available, then ask which additional coding-agent apps the owner uses with the same repository. Allow multiple selections and free-text additions. Treat user-reported apps as unverified until checked.

Plan one shared project-local Foundry resource set with host-specific pointers/adapters for selected hosts. Distinguish project-local configuration from global app settings. Do not modify global settings or multiple root instruction files without explicit approval. Report each host's integration and verification status separately. See skills/host-roster-onboarding/SKILL.md.

## 7. Contribution discovery

If you have built useful instructions, skills, commands, workflows, profiles, settings or templates, say "I'd like to contribute" or simply "contribute" in the installed coding-agent conversation.

The agent follows commands/contribute.md and skills/contribution-discovery/SKILL.md. It scans only accessible project context, compares candidates with the Foundry registry, excludes sensitive and project-specific material, shows a numbered shortlist and asks one focused question. It drafts only the resources you select. Discovery does not authorise publication; explicit approval is required before anything is committed, pushed or sent outside your project.

## 8. Multi-agent campaigns

Foundry provides portable assignment, recovery and campaign-state contracts. Ask "delegate this task" or "show campaign status". The host must actually support subagents for automatic dispatch; otherwise the agent should produce bounded assignments for manual execution. See docs/architecture/ORCHESTRATION_PORTABILITY.md for Codex, Claude Code, OpenCode, Kilo and Cline boundaries.

## 9. End a session and preserve reusable resources

Use `/done` at the end of a productive session. It is the unified session-ending operation: it preserves durable project context and separately inspects the conversation for reusable artefacts, classifies qualifying material, checks for duplicates and routes it to the canonical directory. If no artefact meets the quality threshold, it rejects resource extraction and writes no empty placeholder or transcript dump. `/close`, `/close session` and `/close chat` are deprecated compatibility aliases for the same `/done` procedure, not a separate context-only workflow. See [Done command](../commands/done.md), [legacy Close Session alias](../commands/close-session.md) and [Session Resource Curation](../skills/session-resource-curation/SKILL.md).

## 10. Safety boundary

Foundry is not a sandbox. The host controls tools, permissions, network access and execution. Inspect before editing, use minimal diffs, obtain approval for destructive actions and verify the result.

## 11. Brainflow — Structured Brainstorming & Decision Preservation

Brainflow is a first-class Agent Foundry capability for structured brainstorming, continuous decision preservation, and implementation handoff. It transforms exploratory discussion into structured, durable, actionable decisions.

**Core Principle:** *Brainstorm freely. Preserve decisions rigorously. Implement deliberately.*

### 11.1 Key Commands (New-Chat Only)

| Command | Purpose |
|---------|---------|
| `brainflow` / `brainstorm` / `let's brainstorm [topic]` | Start new or resume existing brainstorming session |
| `continue brainstorm` / `resume brainstorm` | Discover and resume saved sessions |
| `show brainstorms` / `brainflow dashboard` | View all sessions, decisions, backlogs, implementation status |
| `implement brainstorm` / `implement latest brainstorm` | Execute implementation from a closed session's prompt |
| `implement session BF-XXXX` | Implement a specific eligible session |

> **Critical:** All Brainflow entry commands **only activate in a genuinely new conversation**. They will not activate in an existing chat. This prevents context contamination.

### 11.2 Brainstorming Workflow

1. **New chat → `brainflow`** → New-chat verification → Session creation/selection
2. **Topic framing** → One question at a time (problem, outcome, constraints, non-goals)
3. **Active brainstorming** → Agent acts as intellectual sparring partner:
   - Explores problem space, generates meaningful ideas
   - **Challenges assumptions** (does not merely agree)
   - Develops ideas collaboratively with trade-off analysis
   - Preserves decisions continuously (BF-001, BF-002...)
4. **Checkpoint anytime** → `pause` saves full resumption context
5. **Close session** → `close` / `wrap up` triggers:
   - Final decision review (confirm/correct each BF-XXX status)
   - Final synthesis of accepted direction
   - **Prompt generation** → `prompt.md` (implementation-ready brief)
   - Session marked `CLOSED`
6. **New chat → `continue brainflow`** → Resume with full context (handoff loaded)
7. **New chat → `implement brainstorm`** → Resolves eligible CLOSED session, loads `prompt.md`, executes per your project's AGENTS.md

### 11.3 Decision Statuses (Exact Semantics)

| Status | Meaning | In Implementation Prompt? |
|--------|---------|---------------------------|
| ACCEPTED | Explicitly accepted | ✅ YES |
| REJECTED | Explicitly rejected | ❌ NO (documented as exclusion) |
| DEFERRED | Intentionally postponed | ❌ NO (preserved in backlog) |
| OPEN | Under discussion | ❌ NO (blocks READY if material) |
| PROVISIONAL | Accepted conditionally | ✅ YES (with conditions noted) |
| SUPERSEDED | Replaced by later decision | ❌ NO (history retained) |

### 11.4 Dashboard

`show brainstorms` displays a chat-native Markdown dashboard with:
- **Metrics:** Total sessions, decisions, implementation counts
- **Active / Paused / Ready for Implementation / In Progress**
- **Cross-session Open Discussions & Deferred Ideas**
- **Recently Closed / Superseded / Archived**

### 11.5 Session Persistence

Sessions stored in `brainstorming/sessions/BF-YYYY-MM-DD_slug/`:
- `00_README.md` — Overview, links, counts
- `01_brainstorm.md` — Discussion record (reasoning, not transcript)
- `02_decisions.md` — Authoritative decision ledger
- `03_backlog.md` — Deferred, open, cross-session links
- `04_handoff.md` — Resumption context for new chats
- `05_session.yaml` — Machine metadata (dashboard source)
- `prompt.md` — Implementation prompt (generated at closure)

### 11.6 Host Limitations

- **New-chat detection:** No host reliably exposes "new conversation" to the agent. Verification uses the fresh-conversation rule (fresh only if the current user message is the first user message; the agent's own turns never count; if undeterminable, ask exactly once "Is this a brand new chat?"), then fails closed without confirmation.
- **Skill loading:** Verified on Kilo; unverified on OpenCode; host-dependent on others.
- **File I/O:** Required for session persistence; host must support it.

### 11.7 Further Reading

- [Brainflow User Guide](../docs/brainflow-user-guide.md) — Complete usage guide
- [Brainflow Skill](../skills/brainflow/SKILL.md) — Brainstorming method detail
- [Brainflow Workflow](../workflows/brainflow.md) — Lifecycle, transitions, gates
