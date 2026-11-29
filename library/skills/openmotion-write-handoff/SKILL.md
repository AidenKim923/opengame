---
name: openmotion-write-handoff
description: Write a handoff note when the user asks for one ("leave a handoff", "wrap up where we are", "let the next session continue") or when a session is about to end with work unfinished. Writes docs/work/{date}/{topic}.md and updates docs/work/pointer.md; updates the existing record instead of creating a new one when the task already has one.
---

# Write a handoff

## When it applies

- The user asks for a handoff.
- The user says they are stopping and work remains ("that's it for today").
- Work paused waiting for a multi-client test, a human approval of an asset or effect, or a game design decision.
- Only some of several steps are done, or uncommitted changes remain.

If the work is completely finished and no risk remains, do not create one.

## Where it goes

- Write the handoff to `docs/work/{date}/{topic}.md`. `{date}` is the day it was first written (`YYYY-MM-DD`), `{topic}` a kebab-case task name. If the project's agent instructions name a different docs folder, use it instead of `docs/`.
- Then add or update one line in `docs/work/pointer.md`: date, summary, link, status. Do not copy the body.
- Records are committed. No secrets, accounts or personal machine paths.
- If the user does not want a file, print the same template in the chat.

## Steps

1. **Check for an existing record.** If `docs/work/pointer.md` or the date folders already have a document for this task, update it instead of creating a new one. If it is unclear whether this continues an earlier task, ask.
2. **Collect facts; do not write from memory.** Run `git status`, `git log --oneline -5` and `git branch --show-current`. List the paths of edited scenes or levels, prefabs or blueprints and data assets, and the checks you actually ran with their results. For values you cannot confirm, write how to re-check them instead of a value.
3. **Fill the template** below. Separate facts from guesses sentence by sentence. Write section 7 as ordered imperatives; section 6 says who must do what to unblock.
4. **Never leave out**: names of edited scenes or levels, paths of new data assets, the multiplayer verification level reached (say so explicitly when multi-client testing is not done), the human-approval state of assets, whether you stopped with a broken build, and temporary settings that must be reverted.
5. **Report**: where you wrote it (or that you printed it), and which fields you could not fill and why.

## Template

```markdown
# {Topic}: handoff ({date})

1. Goal: what the task is for, in one or two sentences.
2. Done: what changed, with file paths.
3. Verified: checks actually run and their results; what was not run.
4. Not verified / guesses: stated as such.
5. State: branch, uncommitted changes, build status, temporary settings to revert.
6. Blockers: who must do what to unblock (a person, an approval, a test run).
7. Next steps: ordered imperatives for the next session.
8. References: related docs, issues, PRs, assets.
```

## Never

- Fill unconfirmed values from memory or guesses.
- Record unverified items as done.
- Create a new document for a task that already has one.
- Create the document without updating the pointer.
- Change code or settings "while you're at it". This skill only writes the record.

## Review checks

- Every path and command in the note exists or was actually run.
- Section 3 and section 4 do not overlap.
- The pointer line was added or updated.
- The note contains no secrets, accounts or personal machine paths.
