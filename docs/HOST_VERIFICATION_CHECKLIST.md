# Host Verification Checklist

Per-host verification evidence for Agent Foundry's documented capabilities. Agent Foundry has no runtime of its own; "verification" means exercising the documented conversational flows in the actual host version and recording the result. Do not claim a host capability that has not been tested in that host version.

## Verification method

For each host, run the documented Foundry flows end to end in the host's current version and record: host name and version, date, flows exercised, result (pass/fail/partial), and notes. A flow that the host does not expose natively must be recorded as unsupported, not silently skipped.

## Hosts

### Kilo — active host (verified)

- Status: **verified** (this project is developed and managed under Kilo; the command adapters in `.kilo/command/` are in active use).
- Verified flows: conversational management, settings inspection, installation, update, removal, resource discovery, `/done` curation, `/progress-report`.
- Command adapter location: `.kilo/command/`.
- Evidence: daily project operation under Kilo; no runtime defect recorded.

### OpenCode — owner-reported, not runtime-verified

- Status: **not runtime-verified**. The adapter in `.opencode/commands/` is provided and maintained by the owner but has not been exercised by this project's maintainers in an OpenCode session.
- Required before claiming support: install Foundry into a test project under OpenCode, run the management, curation and progress-report flows, and record results here.
- Command adapter location: `.opencode/commands/`.

## Capability matrix

| Capability | Kilo | OpenCode |
|---|---|---|
| Conversational management | verified | not tested |
| Settings inspection/change | verified | not tested |
| Installation (BOOTSTRAP) | verified | not tested |
| Update/removal | verified | not tested |
| Resource discovery | verified | not tested |
| `/done` curation | verified | not tested |
| `/progress-report` | verified | not tested |
| Native slash commands | host-dependent | host-dependent |

## Updating this document

Re-run verification when a host releases a new version that changes command or tool behaviour, and append a dated entry rather than overwriting history.
