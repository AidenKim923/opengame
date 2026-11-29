# Decision Picker

| Field | Entry |
| --- | --- |
| Name & kind | Decision Picker (Skill) |
| Status | Recipe / draft |
| Purpose | Shows UI mockups or concept images side by side on a local page so the user can pick one without leaving the browser, and the agent reads the choice back from a file. |
| Entry | [SKILL.md](SKILL.md) |
| Inputs & editable choices | Candidate images under `.agent-output/concepts/` and a decision JSON. Editable: port (`PORT`) and output folder (`AGENT_OUTPUT`). Preserved constraint: the server binds to 127.0.0.1 only. |
| Example & preview | `SKILL.md` includes a usage example or a sample file. No rendered media. |
| Provenance | Written by the contributor (AidenKim923) for [MonkeyMode](https://github.com/AidenKim923/MonkeyMode) v0.1.0 (`mm-decision-picker`), then generalized for this repository: project-specific file references were replaced with generic ones and skill names use the `openmotion-` prefix. Not derived from BMad or any other third-party skill. The original relied on a server in the MonkeyMode project template; `scripts/decision-server.mjs` is a new dependency-free replacement written for this contribution. |
| License | The original is MIT-licensed by its author and contributed here under the repository's Apache-2.0 license. No fonts, images, music or footage. |
| Verification | `tests/library-install.test.mjs` starts `scripts/decision-server.mjs` on a free port with a temporary `AGENT_OUTPUT` and checks the decision list, the `<id>.choice.json` round-trip, an unknown option (400), the Host and Origin guards (403) and `/img/` path confinement (404). Not yet exercised in a full OpenGame project session. |
