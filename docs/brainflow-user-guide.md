# Brainflow User Guide

**Structured Brainstorming, Decision Preservation, and Implementation Handoff for AI Coding Agents**

---

## Quick Start

| Goal | Command (in a NEW chat) |
|------|-------------------------|
| Start a new brainstorm | `brainflow` or `brainstorm` or `let's brainstorm [topic]` |
| Resume previous session | `continue brainstorm` or `resume brainstorm` |
| View all sessions | `show brainstorms` or `brainflow dashboard` |
| Implement a closed session | `implement brainstorm` or `implement latest brainstorm` |
| Implement specific session | `implement session BF-XXXX` |

> **Critical:** All Brainflow entry commands (`brainflow`, `brainflow-dashboard`, `implement-brainstorm`) **only work in a genuinely new conversation**. They will not activate in an existing chat. This prevents context contamination.

---

## 1. Starting a New Brainstorm

### In a fresh chat:
```
brainflow
```
Or with a topic:
```
let's brainstorm a trading architecture
brainstorm API design for our platform
```

### What happens:
1. **New-chat verification** — You'll be asked to confirm this is a brand new conversation
2. **Session creation** — A new session directory is created: `brainstorming/sessions/BF-YYYY-MM-DD_slug/`
3. **Topic framing** — One question at a time to establish:
   - What problem are we solving?
   - What outcome do we want?
   - What constraints matter?
   - What's explicitly out of scope?
4. **Active brainstorming begins** — The agent becomes your intellectual sparring partner

---

## 2. The Brainstorming Experience

The agent **does not just agree with you**. It acts as an intellectual sparring partner:

| Behaviour | What to Expect |
|-----------|----------------|
| **Explores the problem space** | Understands your underlying objective, not just your literal suggestion |
| **Generates meaningful ideas** | Direct solutions, alternatives, architectural improvements, hidden dependencies |
| **Challenges assumptions** | Identifies weak reasoning, exposes unsupported assumptions, presents counterarguments |
| **Develops collaboratively** | Explains concepts, discusses trade-offs, connects ideas, preserves your decisions |
| **Manages fatigue** | Doesn't force every tangent; lets you pause with full context preservation |

### Decision Preservation (Continuous)

Every significant idea gets a stable ID: `BF-001`, `BF-002`, `BF-003`...

Decisions are **continuously updated** in the session's decision ledger (`02_decisions.md`), not just at the end.

**Decision Statuses (exact meanings):**

| Status | Meaning | In Implementation Prompt? |
|--------|---------|---------------------------|
| **ACCEPTED** | You explicitly accepted it | ✅ YES |
| **REJECTED** | You explicitly rejected it | ❌ NO (documented as exclusion) |
| **DEFERRED** | Intentionally postponed | ❌ NO (preserved in backlog) |
| **OPEN** | Still under discussion | ❌ NO (blocks READY if material) |
| **PROVISIONAL** | Accepted conditionally | ✅ YES (with conditions noted) |
| **SUPERSEDED** | Replaced by later decision | ❌ NO (history retained) |

> **Never** silently rewrites decisions. History is preserved.

---

## 3. During Brainstorming — Session Controls

| You Say | Agent Does |
|---------|------------|
| `pause` / `checkpoint` / `save` | Saves checkpoint: updates handoff + metadata, shows summary |
| `close` / `wrap up` / `that's enough` | Starts **closure procedure** (see below) |
| `backlog` / `show backlog` | Shows deferred ideas, open questions, cross-session links |
| `decisions` / `show decisions` | Shows decision ledger summary |
| `handoff` / `show handoff` | Shows resumption context for new chats |
| `status` | Shows current session status from metadata |

**You don't repeat `brainflow`** — the session stays active naturally.

---

## 4. Closing a Session

When you say "close", "wrap up", or "let's finalise":

### Closure Procedure:
1. **Final Decision Review** — Agent walks through ALL decisions (BF-001, BF-002...), you confirm/correct each status
2. **Final Synthesis** — Agent produces coherent summary of accepted direction
3. **Closure Approval** — You review and approve the classification
4. **Prompt Generation** — Agent creates `prompt.md` (implementation-ready brief)
5. **Session Marked CLOSED** — All artefacts finalised, dashboard updated

### Prompt Readiness:
| State | Meaning |
|-------|---------|
| **READY** | Complete, actionable, all material decisions resolved |
| **NEEDS_OWNER_INPUT** | Minor ambiguities need clarification |
| **NOT_READY** | Material decisions still OPEN — cannot implement yet |

---

## 5. Resuming a Session (New Chat)

In a **fresh chat**:
```
continue brainstorm
```
Or:
```
resume brainstorm
brainflow
```

### What happens:
1. New-chat verification
2. Agent discovers all saved sessions
3. Presents candidates (newest first, with status)
4. You select by number, session ID, or "new"
5. Agent loads: README → Handoff → Decisions → Backlog → Brainstorm
6. **Resumes from exactly where you stopped** — no restart, no reopening accepted decisions

---

## 6. Viewing All Sessions — Dashboard

In a **fresh chat**:
```
show brainstorms
brainflow dashboard
```

### Dashboard Shows:

| Section | Contents |
|---------|----------|
| **Metrics** | Total sessions, decisions, implementation counts |
| **A. Active** | Currently brainstorming sessions |
| **B. Paused** | Sessions awaiting continuation |
| **C. Ready for Implementation** | CLOSED sessions with READY prompts |
| **D. Implementation In Progress** | Sessions being implemented (separate lifecycle) |
| **E. Open Discussions** | Unresolved items across ALL sessions |
| **F. Deferred Ideas** | Postponed ideas across ALL sessions |
| **G. Recently Closed** | Last 30 days of completed brainstorms |
| **H. Superseded/Archived** | Historical reference only |

All data from persistent metadata — **never fabricated**.

---

## 7. Implementing a Brainstorm

In a **fresh chat**:
```
implement brainstorm
implement latest brainstorm
implement session BF-2026-11-25_intelligence
```

### Eligibility (Strict):
- Session must be **CLOSED**
- Prompt must be **READY** (not NEEDS_OWNER_INPUT, NOT_READY, SUPERSEDED)
- Implementation not already COMPLETED/CANCELLED

### Resolution:
| Command | Resolves |
|---------|----------|
| `implement brainstorm` | Shows eligible sessions, you select |
| `implement latest brainstorm` | Newest eligible by timestamp |
| `implement session BF-XXXX` | Exact session (validates eligibility) |

### Handoff Loaded:
1. `prompt.md` — **The implementation contract**
2. `00_README.md` — Session overview
3. `02_decisions.md` — Authoritative decision ledger
4. `04_handoff.md` — Context
5. `supporting/*` — Any additional artefacts

### Implementation:
- Follows `prompt.md` **exactly** — it's the contract
- Uses **your project's** AGENTS.md, delegation policy, standards
- Brainflow **does not override** your project's workflow
- Implementation status tracked separately: `NOT_STARTED → PLANNING → IN_PROGRESS → BLOCKED → COMPLETED`

### Scope Protection:
- **Rejected ideas** — explicitly excluded, documented to prevent reintroduction
- **Deferred ideas** — explicitly out of scope for this implementation
- **Unresolved decisions** — flagged as blockers in prompt; implementation pauses at them

---

## 8. Session Directory Structure

```
brainstorming/
├── index.json                    # Dashboard index (auto-rebuildable)
└── sessions/
    └── BF-2026-11-25_intelligence-ecosystem/
        ├── 00_README.md          # Session overview, links, counts
        ├── 01_brainstorm.md      # Discussion record (reasoning, not transcript)
        ├── 02_decisions.md       # Authoritative decision ledger
        ├── 03_backlog.md         # Deferred, open, cross-session
        ├── 04_handoff.md         # Resumption context for new chats
        ├── 05_session.yaml       # Machine-readable metadata
        ├── prompt.md             # Implementation prompt (generated at closure)
        └── supporting/           # Optional additional artefacts
```

---

## 9. Reopening a Closed Session

In a **fresh chat**:
```
brainflow
→ Select the CLOSED session
→ Agent asks: "This session is CLOSED. Reopen for more brainstorming?"
```

If you confirm:
- Session status → `REOPENED` → `ACTIVE`
- Reopening recorded in history
- You continue brainstorming (can change decisions, generate new prompt version)
- Previous `prompt.md` preserved as `history/prompt-v1.md`

---

## 10. Superseding a Session

When a new session intentionally replaces an old one:
- New session's metadata: `supersedes: "BF-OLD_SESSION"`
- Old session's metadata: `superseded_by: "BF-NEW_SESSION"`, `status: SUPERSEDED`
- Both preserved; old session moves to "Superseded" dashboard section

---

## 11. Exporting a Session

```
export brainflow BF-XXXX
```
Packages the session directory as ZIP (preserving internal structure).
If host lacks archive tool: reports limitation, keeps canonical directory.

---

## 12. Host Compatibility & Limitations

| Capability | Kilo | OpenCode | Other Hosts |
|------------|------|----------|-------------|
| Command files | `.kilo/command/` | `.opencode/commands/` | Documented conventions |
| Skill loading | ✅ Verified | ⚠️ Unverified | Host-dependent |
| New-chat detection | Best effort | Best effort | **Not guaranteed** |
| File I/O | ✅ | ✅ | Host-dependent |

### New-Chat Guardrail Honesty

**No host reliably exposes "this is a new conversation" to the agent.**

Brainflow uses **fail-closed verification** as step 0, before any tool use:
1. Apply the fresh-conversation rule: a conversation is fresh only if the current user message is the first user message; the agent's own earlier turns never count; never infer freshness from transcript length
2. If freshness is still undeterminable, **ask exactly one question** — "Is this a brand new chat?" — as the very first action, and treat the answer as authoritative
3. **Refuse activation** if freshness is not confirmed

This is honest about limitations while maintaining the user-facing guarantee.

---

## 13. Common Workflows

### Architecture Design
```
NEW CHAT: brainflow
→ "Let's design the event-driven core for our trading platform"
→ Brainstorm with sparring partner
→ Close → prompt.md generated
NEW CHAT: implement latest brainstorm
→ Implementation begins
```

### Product Strategy
```
NEW CHAT: brainstorm
→ "Should we build a marketplace or SaaS platform?"
→ Explore, challenge, decide
→ Close → prompt.md (strategy brief)
NEW CHAT: implement brainstorm
→ (Implementation = execution tasks, not code)
```

### Technical Spike / Research
```
NEW CHAT: let's brainstorm the best approach for real-time data sync
→ Research, compare alternatives, document trade-offs
→ Close → prompt.md (research findings + recommendation)
```

### Cross-Session Continuity
```
Session 1: Authentication architecture (CLOSED)
Session 2: API design (ACTIVE) → references Session 1 decisions
Dashboard: Shows cross-session links, deferred ideas from Session 1 now relevant
```

---

## 14. Troubleshooting

| Issue | Resolution |
|-------|------------|
| "Brainflow not activating" | Ensure you're in a **brand new chat**; confirm when asked |
| "Session not found" | Check `brainstorming/sessions/` exists; run dashboard to see all |
| "Prompt not READY" | Session has OPEN material decisions; reopen or close properly |
| "Metadata corrupted" | Agent can rebuild index from session files; no data lost |
| "Can't implement" | Session not CLOSED, or prompt not READY — check dashboard |
| "Lost context on resume" | Handoff (`04_handoff.md`) should restore everything; report if not |

---

## 15. Principles & Philosophy

> **Brainstorm freely. Preserve decisions rigorously. Implement deliberately.**

- **Not a transcript saver** — preserves reasoning, not chat history
- **Not a yes-man** — challenges you to think better
- **Not a scope creeper** — rejected/deferred ideas explicitly protected
- **Not a dashboard app** — chat-native Markdown, portable across hosts
- **Not a session replacement** — complements `/done`, doesn't replace it
- **Project-agnostic** — works for software, business, research, personal projects

---

## 16. Integration with Agent Foundry

| Foundry Resource | Brainflow Uses |
|------------------|----------------|
| `decision-making` standard | Decision review procedure |
| `conversational-interaction` | One-question-at-a-time framing |
| `response-presentation` | Structured output formatting |
| `session-learning` skill | Decision extraction patterns |
| `session-handoff` template | Resumption context structure |
| `implementation-planning` | Prompt structure & planning |
| `decision-register` template | Decision ledger format (extended) |

Brainflow is a **specialised workflow** built on Foundry's existing primitives — not a replacement for them.