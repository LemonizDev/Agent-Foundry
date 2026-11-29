---
id: brainflow-prompt
name: Brainflow Implementation Prompt
type: template
version: 0.1.0
portability: adaptable
status: draft
---

# Implementation Prompt: [Session Title]

**Source Session:** [BF-YYYY-MM-DD_slug]
**Prompt Version:** [N]
**Generated:** [YYYY-MM-DDTHH:MM:SSZ]
**Readiness:** [READY | NEEDS_OWNER_INPUT]

```text
┌─ IMPLEMENTATION PROMPT ────────────────────────────────────────
│ Session: [BF-YYYY-MM-DD_slug] — [Title]
│ Version: [N]  │  Readiness: [READY | NEEDS_OWNER_INPUT]
│ Status:  This prompt is [AUTHORITATIVE / SUPERSEDED by v[N+1]]
└────────────────────────────────────────────────────────────────
```

> **IMPORTANT:** This prompt is generated from the Brainflow session's **accepted decisions only**. Rejected and deferred ideas are explicitly excluded. Do not expand scope into deferred or rejected territory without a new brainstorming session.

---

## 1. Mission & Objective

**Mission:** [One-sentence mission statement derived from the session objective]

**Objective:** [Detailed desired outcome — what specifically should exist/change after implementation]

**Non-Goals (Explicit Exclusions):**
- [From session backlog NG-XXX items]
- [Rejected approaches that must not be reintroduced]

---

## 2. Project Context

**Project:** [Project name / repository]
**Relevant Existing Systems:**
- [System 1] — [How it constrains or informs implementation]
- [System 2] — [How it constrains or informs implementation]

**Required Initial Discovery:**
Before implementing, inspect:
- [ ] [Specific file/directory/component to understand first]
- [ ] [Existing patterns/conventions to follow]
- [ ] [Current architecture boundaries]

---

## 3. Accepted Requirements

*Derived from ACCEPTED decisions in the session. Each requirement traces to a decision ID.*

| Req ID | Decision | Requirement | Priority |
|--------|----------|-------------|----------|
| REQ-001 | BF-001 | [Requirement description] | [High/Med/Low] |
| REQ-002 | BF-003 | [Requirement description] | [High/Med/Low] |

---

## 4. Rejected Approaches (Do Not Reintroduce)

*Documented to prevent scope creep and repeated discussion.*

| Decision | Approach | Why Rejected |
|----------|----------|--------------|
| BF-002 | [Approach name] | [Reason] |
| BF-004 | [Approach name] | [Reason] |

---

## 5. Deferred Ideas (Explicitly Out of Scope)

*Preserved for future work. Not part of this implementation.*

| Decision | Idea | Why Deferred | Future Trigger |
|----------|------|--------------|----------------|
| BF-006 | [Idea name] | [Reason] | [When to reconsider] |

---

## 6. Existing Architecture & Constraints

**Current Architecture Summary:** [Brief description of relevant existing structure]

**Hard Constraints (From Session):**
- [Constraint 1] — [Source: BF-XXX or external]
- [Constraint 2] — [Source: BF-XXX or external]

**Compatibility Requirements:**
- [Must maintain compatibility with X]
- [Must not break Y]

---

## 7. Target Architecture / Intended Outcome

**High-Level Design:** [Description of the accepted architectural direction]

**Component Responsibilities:**

| Component | Responsibility | Decision Ref |
|-----------|----------------|--------------|
| [Component A] | [What it does] | [BF-XXX] |
| [Component B] | [What it does] | [BF-YYY] |

**Data Flows & Interfaces:** [Key interactions between components]

**Failure Modes & Error Handling:** [Accepted approach to failures]

---

## 8. Technical Design Requirements

### 8.1 [Subsystem / Area 1]

**Accepted Approach:** [From BF-XXX]
**Key Decisions:**
- [Decision 1] — BF-XXX
- [Decision 2] — BF-YYY

**Implementation Notes:**
- [Specific technical guidance from discussion]
- [Patterns to follow / avoid]

### 8.2 [Subsystem / Area 2]

[Repeat as needed]

---

## 9. Dependencies & Sequencing

| Dependency | Type | Status | Decision Ref |
|------------|------|--------|--------------|
| [External lib / Internal module / Infrastructure] | [Required / Optional] | [Available / Needs Setup / Blocked] | [BF-XXX] |

**Implementation Sequence:**
1. [Step 1] — [Prerequisites: none / Step 0]
2. [Step 2] — [Prerequisites: Step 1]
3. [Step 3] — [Prerequisites: Step 1]

---

## 10. Delegation Requirements

*If this implementation requires multi-agent work, define assignments here.*

| Workstream | Scope | Owner | Acceptance Criteria |
|------------|-------|-------|---------------------|
| [Workstream A] | [Bounded scope] | [Lead / Delegated] | [Criteria] |

---

## 11. Implementation Workflow

*Follow the project's AGENTS.md, delegation policy, and engineering standards. Brainflow does not override them.*

**Suggested Approach:**
1. **Discover** — Inspect existing code, patterns, tests
2. **Plan** — Create implementation plan with acceptance criteria (use `implementation-plan` template)
3. **Implement** — Small slices, incremental verification
4. **Verify** — Run targeted tests, then required repo checks
5. **Document** — Update authoritative docs and changelog
6. **Review** — Independent review per project policy

---

## 12. Documentation Integration

**Authoritative Files to Update:**
- [File 1] — [What to update]
- [File 2] — [What to update]

**New Documentation Needed:**
- [Document 1] — [Purpose]

---

## 13. Testing & Verification

### 13.1 Acceptance Criteria (from Session)

| Criterion | Verification Method | Decision Ref |
|-----------|---------------------|--------------|
| [Observable behaviour] | [Test command / Manual check / Review] | [BF-XXX] |

### 13.2 Required Tests

- [ ] Unit tests for [component]
- [ ] Integration tests for [flow]
- [ ] Edge cases: [specific scenarios]

### 13.3 Verification Commands

```bash
# Run after implementation
[command 1]
[command 2]
```

---

## 14. Security & Governance

**Security Considerations:** [From session discussion or project policy]

**Approval Boundaries:**
- [What requires owner approval before merging]
- [What can be auto-merged after verification]

**Secrets & Sensitive Data:** [How to handle — reference project policy]

---

## 15. Unresolved Decisions & Blockers

*The following decisions remain OPEN or PROVISIONAL and BLOCK implementation readiness.*

| Decision | Status | What's Needed | Blocks |
|----------|--------|---------------|--------|
| BF-007 | OPEN | [Owner decision / Technical spike] | [REQ-003, REQ-004] |
| BF-010 | PROVISIONAL | [Condition: e.g., "Performance benchmark passes"] | [REQ-005] |

**If READY:** This section is empty or contains only "None — all material decisions resolved."

**If NEEDS_OWNER_INPUT:** Implementation must not proceed through blocked items.

---

## 16. Required Deliverables

- [ ] [Deliverable 1: e.g., "Working implementation in `src/feature/`"]
- [ ] [Deliverable 2: e.g., "Tests passing in CI"]
- [ ] [Deliverable 3: e.g., "Documentation updated in `docs/`"]
- [ ] [Deliverable 4: e.g., "Changelog entry"]

---

## 17. Execution Restrictions

- Do not modify unrelated systems
- Do not introduce dependencies without rationale
- Do not make destructive/external/production changes without approval
- Preserve existing user changes and conventions
- Follow project's AGENTS.md and engineering standards
- **Do not expand scope into DEFERRED or REJECTED ideas**

---

## 18. Definition of Done

Implementation is complete when:
- [ ] All ACCEPTED requirements implemented and verified
- [ ] All acceptance criteria PASS with evidence
- [ ] No REJECTED approaches reintroduced
- [ ] No DEFERRED ideas implemented (unless separately approved)
- [ ] Authoritative documentation updated
- [ ] Changelog updated
- [ ] Independent review passed (if required by project policy)
- [ ] No unresolved BLOCKERS from §15

---

## 19. Prompt Version History

| Version | Date | Changed By | Reason |
|---------|------|------------|--------|
| 1 | [YYYY-MM-DD] | Brainflow closure | Initial generation |
| 2 | [YYYY-MM-DD] | [Session reopening] | [Why regenerated: e.g., "BF-003 changed from PROVISIONAL to ACCEPTED"] |

*Previous versions preserved in `history/prompt-v{N}.md` within the session directory.*