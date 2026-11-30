# Brainflow Workflow

## Objective

Coordinate the complete Brainflow lifecycle: session creation, brainstorming, decision preservation, closure, prompt generation, and implementation handoff — with verified checkpoints and explicit transitions.

---

## Session Lifecycle States

```mermaid
stateDiagram-v2
    [*] --> PLANNED: New session created
    PLANNED --> ACTIVE: Brainstorming begins
    ACTIVE --> PAUSED: User pauses / checkpoint
    PAUSED --> ACTIVE: User resumes
    ACTIVE --> CLOSURE_PENDING: User initiates closure
    CLOSURE_PENDING --> CLOSED: Final review complete, prompt generated
    CLOSED --> REOPENED: User explicitly reopens
    REOPENED --> ACTIVE: Resume brainstorming
    CLOSED --> SUPERSEDED: New session replaces it
    SUPERSEDED --> ARCHIVED: Historical reference
    CLOSED --> ARCHIVED: Historical reference
    REOPENED --> SUPERSEDED: If superseded during reopening
```

### State Definitions

| State | Meaning | Valid Next States | Entry Conditions |
|-------|---------|-------------------|------------------|
| **PLANNED** | Session directory created, metadata initialised, not yet active | ACTIVE | `brainflow` command creates new session |
| **ACTIVE** | Brainstorming in progress; decisions being made | PAUSED, CLOSURE_PENDING | User starts brainstorming in new chat |
| **PAUSED** | Session intentionally paused; handoff current | ACTIVE | User says "pause" or checkpoint save |
| **CLOSURE_PENDING** | Final review in progress; classifying decisions | CLOSED | User says "close", "wrap up", "that's enough" |
| **CLOSED** | Session complete; prompt generated; implementation ready | REOPENED, SUPERSEDED, ARCHIVED | All decisions classified, prompt READY |
| **REOPENED** | Previously closed session resumed for more brainstorming | ACTIVE, SUPERSEDED | User explicitly reopens in new chat |
| **SUPERSEDED** | Replaced by a newer session; preserved for history | ARCHIVED | User creates new session that supersedes this |
| **ARCHIVED** | Historical reference only; not shown in active dashboard | (terminal) | Explicit archive action or auto after supersession |

---

## Transitions & Gates

### PLANNED → ACTIVE
**Trigger:** User begins brainstorming in new chat after session creation
**Gate:** New-chat boundary verified; session templates initialised
**Action:** Load skill, begin topic framing

### ACTIVE ↔ PAUSED
**Trigger:** User says "pause", "save checkpoint", or session end without closure
**Gate:** Handoff (`04_handoff.md`) and metadata (`05_session.yaml`) updated
**Action:** Present checkpoint summary; session resumable via `continue brainflow`

### ACTIVE → CLOSURE_PENDING
**Trigger:** User says "close", "wrap up", "that's enough", "final review"
**Gate:** All significant ideas have decision records (even if OPEN)
**Action:** Initiate final decision review (see Closure Procedure)

### CLOSURE_PENDING → CLOSED
**Trigger:** Final review complete; user approves classifications; prompt generated
**Gate:**
- All BF-XXX decisions have final status (no OPEN on material items unless user explicitly accepts)
- `prompt.md` generated with `prompt_readiness: READY` or `NEEDS_OWNER_INPUT`
- All artefacts consistent (`00_README.md`, `02_decisions.md`, `03_backlog.md`, `04_handoff.md`, `05_session.yaml`)
- Dashboard index updated
**Action:** Mark `status: CLOSED`; present closure summary

### CLOSED → REOPENED
**Trigger:** User explicitly requests to continue a closed session in new chat
**Gate:** New-chat boundary verified; user confirms reopening
**Action:** Load session, present handoff, `status: ACTIVE`, record reopening in history

### CLOSED → SUPERSEDED
**Trigger:** User creates new session that intentionally replaces this one
**Gate:** New session's `supersedes` field points to this session; this session's `superseded_by` points to new
**Action:** Update both sessions' metadata; mark this `SUPERSEDED`

### SUPERSEDED/ARCHIVED → ARCHIVED
**Trigger:** Explicit archive or automatic after supersession
**Gate:** Session no longer appears in active dashboard views
**Action:** Update status; preserve all artefacts

---

## Checkpoint Protocol

### Automatic Checkpoints (Agent-Initiated)
- After every **3-5 significant decisions** (BF-XXX entries)
- Before **topic transitions** (major discussion area change)
- At **session pause** (user says "pause" or ends chat without closure)

### User-Requested Checkpoints
- User says "checkpoint", "save", "pause here"

### Checkpoint Actions
1. Update `04_handoff.md` with current state (last discussion point, next step, open items)
2. Update `05_session.yaml`: `updated_at`, `decision_counts`, `status`
3. Update `00_README.md`: `Last Updated`, `Decision Summary` counts
4. Present summary to user:
   ```text
   ┌─ CHECKPOINT ────────────────────────────────────────────────
   │ Session: [BF-XXXX] — [Title]
   │ Status:  ACTIVE
   │ Decisions: [N] accepted, [N] rejected, [N] deferred, [N] open
   │ Last:    [Discussion area / Idea ID]
   │ Next:    [Recommended next step]
   └──────────────────────────────────────────────────────────────
   ```

---

## Closure Procedure

### 1. Initiate Closure Review
**Trigger:** User indicates brainstorming complete
**Agent Action:**
- "Let's do a final decision review before closing. I'll walk through all significant ideas."

### 2. Review All Decisions
For each BF-XXX in `02_decisions.md`:
- Present current status
- Ask for confirmation or correction **one at a time** (per `conversational-interaction`)
- Focus on material ambiguities (OPEN items that affect implementation scope)

### 3. Final Classification
Produce final status for every decision:
- ACCEPTED / REJECTED / DEFERRED / OPEN / PROVISIONAL
- **No OPEN on material items unless user explicitly accepts it**

### 4. Final Synthesis
Generate synthesis in `04_handoff.md`:
- Overall objective
- Accepted direction (how ideas relate)
- Architectural implications
- Dependencies & risks
- Deferred opportunities
- Explicit non-goals

### 5. Closure Approval
Present summary to user:
```text
┌─ CLOSURE REVIEW ──────────────────────────────────────────────
│ Session: [BF-XXXX] — [Title]
│ ACCEPTED: [N]  │  REJECTED: [N]  │  DEFERRED: [N]  │  OPEN: [N]
│ PROVISIONAL: [N]  │  SUPERSEDED: [N]
│
│ Implementation Prompt: [READY / NEEDS_OWNER_INPUT / NOT_READY]
│ Blocking Decisions: [List or "None"]
│
│ Approve closure and generate prompt?
└────────────────────────────────────────────────────────────────
```

### 6. On Approval
- Generate `prompt.md` (see Prompt Generation in skill)
- Update `05_session.yaml`: `status: CLOSED`, `prompt_version`, `prompt_readiness`, `implementation_status: NOT_STARTED`
- Update dashboard index (`brainstorming/index.json`)
- Present closure confirmation with next steps

---

## Prompt Generation Gate

**Prompt is generated ONLY at CLOSURE_PENDING → CLOSED transition.**

### Generation Criteria
| Readiness | Criteria |
|-----------|----------|
| **READY** | All material decisions ACCEPTED/REJECTED/DEFERRED; no OPEN blockers; prompt complete and actionable |
| **NEEDS_OWNER_INPUT** | Some PROVISIONAL decisions with conditions; or minor OPEN items user wants noted but not blocking |
| **NOT_READY** | Material OPEN decisions remain; prompt would be incomplete or misleading |

**If NOT_READY:** Do not generate prompt. Return to ACTIVE or keep in CLOSURE_PENDING until resolved.

### Versioning
- `prompt_version` increments on each generation
- Previous version → `history/prompt-v{N}.md`
- `prompt_readiness` set appropriately
- Record change reason in prompt version history

---

## Resumption Flow (New Chat)

```
NEW CHAT
   │
   ▼
User: "brainflow" / "continue brainstorm" / "resume session BF-XXXX"
   │
   ▼
Step 0: verify new-chat boundary FIRST, before any tool use
(fresh only if current user message is the first user message;
own turns never count; if undeterminable ask exactly once
"Is this a brand new chat?"; fail closed if unconfirmed)
   │
   ▼
Discover sessions (read all 05_session.yaml)
   │
   ▼
Match & Present Candidates (if ambiguous)
   │
   ▼
User Selects Session
   │
   ▼
Load Required Files (README → Handoff → Decisions → Backlog → Brainstorm)
   │
   ▼
Verify Consistency (all files agree on status)
   │
   ▼
Present Handoff Summary
   │
   ▼
Update Metadata: status=ACTIVE, updated_at=now
   │
   ▼
RESUME from last discussion point
```

---

## Implementation Handoff Flow (New Chat)

```
NEW CHAT
   │
   ▼
User: "implement brainflow" / "implement latest brainflow" / "implement session BF-XXXX"
   │
   ▼
Step 0: verify new-chat boundary FIRST, before any tool use
(fresh-conversation rule; ask once if undeterminable; fail closed)
   │
   ▼
Discover ELIGIBLE sessions:
   - status = CLOSED
   - prompt_readiness = READY
   - prompt_version matches metadata
   - implementation_status != COMPLETED/CANCELLED
   │
   ▼
Resolve Session:
   - "latest" → most recent by created_at
   - "brainflow" → list eligible, user selects
   - specific ID → exact match
   │
   ▼
Load Handoff Package:
   - prompt.md (canonical)
   - 00_README.md
   - 02_decisions.md
   - 04_handoff.md
   - supporting/*
   │
   ▼
Verify Consistency (prompt_version, decision statuses)
   │
   ▼
Present Implementation Mission
   │
   ▼
Follow prompt.md (delegation per project AGENTS.md)
   │
   ▼
Track implementation_status separately in metadata
```

---

## Index Maintenance

### `brainstorming/index.json`
Rebuildable from session metadata. Updated at:
- Session creation (PLANNED)
- Checkpoint (ACTIVE/PAUSED)
- Closure (CLOSED)
- Reopening (REOPENED)
- Supersession (SUPERSEDED)

### Index Schema
```json
{
  "schema_version": 1,
  "last_updated": "YYYY-MM-DDTHH:MM:SSZ",
  "sessions": [
    {
      "session_id": "BF-YYYY-MM-DD_slug",
      "title": "Title",
      "slug": "slug",
      "status": "ACTIVE",
      "created_at": "YYYY-MM-DDTHH:MM:SSZ",
      "updated_at": "YYYY-MM-DDTHH:MM:SSZ",
      "topic": "One-line topic",
      "decision_counts": { "accepted": 0, "rejected": 0, "deferred": 0, "open": 0, "provisional": 0, "superseded": 0 },
      "implementation_status": "NOT_STARTED",
      "prompt_version": 0,
      "prompt_readiness": "NOT_READY",
      "tags": []
    }
  ]
}
```

### Recovery
- If index missing/corrupted: rebuild by scanning `brainstorming/sessions/*/05_session.yaml`
- If session metadata corrupted: attempt recovery from `00_README.md` and `02_decisions.md`
- Never silently discard unparsable metadata — report and preserve

---

## Stop Conditions

| Condition | Workflow Response |
|-----------|-------------------|
| New-chat boundary cannot be verified (step 0) | Fail closed: refuse activation before any tool use, respond normally, point the user to a new chat |
| User tries to activate Brainflow in existing conversation | Refuse; explain new-chat-only requirement |
| Session metadata inconsistent across files | Report inconsistency; ask user which file is authoritative |
| Material OPEN decisions at closure | Do not generate READY prompt; return to ACTIVE or keep CLOSURE_PENDING |
| No eligible sessions for implementation | Report "No closed sessions with READY prompts found" |
| Host lacks file I/O for session persistence | Report limitation; cannot persist session |

---

## Completion Criteria

A Brainflow workflow execution is complete when:
- Session transitions follow valid state machine
- All checkpoints preserve resumable context
- Closure produces verified decision classifications
- Prompt generated only when criteria met
- Resumption loads correct files in correct order
- Implementation handoff resolves correct session
- Dashboard index accurately reflects all sessions
- No session data silently lost or corrupted