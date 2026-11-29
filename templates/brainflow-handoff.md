---
id: brainflow-handoff
name: Brainflow Session Handoff
type: template
version: 0.1.0
portability: adaptable
status: draft
---

# Brainflow Session Handoff: [Session Title]

**Session ID:** [BF-YYYY-MM-DD_slug]
**Prepared:** [YYYY-MM-DDTHH:MM:SSZ]
**For:** Resumption in a new chat

```text
┌─ BRAINFLOW HANDOFF ────────────────────────────────────────────
│ Session: [BF-YYYY-MM-DD_slug] — [Title]
│ Status:  [ACTIVE | PAUSED | CLOSURE_PENDING]
│ Checkpoint: [Description of where discussion stopped]
│ State:  READY TO RESUME
└────────────────────────────────────────────────────────────────
```

---

## 1. Session Identity

| Field | Value |
|-------|-------|
| Session ID | [BF-YYYY-MM-DD_slug] |
| Title | [Session Title] |
| Topic | [One-line topic] |
| Objective | [What we're trying to achieve] |
| Current Status | [ACTIVE / PAUSED / CLOSURE_PENDING] |
| Last Active | [YYYY-MM-DDTHH:MM:SSZ] |

---

## 2. Current Understanding

*Concise summary of where the brainstorming stands — what's been explored, what's agreed, what's open.*

### 2.1 Problem & Objective (Refined)
[Current best understanding of the problem and desired outcome, evolved from initial framing]

### 2.2 Key Constraints (Confirmed)
- [Constraint 1]
- [Constraint 2]

### 2.3 Accepted Direction (High-Level)
- [Direction 1] — [Decision IDs: BF-XXX, BF-YYY]
- [Direction 2] — [Decision IDs: BF-XXX]

---

## 3. Decision Status Snapshot

| Category | Decisions | Count |
|----------|-----------|-------|
| ACCEPTED | [BF-001, BF-003, BF-005] | [N] |
| REJECTED | [BF-002, BF-004] | [N] |
| DEFERRED | [BF-006, BF-008] | [N] |
| OPEN | [BF-007, BF-009] | [N] |
| PROVISIONAL | [BF-010] | [N] |

*Full details in `02_decisions.md`. This is a snapshot for quick orientation.*

---

## 4. Major Conclusions

*Synthesised insights from the discussion so far.*

1. **[Conclusion 1]** — [Supporting decision IDs]
2. **[Conclusion 2]** — [Supporting decision IDs]
3. **[Conclusion 3]** — [Supporting decision IDs]

---

## 5. Important Constraints & Dependencies

| Constraint / Dependency | Source | Impact |
|-------------------------|--------|--------|
| [e.g., "Must use existing auth system"] | [BF-001 / User statement / External] | [How it shapes options] |

---

## 6. Open Discussions & Next Steps

### 6.1 Last Discussion Point
**Section:** [e.g., "§2.3 — Risk Management Approach"]
**Idea:** [BF-XXX: Name]
**State:** [e.g., "Explored two approaches; user leaning toward A but wants to understand B's operational cost better"]

### 6.2 Recommended Next Discussion
[What would be the most productive next topic to explore]

### 6.3 Owner's Stated Priority
[What the user said matters most right now]

---

## 7. Files to Load Before Resumption

**Required (load in order):**
1. `00_README.md` — Session overview
2. `04_handoff.md` — This file
3. `02_decisions.md` — Authoritative decision ledger
4. `03_backlog.md` — Deferred ideas and open questions

**Contextual (load as needed):**
5. `01_brainstorm.md` — Full discussion record (reference specific sections)
6. `05_session.yaml` — Machine metadata
7. `supporting/` — Any additional artefacts

---

## 8. Resumption Instructions for Agent

1. **Verify new chat:** Confirm this is a genuinely new conversation (Brainflow entry commands are new-chat-only)
2. **Load required files** in the order above
3. **Present the handoff** to the user — summarise where we stopped
4. **Do not restart** the brainstorming from zero
5. **Do not reopen** ACCEPTED decisions unless user explicitly asks
6. **Resume from** the last discussion point (§6.1) or the recommended next step (§6.2)
7. **Update `05_session.yaml`** `updated_at` and `status` → `ACTIVE`

---

## 9. Recovery Notes

*Last verified checkpoint, environment context, work that must not be overwritten.*

- **Last verified state:** [Description of what was solidified]
- **Environment:** [Any relevant context — project, repo state, tool versions]
- **Must not overwrite:** [Any user-authored changes or external work]

---

*This handoff must be self-contained enough to recover the discussion without relying on the previous chat. Update it at every checkpoint and before any pause/closure.*