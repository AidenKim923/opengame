---
name: openmotion-present-alternatives
description: When a feature or design has several real implementation options, explain each option's pros and cons against the project's actual constraints (engine, networking model, server authority, banned APIs, asset licenses) and recommend one with reasons. Use for decisions that are costly to reverse (architecture, adopting a package or plugin, data structures, sync strategy, save format) or when the user asks "what are the options?" or "which way is better?".
---

# Present alternatives

## When it applies

When there is no single obvious way and at least two options have real trade-offs:

- The user asks "what are my options?", "compare the pros and cons", "how should I build this?".
- A fork appears during implementation and the options differ in performance, complexity or maintainability.
- Before a decision that is expensive to undo: architecture, a new package or plugin, sync strategy (server decides vs. client presents), data structures, save format.

Not for: decisions with effectively one right answer, or ones already decided by the project's rules (just do it); pure taste (ask directly via `openmotion-clarify-ambiguous-request`); trivial choices where you would have to invent a third option.

## Inputs

- The decision to make, in one sentence.
- The real constraints, read from the project and not from general theory: agent instruction files (`AGENTS.md`, `CLAUDE.md`), `docs/`, engine manifests (package manifest, `project.godot`, `.uproject`, `Cargo.toml`, `package.json`), banned-API or lint config, and asset or license policy.

## Steps

1. **Read the real constraints first.** Note what is installed, which engine version is pinned, and which rules already apply.
2. **Separate decided from undecided.** Never treat an undecided item as fact.
3. **Keep only real candidates, 2-4 of them.**
4. **Write every option in the same frame**: a one or two line summary, upsides, downsides and risks, and the impact under this project's conditions:
   - Does it conflict with the server-authority boundary (game state, ownership, physics and win conditions decided by the host or server)?
   - Does it conflict with banned APIs, lint rules or module dependency directions?
   - For a new package or third-party asset: compatibility with the engine version, the license, and the fact that adopting it needs the user's approval.
   - The cost of verifying it (for multiplayer, running several clients).
5. **Recommend one explicitly.** If the evidence is thin or depends on an undecided value, recommend conditionally and say what must be decided first. Do not invent certainty.
6. **If the final choice is the user's**, hand over to the question step of `openmotion-clarify-ambiguous-request`. For UI mockups or image-based assets, use `openmotion-decision-picker`. Never end with an analysis and nothing to choose.
7. When the choice comes back, proceed and do not ask again.

If the user cannot read code, describe each option by what the player and the user experience (feel, cost, risk, time) and keep code names out of the summary lines.

## Example

```
User: "How should a door's open state sync between server and clients?"

x  List server authority vs client computation like a textbook and stop
ok Check the project's authority rules -> compare "server decides one open/closed state,
   clients animate it locally" with "server streams animation frames" -> recommend the first:
   the second wastes bandwidth and the animation can run locally on each client.
   Either way the host/server decides the state.
```

## Review checks

- Each option uses the same frame and the same headings.
- Constraints cited come from files you actually opened.
- A recommendation is stated, with the condition it depends on if any.
- No option was invented only to reach three.
