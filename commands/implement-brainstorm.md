---
id: implement-brainstorm
name: Implement Brainstorm
type: command
version: 0.1.0
portability: adaptable
status: draft
dependencies:
  - brainflow-prompt
  - brainflow-session-meta
  - brainflow-decisions
  - brainflow-handoff
  - implementation-planning
  - atomic-implementation
  - testing-and-verification
  - response-presentation
  - conversational-interaction
  - implementation-plan
aliases:
  - implement-brainstorm
  - implement brainstorm
  - implement latest brainstorm
  - implement brainflow
---

# Implement Brainstorm

## Invocation

`implement brainstorm` — or any of: `implement latest brainstorm`, `implement brainflow`, `implement session BF-XXXX`, `implement the [topic] brainstorm`

## Purpose

Resolve an eligible closed Brainflow session and execute its implementation handoff using the generated `prompt.md` and supporting artefacts.

## Say what you are doing before you do it

The owner must never have to guess whether this command is planning or executing. Your first message after resolving the session states the phase explicitly and in plain words — for example "I'm implementing `prompt.md` now: importing the resource files into the product, not writing a plan", followed by the scope (how many items, which kind) and what will be left. Repeat the phase label at each handoff ("now porting item 3 of 20"). A summary that describes the work only in terms of decisions, documents or roadmap items is a presentation defect: say what was written to which product path, and distinguish product content from project bookkeeping and from process paperwork.

**Separate lifecycle:** Implementation status is tracked independently from brainstorming status. A session can be CLOSED while its implementation is IN_PROGRESS.

---

## New-Chat-Only Guardrail

**This command ONLY activates in a genuinely new conversation.**

| Situation | Behaviour |
|-----------|-----------|
| New chat: `implement brainstorm` | Activate implementation resolution |
| New chat: `implement latest brainstorm` | Resolve most recent eligible session |
| New chat: `implement session BF-2026-001` | Resolve specific session |
| Existing conversation: `implement brainstorm` | **Do not activate** — respond normally |
| Existing conversation: `implement latest brainstorm` | **Do not activate** — respond normally |

### Verification Protocol

Before proceeding, I must verify this is a fresh chat:

1. **Host check:** [Kilo/OpenCode/Other] — [verified/assumed/not supported]
2. **User confirmation required:** "Is this a brand new chat/conversation (not a continuation of a previous one)?"

If you cannot confirm this is a new chat, I cannot activate the implementation command. Open a new chat to implement a brainstorm.

---

## Session Eligibility Criteria

A session is eligible for implementation iff:

| Criterion | Required Value |
|-----------|----------------|
| `status` | `CLOSED` |
| `prompt_readiness` | `READY` |
| `prompt_version` | Matches metadata (not `SUPERSEDED`) |
| `implementation_status` | Not `COMPLETED` or `CANCELLED` |

**Explicitly INELIGIBLE:**
- `ACTIVE`, `PAUSED`, `CLOSURE_PENDING` — brainstorming not complete
- `REOPENED` — session reopened for more brainstorming
- `prompt_readiness` = `NOT_READY` or `NEEDS_OWNER_INPUT` — prompt incomplete
- `prompt_readiness` = `SUPERSEDED` — newer prompt exists
- `implementation_status` = `COMPLETED` or `CANCELLED` — already done/abandoned

---

## Session Resolution

### 1. `implement brainflow` / `implement brainstorm` (No Specific Session)

**Discover all eligible sessions** (per criteria above).

- If **zero eligible**: Report "No closed sessions with READY implementation prompts found. Use `brainflow-dashboard` to see session statuses."
- If **one eligible**: Auto-select and confirm with user.
- If **multiple eligible**: Present numbered shortlist:

```text
┌─ ELIGIBLE SESSIONS FOR IMPLEMENTATION ───────────────────────────────────────┐
│                                                                              │
│ #  Session ID                    Title                    Closed      Prompt
│ 1  BF-2026-11-25_intelligence    Intelligence Ecosystem   2026-11-25   v1 ✓
│    Topic: Design an intelligence ecosystem for automated trading            │
│    Decisions: 8A/2R/3D/0O  │  Impl: NOT_STARTED                             │
│                                                                              │
│ 2  BF-2026-11-18_api             API Design               2026-11-18   v1 ✓
│    Topic: REST API design for trading platform                                │
│    Decisions: 6A/1R/1D/0O  │  Impl: NOT_STARTED                             │
│                                                                              │
│ Select session (1-2), or "cancel":                                           │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────
```

### 2. `implement latest brainstorm`

**Resolve the most recent eligible session by `created_at` timestamp** (not folder sorting).

- Scan all eligible sessions
- Select maximum `created_at`
- Confirm with user: "Latest eligible session is BF-XXXX — [Title]. Proceed?"

### 3. `implement session BF-XXXX` / `implement the [topic] brainstorm`

**Resolve exact session** by ID or title match.

- If exact ID match and eligible → proceed
- If exact ID match but ineligible → explain why (status, prompt readiness, etc.)
- If topic match → find eligible session with matching topic/title; if multiple, present shortlist

---

## Implementation Handoff

After session resolved:

### 1. Load Handoff Package

**Required files (in order):**
1. `prompt.md` — Canonical implementation prompt
2. `00_README.md` — Session overview
3. `02_decisions.md` — Authoritative decision ledger
4. `04_handoff.md` — Resumption context
5. `supporting/*` — Additional artefacts (if any)

### 2. Verify Consistency

| Check | Action on Failure |
|-------|-------------------|
| `prompt.md` exists | Abort: "Prompt not found. Session may not be properly closed." |
| `prompt_version` in metadata matches prompt | Warn: "Prompt version mismatch. Regenerate at closure." |
| `prompt_readiness` = `READY` | Abort if not: "Prompt not ready for implementation." |
| Decision statuses in `02_decisions.md` match `prompt.md` scope | Warn on drift: "Some decisions changed since prompt generation." |
| No ACCEPTED decisions missing from prompt | Warn: "Prompt may not cover all accepted decisions." |

### 3. Present Implementation Mission

```text
┌─ IMPLEMENTATION HANDOFF ─────────────────────────────────────────────────────┐
│ Session: BF-2026-11-25_intelligence — Intelligence Ecosystem                │
│ Prompt:  v1 (READY)  │  Generated: 2026-11-25T14:30:00Z                    │
│ Status:  CLOSED  │  Impl: NOT_STARTED                                       │
│                                                                              │
│ OBJECTIVE: [From prompt §1]                                                  │
│                                                                              │
│ ACCEPTED SCOPE: [N] requirements from [N] accepted decisions                │
│ EXPLICIT EXCLUSIONS: [N] rejected, [N] deferred (see prompt §4-5)          │
│ BLOCKERS: [List from prompt §15 or "None"]                                  │
│                                                                              │
│ KEY DECISIONS:                                                               │
│  • BF-001: [Name] — ACCEPTED                                                 │
│  • BF-003: [Name] — ACCEPTED                                                 │
│  • BF-005: [Name] — PROVISIONAL (condition: [...])                          │
│                                                                              │
│ Proceed with implementation per prompt.md?                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────
```

### 4. On User Confirmation

1. Update `05_session.yaml`: `implementation_status: PLANNING`
2. Update dashboard index
3. **Follow `prompt.md` exactly** — it is the implementation contract
4. Use project's `AGENTS.md`, delegation policy, engineering standards
5. Brainflow does NOT override project's implementation workflow

---

## Implementation Execution

### Approach (per `prompt.md` §11)

1. **Discover** — Inspect existing code, patterns, tests (prompt §2)
2. **Plan** — Create implementation plan with acceptance criteria (use `implementation-plan` template)
3. **Implement** — Small slices, incremental verification (atomic-implementation skill)
4. **Verify** — Run targeted tests, then required repo checks (testing-and-verification skill)
5. **Document** — Update authoritative docs and changelog
6. **Review** — Independent review per project policy

### Implementation Status Tracking

Update `05_session.yaml` `implementation_status` at each phase:

| Status | When |
|--------|------|
| `PLANNING` | Plan created, not yet implementing |
| `IN_PROGRESS` | Active implementation |
| `BLOCKED` | Blocker identified (record in `blockers` field) |
| `COMPLETED` | All acceptance criteria verified |
| `PARTIALLY_COMPLETED` | Some criteria met, others deferred/blocked |
| `CANCELLED` | Implementation abandoned |

**Separate from brainstorming status.** `status` remains `CLOSED`.

### Blocker Handling

If implementation blocked:
1. Record blocker in `05_session.yaml` `implementation_blockers` array
2. Update `implementation_status: BLOCKED`
3. Report to user with resolution condition
4. Dashboard shows in "Implementation In Progress" section

---

## Scope Protection

**The command must NOT:**
- Silently change the prompt or add deferred ideas to scope
- Reinterpret REJECTED ideas as "maybe worth trying"
- Expand implementation beyond `prompt.md` §3 (Accepted Requirements)
- Ignore `prompt.md` §15 (Unresolved Decisions & Blockers)
- Proceed through BLOCKERS without owner approval

**If user requests scope change:** "That would expand beyond the brainstorming session's accepted decisions. Options:
1. Reopen the brainstorming session (`brainflow` → reopen) to discuss
2. Create a new brainstorming session for the additional scope
3. Proceed with current scope only"

---

## Completion

When implementation complete per `prompt.md` §18 (Definition of Done):

1. Update `05_session.yaml`: `implementation_status: COMPLETED`, `implementation_completed_at`
2. Update dashboard index
3. Present completion summary:

```text
┌─ IMPLEMENTATION COMPLETE ────────────────────────────────────────────────────┐
│ Session: BF-2026-11-25_intelligence — Intelligence Ecosystem                │
│ Prompt:  v1  │  Status: COMPLETED                                            │
│                                                                              │
│ DELIVERED:                                                                   │
│ ✓ All accepted requirements implemented                                     │
│ ✓ All acceptance criteria verified                                          │
│ ✓ No rejected/deferred ideas introduced                                     │
│ ✓ Documentation updated                                                     │
│ ✓ Independent review passed                                                 │
│                                                                              │
│ FILES CHANGED: [List]                                                        │
│ TEST EVIDENCE: [Commands & results]                                         │
│ LIMITATIONS: [Any from prompt §15 resolved or noted]                        │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────
```

---

## Safety & Boundaries

- **Never activate in existing conversation** — guardrail mandatory
- **Never implement ineligible sessions** — criteria are strict
- **Never modify `prompt.md`** during implementation — it's the contract
- **Follow project's AGENTS.md** — Brainflow doesn't override it
- **Preserve existing user changes** — don't overwrite unrelated work
- **Obtain approval** for destructive/external/production changes
- **Verify** — claim of completion ≠ verified completion

---

## Presentation

Follow `standards/response-presentation.md` and `standards/conversational-interaction.md`.
Open with the phase statement required above, then report what was actually written to the product — file paths and counts, not intentions.
Use `implementation-plan` template for planning output.
Use ASCII frames for handoff summary, progress snapshots, completion report.