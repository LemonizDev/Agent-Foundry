---
id: brainflow-backlog
name: Brainflow Backlog
type: template
version: 0.1.0
portability: adaptable
status: draft
---

# Brainflow Backlog: [Session Title]

**Session ID:** [BF-YYYY-MM-DD_slug]
**Purpose:** Preserve ideas, questions, and opportunities that are not yet decided or intentionally deferred.

```text
╔══════════════════════════════════════════════════════════════════════════════╗
║ BACKLOG SUMMARY                                                             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║ DEFERRED IDEAS: [N]  │  OPEN DISCUSSIONS: [N]  │  CROSS-SESSION: [N]        ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

## 1. Deferred Ideas

*Ideas the owner explicitly chose to postpone. Not rejected — preserved for future consideration.*

| ID | Name | Description | Why Deferred | Dependencies | Potential Session |
|----|------|-------------|--------------|--------------|-------------------|
| BF-004 | [Name] | [Description] | [Reason: e.g., "Out of current scope", "Needs research", "Post-MVP"] | [BF-XXX or external] | [Current / Future / Specific] |

---

## 2. Open Discussions

*Topics that need further exploration or a decision but haven't reached closure.*

| ID | Topic | Current State | What's Needed | Blocking Decisions |
|----|-------|---------------|---------------|-------------------|
| BF-007 | [Topic] | [e.g., "Explored 2 options, no preference yet"] | [e.g., "Owner decision on trade-off X", "Technical spike on Y"] | [BF-XXX or "None"] |

---

## 3. Unresolved Questions

*Specific questions that must be answered before certain decisions can be made.*

| ID | Question | Context | Related Decisions | Owner |
|----|----------|---------|-------------------|-------|
| Q-001 | [Question] | [Why it matters] | [BF-XXX] | [User / Agent / External] |

---

## 4. Cross-Session Opportunities

*Ideas or connections identified that relate to other brainstorming sessions.*

| This Session Idea | Other Session | Other Session Idea | Opportunity Type |
|-------------------|---------------|-------------------|------------------|
| [BF-XXX: Name] | [BF-YYYY-MM-DD_slug] | [BF-YYY: Name] | [duplicate / dependency / conflict / synergy / extension] |

---

## 5. Ideas Requiring Additional Research

*Items that need investigation before they can be properly evaluated.*

| ID | Topic | Research Needed | Potential Impact | Priority |
|----|-------|-----------------|------------------|----------|
| R-001 | [Topic] | [What to investigate] | [High/Med/Low if true] | [High/Med/Low] |

---

## 6. Explicitly Excluded (Non-Goals)

*Items discussed and explicitly confirmed as OUT OF SCOPE for this session and its implementation.*

| ID | Item | Reason for Exclusion | Related Decisions |
|----|------|----------------------|-------------------|
| NG-001 | [Item] | [Why it's not in scope] | [BF-XXX] |

---

## 7. Backlog Hygiene Notes

*For the agent: periodic review triggers.*

- **Stale open discussions:** [List any OPEN items unchanged for >2 weeks]
- **Duplicate deferred ideas:** [Any DEFERRED items that overlap with each other or other sessions]
- **Resolved elsewhere:** [Items that were decided in another session]
- **Dependencies changed:** [Items where a dependency decision has changed]
- **Ready for closure:** [Sessions where all OPEN items are actually resolved]

*Do not automatically delete or promote backlog items. Flag for owner attention during session review or dashboard view.*