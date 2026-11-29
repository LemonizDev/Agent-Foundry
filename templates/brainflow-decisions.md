---
id: brainflow-decisions
name: Brainflow Decision Ledger
type: template
version: 0.1.0
portability: adaptable
status: draft
---

# Brainflow Decision Ledger: [Session Title]

**Session ID:** [BF-YYYY-MM-DD_slug]
**Authoritative decision record** — this file is the single source of truth for decision status.

```text
╔══════════════════════════════════════════════════════════════════════════════╗
║ DECISION SUMMARY                                                            ║
╠══════════════════════════════════════════════════════════════════════════════╣
║ ACCEPTED: [N]  │  REJECTED: [N]  │  DEFERRED: [N]  │  OPEN: [N]             ║
║ PROVISIONAL: [N]  │  SUPERSEDED: [N]  │  TOTAL: [N]                          ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

## Decision Index

| ID | Name | Status | Discussion Ref | Last Updated |
|----|------|--------|----------------|--------------|
| BF-001 | [Name] | [STATUS] | §2.1 | [YYYY-MM-DD] |
| BF-002 | [Name] | [STATUS] | §2.1 | [YYYY-MM-DD] |
| BF-003 | [Name] | [STATUS] | §2.2 | [YYYY-MM-DD] |

---

## Detailed Decision Records

### BF-001 — [Decision Name]

- **Status:** [ACCEPTED | REJECTED | DEFERRED | OPEN | PROVISIONAL | SUPERSEDED]
- **Date:** [YYYY-MM-DD]
- **Decision Owner:** [User / Agent-assisted / Collaborative]
- **Description:** [Clear, standalone description of what was decided]
- **Rationale:** [Why this decision was made — the core reasoning]
- **Supporting Arguments:**
  - [Argument 1]
  - [Argument 2]
- **Counterarguments Considered:**
  - [Counterargument 1] — [Why it was not decisive]
  - [Counterargument 2] — [Why it was not decisive]
- **Dependencies:** [BF-XXX, BF-YYY, or "None"]
- **Open Questions:** [Any unresolved aspects, or "None"]
- **Related Ideas:** [BF-XXX, BF-YYY, or "None"]
- **Discussion Reference:** [Section in 01_brainstorm.md, e.g., "§2.1.3"]
- **Status History:**
  - [YYYY-MM-DD] OPEN → [NEW_STATUS] — [Reason for change]
  - [YYYY-MM-DD] [PREVIOUS] → [CURRENT] — [Reason for change]

---

### BF-002 — [Decision Name]

[Repeat structure for each decision]

---

## Decision Status Definitions

| Status | Meaning | Implementation Implication |
|--------|---------|----------------------------|
| **ACCEPTED** | Owner explicitly accepted into target direction | INCLUDED in implementation prompt |
| **REJECTED** | Owner explicitly rejected | EXCLUDED from implementation prompt; documented to prevent reintroduction |
| **DEFERRED** | Intentionally postponed for later | EXCLUDED from current implementation; preserved in backlog |
| **OPEN** | Under active discussion or needs decision | NOT in implementation prompt; blocks READY status if material |
| **PROVISIONAL** | Directionally accepted but conditional | INCLUDED in prompt WITH conditions noted; may block READY |
| **SUPERSEDED** | Replaced by later decision; history retained | EXCLUDED; superseding decision is authoritative |

---

## Status Change Log

*All material status changes recorded here for audit trail.*

| Date | Decision ID | Previous Status | New Status | Reason |
|------|-------------|-----------------|------------|--------|
| [YYYY-MM-DD] | BF-001 | OPEN | PROVISIONAL | [Reason] |
| [YYYY-MM-DD] | BF-001 | PROVISIONAL | ACCEPTED | [Reason] |

---

## Cross-Session Decision Links

*Decisions in other sessions that relate to or conflict with this session's decisions.*

| This Decision | Related Session | Related Decision | Relationship |
|---------------|-----------------|------------------|--------------|
| BF-001 | BF-2026-11-20_auth | BF-003 | [conflicts / depends_on / informs / duplicates] |

---

*Never silently rewrite a decision. Preserve history. If a decision changes, record the change here and in the decision's status history.*