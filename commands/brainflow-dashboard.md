---
id: brainflow-dashboard
name: Brainflow Dashboard
type: command
version: 0.1.0
portability: adaptable
status: draft
dependencies:
  - brainflow-session-meta
  - response-presentation
  - conversational-interaction
aliases:
  - brainflow-dashboard
  - brainflow dashboard
  - show brainstorms
  - show brainflow sessions
  - brainstorming dashboard
---

# Brainflow Dashboard

## Invocation

`brainflow-dashboard` — or any of: `show brainstorms`, `show brainflow sessions`, `brainstorming dashboard`, `show our brainstorms`, `list brainstorming sessions`

## Purpose

Display a chat-native, formatted Markdown overview of all Brainflow sessions, their statuses, decisions, backlogs, and implementation states.

**This is not a web application.** It is a structured Markdown dashboard generated from persistent session metadata.

---

## New-Chat-Only Guardrail

**This command ONLY activates in a genuinely new conversation.**

| Situation | Behaviour |
|-----------|-----------|
| New chat: `show brainstorms` | Display dashboard |
| New chat: `brainflow dashboard` | Display dashboard |
| Existing conversation: `show brainstorms` | **Do not activate** — respond normally |
| Existing conversation: `brainflow dashboard` | **Do not activate** — respond normally |

### Verification Protocol (Step 0 — resolve before any other action)

On any dashboard trigger, resolve the new-chat boundary FIRST, before any searching, reading or other tool use:

1. **Fresh-conversation rule** (global agent instructions, "Context and session continuity"): this is a fresh chat only if the current user message is the first user message in the conversation. Your own earlier replies and tool calls never count; never infer freshness from transcript length.
2. If the host exposes no conversation metadata and freshness is still undeterminable, ask exactly one question as your very first action: **"Is this a brand new chat?"** Treat the user's answer as authoritative.
3. Only if freshness is confirmed, proceed. Otherwise do not activate: respond normally and point the user to opening a new chat.

Fail closed: without confirmed freshness, do not activate the dashboard.

---

## Data Source

Reads `brainstorming/sessions/*/05_session.yaml` for all sessions.
Rebuilds/validates `brainstorming/index.json` from session metadata.
**Never fabricates counts or sessions.** If metadata is missing/invalid, shows UNKNOWN and explains.

---

## Dashboard Output Structure

### Header

```text
╔══════════════════════════════════════════════════════════════════════════════╗
║ BRAINFLOW DASHBOARD                                                         ║
╠══════════════════════════════════════════════════════════════════════════════╣
║ Generated: [YYYY-MM-DDTHH:MM:SSZ]  │  Sessions: [N]  │  Index: [OK/REBUILT] ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

### Metrics Summary

```text
┌─ METRICS ────────────────────────────────────────────────────────────────────┐
│ Total Sessions:        [N]                                                    │
│ ├─ Active:             [N]  (ACTIVE)                                         │
│ ├─ Paused:             [N]  (PAUSED)                                         │
│ ├─ Closure Pending:    [N]  (CLOSURE_PENDING)                                │
│ ├─ Closed:             [N]  (CLOSED)                                         │
│ ├─ Reopened:           [N]  (REOPENED)                                       │
│ ├─ Superseded:         [N]  (SUPERSEDED)                                     │
│ └─ Archived:           [N]  (ARCHIVED)                                       │
│                                                                              │
│ Total Decisions:       [N]                                                    │
│ ├─ Accepted:           [N]                                                    │
│ ├─ Rejected:           [N]                                                    │
│ ├─ Deferred:           [N]                                                    │
│ ├─ Open:               [N]                                                    │
│ ├─ Provisional:        [N]                                                    │
│ └─ Superseded:         [N]                                                    │
│                                                                              │
│ Implementation:                                                     │
│ ├─ Ready:              [N]  (CLOSED + prompt READY)                          │
│ ├─ In Progress:        [N]  (implementation_status = IN_PROGRESS)            │
│ ├─ Completed:          [N]  (implementation_status = COMPLETED)              │
│ └─ Blocked:            [N]  (implementation_status = BLOCKED)                │
└──────────────────────────────────────────────────────────────────────────────
```

*If any metric cannot be computed from metadata, show `UNKNOWN` and note the limitation.*

---

### Section A: Active Sessions

```text
┌─ A. ACTIVE SESSIONS ─────────────────────────────────────────────────────────┐
│                                                                              │
│ #  Session ID                    Title                    Updated     Open
│ 1  BF-2026-11-25_intelligence    Intelligence Ecosystem   2026-11-25    1
│    Topic: Design an intelligence ecosystem for automated trading            │
│    Status: ACTIVE  │  Decisions: 5A/2R/3D/1O/0P  │  Next: Risk mgmt approach│
│                                                                              │
│ [No active sessions] — shown if empty                                       │
└──────────────────────────────────────────────────────────────────────────────
```

**Columns:** Session ID (truncated), Title, Last Updated, Open Decision Count
**Actions:** `continue brainflow` → resume | `brainflow BF-XXXX` → resume specific

---

### Section B: Paused Sessions

```text
┌─ B. PAUSED SESSIONS ─────────────────────────────────────────────────────────┐
│                                                                              │
│ #  Session ID                    Title                    Paused      Open
│ 1  BF-2026-11-20_auth            Auth Architecture        2026-11-22    2
│    Topic: Authentication system for trading platform                          │
│    Status: PAUSED  │  Decisions: 3A/1R/0D/2O/0P  │  Last: Token refresh     │
│                                                                              │
│ [No paused sessions] — shown if empty                                        │
└──────────────────────────────────────────────────────────────────────────────
```

---

### Section C: Ready for Implementation

```text
┌─ C. READY FOR IMPLEMENTATION ────────────────────────────────────────────────┐
│                                                                              │
│ #  Session ID                    Title                    Closed      Prompt
│ 1  BF-2026-11-18_api             API Design               2026-11-18   v1 ✓
│    Topic: REST API design for trading platform                                │
│    Status: CLOSED  │  Prompt: READY (v1)  │  Impl: NOT_STARTED               │
│                                                                              │
│ 2  BF-2026-11-15_database        Database Schema          2026-11-15   v2 ✓
│    Topic: Database schema for order management                                │
│    Status: CLOSED  │  Prompt: READY (v2)  │  Impl: IN_PROGRESS               │
│                                                                              │
│ [No sessions ready for implementation] — shown if empty                      │
└──────────────────────────────────────────────────────────────────────────────
```

**Criteria:** `status = CLOSED` AND `prompt_readiness = READY`
**Actions:** `implement brainflow` → select | `implement latest brainflow` → newest

---

### Section D: Implementation In Progress

```text
┌─ D. IMPLEMENTATION IN PROGRESS ──────────────────────────────────────────────┐
│                                                                              │
│ #  Session ID                    Title                    Impl Status   Prompt
│ 1  BF-2026-11-15_database        Database Schema          IN_PROGRESS    v2
│    Started: 2026-11-20  │  Blockers: Migration script review needed        │
│                                                                              │
│ [No implementations in progress] — shown if empty                           │
└──────────────────────────────────────────────────────────────────────────────
```

**Criteria:** `implementation_status` in [PLANNING, IN_PROGRESS, BLOCKED]
**Separate from brainstorming status** — a session can be CLOSED while implementation is IN_PROGRESS.

---

### Section E: Open Discussions (Cross-Session)

```text
┌─ E. OPEN DISCUSSIONS ────────────────────────────────────────────────────────┐
│                                                                              │
│ Session                    Decision    Topic                          Since
│ BF-2026-11-25_intelligence BF-007      Risk management approach       2026-11-25
│ BF-2026-11-20_auth       BF-003       Token refresh strategy         2026-11-22
│                                                                              │
│ [No open discussions across sessions] — shown if empty                    │
└──────────────────────────────────────────────────────────────────────────────
```

**Source:** Aggregated from all sessions' `03_backlog.md` (§2 Open Discussions) and `02_decisions.md` (OPEN status)
**Purpose:** See what's unresolved across all brainstorming work.

---

### Section F: Deferred Ideas (Cross-Session)

```text
┌─ F. DEFERRED IDEAS ──────────────────────────────────────────────────────────┐
│                                                                              │
│ Session                    Idea        Description                    Since
│ BF-2026-11-25_intelligence BF-006      WebSocket push for signals     2026-11-25
│ BF-2026-11-18_api        BF-004       GraphQL endpoint               2026-11-18
│                                                                              │
│ [No deferred ideas across sessions] — shown if empty                      │
└──────────────────────────────────────────────────────────────────────────────
```

**Source:** Aggregated from all sessions' `03_backlog.md` (§1 Deferred Ideas)

---

### Section G: Recently Closed Sessions

```text
┌─ G. RECENTLY CLOSED (LAST 30 DAYS) ──────────────────────────────────────────┐
│                                                                              │
│ #  Session ID                    Title                    Closed      Prompt
│ 1  BF-2026-11-18_api             API Design               2026-11-18   v1 ✓
│ 2  BF-2026-11-15_database        Database Schema          2026-11-15   v2 ✓
│ 3  BF-2026-11-10_monitoring      Monitoring Strategy      2026-11-10   v1 ! 
│    Prompt: NEEDS_OWNER_INPUT                                                 │
│                                                                              │
│ [No recently closed sessions] — shown if empty                               │
└──────────────────────────────────────────────────────────────────────────────
```

**Prompt status indicators:** ✓ READY, ! NEEDS_OWNER_INPUT, ○ NOT_READY, ⬆ SUPERSEDED

---

### Section H: Superseded & Archived Sessions

```text
┌─ H. SUPERSEDED & ARCHIVED ───────────────────────────────────────────────────┐
│                                                                              │
│ Session ID                    Title                    Status      Superseded By
│ BF-2026-11-05_old-api          Old API Design           SUPERSEDED  BF-2026-11-18_api
│ BF-2026-10-28_legacy           Legacy Auth              ARCHIVED    —
│                                                                              │
│ [No superseded/archived sessions] — shown if empty                           │
└──────────────────────────────────────────────────────────────────────────────
```

---

## Dashboard Actions

The dashboard shows **conversational actions** the user can request (not executable buttons):

```text
┌─ AVAILABLE ACTIONS ──────────────────────────────────────────────────────────┐
│                                                                              │
│ continue brainflow                    → Resume most recent active/paused     │
│ continue brainflow BF-XXXX            → Resume specific session              │
│ brainflow [topic]                     → Start new or find related session    │
│ implement brainflow                   → Select from ready sessions           │
│ implement latest brainflow            → Implement newest ready session       │
│ implement brainflow BF-XXXX           → Implement specific ready session     │
│ show decisions BF-XXXX                → View decision ledger for session     │
│ show backlog BF-XXXX                  → View backlog for session             │
│ show handoff BF-XXXX                  → View resumption context              │
│ reopen brainflow BF-XXXX              → Reopen a closed session              │
│ archive brainflow BF-XXXX             → Archive a superseded session         │
│ export brainflow BF-XXXX              → Package session as ZIP (if supported)│
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────
```

---

## Metadata Quality Handling

| Issue | Dashboard Behaviour |
|-------|---------------------|
| Missing `05_session.yaml` | Session listed as `METADATA MISSING`; excluded from metrics |
| Invalid status value | Shows `UNKNOWN STATUS`; excluded from status-grouped sections |
| Corrupted YAML | Reports parse error; session listed as `CORRUPTED` |
| Missing session directory | Not shown (index rebuilt from valid metadata only) |
| Stale index | Auto-rebuild from session metadata; note "Index rebuilt" in header |
| Duplicate session IDs | Reports conflict; both listed with warning |

**Never fabricate data.** Unknown = explicitly shown as UNKNOWN.

---

## Presentation

Follow `standards/response-presentation.md` and `standards/conversational-interaction.md`.
- Clear section headers with ASCII frames
- Compact tables (truncate long IDs/titles for narrow terminals)
- Status indicators: `A`=ACTIVE, `P`=PAUSED, `C`=CLOSED, `R`=REOPENED, `S`=SUPERSEDED, `X`=ARCHIVED
- Readable in plain Markdown and narrow terminals
- No colour/emoji dependency
- Omit empty sections (show "[No X]" message instead)

---

## Output

Complete dashboard as formatted Markdown in the chat.
No files written (read-only command).