---
id: brainflow-session-readme
name: Brainflow Session README
type: template
version: 0.1.0
portability: adaptable
status: draft
---

# Brainflow Session: [Session Title]

```text
┌─ BRAINFLOW SESSION ────────────────────────────────────────────
│ Session ID:    [BF-YYYY-MM-DD_slug]
│ Status:        [PLANNED | ACTIVE | PAUSED | CLOSURE_PENDING | CLOSED | REOPENED | SUPERSEDED | ARCHIVED]
│ Created:       [YYYY-MM-DD]
│ Last Updated:  [YYYY-MM-DD]
╚══════════════════════════════════════════════════════════════════╝
```

## 1. Topic and Objective

**Topic:** [What are we brainstorming?]

**Objective:** [What outcome are we trying to achieve? What problem are we solving?]

**Constraints:** [What constraints matter? Budget, timeline, technology, team, compliance...]

**Out of Scope:** [What is explicitly NOT being addressed in this session?]

**Relevant Context:** [Existing system, project, or background that informs this brainstorm]

## 2. Session Metadata

| Field | Value |
|-------|-------|
| Session ID | [BF-YYYY-MM-DD_slug] |
| Title | [Session Title] |
| Slug | [session-slug] |
| Created | [YYYY-MM-DDTHH:MM:SSZ] |
| Last Updated | [YYYY-MM-DDTHH:MM:SSZ] |
| Status | [Current status] |
| Tags | [tag1, tag2, ...] |

## 3. Decision Summary

| Category | Count |
|----------|-------|
| ACCEPTED | [N] |
| REJECTED | [N] |
| DEFERRED | [N] |
| OPEN | [N] |
| PROVISIONAL | [N] |
| SUPERSEDED | [N] |
| **Total Decisions** | **[N]** |

## 4. Session Artefacts

| File | Purpose | Status |
|------|---------|--------|
| `00_README.md` | This file — session overview | ✓ Current |
| `01_brainstorm.md` | Main discussion record | [✓ Current / ~ In Progress] |
| `02_decisions.md` | Decision ledger (authoritative) | [✓ Current / ~ In Progress] |
| `03_backlog.md` | Deferred ideas, open discussions, cross-session opportunities | [✓ Current / ~ In Progress] |
| `04_handoff.md` | Resumption context for new chats | [✓ Current / ~ In Progress] |
| `05_session.yaml` | Machine-readable metadata | [✓ Current / ~ In Progress] |
| `prompt.md` | Implementation prompt (generated at closure) | [○ Not Generated / ✓ Ready / ~ Needs Input] |
| `supporting/` | Additional artefacts (diagrams, research, etc.) | [○ Empty / ✓ Populated] |

## 5. Implementation Readiness

| Indicator | Value |
|-----------|-------|
| Prompt Version | [0 = not generated, N = version number] |
| Prompt Readiness | [NOT_READY | READY | NEEDS_OWNER_INPUT | SUPERSEDED] |
| Implementation Status | [NOT_STARTED | PLANNING | IN_PROGRESS | BLOCKED | COMPLETED | PARTIALLY_COMPLETED | CANCELLED] |
| Blocking Decisions | [List of OPEN/PROVISIONAL decisions blocking implementation, or "None"] |

## 6. Related Sessions

| Session ID | Title | Relationship |
|------------|-------|--------------|
| [BF-...] | [Title] | [supersedes / superseded_by / related] |

## 7. Quick Navigation

- **Start brainstorming:** Continue from [last discussion point in 01_brainstorm.md]
- **Review decisions:** See `02_decisions.md` for the authoritative ledger
- **Check backlog:** See `03_backlog.md` for deferred ideas and open questions
- **Resume in new chat:** Load `04_handoff.md` first
- **Implement:** When CLOSED with READY prompt, use `implement-brainstorm` command