---
id: g-assist-mcp-skill
name: Display and GPU Setting Changes
type: skill
version: 0.1.0
portability: adaptable
status: draft
---
# Display and GPU Setting Changes

## Purpose

Check or change a display or GPU setting on this machine through the tools that reach it — resolution, refresh rate, V-Sync, G-SYNC, brightness, colour or a performance mode — and confirm the change took effect. Use when the current value is unknown, a setting is wrong, or a change was requested.

## Application

- The current value of a display or GPU setting is needed before deciding anything.
- A setting does not match what was asked for.
- A change is requested and must be confirmed, not assumed.

## Rules

### Read the current value first

Every change starts by reading the setting as it is, and reporting that value. A change made against an assumed starting state cannot be undone or attributed.

### Change the narrowest setting

Only the setting named in the request is changed; every other setting is left as it was. A change that also resets related settings causes effects the requester did not ask for.

### Confirm the setting exists before applying it

The tool reports which settings it can read and write. A setting the host does not support is reported as unsupported, not approximated through a neighbouring setting.

### Read back and report the result

After applying, the setting is read again and the new value is reported alongside the old one. A call that returned without error is not evidence that the setting changed.

### Refuse when the effect cannot be confirmed

If the setting cannot be read back, or the tool cannot reach the hardware, the change is not reported as done. An unverifiable change is reported as unverified, because the next person will rely on it.

## Provenance

- Upstream concept: `NVIDIA/skills` at `593f3338948442f15d74a23dd87b9367bdc0531d`, `skills/g-assist-mcp-skill/SKILL.md`
- Licence: Apache-2.0 (`skills`)
- Adaptation: rewrite — re-authored for Foundry's instruction-only model; the upstream procedure is not copied and no machinery it assumes is introduced
- What was re-authored: the vendor product's name, installation, prerequisites, examples and troubleshooting were removed; the settings are named generically and no connector or model is required.
- Drop log: `docs/SOURCING_ADAPTATIONS.md`
- Evidence: `rewritten-unverified` — not yet used on a real task
- Registry entry: `g-assist-mcp-skill`
