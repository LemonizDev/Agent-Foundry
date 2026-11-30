---
id: brainflow
name: Brainflow — Structured Brainstorming
type: command
version: 0.1.0
portability: adaptable
status: draft
dependencies:
  - brainflow-skill
  - brainflow-workflow
  - response-presentation
  - conversational-interaction
  - brainflow-session-readme
  - brainflow-brainstorm
  - brainflow-decisions
  - brainflow-backlog
  - brainflow-handoff
  - brainflow-session-meta
aliases:
  - brainflow
  - brainstorm
  - continue brainstorm
  - resume brainstorm
  - start brainstorming
---

# Brainflow

## Invocation

`brainflow` — or any of: `brainstorm`, `continue brainstorm`, `resume brainstorm`, `start brainstorming`, `let's brainstorm [topic]`

## Purpose

Start a new structured brainstorming session or resume an existing one. Brainflow preserves decisions continuously, challenges assumptions, and produces implementation-ready prompts.

**Core Principle:** *Brainstorm freely. Preserve decisions rigorously. Implement deliberately.*

---

## New-Chat-Only Guardrail

**This command ONLY activates in a genuinely new conversation.**

| Situation | Behaviour |
|-----------|-----------|
| New chat: `brainflow` | Activate Brainflow entry |
| New chat: `let's brainstorm a trading architecture` | Start session selection/creation |
| New chat: `continue brainstorm` | Discover resumable sessions |
| New chat: `resume session BF-2026-001` | Load specific session |
| Existing conversation: `brainflow` | **Do not activate** — respond normally |
| Existing conversation: `continue brainstorm` | **Do not activate** — respond normally |

### Verification Protocol (Step 0 — resolve before any other action)

On any Brainflow trigger, resolve the new-chat boundary FIRST, before any searching, reading or other tool use:

1. **Fresh-conversation rule** (global agent instructions, "Context and session continuity"): this is a fresh chat only if the current user message is the first user message in the conversation. Your own earlier replies and tool calls never count as prior user messages; never infer freshness from transcript length or your own turns.
2. If the host exposes no conversation metadata and freshness is still undeterminable, ask exactly one question as your very first action: **"Is this a brand new chat?"** Do not self-adjudicate from the transcript. Treat the user's answer as authoritative.
3. Only if freshness is confirmed, proceed to Entry Behaviour. Otherwise do not activate: respond normally and point the user to opening a new chat.

Fail closed: if freshness cannot be confirmed, do not activate.

On hosts with native slash commands, the host may route the command directly and slash-command support is host-dependent; this model-level check is not authoritative for slash invocation.

---

## Entry Behaviour

### 1. New Session Creation

If user provides a topic or indicates starting fresh:

```
┌─ BRAINFLOW — NEW SESSION ──────────────────────────────────────
│ Topic: [user's topic or "to be defined"]
│ Action: Creating new brainstorming session
└────────────────────────────────────────────────────────────────
```

**Steps:**
1. Generate session ID: `BF-YYYY-MM-DD_slug` (slug from topic or "untitled")
2. Create session directory: `brainstorming/sessions/BF-YYYY-MM-DD_slug/`
3. Initialise all 7 session templates with metadata
4. Write `05_session.yaml` with `status: PLANNED`
5. Update dashboard index (`brainstorming/index.json`)
6. Begin topic framing (Skill §1)

### 2. Session Resumption

If user says "continue brainstorm", "resume", or similar without topic:

```
┌─ BRAINFLOW — RESUME SESSION ───────────────────────────────────
│ Action: Discovering saved sessions...
└────────────────────────────────────────────────────────────────
```

**Steps:**
1. Scan `brainstorming/sessions/*/05_session.yaml` for all sessions
2. Filter to resumable: `status` in [PLANNED, ACTIVE, PAUSED, CLOSURE_PENDING, REOPENED]
3. Present candidates (newest first):

```text
┌─ RESUMABLE SESSIONS ───────────────────────────────────────────
│ #  Session ID                    Title                    Status    Updated
│ 1  BF-2026-11-25_intelligence    Intelligence Ecosystem   ACTIVE    2026-11-25
│ 2  BF-2026-11-20_auth            Auth Architecture        PAUSED    2026-11-22
│ 3  BF-2026-11-18_api             API Design               CLOSED    2026-11-18
└────────────────────────────────────────────────────────────────
```

4. Ask user to select (number, session ID, or "new" for fresh session)
5. On selection: Load session via Resumption Flow (Workflow)

### 3. Topic-Based Discovery

If user provides topic: "let's brainstorm a trading architecture"

**Steps:**
1. Search existing sessions for topic overlap (tags, title, topic field)
2. Present any related sessions first:

```text
┌─ RELATED SESSIONS FOUND ───────────────────────────────────────
│ Your topic "trading architecture" may relate to:
│
│ 1. BF-2026-11-25_intelligence — Intelligence Ecosystem (ACTIVE)
│    Topic: "Design an intelligence ecosystem for automated trading"
│    5 accepted, 2 rejected, 3 deferred, 1 open
│
│ 2. BF-2026-11-20_auth — Auth Architecture (PAUSED)
│    Topic: "Authentication system for trading platform"
│    3 accepted, 1 rejected, 0 deferred, 2 open
│
│ Options:
│ A. Resume session 1
│ B. Resume session 2
│ C. Start NEW session for "trading architecture"
│ D. Search all sessions
└────────────────────────────────────────────────────────────────
```

3. **Do not merge sessions without explicit approval.**
4. User chooses: resume related, start new, or browse all.

---

## Topic Framing (First Interaction)

After session created/selected and loaded, begin framing **one question at a time**:

```text
DECISION 1 OF ~4 · TOPIC FRAMING

What is the core problem or opportunity we're brainstorming?

Recommended: State it as a problem to solve, not a solution to build.

Example: "We need a way to generate trading signals from multiple data sources
with varying latency and reliability" — not "Build a signal aggregator."

You can also describe:
- The desired outcome
- Key constraints
- What's explicitly out of scope
```

**Framing areas (covered sequentially):**
1. Problem / Opportunity
2. Desired Outcome
3. Constraints (hard vs. soft)
4. Explicit Non-Goals
5. Relevant Context / Existing Systems

**Do not use a questionnaire.** Ask one, wait, record, continue.

---

## Active Brainstorming

Once framing complete, the **Brainflow Skill** takes over:

- Explore problem space
- Generate meaningful ideas
- Challenge assumptions (intellectual sparring)
- Develop collaboratively
- Preserve decisions continuously (BF-001, BF-002...)
- Update artefacts at checkpoints
- Manage fatigue

**The user does NOT need to repeat `brainflow` for each turn.** The session remains active naturally.

---

## Session Control (During Active Brainstorming)

| User Input | Action |
|------------|--------|
| "pause" / "checkpoint" / "save" | Save checkpoint (update handoff, metadata), present summary |
| "close" / "wrap up" / "that's enough" / "final review" | Initiate Closure Procedure (Workflow) |
| "backlog" / "show backlog" | Display `03_backlog.md` |
| "decisions" / "show decisions" | Display `02_decisions.md` summary |
| "handoff" / "show handoff" | Display `04_handoff.md` |
| "status" | Show session status from `05_session.yaml` |

---

## Closure Procedure

When user initiates closure:

1. **Final Decision Review** — Walk through all BF-XXX, confirm/correct statuses (one at a time)
2. **Final Synthesis** — Generate coherent summary of accepted direction
3. **Closure Approval** — Present summary, ask for confirmation
4. **On Approval:**
   - Generate `prompt.md` (Skill: Prompt Generation)
   - Update `05_session.yaml`: `status: CLOSED`, `prompt_version`, `prompt_readiness`
   - Update dashboard index
   - Present closure confirmation with prompt location

---

## Output

| Outcome | Description |
|---------|-------------|
| New session created | Session directory, all templates initialised, index updated |
| Session resumed | Handoff loaded, context restored, ready to continue |
| Topic-framed | Framing complete, active brainstorming begins |
| Checkpoint saved | Handoff + metadata updated, summary presented |
| Session closed | All artefacts finalised, `prompt.md` generated, index updated |
| Session reopened | Closed session → ACTIVE, reopening recorded |

---

## Safety & Boundaries

- **Never activate in existing conversation** — guardrail is mandatory
- **Never merge sessions** without explicit user approval
- **Never silently rewrite decisions** — preserve history
- **Do not store secrets/credentials** in session artefacts
- **Fail closed** if new-chat verification cannot be established
- **Preserve user-authored changes** to session files

---

## Presentation

Follow `standards/response-presentation.md` and `standards/conversational-interaction.md`.
Use `brainflow-session-readme`, `brainflow-handoff` templates for structured output.
Show ASCII frames for session summaries, decision tables, and status snapshots.