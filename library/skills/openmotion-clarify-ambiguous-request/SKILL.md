---
name: openmotion-clarify-ambiguous-request
description: When a game-dev request is ambiguous or open to several readings, narrow it down with the code and docs first, then ask specific confirmation questions instead of implementing or guessing. Use when the target (file, scene/level, system) is unspecified, the scope is unclear, implementation choices lead to different results, the request depends on something the project lists as undecided, or the instruction is abstract ("fix this", "clean this up", "make it better").
---

# Clarify an ambiguous request

## When it applies

Follow this skill before changing code if any of these hold:

- A pointer with no target: "fix this", "make it better", "tidy this up".
- A target but no scope: which scene/level, folder or script, and how far to go.
- Implementation choices diverge and change the result: storage location, naming, UI approach, whether something is networked.
- The request depends on a project decision that is still open (for example networking library, platform services, save format, supported player counts, camera model, voice chat).
- The change could affect other code, docs or parallel work and the scope is uncertain.

It does **not** apply when the request is concrete and its target and scope are clear, or when the project's own rules already decide the answer (agent instructions such as `AGENTS.md` or `CLAUDE.md`, contributing docs, lint or guardrail config). Then just do it. Do not ask every time.

## Inputs

- The user's request and the open workspace.
- The project's rule files, if any (`AGENTS.md`, `CLAUDE.md`, `docs/`, engine project manifests). If none exist, treat every project-level choice as undecided.
- Optional: how comfortable the user is with code. If they say they cannot read code, phrase options in terms of what the player or the user will see, and keep each option to one plain sentence.

## Steps

1. **Do not fill gaps with guesses.** Never settle an undecided value with a plausible default and carry on. Leave it undecided and report the options and their impact.
2. **Narrow it with code and docs first.** Do not ask what reading can confirm. Leave only the points only the user can decide.
3. **Offer choices, not open questions.** Give 2-4 alternatives with the evidence you found. Mark the recommended one first with "(recommended)". Use the agent's question tool when available, otherwise a short numbered list. For a choice between UI mockups or image-based assets, use `openmotion-decision-picker`. When there is a real technical trade-off, analyze it first with `openmotion-present-alternatives`.
4. **Ask only what execution needs.** Bundle independent decisions into one round; ask dependent questions in sequence.
5. **Apply the answer and proceed.** Do not ask the same thing again.

## Example

```
User: "Make player movement"

x  Immediately write rigid-body movement plus network sync on your own
ok Check first: existing scripts, input action assets, whether networking is installed
   -> follow what the project rules already decide (folders, modules, logging, banned APIs) without asking
   -> ask only where results diverge: networked in this scope or not,
      kinematic controller or physics body, does it depend on the camera model (undecided)
```

## Review checks

- Every question maps to a fork where the answers lead to different results.
- No question could have been answered by reading the repository.
- Each option has a one-line impact; one option is marked recommended.
- Nothing was implemented before the answer came back.
